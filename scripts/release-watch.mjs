// Detects newly published Roder CLI and Desktop releases and publishes their
// changelog entries. The scheduled agent writes the prose between `start` and
// `publish`; every decision about what may ship is made here.
//
//   node scripts/release-watch.mjs start            lock, sync to origin/master, print the plan
//   node scripts/release-watch.mjs publish          validate, build, open and merge a PR, verify the live page
//   node scripts/release-watch.mjs abort            drop this run's drafts and lock
//
// Rehearse without publishing: `start --base <commit>`, then `publish --dry-run`.
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const SITE = "https://roder.sh";
const SITE_REPO = "RoderAI/roder-site";
const LOCK_STALE_MS = 3 * 60 * 60 * 1000;
// npm and Homebrew publish after the binaries, so let a release settle first.
const SETTLE_MS = 30 * 60 * 1000;

const PRODUCTS = {
  cli: { name: "Roder CLI", repo: "RoderAI/roder", prefix: "roder/v", dir: "src/content/changelog", path: "/changelog" },
  desktop: { name: "Roder Desktop", repo: "RoderAI/roder-desktop", prefix: "v", dir: "src/content/desktop-changelog", path: "/desktop/changelog" },
};

export function compareVersions(a, b) {
  const [x, y] = [a.split(".").map(Number), b.split(".").map(Number)];
  return x[0] - y[0] || x[1] - y[1] || x[2] - y[2];
}

export function frontmatter(text) {
  const block = text.match(/^---\n([\s\S]*?)\n---\n/)?.[1] ?? "";
  return Object.fromEntries(Array.from(block.matchAll(/^(\w+):\s*"?(.*?)"?\s*$/gm), (m) => [m[1], m[2]]));
}

const assetNames = (release, version) =>
  release.assets
    .filter((asset) => asset.state === "uploaded" && asset.size > 0)
    .map((asset) => asset.name.replaceAll(version, "VERSION"));

/** Decide which releases need an entry. Newer than the newest entry only: older gaps are left alone. */
export function planProduct({ prefix }, releases, newestCovered, now) {
  const known = releases
    .filter((r) => !r.draft && !r.prerelease && r.tag_name.startsWith(prefix))
    .map((r) => ({ ...r, version: r.tag_name.slice(prefix.length) }))
    .filter((r) => /^\d+\.\d+\.\d+$/.test(r.version))
    .sort((a, b) => compareVersions(a.version, b.version));
  // A complete release ships every file that the newest covered release shipped.
  const baseline = known.filter((r) => compareVersions(r.version, newestCovered) <= 0 && r.assets.length).at(-1);
  if (!baseline) throw new Error(`No covered ${prefix} release to compare assets with`);
  const required = assetNames(baseline, baseline.version);

  const fresh = known
    .filter((r) => compareVersions(r.version, newestCovered) > 0)
    .map((r) => {
      const present = assetNames(r, r.version);
      const missing = required.filter((name) => !present.includes(name));
      const lastChange = Math.max(...[r.published_at, ...r.assets.map((a) => a.updated_at)].map(Date.parse));
      const reason = missing.length
        ? `missing ${missing.length} of ${required.length} assets`
        : now - lastChange < SETTLE_MS ? "published less than 30 minutes ago" : null;
      return { ...r, reason };
    });
  const target = fresh.filter((r) => !r.reason).at(-1);
  const inRange = target ? fresh.filter((r) => compareVersions(r.version, target.version) <= 0) : [];
  return {
    target,
    inRange,
    deferred: fresh.filter((r) => !inRange.includes(r)).map((r) => ({ tag: r.tag_name, reason: r.reason })),
  };
}

