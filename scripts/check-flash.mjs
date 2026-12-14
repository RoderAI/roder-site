import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolveFlashDownloads } from "../src/lib/flash-download.ts";

const fallback = resolveFlashDownloads([]);
const asset = (build) => ({
  name: build.href.split("/").at(-1), size: 123, state: "uploaded", digest: "sha256:" + "a".repeat(64),
});
const release = (version, ...assets) => ({
  tag_name: "roder-gpui/v" + version, assets, draft: false, prerelease: false,
});
const builds = resolveFlashDownloads([
  { ...release("1.3.0", asset(fallback.mac)), prerelease: true },
  release("1.2.0", { ...asset(fallback.debX64), name: "roder-flash_1.2.0_amd64.deb" },
    asset(fallback.debArm), asset(fallback.mac), { ...asset(fallback.arm), size: 0 }),
  release("1.1.0", asset(fallback.arm), { ...asset(fallback.x64), digest: undefined }),
  release("1.0.0", asset(fallback.x64)),
]);
assert.deepEqual([builds.mac.version, builds.arm.version, builds.x64.version], ["1.2.0", "1.1.0", "1.0.0"]);

assert(builds.debX64.href.endsWith("/v1.2.0/roder-flash_1.2.0_amd64.deb"));
assert.deepEqual(builds.debArm, fallback.debArm);

const page = readFileSync("dist/flash/index.html", "utf8");
const script = readFileSync("dist/flash/install.sh", "utf8");
assert(page.includes("https://roder.sh/flash/install.sh | sh"));
assert(script.includes('launcher="$HOME/.local/bin/roder-flash"'));
assert(page.includes('data-copy-command="~/.local/bin/roder-flash"'));
for (const arch of ["x86_64", "aarch64"]) {
  const match = script.match(new RegExp(`url='([^']+/Roder-Flash-${arch}-unknown-linux-gnu.tar.gz)'[;] hash='[a-f0-9]{64}'`));
  assert(match && page.includes(`href="${match[1]}"`), `Missing or mismatched ${arch} download`);
}
assert(page.includes("curl -fsSL https://roder.sh/apt/install.sh | sh"));
for (const line of readFileSync("dist/apt/packages.tsv", "utf8").trim().split("\n")) {
  const [hash, url] = line.split("\t");
  assert.match(hash, /^[a-f0-9]{64}$/);
  const file = url.split("/").at(-1).replace("_0.1.23_", "_0.1.23-1_");
  assert(page.includes(`href="/apt/pool/${file}"`) && page.includes(`sudo apt install ./${file}`));
}
console.log("Flash installer commands and Linux downloads match.");
