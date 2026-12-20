export interface DocsNavItem {
  href: string;
  title: string;
  keywords?: string;
  badge?: string;
}

export interface DocsNavSection {
  id: string;
  label: string;
  icon: string;
  summary: string;
  defaultOpen?: boolean;
  items: DocsNavItem[];
}

export const docsSections: DocsNavSection[] = [
  {
    id: "start",
    label: "Start here",
    icon: "/icons/docs/start.png",
    summary: "Overview, runtime architecture, installation, custom distributions, use cases, and evaluation harness.",
    defaultOpen: true,
    items: [
      { href: "/docs/", title: "Overview", keywords: "home start introduction coding agent harness" },
      { href: "/docs/architecture/", title: "How Roder works", keywords: "runtime core turn loop crates architecture" },
      { href: "/docs/install/", title: "Install & run", keywords: "npm cargo setup quickstart cli" },
      { href: "/docs/distributions/", title: "Distributions & builds", keywords: "base full minimal cargo roder-configure custom profile" },
      { href: "/docs/use-cases/", title: "Use cases", keywords: "eval ci product harness" },
      { href: "/docs/evals/", title: "Eval harness", keywords: "benchmarks deadline replay" },
    ],
  },
  {
    id: "plugins",
    label: "Plugins & extensions",
    icon: "/icons/docs/plugins.png",
    summary: "Extension directory, Rust RoderExtension model, skills, slash commands, packages, MCP servers, process extensions, and hooks.",
    defaultOpen: true,
    items: [
      { href: "/extensions/", title: "Plugin & extension directory", keywords: "catalog crates list inventory plugins", badge: "71" },
      { href: "/docs/extensibility/", title: "Extension model", keywords: "RoderExtension manifest capabilities registry rust" },
      { href: "/docs/skills/", title: "Skills, commands & packages", keywords: "SKILL.md slash marketplace workflow import" },
      { href: "/docs/mcp/", title: "MCP integration", keywords: "model context protocol http tools bearer" },
      { href: "/docs/process-extensions/", title: "Process extensions", keywords: "python typescript stdio json-rpc" },
      { href: "/docs/local-hooks/", title: "Local hooks", keywords: "hooks.json PreToolUse SessionStart" },
    ],
  },
  {
    id: "clients",
    label: "Clients & workspaces",
    icon: "/icons/docs/clients.png",
    summary: "Roder Desktop, Ratatui terminal interface, persistent project Roders, and remote Cloud Machines.",
    items: [
      { href: "/docs/desktop/", title: "Desktop guide", keywords: "gui threads projects" },
      { href: "/docs/tui/", title: "Terminal interface", keywords: "cli ratatui keymap palette" },
      { href: "/docs/persistent-agents/", title: "Roders & issues", keywords: "coordinators workers worktrees" },
      { href: "/docs/cloud-machines/", title: "Cloud Machines", keywords: "remote sprites workspaces" },
    ],
  },
  {
    id: "models",
    label: "Models & providers",
    icon: "/icons/docs/models.png",
    summary: "Inference providers, external agent backends, adaptive model routing, context compaction, and tool discovery.",
    items: [
      { href: "/docs/providers/", title: "Inference providers", keywords: "openai anthropic bedrock gemini xai deepseek" },
      { href: "/docs/agent-backends/", title: "Agent backends", keywords: "codex claude-code antigravity pi" },
      { href: "/docs/model-routing/", title: "Model profiles & routing", keywords: "auto router reasoning effort" },
      { href: "/docs/context/", title: "Context & compaction", keywords: "prompt window planner summary" },
      { href: "/docs/claude-code/", title: "Claude Code provider", keywords: "claude cli chrome" },
      { href: "/docs/openrouter/", title: "OpenRouter", keywords: "openrouter routing grok deepseek" },
      { href: "/docs/roder-cloud/", title: "roder.cloud provider", keywords: "hosted inference jwt" },
      { href: "/docs/fireworks/", title: "Fireworks provider", keywords: "fireworks ai responses" },
      { href: "/docs/vertex/", title: "Google Vertex AI", keywords: "gcp gemini oauth" },
      { href: "/docs/tool-search/", title: "Provider tool search", keywords: "lazy discovery" },
    ],
  },
  {
    id: "tools",
    label: "Tools & execution",
    icon: "/icons/docs/tools.png",
    summary: "Coding tools, policy modes, code and web search, Blaxel sandboxes, remote nodes, and hosted services.",
    items: [
      { href: "/docs/tools/", title: "Tools & policy", keywords: "permissions approve bypass coding shell" },
      { href: "/docs/code-search/", title: "Code & web search", keywords: "grep index tavily parallel firecrawl" },
      { href: "/docs/codex-parity-tools/", title: "Codex-parity tools", keywords: "apply_patch unified_exec view_image" },
      { href: "/docs/edit-tools/", title: "Edit tools package", keywords: "npm wasm" },
      { href: "/docs/blaxel-runner/", title: "Blaxel sandbox runner", keywords: "remote sandbox pause resume" },
      { href: "/docs/remote-nodes/", title: "Remote agent nodes", keywords: "mtls websocket remote-roder" },
      { href: "/docs/hosted-service/", title: "Hosted service", keywords: "multi-tenant gateway roder-hosted" },
      { href: "/docs/zerolang/", title: "Zerolang graph edits", keywords: "program graph" },
    ],
  },
  {
    id: "agents",
    label: "Agents & automation",
    icon: "/icons/docs/agents.png",
    summary: "Teammates, agent swarms, Ultra mode, goals, follow-up timers, dynamic workflows, roadmaps, and code review.",
    items: [
      { href: "/docs/agent-control/", title: "Agent control", keywords: "teammates messages worktree board" },
      { href: "/docs/agent-swarm/", title: "Agent swarm", keywords: "fanout parallel batch" },
      { href: "/docs/ultra-mode/", title: "Ultra mode", keywords: "proactive delegation max reasoning" },
      { href: "/docs/goal-mode/", title: "Goals & planning", keywords: "goal task ledger" },
      { href: "/docs/thread-followups/", title: "Thread follow-ups", keywords: "timers reminders recurring" },
      { href: "/docs/workflows/", title: "Dynamic workflows", keywords: "scripts approval multi-agent" },
      { href: "/docs/roadmap-loop/", title: "Roadmap orchestration", keywords: "inbox triage worker dispatch" },
      { href: "/docs/code-review/", title: "Code review", keywords: "review github pr inline comments" },
    ],
  },
  {
    id: "browser",
    label: "Browser & media",
    icon: "/icons/docs/browser.png",
    summary: "Desktop computer use, Jev browser decisions, Chrome bridge, image generation, and speech.",
    items: [
      { href: "/docs/computer-use/", title: "Computer use & browsers", keywords: "cua desktop webwright browser-use" },
      { href: "/docs/browser-decisions/", title: "Browser decisions", keywords: "jev openai decisions semantic dom" },
      { href: "/docs/chrome/", title: "Chrome browser control", keywords: "extension bridge live session" },
      { href: "/docs/media-generation/", title: "Media generation", keywords: "images openai google artifacts" },
      { href: "/docs/speech/", title: "Speech & transcription", keywords: "voice whisper tts" },
    ],
  },
  {
    id: "state",
    label: "State & observability",
    icon: "/icons/docs/state.png",
    summary: "Typed event stream, session stores, restart lifecycle recovery, workspace forks, memory, knowledge, and analytics.",
    items: [
      { href: "/docs/event-bus/", title: "Events & replay", keywords: "RoderEvent EventSink telemetry" },
      { href: "/docs/sessions/", title: "Sessions & state", keywords: "jsonl postgres mysql compaction" },
      { href: "/docs/lifecycle-recovery/", title: "Lifecycle recovery", keywords: "restart drain cleanup proof" },
      { href: "/docs/workspace-forks/", title: "Workspace forks", keywords: "git worktree rift snapshot" },
      { href: "/docs/memories/", title: "Memory & embeddings", keywords: "sqlite honcho vector recall" },
      { href: "/docs/knowledge/", title: "Project knowledge", keywords: "markdown yaml frontmatter" },
      { href: "/docs/usage-analytics/", title: "Usage analytics", keywords: "tokens cost latency" },
    ],
  },
  {
    id: "protocols",
    label: "Protocols & SDK",
    icon: "/icons/docs/protocols.png",
    summary: "JSON-RPC app server, TypeScript SDK, ACP editor protocol, and Cursor SDK agents.",
    items: [
      { href: "/docs/app-server/", title: "App server", keywords: "json-rpc stdio websocket" },
      { href: "/docs/sdk/", title: "TypeScript SDK", keywords: "javascript client host" },
      { href: "/docs/acp/", title: "ACP compatibility", keywords: "editor zed" },
      { href: "/docs/cursor-sdk-agents/", title: "Cursor SDK agents", keywords: "cursor sdk" },
    ],
  },
  {
    id: "changelogs",
    label: "Changelogs",
    icon: "/icons/docs/changelogs.png",
    summary: "Release notes for Roder CLI, Roder Flash, and Roder Desktop.",
    items: [
      { href: "/changelog/", title: "CLI changelog", keywords: "releases updates cli" },
      { href: "/flash/changelog/", title: "Flash changelog", keywords: "releases updates flash" },
      { href: "/desktop/changelog/", title: "Desktop changelog", keywords: "releases updates desktop" },
    ],
  },
];