/** Problems that must stop an entry from shipping. */
export function entryProblems(text, entry) {
  const data = frontmatter(text);
  const problems = [];
  for (const [key, value] of Object.entries(entry.frontmatter)) {
    if ((data[key] ?? "") !== (value ?? "")) problems.push(`${key} is "${data[key] ?? ""}", expected "${value ?? ""}"`);
  }
  for (const key of ["headline", "summary"]) if (!data[key]) problems.push(`${key} is missing`);
  const body = text.replace(/^---\n[\s\S]*?\n---\n/, "");
  if (body.trim().length < 200) problems.push("body is too short");
  const prose = body.replace(/```[\s\S]*?```/g, "").replace(/`[^`\n]*`/g, "");
  if (/<\/?[a-z!]/i.test(prose)) problems.push("raw HTML is not allowed");
  if (/!\[/.test(prose)) problems.push("images need a manual entry");
  for (const [, url] of prose.matchAll(/\]\(([^)\s]+)/g)) {
    if (!/^\/(?!\/)|^https:\/\/((dl\.)?roder\.sh|github\.com\/RoderAI)(\/|$)/.test(url)) problems.push(`link outside Roder: ${url}`);
  }
  return problems;
}

const run = (command, args, options = {}) =>
  execFileSync(command, args, { encoding: "utf8", maxBuffer: 1e9, stdio: ["ignore", "pipe", "inherit"], ...options })?.trim();
const git = (...args) => run("git", args);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const gitDir = () => git("rev-parse", "--absolute-git-dir");
const lockPath = () => join(gitDir(), "release-watch.lock");
const planPath = () => join(gitDir(), "release-watch-plan.json");

function newestEntry({ dir }) {
  return readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => frontmatter(readFileSync(join(dir, file), "utf8")).version)
    .sort(compareVersions)
    .at(-1);
}

function fetchReleases(repo) {
  return JSON.parse(run("gh", ["api", `repos/${repo}/releases`, "--paginate", "--slurp"])).flat();
}

async function isLive(url, text) {
  const response = await fetch(`${url}?check=${Date.now()}`).catch(() => null);
  return Boolean(response?.ok && (await response.text()).includes(text));
}

function finish() {
  rmSync(planPath(), { force: true });
  rmSync(lockPath(), { force: true });
}

function discardDrafts() {
  const plan = existsSync(planPath()) ? JSON.parse(readFileSync(planPath(), "utf8")) : { entries: [] };
  for (const entry of plan.entries) {
    if (git("ls-files", entry.file) === "") rmSync(entry.file, { force: true });
  }
}

async function start(base) {
  // Never touch a checkout someone works in.
  if (run("git", ["config", "--default", "false", "--get", "roder.releaseWatch"]) !== "true") {
    throw new Error("Refusing to run: this is not the dedicated release-watch clone (see README)");
  }
  if (existsSync(lockPath()) && Date.now() - statSync(lockPath()).mtimeMs > LOCK_STALE_MS) {
    discardDrafts();
    finish();
  }
  try {
    writeFileSync(lockPath(), new Date().toISOString(), { flag: "wx" });
  } catch (error) {
    if (error.code !== "EEXIST") throw error;
    return { status: "busy", message: "Another run holds the lock. Stop here." };
  }
  try {
    if (git("status", "--porcelain")) throw new Error("The clone has uncommitted changes");
    git("fetch", "--quiet", "--prune", "origin");
    git("checkout", "--quiet", "--detach", base ?? "origin/master");
    // Fail early if this environment has lost push access. Nothing is sent.
    run("git", ["push", "--quiet", "--dry-run", "origin", "HEAD:refs/heads/changelog/auto-access-check"]);

    const entries = [];
    const deferred = [];
    const problems = [];
    for (const [id, product] of Object.entries(PRODUCTS)) {
      const covered = newestEntry(product);
      const plan = planProduct(product, fetchReleases(product.repo), covered, Date.now());
      deferred.push(...plan.deferred);
      if (!base && !(await isLive(`${SITE}${product.path}/${covered}/`, covered))) {
        problems.push(`${product.path}/${covered}/ is on master but not live`);
      }
      if (!plan.target) continue;
      const { version } = plan.target;
      entries.push({
        product: id,
        file: `${product.dir}/${version}.md`,
        url: `${SITE}${product.path}/${version}/`,
        compare: `https://github.com/${product.repo}/compare/${product.prefix}${covered}...${plan.target.tag_name}`,
        frontmatter: {
          version,
          sinceVersion: plan.inRange.length > 1 ? plan.inRange[0].version : undefined,
          releaseDate: plan.target.published_at.slice(0, 10),
          tag: plan.target.tag_name,
          githubUrl: `https://github.com/${product.repo}/releases/tag/${encodeURIComponent(plan.target.tag_name)}`,
        },
        releases: plan.inRange.map((r) => ({ tag: r.tag_name, publishedAt: r.published_at, incomplete: r.reason ?? undefined, notes: r.body })),
      });
    }
    const status = entries.length ? "pending" : "noop";
    const plan = { status, rehearsal: Boolean(base), head: git("rev-parse", "HEAD"), entries, deferred, problems };
    if (entries.length) writeFileSync(planPath(), JSON.stringify(plan, null, 2));
    else finish();
    return plan;
  } catch (error) {
    finish();
    throw error;
  }
}

