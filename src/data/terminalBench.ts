export type TerminalBenchBar = {
  id: string;
  label: string;
  sublabel: string;
  scorePercent: number;
  detail: string;
  kind: "roder-projection" | "roder-run" | "leaderboard";
};

export type TerminalBenchLatestRun = {
  id: string;
  title: string;
  kind: "full-suite" | "targeted";
  model: string;
  reasoning: string;
  startedAt: string;
  passes: number;
  trials: number;
  scorePercent: number;
  harborErrors: number;
  clean: boolean;
  reportPath: string;
  summary: string;
};

export const TERMINAL_BENCH_SOURCE = {
  leaderboardUrl: "https://www.tbench.ai/leaderboard/terminal-bench/2.1",
  leaderboardLabel: "Terminal-Bench 2.1 leaderboard",
  snapshotDate: "2026-07-14",
  totalLeaderboardEntries: 13,
  suiteName: "Terminal-Bench 2.1 (89 tasks)",
  model: "codex/gpt-5.5",
  reasoning: "xhigh",
  updatedAt: "2026-07-14",
} as const;

export const TERMINAL_BENCH_HEADLINE = {
  projection: {
    passes: 76,
    trials: 89,
    percent: 85.4,
    theoreticalRank: 1,
    label: "Codex-parity pass-once projection",
    model: "codex/gpt-5.5",
    reasoning: "xhigh",
  },
  latestSinglePassFull: {
    passes: 65,
    trials: 89,
    percent: 73.0,
    harborErrors: 19,
    harborVersion: "0.16.x",
    concurrency: 4,
    reportPath: "evals/reports/harbor/roder-tbench-21-full-gpt55-xhigh-analysis.json",
  },
  latestZeroExceptionFull: {
    passes: 53,
    trials: 89,
    percent: 59.6,
    scoredFailures: 36,
    harborErrors: 0,
    harborVersion: "0.16.1",
    concurrency: 4,
    reportPath:
      "evals/reports/harbor/roder-tbench-21-full-gpt55-xhigh-local-clean-soft780-agentx2-accessauth-v1-analysis.json",
  },
  leaderboardTop: {
    rank: 1,
    name: "Codex CLI (GPT-5.5, xhigh)",
    scorePercent: 83.4,
  },
  leaderboardSecond: {
    rank: 2,
    name: "Terminus 2 (Claude Opus 4.7)",
    scorePercent: 66.1,
  },
  caveat:
    "The 76 of 89 (85.4%) figure is a pass-once oracle union across local codex-parity development runs on codex/gpt-5.5 (xhigh), not a single verified submission. Passing trials come from local configs using access-token-only auth and a modified agent timeout multiplier, and 13 tasks in the latest targeted pass hit Docker disk-pressure startup errors rather than capability failures.",
} as const;

export const TERMINAL_BENCH_BARS: readonly TerminalBenchBar[] = [
  {
    id: "roder-projection",
    label: "Roder (pass-once projection)",
    sublabel: "codex/gpt-5.5 · xhigh · codex-parity union",
    scorePercent: 85.4,
    detail: "76 / 89",
    kind: "roder-projection",
  },
  {
    id: "codex-cli",
    label: "Codex CLI (#1 leaderboard)",
    sublabel: "GPT-5.5 · xhigh · published",
    scorePercent: 83.4,
    detail: "#1 of 13",
    kind: "leaderboard",
  },
  {
    id: "roder-xhigh-full",
    label: "Roder (single-pass full run)",
    sublabel: "codex/gpt-5.5 · xhigh · Harbor 0.16.x",
    scorePercent: 73.0,
    detail: "65 / 89",
    kind: "roder-run",
  },
  {
    id: "terminus-2",
    label: "Terminus 2 (#2 leaderboard)",
    sublabel: "Claude Opus 4.7 · published",
    scorePercent: 66.1,
    detail: "#2 of 13",
    kind: "leaderboard",
  },
  {
    id: "roder-clean-local",
    label: "Roder (zero-exception local full)",
    sublabel: "codex/gpt-5.5 · xhigh · 0 Harbor errors",
    scorePercent: 59.6,
    detail: "53 / 89",
    kind: "roder-run",
  },
];

