import type { APIRoute } from "astro";
import { docsSections } from "../data/docsNavigation";
import { categories } from "../data/extensions";
import { SITE_URL } from "../lib/seo";

export const GET: APIRoute = () => {
  const lines: string[] = [
    "# Roder - Complete Technical Reference for LLMs",
    "",
    "> Canonical documentation index, architecture summary, distribution guide, and complete first-party extension catalog for Roder (https://roder.sh | https://github.com/RoderAI/roder).",
    "",
    "## 1. What Roder Is",
    "",
    "Roder is an MIT-licensed Rust coding-agent runtime and harness. It powers Roder Desktop, Roder Flash, the `roder` CLI/TUI, ACP editor integrations (`roder acp`), and custom agent products via `roder-app-server` and the TypeScript SDK.",
    "",
    "### Dependency rule",
    "```",
    "extensions   -> roder-api",
    "roder-core   -> roder-api",
    "clients      -> roder-protocol (via roder-app-server)",
    "distribution -> roder-core + selected extensions",
    "```",
    "Provider wire formats stop at provider extensions. `roder-core` operates exclusively on canonical Roder messages, tool calls, policy decisions, and `EventEnvelope<RoderEvent>` records.",
    "",
    "## 2. Quickstart & Policy Modes",
    "",
    "- Install CLI via npm: `npm install -g @roderai/roder` (bundles Linux x64, Linux ARM64, signed macOS ARM64; works with `--ignore-scripts`).",
    "- Build from source: `cargo build -p roder --release` (`base`) or `cargo build -p roder --release --features full` (`full`).",
    "- Config file: `~/.roder/config.toml`.",
    "- Policy modes: `default` (`--mode default`, labeled Approve in TUI), `accept_edits` (`--mode accept-edits`), `bypass` (`--yolo`).",
    "- App server: `roder app-server` (stdio JSON-RPC) or `roder app-server --remote` (authenticated WebSocket).",
    "",
    "## 3. Distributions & Custom Builds",
    "",
    "What a Roder binary contains is chosen at compile time by Cargo features on `roder` and `roder-extension-host`:",
    "- **Every build (`--no-default-features`):** OpenAI Responses, OpenAI Chat Completions, Codex/Claude Code/Pi backends, MCP, git, fork-rift, subagents, task ledger, verification, process tasks, process-host, local runner, inference router, notifications, GitHub review, JSONL sessions, Tavily search.",
    "- **Base CLI (`default`):** Every build + Anthropic, Amazon Bedrock, Claude Code provider, Gemini, xAI/SuperGrok, OpenRouter, roder.cloud, Docker runner, Cua desktop tools, OpenAI/Google image generation, OpenAI/Google speech.",
    "- **Full (`--features full` / Roder Desktop):** Every first-party extension.",
    "- **Custom distributions (`roder-configure`):** Strict TOML profiles (`minimal`, `openai-only`, `anthropic-only`, `research-headless`, `remote-app-server`, `tavily`, `synthetic-search`, `full`, or custom profiles) validated against workspace `[package.metadata.roder.distribution]` metadata. Commands: `roder-configure profile list`, `profile show <id>`, `catalog list`, `validate <file>`, `generate --profile <file> --out <dir> [--build]`.",
    "- **Hand-authored Rust distributions:** Compose `ExtensionRegistryBuilder`, call `builder.install(...)`, `builder.grant_capability(...)`, `builder.deny_capability(...)`, then `builder.build()?` and `Runtime::new(...)`.",
    "",
    "## 4. Five Plugin & Extension Layers",
    "",
    "1. **Skills & Slash Commands:** `SKILL.md` directories (`.agents/skills`, `.claude/skills`, `.cursor/skills`, `~/.codex/skills`) and `.roder/commands/*.md` templates.",
    "2. **Packages & Marketplaces:** `roder install npm:... | git:... | ./path`, `roder plugin install`, and `roder workflow scan/import` for Claude, Cursor, and Codex setups.",
    "3. **Local Hooks:** `.roder/hooks.json` (fallback `.codex/hooks.json`) running `SessionStart`, `PreToolUse` (can deny or rewrite input), and lifecycle diagnostics.",
    "4. **MCP & Process Extensions:** `roder-ext-mcp` (streamable HTTP MCP with per-thread `mcpAuthToken`) and `roder-ext-process-host` (child processes in Python/TypeScript/Go over stdio NDJSON-RPC for inference engines, task executors, subagents, and event sinks).",
    "5. **Native Rust Extensions:** Implement `RoderExtension` in `roder-api`, declare `ExtensionManifest` + `required_capabilities`, and register typed trait objects.",
    "",
    "## 5. Complete Extension Directory",
    "",
  ];

  for (const category of categories) {
    lines.push(`### ${category.title}`);
    lines.push("");
    lines.push(category.intro);
    lines.push("");
    for (const ext of category.extensions) {
      const tier =
        ext.tier === "full" && ext.feature
          ? `full (--features ${ext.feature})`
          : ext.tier === "base"
            ? `base CLI (--features ${ext.feature})`
            : ext.tier === "core"
              ? "every build"
              : "library";
      const docUrl = ext.docHref ? ` | Docs: ${new URL(ext.docHref, SITE_URL).toString()}` : "";
      const req = ext.requires ? ` | Needs: ${ext.requires}` : "";
      lines.push(`- **${ext.name}** (\`${ext.crate}\`) [${tier}${req}]: ${ext.summary} Provides: ${ext.provides.map((p) => `\`${p}\``).join(", ")}.${docUrl}`);
    }
    lines.push("");
  }

  lines.push("## 6. All Documentation Pages");
  lines.push("");
  for (const section of docsSections) {
    lines.push(`### ${section.label}`);
    for (const item of section.items) {
      const url = new URL(item.href, SITE_URL).toString();
      lines.push(`- [${item.title}](${url})`);
    }
    lines.push("");
  }

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