async function publish(dryRun) {
  if (!existsSync(planPath()) || !existsSync(lockPath())) throw new Error("No active plan. Run start first");
  const plan = JSON.parse(readFileSync(planPath(), "utf8"));
  if (plan.rehearsal && !dryRun) throw new Error("A rehearsal plan can only be published with --dry-run");

  git("fetch", "--quiet", "origin");
  if (!plan.rehearsal && git("rev-parse", "origin/master") !== plan.head) {
    throw new Error("master moved since start. Abort; the next run will plan again");
  }
  const files = plan.entries.map((entry) => entry.file).sort();
  const changed = git("status", "--porcelain", "--untracked-files=all").split("\n").filter(Boolean).sort();
  if (JSON.stringify(changed) !== JSON.stringify(files.map((file) => `?? ${file}`))) {
    throw new Error(`Only the planned new entries may change. Found:\n${changed.join("\n") || "(nothing)"}`);
  }
  for (const entry of plan.entries) {
    const problems = entryProblems(readFileSync(entry.file, "utf8"), entry);
    if (problems.length) throw new Error(`${entry.file}:\n- ${problems.join("\n- ")}`);
  }
  const title = `Publish ${plan.entries.map((e) => `${PRODUCTS[e.product].name} ${e.frontmatter.version}`).join(" and ")} changelog`;
  const branch = `changelog/auto-${plan.entries.map((e) => `${e.product}-${e.frontmatter.version}`).join("-")}`;
  if (git("ls-remote", "--heads", "origin", branch)) throw new Error(`${branch} already exists. A person needs to look at it`);

  run("npm", ["ci", "--no-audit", "--no-fund"], { stdio: ["ignore", "ignore", "inherit"] });
  run("npm", ["run", "build"], { stdio: ["ignore", "ignore", "inherit"] });
  for (const entry of plan.entries) {
    const page = join("dist", new URL(entry.url).pathname, "index.html");
    if (!existsSync(page)) throw new Error(`The build did not render ${page}`);
  }
  if (dryRun) return { status: "dry-run", branch, title, files, checks: "passed" };

  git("switch", "--quiet", "-c", branch);
  git("add", "--", ...files);
  git("commit", "--quiet", "-m", title);
  const head = git("rev-parse", "HEAD");
  git("push", "--quiet", "origin", `HEAD:refs/heads/${branch}`);
  const body = [
    "Drafted by the scheduled release watch from the published release notes and merged PRs.",
    "",
    ...plan.entries.map((e) => `- ${e.frontmatter.tag}: ${e.compare}`),
    "",
    "`npm run build` passed before this was opened.",
  ].join("\n");
  const pr = run("gh", ["pr", "create", "-R", SITE_REPO, "--base", "master", "--head", branch, "--title", title, "--body", body]);
  // If review rules are added later this fails and leaves the PR open for a person.
  run("gh", ["pr", "merge", pr, "--squash", "--match-head-commit", head]);
  finish();

  for (let attempt = 0; attempt < 40; attempt++) {
    const live = await Promise.all(plan.entries.map((e) => isLive(e.url, e.frontmatter.version)));
    if (live.every(Boolean)) return { status: "published", pr, urls: plan.entries.map((e) => e.url) };
    await sleep(15_000);
  }
  throw new Error(`${pr} is merged but the pages are not live after 10 minutes. Check the deploy workflow`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [command, ...args] = process.argv.slice(2);
  try {
    process.chdir(git("rev-parse", "--show-toplevel"));
    let result;
    if (command === "start") result = await start(args[0] === "--base" ? args[1] : undefined);
    else if (command === "publish") result = await publish(args.includes("--dry-run"));
    else if (command === "abort") {
      discardDrafts();
      finish();
      result = { status: "aborted" };
    } else throw new Error("usage: release-watch.mjs <start [--base <commit>]|publish [--dry-run]|abort>");
    console.log(JSON.stringify(result, null, 2));
  } catch (error) {
    console.error(`release-watch: ${error.message}`);
    process.exitCode = 1;
  }
}
