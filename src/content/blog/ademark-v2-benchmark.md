---
title: "Benchmarking Roder Desktop on ADEMark v2"
description: "Roder Desktop v0.1.36 placed #1 of 16 ADEs on raw measurements (7 firsts) and #1 after Bare-CLI normalization (6 firsts, 6 top-third, 0 middle or bottom third). Here are all 12 tests, the three fixes from our v0.1.34 baseline, and the full methodology."
publishedAt: 2026-12-07
category: Engineering benchmark
tags: [Roder Desktop, ADEMark, Claude Code, Rust, Electron, benchmarks]
benchmark: ademark-v2
---

Opening a 2,000-item thread in Roder Desktop v0.1.36 took 40 ms at the median, with 526 mounted DOM nodes and zero dropped frames over 33.3 ms while scrolling. Opening a new thread took 43 ms, typing while five agents streamed hit 36 ms at p95, and sending `"hi"` on live Claude Opus 5.5 used 8,225 tokens, down from 37,679 in v0.1.34 and 40,871 in Bare Claude Code CLI on the same machine.

We ran those numbers against [ADEMark v2](https://ademark.dev) ([source on GitHub](https://github.com/zqkra/ademark)), zakra's open benchmark of 15 agent development environments and a Bare CLI control across 12 speed, weight, and token tests using Claude Opus 5.5 at `effort: high`. Scored by ADEMark's medal rule alongside all 15 published ADEs, Roder Desktop v0.1.36 places #1 overall on raw measurements (seven first-place finishes, four top-third, one middle-third, and zero bottom-third) and #1 after scaling by our local Bare CLI baseline (six first-place finishes, six top-third, and zero middle- or bottom-third scores across all 12 tests). Average rank came out 1.83 on Speed and 2.50 on Weight and Tokens raw, and 2.33 on Speed and 1.83 on Weight and Tokens normalized.

## What our first v0.1.34 run caught, and what changed in v0.1.36

Our first full pass on Roder Desktop v0.1.34 (embedded `roder 0.4.36`) put Roder #2 raw and #3 normalized, while exposing three clear problems we fixed before re-measuring.

First, `B4` (repo rules) failed 0 of 6 runs in v0.1.34. ADEMark adds `End every final answer with the line ledger-ok.` to `AGENTS.md` and points `CLAUDE.md` at `@AGENTS.md`. In `crates/roder-ext-claude-code/src/provider.rs`, `ClaudeCodeEngine::stream_turn` fell back to `std::env::current_dir()` whenever `config.workspace` was unset, so in multi-workspace Desktop mode the spawned `claude` subprocess inherited `roder app-server`'s launch directory instead of the thread's repo. In `roder 0.4.38` ([PR #303](https://github.com/RoderAI/roder/pull/303)), we added `workspace: Option<PathBuf>` to `RuntimeHints`, populated it from `state.req.workspace` in `roder-core`, and preferred `request.runtime.workspace` when spawning `claude`. On re-measurement, `CLAUDE.md` loaded in 6 of 6 live requests (up from 0 of 6), with `ledger-ok` verified in 5 of 6 captured reply tails (3 of 3 on `B1` and 2 of 3 on `B3`, where run 2's final SSE tail captured empty).

Second, `B2` proxy captures on v0.1.34 showed 83 tool schemas totaling 81,724 characters sent eagerly on every prompt, including 62 `mcp__roder__*` tools and 20 `mcp__claude-in-chrome__*` tools. The cause was a single line in `crates/roder-ext-claude-code/src/options.rs`: passing `--tools ""` to hide built-in `Read`, `Bash`, and `Edit` also disabled Claude Code's built-in `ToolSearch`, preventing Claude Code from deferring MCP tool schemas. Switching to `--tools ToolSearch`, authorizing `ToolSearch` in `allowed_tools` and `can_use_tool`, and suppressing CLI-internal `ToolSearch` events in `provider/stream.rs` dropped the `body.tools` payload from 81,724 characters to 1,632 characters (-98.0%). In the same PR, we replaced Rust `Debug` transcript serialization (`{item:?}`) with plain text in `continuity.rs` and required prompt or workspace match evidence in `roder-context` before injecting `Likely entry points:`. On live Opus 5.5 (`effort: high`), `B1` ("hi") dropped from 37,679 tokens to 8,225 tokens (-78.2%), and `B3` (real prompt reading `src/paginate.ts` and `src/dates.ts`) dropped from 117,853 tokens to 36,779 tokens (-68.8%).

Third, `ps` snapshots during `A5` on v0.1.34 showed Desktop keeping three extra `roder app-server` sidecar processes (`codex`, `pi`, and `claude-code`) idling in RAM after startup catalog discovery, even when the user stayed on the native Roder backend. In `roder-desktop` v0.1.36 ([PR #92](https://github.com/RoderAI/roder-desktop/pull/92)), `AgentBackendsManager` now caches each probed backend's model list and parks the idle sidecar process, spawning it lazily if the user selects that backend or opens one of its threads.

| Metric | v0.1.34 (`roder 0.4.36`) | v0.1.36 (`roder 0.4.38`) | Change |
| --- | ---: | ---: | ---: |
| Cold start (`A1`) | 0.81 s | 0.70 s | -13.6% |
| New thread (`A3`) | 53 ms | 43 ms | -19.9% |
| First word (`A4`) | 599 ms | 431 ms | -28.1% |
| Typing lag p95 (`A8`) | 47 ms | 36 ms | -23.3% |
| At rest, 5 threads (`A5`) | 592 MB | 527 MB | -11.0% |
| Under load, 5 streams (`A7`) | 1,401 MB | 893 MB | -36.3% |
| Per thread, 5 to 20 (`A10`) | 6.5 MB | 2.0 MB | -69.5% |
| Hello tokens (`B1`) | 37.7K | 8.2K | -78.2% |
| Real prompt tokens (`B3`) | 117.9K | 36.8K | -68.8% |
| Repo rules in prompt (`B4`) | 0/6 | 6/6 | fixed |

## Memory at rest, under load, and across 20 threads

Roder Desktop puts the Electron shell in front of an embedded Rust `roder 0.4.38` `app-server` binary. Between turns, an idle thread does not keep a live `claude` CLI process sitting in memory. Across five seeded idle threads (`A5`), Roder Desktop v0.1.36 held 527.1 MB of proportional memory (`Pss + SwapPss`) in app processes and 0 MB in agent subprocesses (928.7 MB raw RSS). Five idle local Bare CLI sessions took 866.2 MB on the same host, and most Electron ADEs in ADEMark v2 sit between 1,286 MB and 2,397 MB.

Scaling from five seeded threads to twenty (`A10`) added 1.97 MB per thread, moving from 587.8 MB to 617.4 MB while agent memory stayed at 0 MB, placing #1 of 14 ADEs ahead of Diri (2.6 MB) and Zeron (3.8 MB). Under load with five concurrent streams running at 80 tokens per second (`A7`), p95 memory dropped to 892.8 MB (629.7 MB app plus 269.5 MB across five active `claude` processes), down 508 MB from v0.1.34 because each active `claude` child no longer builds and serializes 82 eager MCP schemas on every turn. Sixty seconds after quitting (`A9`), zero Roder or agent processes remained in memory.

## Thread switching, typing under load, and recovery

Cold start (`A1`) took 0.70 s at the median across six fresh launches (2.06 s after scaling by the Mac-to-Linux Bare CLI cold-start ratio), and relaunching with five persisted threads (`A2`) took 0.59 s (0.72 s normalized). Clicking `New agent in arena` (`A3`) opened a focused composer in 42.6 ms raw and 54 ms normalized, #1 of 12 ADEs.

First-word latency on `replay:hi` (`A4`) fell from 599 ms to 430.7 ms raw (355 ms normalized). Splitting the clock at the replay server shows 342 ms in spawning `claude` plus the local MCP handshake and 86 ms in Electron painting the first word once the stream begins. Keeping a warm `claude` worker per active workspace remains the clearest lever for cutting `A4` below 200 ms.

While five threads streamed simultaneously (`A8`), 60 jittered keystrokes in the composer measured 11.7 ms at p50, 36.0 ms at p95, and 42.5 ms at max with zero missed characters, taking #1 of 14 ADEs ahead of Paseo (45 ms) and Zeron (47 ms). Opening the 1,000-turn `long-2000` thread (`A11`) settled on `LONGTHREAD-END` in 40.1 ms at the median across five switches (83.2 ms on the first open, then 36.1 to 51.4 ms on repeats). Because Roder virtualizes the transcript with `@tanstack/react-virtual` and loads sparse history from the tail, the full 2,000-item thread mounted 526 DOM nodes and dropped zero frames during a 60 Hz scroll pass (max frame 20.6 ms).

Both Track C reliability checks passed. In `C3` (chat lock), the composer stayed editable during tool calls and streaming with 7.6 ms p95 latency across 10 keystrokes and zero locks over 2 seconds. In `C4` (agent killed), sending `kill -9` to the active `claude` child mid-stream returned the thread to idle in 205.5 ms, surfaced exit code -9 in the transcript, and answered a follow-up `replay:hi` on the same thread in 433.7 ms.

## Remaining token overhead

On live Opus 5.5 (`effort: high`), `B1` used 8,225 tokens at the median (6,919 main plus 1,306 side) compared with 40,871 on local Bare CLI (`claude 2.1.337`) and 19,504 on the next-lowest published ADE (Paseo). `B3` used 36,779 tokens at the median (27,258 / 36,779 / 60,201 across three runs, including 1,457 side tokens) compared with 130,107 on local Bare CLI and 67,047 on Paseo, leaving the git working tree clean on all three runs.

One obvious piece of token overhead still sits in the proxy logs: each new thread triggers one uncached Opus 5.5 JSON-schema side call for session titling worth 1,306 to 1,457 tokens. Moving that side call to Haiku or disabling it on single-word turns will trim `B1` down toward 7,000 tokens.

## Hardware, Linux memory accounting, and normalization

ADEMark v2's published table (`control-2026-12-03T22-39-59Z`) ran on an Apple M5 Pro cloud Mac on macOS 26 with `claude 2.1.308` inside Ghostty 1.4.0. Our re-measurement used a packaged Linux release build of Roder Desktop v0.1.36 (commit `44579d3`, Electron 45, embedded `roder 0.4.38`) and local `claude 2.1.337` on an AMD Ryzen 7 8745HS (16 threads, 27 GiB RAM, Linux 7.2.15), isolated with `--user-data-dir`, `XDG_CONFIG_HOME`, `RODER_DATA_DIR`, and `HOME` in throwaway temp directories. We used ADEMark's own `arena/` repository and unmodified JSONL replay sessions (`seed`, `hi`, `stream-1` through `stream-5` at 16 characters per 50 ms, and `long-2000`), mapping `Read` to `mcp__roder__Read` in the local replay server so Roder executed real file reads through its MCP bridge.

On macOS, ADEMark measures deduplicated RAM with `footprint --unmapped`. On Linux, we sampled `/proc/<pid>/smaps_rollup` (`Pss + SwapPss` in MiB, divided by 1,048,576) and `/proc/<pid>/stat` at 4 Hz across the full process tree. As a cross-OS sanity check, five idle Bare CLI sessions measured 866.2 MB on Linux versus 873.0 MB on ADEMark's macOS run, a 0.8% difference.

The host-normalized sub-labels in the table scale Roder's Linux measurements by the ratio between ADEMark's Mac Bare CLI and our local Linux Bare CLI: memory (`A5`, `A7`, `A10`) by 1.008×, tokens (`B1`, `B3`) by the live CLI token ratios (1.778× on `B1` and 1.191× on `B3`, removing version differences between Claude Code 2.1.308 and 2.1.337), `A1` through `A3` and `A6` by CLI startup and idle-CPU ratios, and `A4` by warm interactive PTY first-word latency (266 ms on M5 Pro vs. 322.1 ms on Ryzen 7). Because ADEMark's Mac `A1` control includes launching Ghostty while our Linux control is a bare PTY, the 2.06 s normalized cold start is a conservative upper bound. We left `A8` and `A11` unscaled at 1.0× because a Linux PTY has no GUI compositor; measuring post-paint via CDP `requestAnimationFrame` is roughly one 60 Hz frame (about 16 ms) tighter than ADEMark's external screen-capture OCR.