const orderedDocItems = docsSections
  .filter((section) => section.id !== "changelogs")
  .flatMap((section) => section.items);

export function normalizeDocPath(pathname: string): string {
  return pathname.replace(/\/$/, "") || "/";
}

export function findPrevNext(pathname: string): {
  prev?: { href: string; title: string };
  next?: { href: string; title: string };
} {
  const normalized = normalizeDocPath(pathname);
  const index = orderedDocItems.findIndex((item) => normalizeDocPath(item.href) === normalized);
  if (index === -1) return {};
  return {
    prev: index > 0 ? orderedDocItems[index - 1] : undefined,
    next: index < orderedDocItems.length - 1 ? orderedDocItems[index + 1] : undefined,
  };
}

export function findPageContext(pathname: string): {
  section?: DocsNavSection;
  item?: DocsNavItem;
  prev?: { href: string; title: string };
  next?: { href: string; title: string };
} {
  const normalized = normalizeDocPath(pathname);
  let matchedSection: DocsNavSection | undefined;
  let matchedItem: DocsNavItem | undefined;

  for (const section of docsSections) {
    const found = section.items.find((item) => normalizeDocPath(item.href) === normalized);
    if (found) {
      matchedSection = section;
      matchedItem = found;
      break;
    }
  }

  return {
    section: matchedSection,
    item: matchedItem,
    ...findPrevNext(pathname),
  };
}
