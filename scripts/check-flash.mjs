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
  release("1.2.0", asset(fallback.mac), { ...asset(fallback.arm), size: 0 }),
  release("1.1.0", asset(fallback.arm), { ...asset(fallback.x64), digest: undefined }),
  release("1.0.0", asset(fallback.x64)),
]);
assert.deepEqual([builds.mac.version, builds.arm.version, builds.x64.version], ["1.2.0", "1.1.0", "1.0.0"]);

const page = readFileSync("dist/flash/index.html", "utf8");
const script = readFileSync("dist/flash/install.sh", "utf8");
assert(page.includes("https://roder.sh/flash/install.sh | sh"));
for (const arch of ["x86_64", "aarch64"]) {
  const match = script.match(new RegExp(`url='([^']+/Roder-Flash-${arch}-unknown-linux-gnu.tar.gz)'[;] hash='[a-f0-9]{64}'`));
  assert(match && page.includes(`href="${match[1]}"`), `Missing or mismatched ${arch} download`);
}
console.log("Flash installer and Linux archive links match.");
