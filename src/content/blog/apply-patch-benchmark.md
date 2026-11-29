---
title: "Roder vs. Codex CLI: an apply_patch benchmark on real files"
description: "Roder’s apply_patch executor won all five disk workloads against Codex CLI, up to 2.19× as fast at the median. Here’s what changed and how we measured it."
publishedAt: 2026-11-29
category: Engineering benchmark
tags: [apply_patch, Codex CLI, Rust, benchmarks]
benchmark: apply-patch
---

## The matcher got faster. The tool didn't get 9× faster.

`apply_patch` turns a model's line-based edit into changes on disk. Our first pass timed just the parser and matcher in memory. Some cases were several times faster than Codex, but that didn't tell us how long a real edit took. There was no file to open, no workspace to check, and no write to finish.

So we built the first-party Codex CLI and switched to fresh directories on an NVMe-backed Btrfs filesystem. Roder's filesystem executor had lower **median and p90 latency in all five workloads**, both with warm inputs and after best-effort input-cache eviction. The largest warm-cache gain was a 100,000-line LF edit: **25.32 ms for Codex vs. 11.58 ms for Roder**.

## Where the time went

1. **Borrow lines and copy unchanged spans.** Instead of making owned copies of source lines for matching, the Rust executor matches against slices of the original buffer. When it builds the new file, it copies untouched spans in bulk. Mixed line endings keep their original bytes outside the edited ranges.
2. **Remove temporary allocations from parsing and matching.** A complete patch now goes through the same parser state machine without buffering every line or cloning an intermediate streaming preview. The Unicode punctuation fallback compares normalized characters without creating two new strings for each candidate.
3. **Preflight without building a throwaway file.** Roder still checks all hunks before writing. Preflight verifies that the context and old lines match, but doesn't construct the result. Execution rereads the file so a preceding move can still affect the next hunk. Successful moves also avoid copying file contents just to prepare a record for a failure that didn't happen.
4. **Resolve the workspace once per patch.** Roder reuses the canonical workspace root and skips an extra metadata lookup for existing paths. It still checks resolved paths against that root, including symlink targets, before writing.

Separately, the full tool now stops building review diff rows at the existing preview limit. It still retains the complete reverse patch for rollback. That change is useful to users of the harness, but the review UI is not part of the executor comparison above.

## How we measured it

- **Machine:** AMD Ryzen 7 8745HS, x86-64 Linux, NVMe-backed Btrfs with zstd compression. Both executors were release builds with Rust 1.99.1.
- **Reference:** first-party [Codex CLI `apply_patch` binary at `065e18b040`](https://github.com/openai/codex/tree/065e18b04021008e2e7d504db8dc50275f589f73/codex-rs/apply-patch). The Rust source fixtures came from [Roder commit `63268fb9`](https://github.com/RoderAI/roder/tree/63268fb98cbdfa2d47c866926595f8c733cd5c6b). That commit pins the **input corpus**, not the tuned executor.
- **Timing:** a fresh subprocess received the patch on stdin in a fresh work directory. Wall-clock time included process startup, preflight where applicable, reads and writes, change capture, and the summary. Fixture setup and output verification were outside the timer. Writes used each implementation's normal buffered semantics; we did not wait for a durability sync.
- **Samples:** 48 warm and 24 input-evicted trials per workload and variant. We rotated Codex, tuned Roder, and the saved pre-path-optimization Roder executor. All **1,080 timed runs** checked the resulting paths and bytes. The evicted runs used `fsync` and `POSIX_FADV_DONTNEED` on the inputs before timing; metadata, executables, and device caches were not cleared.

## What this does and doesn't prove

This is a local filesystem benchmark, not a measure of model latency, total agent turn time, or remote-runner performance. It also isn't a head-to-head comparison of both products' review interfaces. In a separate warm run of the mixed patch, Roder's full tool took **7.35 ms** versus **5.72 ms** for the Codex standalone command. The standalone command doesn't produce Roder's structured review and rollback output.

We checked correctness separately: 3,744 differential update cases and 64 additional parser cases matched the Codex reference. Of 25 upstream filesystem fixtures, 24 matched. The exception is intentional: when a later hunk fails preflight, Roder leaves the earlier files alone; the standalone Codex CLI can leave an earlier edit on disk.

The useful lesson wasn't that line matching can be fast. It was that the bigger gains came from **making fewer copies and doing less work around the write**, then measuring the path that actually touches disk.
