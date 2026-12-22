import assert from "node:assert/strict";
import { test } from "node:test";
import { entryProblems, planProduct } from "./release-watch.mjs";

const product = { prefix: "roder/v" };
const now = Date.parse("2026-01-02T00:00:00Z");
const asset = (name, extra) => ({ name, size: 1, state: "uploaded", updated_at: "2026-01-01T00:00:00Z", ...extra });
const release = (version, extra) => ({
  tag_name: `roder/v${version}`, draft: false, prerelease: false, published_at: "2026-01-01T00:00:00Z",
  assets: [asset(`roder-${version}.pkg`), asset("roder.tar.gz")], ...extra,
});
const plan = (...releases) => planProduct(product, [release("1.0.0"), ...releases], "1.0.0", now);

test("does nothing when every release is covered", () => {
  assert.deepEqual(plan(release("0.9.0")), { target: undefined, inRange: [], deferred: [] });
});

test("ignores drafts, prereleases and other packages", () => {
  const other = { ...release("2.0.0"), tag_name: "roder-tui/v2.0.0" };
  assert.equal(plan(release("1.0.1", { draft: true }), release("1.0.2", { prerelease: true }), other).target, undefined);
});

test("waits for missing, unfinished and very recent assets", () => {
  const { target, deferred } = plan(
    release("1.0.1", { assets: [] }),
    release("1.0.2", { assets: [asset("roder-1.0.2.pkg"), asset("roder.tar.gz", { state: "starter" })] }),
    release("1.0.3", { published_at: "2026-01-01T23:50:00Z" }),
  );
  assert.equal(target, undefined);
  assert.equal(deferred.length, 3);
});

test("covers a failed release with the next complete one and defers newer builds", () => {
  const result = plan(release("1.0.10"), release("1.0.9", { assets: [] }), release("1.0.11", { assets: [] }));
  assert.equal(result.target.version, "1.0.10");
  assert.deepEqual(result.inRange.map((r) => r.version), ["1.0.9", "1.0.10"]);
  assert.deepEqual(result.deferred.map((r) => r.tag), ["roder/v1.0.11"]);
});

test("rejects wrong metadata, HTML, images and outside links", () => {
  const entry = { frontmatter: { version: "1.0.1", sinceVersion: undefined } };
  const page = (body, version = "1.0.1") => `---\nversion: "${version}"\nheadline: "H"\nsummary: "S"\n---\n${"Text. ".repeat(50)}${body}`;
  assert.deepEqual(entryProblems(page("[ok](/flash/) `<b>`"), entry), []);
  assert.equal(entryProblems(page("", "1.0.2"), entry).length, 1);
  for (const body of ["<script>", "![x](/x.png)", "[x](https://example.com)", "[x](//example.com)", "[x](https://roder.sh.example.com)"]) {
    assert.equal(entryProblems(page(body), entry).length, 1, body);
  }
});