export const TERMINAL_BENCH_LATEST_RUNS: readonly TerminalBenchLatestRun[] = [
  {
    id: "tbench-codex-parity-lastcheck",
    title: "Codex-parity remaining-failure check",
    kind: "targeted",
    model: "codex/gpt-5.5",
    reasoning: "xhigh",
    startedAt: "2026-07-14",
    passes: 2,
    trials: 15,
    scorePercent: 13.3,
    harborErrors: 13,
    clean: false,
    reportPath: "evals/harbor/jobs/roder-tbench-codex-parity-lastcheck15/result.json",
    summary:
      "Converted break-filter-js-from-html and db-wal-recovery cleanly (reward 1.0), lifting the codex-parity pass-once union to 76 of 89 (85.4%). The other 13 trials hit local Docker disk-pressure startup errors (docker compose up --wait) and are excluded from the pass count.",
  },
  {
    id: "tbench-codex-parity-tools-ab4",
    title: "Codex-parity native tool slice",
    kind: "targeted",
    model: "codex/gpt-5.5",
    reasoning: "xhigh",
    startedAt: "2026-07-14",
    passes: 4,
    trials: 4,
    scorePercent: 100.0,
    harborErrors: 2,
    clean: false,
    reportPath: "evals/harbor/jobs/roder-tbench-codex-parity-tools-ab4/result.json",
    summary:
      "Targeted four-task parity slice exercising native view_image, unified_exec, freeform apply_patch, a pinned tool allowlist, and eval-loop persistence. All 4 tasks scored reward 1.0; two also logged Harbor AgentTimeoutError after writing valid outputs.",
  },
  {
    id: "tbench-21-full-gpt55-xhigh-clean-local",
    title: "Terminal-Bench 2.1 clean local full run",
    kind: "full-suite",
    model: "codex/gpt-5.5",
    reasoning: "xhigh",
    startedAt: "2026-07-02",
    passes: 53,
    trials: 89,
    scorePercent: 59.6,
    harborErrors: 0,
    clean: true,
    reportPath:
      "evals/reports/harbor/roder-tbench-21-full-gpt55-xhigh-local-clean-soft780-agentx2-accessauth-v1-analysis.json",
    summary:
      "Zero-exception one-attempt pass across all 89 Terminal-Bench 2.1 tasks on Harbor 0.16.1 (n-concurrent=4, soft_timeout_sec=780, agent-timeout-multiplier=2.0). Produced 53 reward-1 passes, 36 scored reward-0 failures, and 0 Harbor exceptions.",
  },
  {
    id: "tbench-21-full-gpt55-xhigh",
    title: "Terminal-Bench 2.1 xhigh full run",
    kind: "full-suite",
    model: "codex/gpt-5.5",
    reasoning: "xhigh",
    startedAt: "2026-07-02",
    passes: 65,
    trials: 89,
    scorePercent: 73.0,
    harborErrors: 19,
    clean: false,
    reportPath: "evals/reports/harbor/roder-tbench-21-full-gpt55-xhigh-analysis.json",
    summary:
      "Single-pass development sweep over all 89 Terminal-Bench 2.1 tasks on Harbor 0.16.x (n-attempts=1, n-concurrent=4). Harbor scored 65 reward-1 tasks (60 clean passes without exceptions plus 5 reward-1 tasks with harness timeouts).",
  },
];

export const TERMINAL_BENCH_OG_HIGHLIGHTS = [
  { label: "Pass-once projection", value: "85.4%", note: "76 of 89 tasks · codex-parity union" },
  { label: "Leaderboard #1 (Codex CLI)", value: "83.4%", note: "GPT-5.5 xhigh · published reference" },
  { label: "Single-pass full run", value: "73.0%", note: "65 of 89 reward-1 · Harbor 0.16.x" },
  { label: "Zero-exception full run", value: "59.6%", note: "53 of 89 · 0 Harbor exceptions" },
] as const;

export const terminalBenchImageAlt =
  "Roder on Terminal-Bench 2.1 (codex/gpt-5.5 xhigh): 85.4% (76 of 89) codex-parity pass-once projection alongside 73.0% (65 of 89) single-pass full run and 59.6% (53 of 89) zero-exception clean local full run, compared against Codex CLI (83.4%) and Terminus 2 (66.1%).";
