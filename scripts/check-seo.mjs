import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const dist = new URL("../dist/", import.meta.url);
const read = (path) => readFileSync(new URL(path, dist), "utf8");
const origin = "https://" + read("CNAME").trim();
const locations = Array.from(read("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g), (m) => m[1].replaceAll("&amp;", "&"));
const remaining = new Set(locations);
assert(locations.includes(origin + "/"), "Missing homepage in sitemap");
assert.equal(remaining.size, locations.length, "Duplicate URL in sitemap");

const images = new Set();
function checkImage(src) {
  if (images.has(src)) return;
  const url = new URL(src);
  assert.equal(url.origin, origin, "Social images must use the production origin");
  const png = readFileSync(new URL(url.pathname.slice(1), dist));
  assert.equal(png.subarray(0, 16).toString("hex"), "89504e470d0a1a0a0000000d49484452", `Invalid PNG at ${src}`);
  assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630], `Wrong dimensions at ${src}`);
  images.add(src);
}

function checkPage(file) {
  const html = read(file);
  const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1];
  assert(head, "Missing head");

  // Read the quoted attributes Astro emits, independent of their order.
  const meta = new Map();
  const canonicals = [];
  for (const [tag] of head.matchAll(/<(?:meta|link)\s[^>]*>/gi)) {
    const attrs = Object.fromEntries(Array.from(tag.matchAll(/([\w-]+)=(["'])(.*?)\2/g), (m) => [m[1], m[3].trim()]));
    if (attrs.rel === "canonical") canonicals.push(attrs.href);
    if (attrs.name || attrs.property) meta.set(attrs.name ?? attrs.property, attrs.content);
  }
  if (/\bnoindex\b/i.test(meta.get("robots"))) return;

  const expected = new URL(file.replace(/index\.html$/, ""), origin).href;
  assert(remaining.delete(expected), `Missing from sitemap: ${expected}`);
  assert.deepEqual(canonicals, [expected], "Expected one self-referencing canonical link");
  assert.equal(meta.get("og:url"), expected, "og:url does not match canonical");
  assert(head.match(/<title>([^<]+)<\/title>/i)?.[1].trim(), "Missing title");
  for (const name of [
    "description", "og:title", "og:type", "og:description", "og:image", "og:image:alt",
    "twitter:title", "twitter:description", "twitter:image", "twitter:image:alt",
  ]) {
    assert(meta.get(name), `Missing ${name}`);
  }
  assert.equal(meta.get("twitter:card"), "summary_large_image");
  assert.equal(meta.get("og:image:type"), "image/png");
  assert.equal(meta.get("og:image:width"), "1200");
  assert.equal(meta.get("og:image:height"), "630");
  assert.equal(meta.get("twitter:image"), meta.get("og:image"), "Inconsistent social images");
  checkImage(meta.get("og:image"));

  const scripts = html.matchAll(/<script\b[^>]*\btype=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi);
  const nodes = Array.from(scripts, ([, json]) => JSON.parse(json)).flatMap(data => data["@graph"] ?? data);
  const page = nodes.find(node => node["@id"] === expected + "#page");
  assert.equal(page?.url, expected, "Missing page in structured data or mismatched URL");
  assert.equal(page.primaryImageOfPage.url, meta.get("og:image"), "Page image does not match og:image");
  if (expected !== origin + "/") {
    const crumbs = page.breadcrumb.itemListElement;
    assert.equal(crumbs.at(-1).item, expected, "Wrong final breadcrumb");
    for (const { item } of crumbs) assert(locations.includes(item), `Missing breadcrumb page: ${item}`);
  }
}

const errors = [];
for (const file of readdirSync(dist, { recursive: true })) {
  if (!file.endsWith(".html")) continue;
  try {
    checkPage(file);
  } catch (error) {
    errors.push(`${file}: ${error.message}`);
  }
}
for (const url of remaining) errors.push(`Sitemap URL has no indexable page: ${url}`);
if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else {
  console.log(`SEO checks passed for ${locations.length} indexable pages and ${images.size} social images.`);
}
