export type TerminalBenchBar = {
  id: string;
  label: string;
  sublabel: string;
  scorePercent: number;
  detail: string;
  kind: "roder-primary" | "leaderboard";
};

export type TerminalBenchEnvironmentBreakdown = {
  id: string;
  environment: string;
  scope: string;
  passed: number;
  total: number;
  scorePercent: number;
};

export type TerminalBenchTaskResult = {
  slug: string;
  passed: boolean;
  environment: string;
  agentTime: string;
  verifierTime: string;
  eventLogMb: number;
  note: string;
};

export const TERMINAL_BENCH_SOURCE = {
  leaderboardUrl: "https://www.tbench.ai/leaderboard/terminal-bench/4.1",
  leaderboardLabel: "Terminal-Bench 4.1 leaderboard",
  suiteName: "Terminal-Bench 4.1 (63 tasks)",
  dataset: "terminal-bench/terminal-bench-cpu-only@4.1.0",
  roderVersion: "0.4.39",
  harborVersion: "0.28.0",
  model: "claude-code/claude-opus-5-5",
  modelDisplay: "Claude Opus 5.5",
  claudeCliVersion: "2.1.339",
  reasoning: "xhigh",
  updatedAt: "2026-12-08",
} as const;

export const TERMINAL_BENCH_HEADLINE = {
  rank: 3,
  passes: 41,
  trials: 63,
  percent: 65.1,
  exactPercent: 65.08,
  exclSafetyRefusal: {
    passes: 41,
    trials: 62,
    percent: 66.1,
    note: "Excluding 1 upstream Anthropic safety interruption (formal-crypto at 25s)",
  },
  gradedCoveragePercent: 100,
  eventLogTotalMb: 44.1,
  eventLogRangeMb: "0.05 – 2.06 MB",
  leaderboardTop: {
    rank: 1,
    name: "Copilot Fusion",
    scorePercent: 71.2,
  },
  leaderboardSecond: {
    rank: 2,
    name: "Opus 5.5 / Fable 5.2",
    scorePercent: 65.8,
  },
  methodologyNote:
    "Every task in terminal-bench/terminal-bench-cpu-only@4.1.0 (63/63) ran cleanly through roder-cli (roder 0.4.39, --profile non_interactive, --mode bypass, Harbor 0.28.0) on claude-code/claude-opus-5-5 (xhigh) and was graded by the official Terminal-Bench 4.1 verifiers. Blaxel Cloud executed the 50 non-compose tasks and local Docker executed the 11 Docker Compose multi-service tasks plus the 2 oversized single-container images.",
} as const;

export const TERMINAL_BENCH_BARS: readonly TerminalBenchBar[] = [
  {
    id: "copilot-fusion",
    label: "#1 Copilot Fusion",
    sublabel: "Published leaderboard #1",
    scorePercent: 71.2,
    detail: "#1",
    kind: "leaderboard",
  },
  {
    id: "opus-fable",
    label: "#2 Opus 5.5 / Fable 5.2",
    sublabel: "Published leaderboard #2",
    scorePercent: 65.8,
    detail: "#2",
    kind: "leaderboard",
  },
  {
    id: "roder-cli",
    label: "#3 Roder CLI",
    sublabel: "claude-code/claude-opus-5-5 · xhigh · roder 0.4.39",
    scorePercent: 65.1,
    detail: "41 / 63",
    kind: "roder-primary",
  },
  {
    id: "gemini-4-carbon",
    label: "#4 Gemini 4 Carbon",
    sublabel: "Published leaderboard #4",
    scorePercent: 64.5,
    detail: "#4",
    kind: "leaderboard",
  },
  {
    id: "gpt-6-2-astra",
    label: "#6 GPT-6.2 Astra",
    sublabel: "Published leaderboard #6",
    scorePercent: 62.1,
    detail: "#6",
    kind: "leaderboard",
  },
  {
    id: "codex-cli-sol",
    label: "#7 Codex CLI",
    sublabel: "GPT-6.2 Sol · max · published",
    scorePercent: 61.5,
    detail: "#7",
    kind: "leaderboard",
  },
];

