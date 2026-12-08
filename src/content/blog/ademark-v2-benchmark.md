---
title: "Benchmarking Roder Desktop on ADEMark v2"
description: "Roder Desktop v0.1.37 (roder 0.4.39) ranked #1 of 16 ADEs on ADEMark v2 raw (8 firsts, 4 top-third, 0 middle or bottom third) and #1 after Bare-CLI host normalization (6 firsts, 6 top-third, 0 middle or bottom third). Here are all 12 tests, Track C reliability checks, and the full methodology."
publishedAt: 2026-12-07
category: Engineering benchmark
tags: [Roder Desktop, ADEMark, Claude Code, Rust, Electron, benchmarks]
benchmark: ademark-v2
---

Opening a 2,000-item thread in Roder Desktop v0.1.37 took 16 ms at the median, with 363 mounted DOM nodes and zero dropped frames over 33.3 ms while scrolling. Cold start took 0.58 s, relaunching with five persisted threads took 0.54 s, opening a new thread took 46 ms, typing while five agents streamed hit 37 ms at p95, and sending `"hi"` on live Claude Opus 5.5 used 6,601 tokens with zero side calls compared with 40,920 tokens in Bare Claude Code CLI on the same machine.

We measured those numbers against [ADEMark v2](https://ademark.dev) ([source on GitHub](https://github.com/zqkra/ademark)), zakra's open benchmark of 15 agent development environments and a Bare CLI control across 12 speed, weight, and token tests using Claude Opus 5.5 at `effort: high`. Scored by ADEMark's medal rule alongside all 15 published ADEs, Roder Desktop v0.1.37 places #1 overall on raw measurements (eight first-place finishes, four top-third, zero middle-third, and zero bottom-third) and #1 after scaling by our local Bare CLI baseline (six first-place finishes, six top-third, and zero middle- or bottom-third scores across all 12 tests). Average rank came out 1.67 on Speed and 2.17 on Weight and Tokens raw, and 1.67 on Speed and 1.83 on Weight and Tokens normalized. The dedicated interactive scoreboard also lives on the [ADEMark v2 benchmark page](/benchmarks/ademark-v2/) inside our [Benchmarks hub](/benchmarks/).

## Token overhead and repo rules on live Opus 5.5

On live Claude Opus 5.5 (`effort: high`), `B1` ("hi") used 6,601 tokens at the median across three fresh threads (6,567 / 6,601 / 6,624, with 0 side calls) compared with 40,920 on local Bare CLI (`claude 2.1.337`) and 19,504 on the next-lowest published ADE (Paseo). After scaling by the live Mac-to-Linux Bare CLI token ratio (1.776×), Roder sits at 11.7K normalized, still #1 of 15 ADEs.

On `B3` (the real review prompt reading `src/paginate.ts` and `src/dates.ts` without modifying files), Roder used 45,198 tokens at the median across three runs (45,157 / 45,198 / 45,683, with 0 side calls and a clean git working tree on every run) compared with 130,079 on local Bare CLI and 67,047 on Paseo. After host normalization (1.192×), Roder lands at 53.9K, #1 of 15 ADEs.

Four architectural choices in `roder 0.4.39` keep live token usage this low while keeping repository instructions intact:

- Deferred MCP tool schemas via `ToolSearch`: `crates/roder-ext-claude-code/src/options.rs` launches Claude Code with `--strict-mcp-config` and `--tools ToolSearch`, authorizing `ToolSearch` alongside `mcp__roder__*` tools and suppressing CLI-internal `ToolSearch` lifecycle rows from the transcript. That trims `body.tools` to 2 definitions totaling 1,632 characters instead of sending dozens of eager MCP schemas on every turn.
- Thread-scoped workspace resolution (`B4` 6/6): `RuntimeHints.workspace` carries the active thread's workspace directory from `roder-core` into `ClaudeCodeEngine::stream_turn`, so each spawned `claude` child runs inside the thread's repository. In `B4`, `CLAUDE.md` and `@AGENTS.md` loaded in 6 of 6 live requests and produced the required `ledger-ok` closing line on 6 of 6 replies.
- Zero redundant CLI background or title calls: `roder-ext-claude-code` sets `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC=1` and `CLAUDE_CODE_DISABLE_TERMINAL_TITLE=1` by default (unless overridden in the host environment), skipping `/api/hello` preflights and duplicate `<session>` Opus 5.5 title side calls.
- Plain-text continuity and match-gated context: transcript continuity serializes prior messages as plain text rather than debug structs, and `EntrypointContextPlanner` defers `git status` until prompt tokens actually match workspace files so conversational prompts pay zero subprocess or context overhead.

## Memory at rest, idle CPU, and 20-thread scaling

Roder Desktop puts the Electron shell in front of an embedded Rust `roder 0.4.39` `app-server` binary. Between turns, idle threads do not keep a live `claude` CLI process sitting in memory. Across five seeded idle threads (`A5`), Roder Desktop v0.1.37 held 529.0 MB of proportional memory (`Pss + SwapPss`) in app processes and 0 MB in agent subprocesses (927.7 MB raw RSS), placing #3 of 15 ADEs overall and well below five idle local Bare CLI sessions (866.2 MB) and typical Electron ADEs (1,286 MB to 2,397 MB).

Idle CPU across the 60-second `A6` window averaged 0.73% raw (0% median, 3.71% p95, #5 of 16 ADEs) and 0.41% normalized (#3 of 16 ADEs). Three runtime details keep the idle footprint quiet: external backend sidecars (`codex`, `antigravity`, `claude-code`, `pi`) persist their discovered model catalog on disk and park their processes when idle, provider catalog refreshes rely on push notifications (`desktop/providers/changed`) instead of an infinite background polling timer, and Linux renderer accessibility tree serialization stays on-demand unless explicitly requested.

Scaling from five seeded threads to twenty (`A10`) added 2.56 MB per thread, moving from 582.6 MB to 621.0 MB while agent memory stayed at 0 MB, placing #1 of 14 ADEs ahead of Diri (2.6 MB) and Zeron (3.8 MB). Under load with five concurrent streams running at 80 tokens per second (`A7`), p95 memory reached 962.1 MB (726.6 MB app plus 240.0 MB across five active `claude` processes), placing #2 of 13 ADEs behind super.engineering (824 MB). Sixty seconds after quitting (`A9`), zero Roder or agent processes remained in memory.

## Startup, streaming responsiveness, and crash recovery

Parallelizing credential and backend hydration while starting `roder app-server` immediately and deferring background sidecar probes kept launch times well under a second: cold start (`A1`) measured 0.58 s raw across six fresh launches (1.71 s normalized, #2 of 15), and warm relaunch with five persisted threads (`A2`) measured 0.54 s raw (#1 of 14, ahead of super.engineering at 0.57 s; 0.66 s normalized). Clicking `New agent in arena` (`A3`) opened a focused composer in 46.2 ms raw and 59 ms normalized (#1 of 12).

First-word latency on `replay:hi` (`A4`) measured 296.5 ms raw (223.5 ms from send to the replay server receiving `/v1/messages` plus 71.3 ms from stream start to paint) and 245 ms normalized (#2 of 14 ADEs, 1 ms behind Orca's 244 ms).

While five threads streamed simultaneously (`A8`), 60 jittered keystrokes in the composer measured 12.5 ms at p50, 36.5 ms at p95, and 47.5 ms at max with zero missed characters, taking #1 of 14 ADEs ahead of Paseo (45 ms) and Zeron (47 ms). Opening the 1,000-turn `long-2000` thread (`A11`) settled on `LONGTHREAD-END` in 16.4 ms at the median across five switches (33.9 ms on the first open, then 15.6 to 17.0 ms on repeats). Because Roder virtualizes the transcript with `@tanstack/react-virtual` and loads sparse history from the tail, the full 2,000-item thread mounted 363 DOM nodes and dropped zero frames during a 60 Hz scroll pass.

Both Track C reliability checks passed. In `C3` (chat lock), the composer stayed editable during tool calls and streaming with 9.3 ms p95 latency across 10 keystrokes and zero locks over 2 seconds. In `C4` (agent killed), sending `kill -9` to the active `claude` child mid-stream returned the thread to idle in 205.4 ms, surfaced exit code -9 in the transcript, and answered a follow-up `replay:hi` on the same thread in 280.6 ms.

## Hardware, Linux memory accounting, and normalization

ADEMark v2's published table (`control-2026-12-03T22-39-59Z`) ran on an Apple M5 Pro cloud Mac on macOS 26 with `claude 2.1.308` inside Ghostty 1.4.0. Our measurement used a packaged Linux release build of Roder Desktop v0.1.37 (Electron 45, embedded `roder 0.4.39`) and local `claude 2.1.337` on an AMD Ryzen 7 8745HS (16 threads, 27 GiB RAM, Linux 7.2.15), isolated with `--user-data-dir`, `XDG_CONFIG_HOME`, `RODER_DATA_DIR`, and `HOME` in throwaway temp directories. We used ADEMark's own `arena/` repository and unmodified JSONL replay sessions (`seed`, `hi`, `stream-1` through `stream-5` at 16 characters per 50 ms, and `long-2000`), mapping `Read` to `mcp__roder__Read` in the local replay server so Roder executed real file reads through its MCP bridge.

On macOS, ADEMark measures deduplicated RAM with `footprint --unmapped`. On Linux, we sampled `/proc/<pid>/smaps_rollup` (`Pss + SwapPss` in MiB, divided by 1,048,576) and `/proc/<pid>/stat` at 4 Hz across the full process tree. As a cross-OS sanity check, five idle Bare CLI sessions measured 866.2 MB on Linux versus 873.0 MB on ADEMark's macOS run, a 0.8% difference.

The host-normalized sub-labels in the table scale Roder's Linux measurements by the ratio between ADEMark's Mac Bare CLI and our local Linux Bare CLI: memory (`A5`, `A7`, `A10`) by 1.008×, tokens (`B1`, `B3`) by the live CLI token ratios (1.776× on `B1` and 1.192× on `B3`, removing version differences between Claude Code 2.1.308 and 2.1.337), `A1` through `A3` and `A6` by CLI startup and idle-CPU ratios, and `A4` by warm interactive PTY first-word latency (266 ms on M5 Pro vs. 322.1 ms on Ryzen 7). Because ADEMark's Mac `A1` control includes launching Ghostty while our Linux control is a bare PTY, the 1.71 s normalized cold start is a conservative upper bound. We left `A8` and `A11` unscaled at 1.0× because a Linux PTY has no GUI compositor; measuring post-paint via CDP `requestAnimationFrame` is roughly one 60 Hz frame (about 16 ms) tighter than ADEMark's external screen-capture OCR.
