import { readFileSync } from "node:fs";

// Keep the overview, comparison chart and downloadable measurements in sync.
// Only read the summary at build time. The traces stay out of the page bundle.
export const flashResultsPath = "/product/flash/benchmarks";
type Results = typeof import("../../public/product/flash/benchmarks/summary.json");
export const flashResults: Results = JSON.parse(
  readFileSync(`public${flashResultsPath}/summary.json`, "utf8"),
);
