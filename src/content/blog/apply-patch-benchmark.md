---
title: "Roder vs. Codex CLI: an apply_patch benchmark on real files"
description: "Roder’s apply_patch executor won all five disk workloads against Codex CLI, up to 2.19× as fast at the median. Here’s what changed and how we measured it."
publishedAt: 2026-11-29
category: Engineering benchmark
tags: [apply_patch, Codex CLI, Rust, benchmarks]
benchmark: apply-patch
---

With the input already cached, a patch to a 100,000-line file with LF endings took 25.32 ms at the median with Codex's `apply_patch` binary and 11.58 ms with Roder's filesystem executor. Both timings include starting a fresh process and writing the edited file.

We started with an in-memory test of the parser and line matcher. Roder was several times faster in some cases. The test skipped opening files, checking their paths, and writing the result, so we built the first-party Codex binary and ran the comparison again in fresh directories on the same NVMe drive. Roder's executor came in lower at both the median and p90 for all five workloads, with warm inputs and after best-effort cache eviction.

## What we stopped copying

When a hunk changes a few lines, most of the file has to get through the executor unchanged. We used to make owned copies of the source lines for matching. Now the matcher borrows slices of the original buffer. When it's time to write the result, we copy the untouched ranges in bulk. If a file mixes line endings, those ranges keep their original bytes.

We found more temporary copies in the parser. A complete patch can go through the same state machine without buffering each line or cloning a streaming preview. When the matcher falls back to normalizing Unicode punctuation, it compares the characters directly instead of making two strings for every candidate.

## Checks we kept

Before writing anything, Roder checks that every hunk's old lines and context match. That first pass used to build a version of the edited file and throw it away. Now it stops once it knows the hunks match. We still reread the file during execution because an earlier operation in the same patch may have moved it. A successful move also skips the copy of the file contents that was used to prepare a failure record.

We resolve the workspace root once per patch and save an extra metadata lookup on existing paths. Before writing, Roder still checks that the path is inside the workspace after following any symlinks.

We compared 3,744 update cases and 64 more parser cases against Codex. All matched, as did 24 of its 25 filesystem fixtures. The one difference comes from a failing hunk that follows a valid edit to another file. The standalone Codex binary can leave that edit on disk. Roder catches the failure in preflight and leaves the earlier file alone.

## How we timed the edits

We used release builds compiled with Rust 1.99.1, on an AMD Ryzen 7 8745HS running x86-64 Linux. The workloads ran on NVMe-backed Btrfs with zstd compression. The reference was the [Codex CLI `apply_patch` binary at `065e18b040`](https://github.com/openai/codex/tree/065e18b04021008e2e7d504db8dc50275f589f73/codex-rs/apply-patch). We took the Rust source files for the benchmark from [Roder commit `63268fb9`](https://github.com/RoderAI/roder/tree/63268fb98cbdfa2d47c866926595f8c733cd5c6b). That hash identifies the input files only.

Each subprocess got the patch on stdin. We timed from process launch through the result summary, including the reads, writes, change capture, and any preflight checks. We set up the fixtures before starting the clock and verified the output afterward. The executors used their usual buffered writes; we didn't wait for the writes to become durable.

For each workload, we rotated between Codex, the tuned Roder executor, and a saved Roder build from before the path changes. Each variant got 48 warm trials and 24 trials with best-effort input eviction. We checked the output paths and file bytes on all 1,080 runs. For the evicted trials, we called `fsync` and `POSIX_FADV_DONTNEED` on the inputs before the clock started. We left executable, metadata, and device caches alone.

## Running the full tool

The chart measures local patches, so it leaves out model latency, remote runners, and the rest of an agent turn. It also leaves out the review that Roder's full tool builds. We now stop generating review rows at the preview limit and still keep the entire reverse patch for rollback. In a separate warm run of the mixed add, move, and delete patch, the full Roder tool took 7.35 ms. The standalone Codex command took 5.72 ms and doesn't produce Roder's review and rollback output.
