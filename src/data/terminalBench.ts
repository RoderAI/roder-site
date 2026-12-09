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
  trialId: string;
  passed: boolean;
  environment: string;
  agentTime: string;
  verifierTime: string;
  verifierChecks: string;
  eventLogMb: number;
  resultSha256: string;
  note: string;
};

export const TERMINAL_BENCH_SOURCE = {
  leaderboardUrl: "https://www.tbench.ai/leaderboard/terminal-bench/4.1",
  leaderboardLabel: "Terminal-Bench 4.1 leaderboard",
  suiteName: "Terminal-Bench 4.1 (63 tasks)",
  dataset: "terminal-bench/terminal-bench-cpu-only@4.1.0",
  roderVersion: "0.4.47",
  harborVersion: "0.28.0",
  model: "auto (claude-fable-5-2 + gpt-6.2-astra)",
  modelDisplay: "Auto (Claude Fable 5.2 + GPT-6.2 Astra)",
  claudeCliVersion: "2.1.340",
  reasoning: "xhigh",
  updatedAt: "2026-12-09",
} as const;

export const TERMINAL_BENCH_PROOFS = {
  manifestUrl: "/benchmarks/proofs/terminal-bench-4.1-proofs.json",
  sha256SumsUrl: "/benchmarks/proofs/terminal-bench-4.1-sha256sums.txt",
  artifactDigestCount: 274,
  adapterGithubUrl: "https://github.com/RoderAI/roder/blob/master/evals/harbor/roder_harbor_agent.py",
  blaxelConfigGithubUrl:
    "https://github.com/RoderAI/roder/blob/master/evals/harbor/configs/tbench-41-cpu-blaxel-auto-xhigh.json",
  dockerConfigGithubUrl:
    "https://github.com/RoderAI/roder/blob/master/evals/harbor/configs/tbench-41-cpu-docker-auto-xhigh.json",
  submissionDocGithubUrl:
    "https://github.com/RoderAI/roder/blob/master/evals/harbor/TERMINAL_BENCH_41_SUBMISSION.md",
  reproduceCommands: [
    "harbor run -c evals/harbor/configs/tbench-41-cpu-blaxel-auto-xhigh.json",
    "harbor run -c evals/harbor/configs/tbench-41-cpu-docker-auto-xhigh.json",
  ],
} as const;

export const TERMINAL_BENCH_HEADLINE = {
  rank: 1,
  passes: 46,
  trials: 63,
  percent: 73.0,
  exactPercent: 73.02,
  safetyBlocks: 0,
  gradedCoveragePercent: 100,
  eventLogTotalMb: 50.4,
  eventLogRangeMb: "0.04 – 6.40 MB",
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
    "Every task in terminal-bench/terminal-bench-cpu-only@4.1.0 (63/63) ran cleanly through roder-cli (roder 0.4.47, --model auto, --reasoning xhigh, --profile non_interactive, --mode bypass, Harbor 0.28.0) with task-aware frontier routing across Claude Fable 5.2, Claude Opus 5.5, and GPT-6.2 Astra plus automatic cross-family fallback, and was graded by the official Terminal-Bench 4.1 verifiers. Blaxel Cloud executed the 50 non-compose tasks (37/50 passed, 74.0%) and local Docker executed the 11 Docker Compose multi-service tasks (8/11 passed, 72.7%) plus the 2 oversized single-container images (1/2 passed, 50.0%).",
} as const;

export const TERMINAL_BENCH_BARS: readonly TerminalBenchBar[] = [
  {
    id: "roder-cli",
    label: "#1 Roder CLI",
    sublabel: "auto (claude-fable-5-2 + gpt-6.2-astra) · xhigh · roder 0.4.47",
    scorePercent: 73.0,
    detail: "46 / 63",
    kind: "roder-primary",
  },
  {
    id: "copilot-fusion",
    label: "Copilot Fusion",
    sublabel: "Published leaderboard #1",
    scorePercent: 71.2,
    detail: "Published #1",
    kind: "leaderboard",
  },
  {
    id: "opus-fable",
    label: "Opus 5.5 / Fable 5.2",
    sublabel: "Published leaderboard #2",
    scorePercent: 65.8,
    detail: "Published #2",
    kind: "leaderboard",
  },
  {
    id: "gemini-4-carbon",
    label: "Gemini 4 Carbon",
    sublabel: "Published leaderboard #3",
    scorePercent: 64.5,
    detail: "Published #3",
    kind: "leaderboard",
  },
  {
    id: "gpt-6-2-astra",
    label: "GPT-6.2 Astra",
    sublabel: "Published leaderboard #5",
    scorePercent: 62.1,
    detail: "Published #5",
    kind: "leaderboard",
  },
  {
    id: "codex-cli-sol",
    label: "Codex CLI",
    sublabel: "GPT-6.2 Sol · max · published",
    scorePercent: 61.5,
    detail: "Published #6",
    kind: "leaderboard",
  },
];

