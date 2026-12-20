import type { APIRoute } from "astro";
import { docsSections } from "../data/docsNavigation";
import { categories } from "../data/extensions";
import { SITE_URL } from "../lib/seo";

export const GET: APIRoute = () => {
  const totalExtensions = categories.reduce((sum, c) => sum + c.extensions.length, 0);

  const lines: string[] = [
    "# Roder",
    "",
    "> Open-source (MIT) Rust coding-agent runtime and harness with Desktop, Flash, Terminal (TUI), ACP editor, and TypeScript SDK clients. Separates a deterministic core (`roder-core`) from pluggable extensions (`roder-api`) and compile-time custom distributions (`roder-configure`).",
    "",
    "- Website: https://roder.sh/",
    "- Documentation: https://roder.sh/docs/",
    "- Full single-file reference for LLMs: https://roder.sh/llms-full.txt",
    "- GitHub repository: https://github.com/RoderAI/roder",
    "- Install CLI: `npm install -g @roderai/roder` (or `npx --yes @roderai/roder`)",
    "",
    "## Core facts",
    "",
    "- **Architecture:** Thin clients (Desktop, Flash, TUI, ACP, TypeScript SDK) -> `roder-app-server` (JSON-RPC over stdio/WebSocket/mTLS) -> `roder-core` (turn loop, context planning, compaction, policy gate, local hooks, tool router, typed event bus) -> immutable `ExtensionRegistry` (`roder-api`).",
    "- **Distributions:** Build-time Cargo features choose which extensions compile into a binary. `base` ships in the released `roder` CLI; `full` ships in Roder Desktop; `roder-configure` generates validated standalone distribution crates from TOML profiles without forking `roder-core`.",
    "- **Plugin layers (lightest to deepest):** (1) `SKILL.md` skills & slash commands, (2) installable packages & Claude/Cursor/Codex plugin marketplaces, (3) `.roder/hooks.json` local hooks (`SessionStart`, `PreToolUse`), (4) streamable HTTP MCP servers & stdio JSON-RPC process extensions in any language, (5) native Rust `RoderExtension` crates.",
    "- **Policy modes:** `default` (Approve mode), `accept_edits` (`--mode accept-edits`), `bypass` (`--yolo`, default in interactive TUI unless configured otherwise).",
    "",
  ];

  for (const section of docsSections) {
    lines.push(`## ${section.label}`);
    lines.push("");
    lines.push(section.summary);
    lines.push("");
    for (const item of section.items) {
      const url = new URL(item.href, SITE_URL).toString();
      lines.push(`- [${item.title}](${url})`);
    }
    lines.push("");
  }

  lines.push(`## First-party extension catalog (${totalExtensions} entries)`);
  lines.push("");
  lines.push("Full searchable directory: https://roder.sh/extensions/");
  lines.push("");
  for (const category of categories) {
    const names = category.extensions.map((e) => e.name).join(", ");
    lines.push(`- **${category.title}** (${category.extensions.length}): ${names}`);
  }
  lines.push("");

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