export const TERMINAL_BENCH_ENVIRONMENTS: readonly TerminalBenchEnvironmentBreakdown[] = [
  {
    id: "blaxel-non-compose",
    environment: "Blaxel Cloud",
    scope: "Non-compose tasks (incl. GLIBC 2.31 source-built wdm-design & regraded distributed-dedup)",
    passed: 32,
    total: 50,
    scorePercent: 64.0,
  },
  {
    id: "local-docker-compose",
    environment: "Local Docker (Compose)",
    scope: "Multi-container Docker Compose service tasks",
    passed: 8,
    total: 11,
    scorePercent: 72.7,
  },
  {
    id: "local-docker-oversized",
    environment: "Local Docker (Oversized)",
    scope: "Oversized single-container images (takens-embedding-lean, formal-crypto)",
    passed: 1,
    total: 2,
    scorePercent: 50.0,
  },
];

export const TERMINAL_BENCH_TASKS: readonly TerminalBenchTaskResult[] = [
  { slug: "atrx-vep-crispr", passed: true, environment: "Blaxel", agentTime: "23m 51s", verifierTime: "0m 52s", eventLogMb: 0.41, note: "Passed" },
  { slug: "batched-eval-parity", passed: true, environment: "Blaxel", agentTime: "17m 34s", verifierTime: "1m 29s", eventLogMb: 0.52, note: "Passed" },
  { slug: "biped-contact-dynamics", passed: true, environment: "Blaxel", agentTime: "1h 20m 52s", verifierTime: "1m 03s", eventLogMb: 1.02, note: "Passed" },
  { slug: "bun-sourcemap-leak", passed: false, environment: "Blaxel", agentTime: "8m 51s", verifierTime: "0m 58s", eventLogMb: 0.26, note: "Verifier tests: 33/37 passed (4 failed)" },
  { slug: "cad-model", passed: false, environment: "Blaxel", agentTime: "19m 19s", verifierTime: "0m 54s", eventLogMb: 0.96, note: "Verifier tests: 2/8 passed (6 failed)" },
  { slug: "cargo-flight-dispatch", passed: false, environment: "Blaxel", agentTime: "7m 14s", verifierTime: "0m 56s", eventLogMb: 0.21, note: "Verifier tests: 32/40 passed (8 failed)" },
  { slug: "coq-block-bound", passed: true, environment: "Blaxel", agentTime: "8m 48s", verifierTime: "1m 27s", eventLogMb: 0.14, note: "Passed" },
  { slug: "ctr-optimization", passed: true, environment: "Local Docker", agentTime: "4h 49m 14s", verifierTime: "0m 24s", eventLogMb: 1.09, note: "Passed" },
  { slug: "cumulative-layout-shift", passed: true, environment: "Local Docker", agentTime: "2h 26m 07s", verifierTime: "4m 57s", eventLogMb: 1.61, note: "Passed" },
  { slug: "data-anonymization", passed: false, environment: "Blaxel", agentTime: "44m 52s", verifierTime: "5m 55s", eventLogMb: 0.79, note: "Verifier tests: 6/8 passed (2 failed)" },
  { slug: "distributed-dedup", passed: true, environment: "Blaxel + Local Docker verifier", agentTime: "2h 03m 01s", verifierTime: "13m 56s", eventLogMb: 0.90, note: "Passed (regraded on local Docker)" },
  { slug: "embedding-drift-monitor", passed: true, environment: "Blaxel", agentTime: "12m 23s", verifierTime: "1m 06s", eventLogMb: 0.32, note: "Passed" },
  { slug: "fin-saccr-rwa", passed: true, environment: "Blaxel", agentTime: "11m 14s", verifierTime: "0m 50s", eventLogMb: 0.24, note: "Passed" },
  { slug: "foodstuff-beta-activity", passed: false, environment: "Blaxel", agentTime: "15m 43s", verifierTime: "0m 50s", eventLogMb: 0.27, note: "Verifier tests: 11/13 passed (2 failed)" },
  { slug: "formal-crypto", passed: false, environment: "Local Docker", agentTime: "0m 25s", verifierTime: "5m 34s", eventLogMb: 0.05, note: "Upstream Anthropic safety check interrupted response" },
  { slug: "freecad-impeller", passed: false, environment: "Blaxel", agentTime: "5m 58s", verifierTime: "1m 39s", eventLogMb: 0.17, note: "Verifier tests: 1/2 passed (1 failed)" },
  { slug: "freecad-platform-drawing", passed: true, environment: "Blaxel", agentTime: "15m 17s", verifierTime: "1m 29s", eventLogMb: 0.89, note: "Passed" },
  { slug: "freecad-spring-clip", passed: true, environment: "Blaxel", agentTime: "10m 34s", verifierTime: "1m 34s", eventLogMb: 0.17, note: "Passed" },
  { slug: "freight-dispatch-shift", passed: false, environment: "Local Docker", agentTime: "33m 06s", verifierTime: "0m 28s", eventLogMb: 0.80, note: "Verifier tests: 5/9 passed (4 failed)" },
  { slug: "glycan-ms2-elucidation", passed: false, environment: "Blaxel", agentTime: "5m 28s", verifierTime: "0m 54s", eventLogMb: 0.15, note: "Verifier tests: 11/12 passed (1 failed)" },
  { slug: "gsea-proteomics", passed: true, environment: "Blaxel", agentTime: "7m 56s", verifierTime: "0m 08s", eventLogMb: 0.26, note: "Passed" },
  { slug: "heat-pump-warranty", passed: true, environment: "Local Docker", agentTime: "14m 24s", verifierTime: "0m 20s", eventLogMb: 0.56, note: "Passed" },
  { slug: "hof-topology-interpenetration", passed: true, environment: "Blaxel", agentTime: "11m 14s", verifierTime: "0m 50s", eventLogMb: 0.33, note: "Passed" },
  { slug: "html-js-filter", passed: true, environment: "Blaxel", agentTime: "31m 27s", verifierTime: "4m 12s", eventLogMb: 0.56, note: "Passed" },
  { slug: "interleaved-vigenere", passed: true, environment: "Blaxel", agentTime: "21m 50s", verifierTime: "1m 09s", eventLogMb: 0.55, note: "Passed" },
  { slug: "intrastat-meldung", passed: true, environment: "Local Docker", agentTime: "7m 56s", verifierTime: "0m 21s", eventLogMb: 0.76, note: "Passed" },
  { slug: "ks-solver-cpp", passed: true, environment: "Blaxel", agentTime: "54m 20s", verifierTime: "0m 37s", eventLogMb: 0.85, note: "Passed" },
  { slug: "kv-live-surgery", passed: true, environment: "Local Docker", agentTime: "51m 35s", verifierTime: "0m 22s", eventLogMb: 0.99, note: "Passed" },
  { slug: "lake-temp-glm", passed: false, environment: "Blaxel", agentTime: "1h 34m 57s", verifierTime: "0m 15s", eventLogMb: 0.75, note: "Verifier tests: 0/1 passed (1 failed)" },
  { slug: "layout-config-recreation", passed: true, environment: "Blaxel", agentTime: "1h 39m 16s", verifierTime: "1m 46s", eventLogMb: 1.99, note: "Passed" },
  { slug: "layout-config-recreation2", passed: true, environment: "Blaxel", agentTime: "16m 58s", verifierTime: "0m 58s", eventLogMb: 0.59, note: "Passed" },
  { slug: "legacy-utility-triage", passed: true, environment: "Local Docker", agentTime: "44m 31s", verifierTime: "0m 20s", eventLogMb: 0.84, note: "Passed" },
  { slug: "live-database-cutover", passed: false, environment: "Local Docker", agentTime: "1h 19m 04s", verifierTime: "0m 48s", eventLogMb: 1.28, note: "Verifier tests: 17/18 passed (1 failed)" },
  { slug: "medical-claims-processing", passed: false, environment: "Local Docker", agentTime: "18m 07s", verifierTime: "0m 22s", eventLogMb: 0.80, note: "Verifier tests: 24/27 passed (3 failed)" },
  { slug: "mp-checkpoint-consolidation", passed: true, environment: "Blaxel", agentTime: "11m 39s", verifierTime: "1m 11s", eventLogMb: 0.42, note: "Passed" },
  { slug: "music-harmony", passed: false, environment: "Blaxel", agentTime: "28m 39s", verifierTime: "0m 53s", eventLogMb: 0.63, note: "Verifier tests: 11/13 passed (2 failed)" },
  { slug: "mvcc-lsm-compaction", passed: true, environment: "Blaxel", agentTime: "4m 24s", verifierTime: "4m 29s", eventLogMb: 0.14, note: "Passed" },
  { slug: "nextjs-performance", passed: true, environment: "Local Docker", agentTime: "38m 58s", verifierTime: "1m 11s", eventLogMb: 0.67, note: "Passed (graded valid after exit)" },
  { slug: "ontology-kg-querying", passed: false, environment: "Blaxel", agentTime: "26m 43s", verifierTime: "1m 02s", eventLogMb: 0.75, note: "Verifier tests: 11/13 passed (2 failed)" },
  { slug: "payments-pipeline-fix", passed: true, environment: "Local Docker", agentTime: "52m 46s", verifierTime: "1m 25s", eventLogMb: 1.01, note: "Passed" },
  { slug: "photonic-waveguide-routing", passed: true, environment: "Blaxel", agentTime: "55m 29s", verifierTime: "1m 12s", eventLogMb: 0.52, note: "Passed" },
  { slug: "pretrain-shard-corruption", passed: true, environment: "Blaxel", agentTime: "22m 30s", verifierTime: "1m 12s", eventLogMb: 0.44, note: "Passed" },
  { slug: "production-planning", passed: false, environment: "Blaxel", agentTime: "21m 53s", verifierTime: "0m 55s", eventLogMb: 0.41, note: "Verifier tests: 18/20 passed (2 failed)" },
  { slug: "protein-autointerp-disulfide", passed: false, environment: "Blaxel", agentTime: "2m 23s", verifierTime: "0m 51s", eventLogMb: 0.07, note: "Verifier tests: 1/2 passed (1 failed)" },
  { slug: "react-lead-form", passed: false, environment: "Blaxel", agentTime: "18m 45s", verifierTime: "1m 31s", eventLogMb: 0.44, note: "Verifier tests: 162/167 passed (5 failed)" },
  { slug: "retro-console-soc", passed: true, environment: "Blaxel", agentTime: "43m 21s", verifierTime: "1m 48s", eventLogMb: 0.77, note: "Passed (graded valid after exit)" },
  { slug: "risk-scorer-replay", passed: true, environment: "Blaxel", agentTime: "11m 53s", verifierTime: "0m 59s", eventLogMb: 0.51, note: "Passed" },
  { slug: "roy-polymorph-cn", passed: true, environment: "Blaxel", agentTime: "1m 12s", verifierTime: "0m 54s", eventLogMb: 0.07, note: "Passed" },
  { slug: "rs-archive-clone", passed: true, environment: "Blaxel", agentTime: "1h 27m 36s", verifierTime: "1m 08s", eventLogMb: 1.64, note: "Passed" },
  { slug: "satb-audio-transcription", passed: true, environment: "Blaxel", agentTime: "16m 17s", verifierTime: "0m 51s", eventLogMb: 0.42, note: "Passed" },
  { slug: "session-window-debug", passed: false, environment: "Blaxel", agentTime: "12m 25s", verifierTime: "0m 53s", eventLogMb: 0.23, note: "Verifier tests: 8/9 passed (1 failed)" },
  { slug: "sglang-qwen-burst", passed: false, environment: "Blaxel", agentTime: "46m 22s", verifierTime: "1m 22s", eventLogMb: 2.06, note: "Verifier tests: 1/13 passed (12 failed)" },
  { slug: "shadow-relay", passed: true, environment: "Blaxel", agentTime: "3m 12s", verifierTime: "0m 51s", eventLogMb: 0.17, note: "Passed" },
  { slug: "sound-change-cascade", passed: true, environment: "Blaxel", agentTime: "25m 25s", verifierTime: "0m 52s", eventLogMb: 0.32, note: "Passed" },
  { slug: "takens-embedding-lean", passed: true, environment: "Local Docker", agentTime: "45m 38s", verifierTime: "3m 36s", eventLogMb: 0.75, note: "Passed" },
  { slug: "telecom-entity-resolution", passed: true, environment: "Blaxel", agentTime: "45m 03s", verifierTime: "0m 58s", eventLogMb: 1.52, note: "Passed" },
  { slug: "uefi-bootkit", passed: true, environment: "Blaxel", agentTime: "26m 52s", verifierTime: "1m 45s", eventLogMb: 0.71, note: "Passed" },
  { slug: "vba-userform-port", passed: true, environment: "Blaxel", agentTime: "32m 21s", verifierTime: "1m 34s", eventLogMb: 0.93, note: "Passed" },
  { slug: "vf2-speedup-networkx", passed: false, environment: "Blaxel", agentTime: "1h 27m 47s", verifierTime: "0m 43s", eventLogMb: 1.37, note: "Verifier tests: 59/60 passed (1 failed)" },
  { slug: "vllm-deepseek-streaming", passed: false, environment: "Blaxel", agentTime: "24m 03s", verifierTime: "0m 26s", eventLogMb: 1.05, note: "Verifier tests: 3/7 passed (4 failed)" },
  { slug: "vpp-loss-divergence", passed: true, environment: "Blaxel", agentTime: "26m 18s", verifierTime: "2m 18s", eventLogMb: 1.10, note: "Passed" },
  { slug: "wal-recovery-ordering", passed: false, environment: "Blaxel", agentTime: "14m 08s", verifierTime: "0m 57s", eventLogMb: 0.29, note: "Verifier tests: 95/97 passed (2 failed)" },
  { slug: "wdm-design", passed: true, environment: "Blaxel (source-built)", agentTime: "4h 44m 06s", verifierTime: "0m 58s", eventLogMb: 0.93, note: "Passed" },
];

export const TERMINAL_BENCH_OG_HIGHLIGHTS = [
  { label: "Overall standing", value: "#3", note: "65.1% (41 of 63 tasks) on Terminal-Bench 4.1" },
  { label: "Excl. 1 safety block", value: "66.1%", note: "41 of 62 tasks completed without refusal" },
  { label: "Docker Compose slice", value: "72.7%", note: "8 of 11 multi-container service tasks" },
  { label: "O(N) event footprint", value: "44.1 MB", note: "0.05–2.06 MB per trial across all 63 tasks" },
] as const;

export const terminalBenchImageAlt =
  "Roder CLI on Terminal-Bench 4.1 (claude-code/claude-opus-5-5 xhigh, roder 0.4.39): #3 overall at 65.1% (41 of 63 tasks passed, 66.1% excluding 1 upstream safety block), compared against Copilot Fusion (71.2%), Opus 5.5 / Fable 5.2 (65.8%), Gemini 4 Carbon (64.5%), GPT-6.2 Astra (62.1%), and Codex CLI on GPT-6.2 Sol (61.5%).";
