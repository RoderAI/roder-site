---
title: "Roder CLI Places #1 on Terminal-Bench 4.1 (73.0%, 46/63)"
description: "Running task-aware Auto mode across Claude Fable 5.2 and GPT-6.2 Astra at xhigh reasoning, Roder CLI solved 46 of 63 tasks (73.0%) on Terminal-Bench 4.1 with 0 safety blocks, 100% graded coverage, ATIF-v1.8 trajectories, and verifiable SHA-256 trial proofs."
publishedAt: 2026-12-09
category: Engineering benchmark
tags: [Roder CLI, Terminal-Bench, Harbor, Auto routing, Rust, benchmarks]
benchmark: terminal-bench
---

Roder CLI (`roder 0.4.47`) solved 46 of 63 tasks (**73.0%**, exact **73.02%**) on `terminal-bench/terminal-bench-cpu-only@4.1.0` under Harbor 0.28.0 with zero exceptions and zero safety-block losses. Against the published [Terminal-Bench 4.1 leaderboard](https://www.tbench.ai/leaderboard/terminal-bench/4.1), that places Roder CLI **#1 overall** — +1.8 percentage points ahead of Copilot Fusion (71.2%) and +7.2 percentage points ahead of Opus 5.5 / Fable 5.2 (65.8%).

Every task in the 63-task CPU suite reached 100% graded coverage under the official Terminal-Bench 4.1 verifiers: 50 non-compose tasks ran on Blaxel Cloud (**37/50**, 74.0%), 11 multi-container Docker Compose service tasks ran on local Docker (**8/11**, 72.7%), and 2 oversized single-container images ran on local Docker (**1/2**, 50.0%). All trial IDs, pytest check summaries, and 274 SHA-256 artifact digests are published in the [63-trial JSON proof manifest](/benchmarks/proofs/terminal-bench-4.1-proofs.json) and [SHA-256 checksums](/benchmarks/proofs/terminal-bench-4.1-sha256sums.txt), and the full interactive breakdown lives on the [Terminal-Bench 4.1 benchmark page](/benchmarks/terminal-bench/).

## Task-domain Auto frontier routing

Harbor runs the standard portable Linux `roder` binary inside each task container with `roder exec --json --model auto --reasoning xhigh --profile non_interactive --mode bypass` — no benchmark-only prompt scaffold and no tool allowlist restrictions.

In `--model auto` mode, `roder-ext-inference-router` classifies each task across four general-purpose domains (`general_engineering`, `scientific_and_mathematical`, `visual_and_spatial`, and `cryptanalysis_and_low_level_security`) to select the highest-ranked authenticated frontier model up front (`claude-code/claude-fable-5-2` or `codex/gpt-6.2-astra`) while preserving automatic cross-family mid-turn fallback on refusals, safety interruptions, or expired provider auth.

Five previously failing tasks flipped to full `1.0` passes under Auto mode and Claude Fable 5.2:

- `cad-model`: **8/8** verifier checks passed (4m 56s)
- `react-lead-form`: **167/167** verifier checks passed (18m 02s)
- `lake-temp-glm`: **1/1** verifier check passed (1h 48m 44s)
- `sglang-qwen-burst`: **13/13** verifier checks passed on `claude-code/claude-fable-5-2` (1h 16m 12s)
- `vf2-speedup-networkx`: **60/60** verifier checks passed on `claude-code/claude-fable-5-2` (2h 55m 05s)

On `formal-crypto`, task-domain routing steered the run directly to `codex/gpt-6.2-astra` up front, completing cleanly with zero safety-classifier interruptions.

## Harness reliability fixes behind the score

Several runtime changes shipped in `roder 0.4.46`–`0.4.48` removed harness bottlenecks exposed during multi-hour runs:

- **64 MiB Claude Code CLI JSON stdout buffer.** Raising `ClaudeAgentOptions::max_buffer_size` in `roder-ext-claude-code` from the 1 MiB SDK default to 64 MiB eliminated mid-turn crashes on large file reads and structured tool payloads (`medical-claims-processing` ran 30m 47s and wrote 6.40 MB of events cleanly).
- **Single-hop provider exclusion on auth expiry.** When a provider returns 401 or an expired OAuth session mid-turn, `roder-core` marks the entire provider unavailable (`avoid_provider`) and fails over immediately to the next healthy provider rather than retrying sibling models on the same expired backend.
- **Unbounded succeeding tool rounds.** Removing the fixed 1,024-round ceiling lets long-horizon engineering tasks run as long as tool calls keep succeeding unless an explicit deadline or round cap is configured.
- **O(N) incremental JSONL delta streaming.** Emitting incremental `delta` payloads on `item.updated` events kept total event logs across all 63 tasks to **50.4 MB** (`0.04 – 6.40 MB` per trial) instead of quadratic multi-gigabyte logs.
- **Zero-config `Auto (Frontier)` in `roder app-server` and Desktop.** As of `roder 0.4.48` and Roder Desktop `v0.1.38+`, the same `Auto (Frontier)` (`local:auto`) routing option is exposed out of the box in Desktop's Unified Model Picker without editing `config.toml`.

## Proofs and one-command reproduction

Everything required to audit or reproduce this run is public:

- [63-trial JSON proof manifest](/benchmarks/proofs/terminal-bench-4.1-proofs.json) — exact Harbor trial IDs, timestamps, durations, routed models, pytest check summaries, and SHA-256 digests for `result.json`, `verifier/reward.txt`, `verifier/test-stdout.txt`, `agent/roder-run-summary.json`, and ATIF-v1.8 `agent/trajectory.json`.
- [SHA-256 checksums (.txt)](/benchmarks/proofs/terminal-bench-4.1-sha256sums.txt) — 274 artifact hashes across all 63 trials.
- [Harbor agent adapter (`evals/harbor/roder_harbor_agent.py`)](https://github.com/RoderAI/roder/blob/master/evals/harbor/roder_harbor_agent.py) and reproducible configs ([Blaxel](https://github.com/RoderAI/roder/blob/master/evals/harbor/configs/tbench-41-cpu-blaxel-auto-xhigh.json), [Local Docker](https://github.com/RoderAI/roder/blob/master/evals/harbor/configs/tbench-41-cpu-docker-auto-xhigh.json)) plus the [submission guide](https://github.com/RoderAI/roder/blob/master/evals/harbor/TERMINAL_BENCH_41_SUBMISSION.md).

```bash
harbor run -c evals/harbor/configs/tbench-41-cpu-blaxel-auto-xhigh.json
harbor run -c evals/harbor/configs/tbench-41-cpu-docker-auto-xhigh.json
```
