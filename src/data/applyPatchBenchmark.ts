type Timing = readonly [median: number, p90: number];

type Workload = {
  label: string;
  warm: { codex: Timing; roder: Timing };
  evicted: { codex: Timing; roder: Timing };
};

export const applyPatchBenchmark = {
  warmSamples: 48,
  evictedSamples: 24,
  verifiedRuns: 1080,
  codexCommit: "065e18b04021008e2e7d504db8dc50275f589f73",
  corpusCommit: "63268fb98cbdfa2d47c866926595f8c733cd5c6b",
  workloads: [
    { label: "Edit one Rust file", warm: { codex: [1.81, 1.99], roder: [1.33, 1.44] }, evicted: { codex: [2.12, 2.27], roder: [1.54, 1.70] } },
    { label: "Edit 40 Rust files", warm: { codex: [9.69, 10.70], roder: [7.40, 7.99] }, evicted: { codex: [14.88, 22.07], roder: [12.14, 13.04] } },
    { label: "Update 100k LF lines", warm: { codex: [25.32, 25.84], roder: [11.58, 12.19] }, evicted: { codex: [26.17, 31.16], roder: [14.57, 16.09] } },
    { label: "Update 100k CRLF lines", warm: { codex: [25.46, 26.03], roder: [12.36, 13.02] }, evicted: { codex: [26.18, 27.50], roder: [14.79, 15.66] } },
    { label: "10 adds, 10 moves, 10 deletes", warm: { codex: [5.68, 6.14], roder: [3.67, 4.07] }, evicted: { codex: [8.72, 13.23], roder: [6.31, 6.97] } },
  ] satisfies Workload[],
};

export const ms = (value: number) => value.toFixed(2);
export const warmSpeedup = Math.max(
  ...applyPatchBenchmark.workloads.map(({ warm }) => warm.codex[0] / warm.roder[0]),
).toFixed(2);

export const benchmarkImageAlt =
  `Roder apply_patch versus Codex CLI: up to ${warmSpeedup} times as fast on a real filesystem. ` +
  "On a 100,000-line LF file, Roder took 11.58 milliseconds and Codex took 25.32 milliseconds.";