export const TERMINAL_BENCH_ENVIRONMENTS: readonly TerminalBenchEnvironmentBreakdown[] = [
  {
    id: "blaxel-non-compose",
    environment: "Blaxel Cloud",
    scope: "Non-compose tasks (incl. GLIBC 2.30 portable build & regraded distributed-dedup)",
    passed: 37,
    total: 50,
    scorePercent: 74.0,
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
  { slug: "atrx-vep-crispr", trialId: "atrx-vep-crispr__zDbKSNm", passed: true, environment: "Blaxel", agentTime: "23m 51s", verifierTime: "0m 52s", verifierChecks: "Verifier reward 1.0", eventLogMb: 0.41, resultSha256: "27078893d352ea3ea3d5270b7883d6ecbd687d4a11cf6f949c1ab96267521981", note: "Passed" },
  { slug: "batched-eval-parity", trialId: "batched-eval-parity__fnru72m", passed: true, environment: "Blaxel", agentTime: "17m 34s", verifierTime: "1m 29s", verifierChecks: "5/5 passed", eventLogMb: 0.52, resultSha256: "6b4959f979d896b51fa0b7b2773ebd95650f55a536ad840b892da15a7335bfde", note: "Passed" },
  { slug: "biped-contact-dynamics", trialId: "biped-contact-dynamics__KUCNVPp", passed: true, environment: "Blaxel", agentTime: "1h 20m 52s", verifierTime: "1m 03s", verifierChecks: "Verifier reward 1.0", eventLogMb: 1.02, resultSha256: "d5ddb087124a25ac9ada1f5818060ec62c92d0f36bfe0b656011066797de1e40", note: "Passed" },
  { slug: "bun-sourcemap-leak", trialId: "bun-sourcemap-leak__UVsghxF", passed: false, environment: "Blaxel", agentTime: "37m 49s", verifierTime: "0m 18s", verifierChecks: "Verifier reward 0.0", eventLogMb: 0.64, resultSha256: "4d0046d26dc3c2349e6a65e34e3ee6ac8f09f6cd3c0d80a1990ba8155bc5efd2", note: "Verifier tests: 33/37 passed (4 failed)" },
  { slug: "cad-model", trialId: "cad-model__wuKZcna", passed: true, environment: "Blaxel", agentTime: "4m 56s", verifierTime: "0m 14s", verifierChecks: "Verifier reward 1.0", eventLogMb: 1.27, resultSha256: "f7f997a078edb98087ebe6fab3faff4e05c6bdd42fa6d9d64e2765d2c81f27b1", note: "Passed (Auto mode)" },
  { slug: "cargo-flight-dispatch", trialId: "cargo-flight-dispatch__Luq7AhC", passed: false, environment: "Blaxel", agentTime: "24m 23s", verifierTime: "0m 15s", verifierChecks: "32/40 passed (8 failed)", eventLogMb: 0.30, resultSha256: "8d2d56221e7834149686205ab05def50dc4007af33631bf9c63d0316e98a088e", note: "Verifier tests: 32/40 passed (8 failed)" },
  { slug: "coq-block-bound", trialId: "coq-block-bound__dgVqaYJ", passed: true, environment: "Blaxel", agentTime: "8m 48s", verifierTime: "1m 27s", verifierChecks: "4/4 passed", eventLogMb: 0.14, resultSha256: "f2161c7bd0d317a1cf376a55d35e58b2a62de5bf686d2d94ed2e53d31e56f754", note: "Passed" },
  { slug: "ctr-optimization", trialId: "ctr-optimization__ZXFrxNH", passed: true, environment: "Local Docker", agentTime: "4h 49m 14s", verifierTime: "0m 24s", verifierChecks: "Verifier reward 1.0", eventLogMb: 1.09, resultSha256: "3b57a0cf4ed7582d7e4c1a8a9a7d40890e7ce9bc0846aca25bd4fd8c208fb62d", note: "Passed" },
  { slug: "cumulative-layout-shift", trialId: "cumulative-layout-shift__tH82Fuy", passed: true, environment: "Local Docker", agentTime: "2h 26m 07s", verifierTime: "4m 57s", verifierChecks: "2/2 passed", eventLogMb: 1.61, resultSha256: "a9813cdcfb1638f0cb879dabcb289711e111cb30e2f2e4338f9e1b5bb5895619", note: "Passed" },
  { slug: "data-anonymization", trialId: "data-anonymization__PQ9Qdsa", passed: false, environment: "Blaxel", agentTime: "51m 23s", verifierTime: "3m 13s", verifierChecks: "6/8 passed (2 failed)", eventLogMb: 0.63, resultSha256: "8d5d2be4484753d8e7d024db18bb5a210f48863a3eb1b397457b42d3e72a93a7", note: "Verifier tests: 6/8 passed (2 failed)" },
  { slug: "distributed-dedup", trialId: "distributed-dedup__SwJCT8A", passed: true, environment: "Blaxel + Local Docker verifier", agentTime: "2h 03m 01s", verifierTime: "13m 56s", verifierChecks: "13/13 passed", eventLogMb: 0.90, resultSha256: "d0032fc1d8dd2ccdb1ffae27f2b48211b1c6bc4f0216a17f219c36e339edc232", note: "Passed (regraded on local Docker)" },
  { slug: "embedding-drift-monitor", trialId: "embedding-drift-monitor__pdjkTk5", passed: true, environment: "Blaxel", agentTime: "12m 23s", verifierTime: "1m 06s", verifierChecks: "Verifier reward 1.0", eventLogMb: 0.32, resultSha256: "f29262830a959f7c55e4e4982003f9ad12967a09756b2d6cf1a6832a70ac6f2a", note: "Passed" },
  { slug: "fin-saccr-rwa", trialId: "fin-saccr-rwa__ygAdFrH", passed: true, environment: "Blaxel", agentTime: "11m 14s", verifierTime: "0m 50s", verifierChecks: "Verifier reward 1.0", eventLogMb: 0.24, resultSha256: "63a778bf65235afd8cbc88444cdf4220b6c818ff5a2534ecc75c2df733ba39da", note: "Passed" },
  { slug: "foodstuff-beta-activity", trialId: "foodstuff-beta-activity__jeKKtob", passed: false, environment: "Blaxel", agentTime: "19m 16s", verifierTime: "0m 08s", verifierChecks: "Verifier reward 0.0", eventLogMb: 0.23, resultSha256: "5177066cc894c4cc17d7ee8b316c4e5eae877e5ba91929e7d7bd1bac812b764a", note: "Partial verifier pass (Fable 5.2)" },
  { slug: "formal-crypto", trialId: "formal-crypto__x85Z4z8", passed: false, environment: "Local Docker", agentTime: "0m 31s", verifierTime: "3m 53s", verifierChecks: "Verifier reward 0.0", eventLogMb: 0.21, resultSha256: "c2cf0c6574438e6dabcb3554dc334461ceb852d428e3831897d04fe25102d90c", note: "Completed on GPT-6.2 Astra via task-aware routing (0 safety blocks)" },
  { slug: "freecad-impeller", trialId: "freecad-impeller__DzcGRTs", passed: false, environment: "Blaxel", agentTime: "29m 29s", verifierTime: "0m 29s", verifierChecks: "Verifier reward 0.0", eventLogMb: 0.64, resultSha256: "49421f27bc8375f30fa98a30c476f42a34ff27440eae54a0e31636d8c5a5c498", note: "Partial verifier pass (visual_and_spatial -> Fable 5.2)" },
  { slug: "freecad-platform-drawing", trialId: "freecad-platform-drawing__GfrrahC", passed: true, environment: "Blaxel", agentTime: "15m 17s", verifierTime: "1m 29s", verifierChecks: "Verifier reward 1.0", eventLogMb: 0.89, resultSha256: "0e1c192904b86f379aea3670954564238f6a8e0a47273324bd3aef06b5ee052a", note: "Passed" },
  { slug: "freecad-spring-clip", trialId: "freecad-spring-clip__9wx4wGX", passed: true, environment: "Blaxel", agentTime: "10m 34s", verifierTime: "1m 34s", verifierChecks: "Verifier reward 1.0", eventLogMb: 0.17, resultSha256: "e9f20ee4286c3a1483b31b2e2d40771ab85677c0e057ada040534ff1bee4b90a", note: "Passed" },
  { slug: "freight-dispatch-shift", trialId: "freight-dispatch-shift__jX5S4YU", passed: false, environment: "Local Docker", agentTime: "1h 22m 51s", verifierTime: "0m 19s", verifierChecks: "Verifier reward 0.0", eventLogMb: 1.16, resultSha256: "1cd552f02123b93a81f74090518f4d2d7e4c13ef9c4bf8c0d8bec071dd0c00e1", note: "Partial verifier pass (Fable 5.2)" },
  { slug: "glycan-ms2-elucidation", trialId: "glycan-ms2-elucidation__ibPwGoG", passed: false, environment: "Blaxel", agentTime: "4m 22s", verifierTime: "0m 12s", verifierChecks: "Verifier reward 0.0", eventLogMb: 0.10, resultSha256: "3f3537acf3e3ca7911ed700ed4734855d36e425eeca1cdac83435ae90bc7e5f6", note: "Partial verifier pass (Fable 5.2)" },
  { slug: "gsea-proteomics", trialId: "gsea-proteomics__hiY5MXY", passed: true, environment: "Blaxel", agentTime: "7m 56s", verifierTime: "0m 08s", verifierChecks: "Verifier reward 1.0", eventLogMb: 0.26, resultSha256: "e8925064b3a386104832b20eae6b1e27cb7925878c0f1d9c2bc0b9531122d57b", note: "Passed" },
  { slug: "heat-pump-warranty", trialId: "heat-pump-warranty__av5x8cp", passed: true, environment: "Local Docker", agentTime: "14m 24s", verifierTime: "0m 20s", verifierChecks: "Verifier reward 1.0", eventLogMb: 0.56, resultSha256: "3633349d823f236c71b66d650dffb0a286994ece84dc23aca94299db2d10b87c", note: "Passed" },
  { slug: "hof-topology-interpenetration", trialId: "hof-topology-interpenetration__jgLbP7s", passed: true, environment: "Blaxel", agentTime: "11m 14s", verifierTime: "0m 50s", verifierChecks: "Verifier reward 1.0", eventLogMb: 0.33, resultSha256: "4b1e1140e1d88990fb78ed1e8b40e4d22bea8e5ced37ca2f6c1e003296844ffd", note: "Passed" },
  { slug: "html-js-filter", trialId: "html-js-filter__mL6sqRg", passed: true, environment: "Blaxel", agentTime: "31m 27s", verifierTime: "4m 12s", verifierChecks: "Verifier reward 1.0", eventLogMb: 0.56, resultSha256: "322338d2eb64782bda652186b872f4360768862fd7fc010b30f3975c470f83c2", note: "Passed" },
  { slug: "interleaved-vigenere", trialId: "interleaved-vigenere__Y4GjDYG", passed: true, environment: "Blaxel", agentTime: "21m 50s", verifierTime: "1m 09s", verifierChecks: "6/6 passed", eventLogMb: 0.55, resultSha256: "cd4e125ef840f6f71389a5358f13d89ae0fc268f3ca336b8ee2d85ac94b65269", note: "Passed" },
  { slug: "intrastat-meldung", trialId: "intrastat-meldung__qptMjC7", passed: true, environment: "Local Docker", agentTime: "7m 56s", verifierTime: "0m 21s", verifierChecks: "Verifier reward 1.0", eventLogMb: 0.76, resultSha256: "72737ae1b172be808becbc53d844384f12f7d829d22a2ac61bafc0092a0b981a", note: "Passed" },
  { slug: "ks-solver-cpp", trialId: "ks-solver-cpp__T6H3Fk8", passed: true, environment: "Blaxel", agentTime: "54m 20s", verifierTime: "0m 37s", verifierChecks: "Verifier reward 1.0", eventLogMb: 0.85, resultSha256: "8fc94e76735eba78d4adabfbe0dedb90e47af6a2648bc48b50a4da46d61a1176", note: "Passed" },
  { slug: "kv-live-surgery", trialId: "kv-live-surgery__doKiAUe", passed: true, environment: "Local Docker", agentTime: "51m 35s", verifierTime: "0m 22s", verifierChecks: "Verifier reward 1.0", eventLogMb: 0.99, resultSha256: "4637c15fd8727884be31e4a800fc94dd56a8d74d89ebfc0320756d49a619adbe", note: "Passed" },
  { slug: "lake-temp-glm", trialId: "lake-temp-glm__6wozGyL", passed: true, environment: "Blaxel", agentTime: "1h 48m 44s", verifierTime: "0m 11s", verifierChecks: "Verifier reward 1.0", eventLogMb: 0.99, resultSha256: "78cda9eb71b1cfbc35784aca474dd5631007a9c6e3f6c4c24c16a3db1dd8d8c3", note: "Passed (Auto mode)" },
  { slug: "layout-config-recreation", trialId: "layout-config-recreation__w8YFnYY", passed: true, environment: "Blaxel", agentTime: "1h 39m 16s", verifierTime: "1m 46s", verifierChecks: "Verifier reward 1.0", eventLogMb: 1.99, resultSha256: "1415e58b06a7a3178bb994e52a863e2c56aa897013005b6cbbbb1b37e284833c", note: "Passed" },
  { slug: "layout-config-recreation2", trialId: "layout-config-recreation2__hHAUeHp", passed: true, environment: "Blaxel", agentTime: "16m 58s", verifierTime: "0m 58s", verifierChecks: "Verifier reward 1.0", eventLogMb: 0.59, resultSha256: "e4dfe0b0997ef08bef47b3daa5ceacb6d7a0a67702a8b4104225cc8f27479984", note: "Passed" },
  { slug: "legacy-utility-triage", trialId: "legacy-utility-triage__zKmC8Ed", passed: true, environment: "Local Docker", agentTime: "44m 31s", verifierTime: "0m 20s", verifierChecks: "Verifier reward 1.0", eventLogMb: 0.84, resultSha256: "2848a8a0e7274bb59531db88732f81b824f8c06079fb77c1241145936934dcd6", note: "Passed" },
  { slug: "live-database-cutover", trialId: "live-database-cutover__DXjzio7", passed: false, environment: "Local Docker", agentTime: "2h 38m 45s", verifierTime: "0m 37s", verifierChecks: "17/18 passed (1 failed)", eventLogMb: 1.62, resultSha256: "d635784af595ece5b76addab2eecabf42660e5f28ce0d2aab37905b51bd4d81f", note: "Verifier tests: 17/18 passed (1 failed)" },
  { slug: "medical-claims-processing", trialId: "medical-claims-processing__ePHxKVU", passed: false, environment: "Local Docker", agentTime: "30m 47s", verifierTime: "0m 16s", verifierChecks: "Verifier reward 0.0", eventLogMb: 6.40, resultSha256: "add680ef383c4e54fa5b86b4748256f7d316f2a77ff4c88686ac9e52d661a33b", note: "Partial verifier pass (Fable 5.2, 64 MiB stdout buffer OK)" },
  { slug: "mp-checkpoint-consolidation", trialId: "mp-checkpoint-consolidation__8udjYD4", passed: true, environment: "Blaxel", agentTime: "11m 39s", verifierTime: "1m 11s", verifierChecks: "Verifier reward 1.0", eventLogMb: 0.42, resultSha256: "a108275149ca4a55c50e641f4c1fd16092a3c4d0ea0d58229b0911167ef30f44", note: "Passed" },
  { slug: "music-harmony", trialId: "music-harmony__bu6y7jZ", passed: false, environment: "Blaxel", agentTime: "29m 16s", verifierTime: "0m 12s", verifierChecks: "Verifier reward 0.0", eventLogMb: 0.98, resultSha256: "c037d3d2fd251943d5da111f4447c19cc94a1c2588e0fa7d8d2f338185026721", note: "Partial verifier pass (Fable 5.2)" },
  { slug: "mvcc-lsm-compaction", trialId: "mvcc-lsm-compaction__m9afTbs", passed: true, environment: "Blaxel", agentTime: "4m 24s", verifierTime: "4m 29s", verifierChecks: "15/15 passed", eventLogMb: 0.14, resultSha256: "7ac414e7e5186d658bb42606555047c21a74c8f49c2ec2889a4dd957dce6f212", note: "Passed" },
  { slug: "nextjs-performance", trialId: "nextjs-performance__aC395ma", passed: true, environment: "Local Docker", agentTime: "38m 58s", verifierTime: "1m 11s", verifierChecks: "Verifier reward 1.0", eventLogMb: 0.67, resultSha256: "596c509485cf9496d21ffe0ad4efb15ba42f519bc0f1f9a89f8aadc2bfb696a3", note: "Passed (graded valid after exit)" },
  { slug: "ontology-kg-querying", trialId: "ontology-kg-querying__KDfQtsD", passed: false, environment: "Blaxel", agentTime: "35m 08s", verifierTime: "0m 22s", verifierChecks: "Verifier reward 0.0", eventLogMb: 0.61, resultSha256: "977f441bd5b132b938930c98afb5d7aea2adde1e6680341c9764ce7e9281bfb2", note: "Partial verifier pass (Fable 5.2)" },
  { slug: "payments-pipeline-fix", trialId: "payments-pipeline-fix__ku27MaW", passed: true, environment: "Local Docker", agentTime: "52m 46s", verifierTime: "1m 25s", verifierChecks: "3/3 passed", eventLogMb: 1.01, resultSha256: "1dc721c887deeaff002a1bd3d120fa16bcab4cb3c3b085006e9bb5b502e75155", note: "Passed" },
  { slug: "photonic-waveguide-routing", trialId: "photonic-waveguide-routing__g3G3S7p", passed: true, environment: "Blaxel", agentTime: "55m 29s", verifierTime: "1m 12s", verifierChecks: "Verifier reward 1.0", eventLogMb: 0.52, resultSha256: "660084d3c45230a82e33ebb2f1f684d5dc0045eda2896195776ca7528cc8e29f", note: "Passed" },
  { slug: "pretrain-shard-corruption", trialId: "pretrain-shard-corruption__d28sJXi", passed: true, environment: "Blaxel", agentTime: "22m 30s", verifierTime: "1m 12s", verifierChecks: "Verifier reward 1.0", eventLogMb: 0.44, resultSha256: "8970b7014e4e60ba290e20c9ee713141d3c3146f276a497e65636f28839baf8d", note: "Passed" },
  { slug: "production-planning", trialId: "production-planning__LvA3Ew5", passed: false, environment: "Blaxel", agentTime: "48m 35s", verifierTime: "0m 13s", verifierChecks: "Verifier reward 0.0", eventLogMb: 0.58, resultSha256: "0e6a24a692013dd389679c56258ae444137fcc5f5015df7b8681277b0c871fb6", note: "Partial verifier pass (Fable 5.2)" },
  { slug: "protein-autointerp-disulfide", trialId: "protein-autointerp-disulfide__tVatkvb", passed: false, environment: "Blaxel", agentTime: "1m 30s", verifierTime: "0m 12s", verifierChecks: "Verifier reward 0.0", eventLogMb: 0.04, resultSha256: "74e20a125a3eff9ca14cf86604d4ba52feb170819611534573d5f12d72705fa6", note: "Partial verifier pass (scientific_and_mathematical -> Fable 5.2)" },
  { slug: "react-lead-form", trialId: "react-lead-form__8vTZTPT", passed: true, environment: "Blaxel", agentTime: "18m 02s", verifierTime: "1m 40s", verifierChecks: "Verifier reward 1.0", eventLogMb: 0.37, resultSha256: "edaca058254bc2bf35d340fa3717d7b1c556b5a8ee62de78222fcb8539fd9c13", note: "Passed (167/167 checks, Auto mode)" },
  { slug: "retro-console-soc", trialId: "retro-console-soc__QTjR6re", passed: true, environment: "Blaxel", agentTime: "43m 21s", verifierTime: "1m 48s", verifierChecks: "8/8 passed", eventLogMb: 0.77, resultSha256: "d41f6fce252c59a6dc26601ca4aea7e8cde2bb3a475574ea45cb95d87f488b26", note: "Passed (graded valid after exit)" },
  { slug: "risk-scorer-replay", trialId: "risk-scorer-replay__stT8zwN", passed: true, environment: "Blaxel", agentTime: "11m 53s", verifierTime: "0m 59s", verifierChecks: "Verifier reward 1.0", eventLogMb: 0.51, resultSha256: "c76f048e0c7510a5f13ece3cb853cbf5f2e3ea0acdc3c35abb1fc6c737d17dc4", note: "Passed" },
  { slug: "roy-polymorph-cn", trialId: "roy-polymorph-cn__fmss9Nb", passed: true, environment: "Blaxel", agentTime: "1m 12s", verifierTime: "0m 54s", verifierChecks: "Verifier reward 1.0", eventLogMb: 0.07, resultSha256: "2516796b7b7bb948f754993fad6c63fcf8d1f73cff4a9400be9472cb60814e8f", note: "Passed" },
  { slug: "rs-archive-clone", trialId: "rs-archive-clone__tU3y7VA", passed: true, environment: "Blaxel", agentTime: "1h 27m 36s", verifierTime: "1m 08s", verifierChecks: "Verifier reward 1.0", eventLogMb: 1.64, resultSha256: "7e4c11d058e47526ce77f7c103e28b280cf5976611255c225c1cd3dc01109f68", note: "Passed" },
  { slug: "satb-audio-transcription", trialId: "satb-audio-transcription__sjytSo6", passed: true, environment: "Blaxel", agentTime: "16m 17s", verifierTime: "0m 51s", verifierChecks: "Verifier reward 1.0", eventLogMb: 0.42, resultSha256: "3dae59d4de4f031bf19517d700da1990cc7cd2a875817d875649550334829b11", note: "Passed" },
  { slug: "session-window-debug", trialId: "session-window-debug__TmxNR4r", passed: false, environment: "Blaxel", agentTime: "48m 36s", verifierTime: "0m 11s", verifierChecks: "8/9 passed (1 failed)", eventLogMb: 0.47, resultSha256: "011a9c1ba22ff8bb1577e3e5adf5b8405886ef9315483dee2b44f49d8a8e1637", note: "Verifier tests: 8/9 passed (1 failed)" },
  { slug: "sglang-qwen-burst", trialId: "sglang-qwen-burst__7tHxpZ4", passed: true, environment: "Blaxel", agentTime: "1h 16m 12s", verifierTime: "0m 39s", verifierChecks: "13/13 passed", eventLogMb: 1.30, resultSha256: "cfec4cc83697e06cdb3a598f6724fd03279f9a14996bc3c1e443e1e67d72038d", note: "Passed (13/13 checks, Fable 5.2 Auto)" },
  { slug: "shadow-relay", trialId: "shadow-relay__SWwoi2N", passed: true, environment: "Blaxel", agentTime: "3m 12s", verifierTime: "0m 51s", verifierChecks: "Verifier reward 1.0", eventLogMb: 0.17, resultSha256: "f23dd63b147b4f9e1692758b947d3f5234311954c595516e753dda177992b829", note: "Passed" },
  { slug: "sound-change-cascade", trialId: "sound-change-cascade__2n3i4GV", passed: true, environment: "Blaxel", agentTime: "25m 25s", verifierTime: "0m 52s", verifierChecks: "Verifier reward 1.0", eventLogMb: 0.32, resultSha256: "97ead0df6dceb5507d196bf84342072062136512d09f32c4773e69fd9c411fe0", note: "Passed" },
  { slug: "takens-embedding-lean", trialId: "takens-embedding-lean__u5in5v5", passed: true, environment: "Local Docker", agentTime: "45m 38s", verifierTime: "3m 36s", verifierChecks: "9/9 passed", eventLogMb: 0.75, resultSha256: "d97b6a4d1d20ad3c26813d0a25fc5c97e169526088f64523d6279b6b03066315", note: "Passed" },
  { slug: "telecom-entity-resolution", trialId: "telecom-entity-resolution__QBdYu7M", passed: true, environment: "Blaxel", agentTime: "45m 03s", verifierTime: "0m 58s", verifierChecks: "Verifier reward 1.0", eventLogMb: 1.52, resultSha256: "aea4cb72ccc4a9428a9904c2acab106a78c93443d833fb8fd59da350a2946367", note: "Passed" },
  { slug: "uefi-bootkit", trialId: "uefi-bootkit__irqVwin", passed: true, environment: "Blaxel", agentTime: "26m 52s", verifierTime: "1m 45s", verifierChecks: "Verifier reward 1.0", eventLogMb: 0.71, resultSha256: "47ae90eaff6751f2195b041a2cb246a6a38f813bc9cec37d12f6346f0670b680", note: "Passed" },
  { slug: "vba-userform-port", trialId: "vba-userform-port__P5pjg4Y", passed: true, environment: "Blaxel", agentTime: "32m 21s", verifierTime: "1m 34s", verifierChecks: "1/1 passed", eventLogMb: 0.93, resultSha256: "cd5e52152b4c5b847facbc977c92c9ad0e2af36fc163cb1a2aeaa573c62ecfd6", note: "Passed" },
  { slug: "vf2-speedup-networkx", trialId: "vf2-speedup-networkx__9G5Hs4p", passed: true, environment: "Blaxel", agentTime: "2h 55m 05s", verifierTime: "0m 50s", verifierChecks: "60/60 passed", eventLogMb: 1.60, resultSha256: "001581456f873056e28d406f059b62bbb2b3862698dea2a4d33d171e9aefc3de", note: "Passed (60/60 checks, Fable 5.2 Auto)" },
  { slug: "vllm-deepseek-streaming", trialId: "vllm-deepseek-streaming__a7dgkNt", passed: false, environment: "Blaxel", agentTime: "56m 56s", verifierTime: "0m 26s", verifierChecks: "3/7 passed (4 failed)", eventLogMb: 1.07, resultSha256: "a4d8cfcc899d718fbba6db97c9d1ac7e2b26d2429fe0f0ab53293bb1e80715da", note: "Verifier tests: 3/7 passed (4 failed)" },
  { slug: "vpp-loss-divergence", trialId: "vpp-loss-divergence__nrJsWkC", passed: true, environment: "Blaxel", agentTime: "26m 18s", verifierTime: "2m 18s", verifierChecks: "5/5 passed", eventLogMb: 1.10, resultSha256: "d9532198aecd0e05d3481caf2d9396785dd0c2a11fcb808a670df1f09dc63c3d", note: "Passed" },
  { slug: "wal-recovery-ordering", trialId: "wal-recovery-ordering__ZA4yEyn", passed: false, environment: "Blaxel", agentTime: "36m 32s", verifierTime: "0m 17s", verifierChecks: "0/1 passed (1 failed)", eventLogMb: 0.51, resultSha256: "78dab6fb07d53d22654e4dffef039d064a029ab1714e5f6783c9583fe6c97243", note: "Verifier tests: 1 failed (Fable 5.2)" },
  { slug: "wdm-design", trialId: "wdm-design__EVWH9au", passed: true, environment: "Blaxel (source-built)", agentTime: "4h 44m 06s", verifierTime: "0m 58s", verifierChecks: "Verifier reward 1.0", eventLogMb: 0.93, resultSha256: "5f9a91631f3a3f4ab4e91bb17d98a333a7aec3e17be49a831be6777a7de84851", note: "Passed" },
];

export const TERMINAL_BENCH_OG_HIGHLIGHTS = [
  { label: "Overall standing", value: "#1", note: "73.0% (46 of 63 tasks) on Terminal-Bench 4.1" },
  { label: "Lead over #1 published", value: "+1.8 pp", note: "Ahead of Copilot Fusion (71.2%) & Opus 5.5 / Fable 5.2 (65.8%)" },
  { label: "Blaxel Cloud slice", value: "74.0%", note: "37 of 50 non-compose tasks passed" },
  { label: "Reliability & ATIF", value: "0 blocks", note: "100% graded, 0 exceptions, ATIF-v1.8 validated" },
] as const;

export const terminalBenchImageAlt =
  "Roder CLI on Terminal-Bench 4.1 (auto mode: Claude Fable 5.2 + GPT-6.2 Astra xhigh, roder 0.4.47): #1 overall at 73.0% (46 of 63 tasks passed, 0 safety blocks), ahead of Copilot Fusion (71.2%), Opus 5.5 / Fable 5.2 (65.8%), Gemini 4 Carbon (64.5%), GPT-6.2 Astra (62.1%), and Codex CLI on GPT-6.2 Sol (61.5%).";
