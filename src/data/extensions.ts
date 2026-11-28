export type ExtensionEntry = {
  crate: string;
  provides: string[];
  how: string;
  install: string;
};

export type ExtensionCategory = {
  id: string;
  title: string;
  intro: string;
  extensions: ExtensionEntry[];
};

export const categories: ExtensionCategory[] = [
  {
    id: "inference",
    title: "Inference providers",
    intro:
      "Inference extensions install an InferenceEngine into the registry. The turn engine streams provider events (text, reasoning, tool calls) through the same interface regardless of vendor, so providers are swappable without touching the core loop.",
    extensions: [
      {
        crate: "roder-ext-hopper",
        provides: ["InferenceEngine(hopper)"],
        how: "Hopper's OpenAI-compatible Chat Completions API at api.withhopper.com, authenticated with HOPPER_API_KEY. Built-in models are deepseek-v4.1-flash-1017 (default) and its abliterated variant: 1M-token context, tool calls, image input, and DeepSeek thinking efforts from none to max.",
        install: "When configured",
      },
      {
        crate: "roder-ext-synthetic",
        provides: ["InferenceEngine(synthetic)"],
        how: "Synthetic's OpenAI-compatible Chat Completions API with a user-supplied key (api_key_env = \"SYNTHETIC_API_KEY\"). Routes Roder's normal client-executed tool flow, streaming, and usage through Synthetic models such as syn:large:text.",
        install: "When configured",
      },
      {
        crate: "roder-ext-openai-responses",
        provides: ["InferenceEngine({provider_id})"],
        how: "Generic OpenAI Responses API engine: streams /v1/responses and maps output items and deltas to inference events, including reasoning summaries, hosted web search, and opaque provider compaction items. Reused as the engine for xAI API-key, OpenRouter, Codex OAuth, and custom OpenAI-compatible providers. Codex defaults to GPT-6.1 Sol and includes GPT-6.1 Terra, GPT-6 Astra/Luna, and GPT-5.6 models. Roder's Ultra effort maps to the provider's max reasoning value.",
        install: "When configured",
      },
      {
        crate: "roder-ext-openai-chat-completions",
        provides: ["InferenceEngine(openai-chat-completions)"],
        how: "Shared native Rust Chat Completions transport for streaming answers and tool-call round trips. Used by Xiaomi MiMo and, from CLI 0.4.7, custom providers configured with protocol = \"chat_completions\". Custom provider configuration can supply model IDs, deployed context limits, and tool-schema allowlists; normal execution policy still applies.",
        install: "Library · custom provider transport",
      },
      {
        crate: "roder-ext-anthropic",
        provides: ["InferenceEngine(anthropic)"],
        how: "Maps harness turns to Anthropic Messages API request bodies and streams SSE from api.anthropic.com, translating tool_use content blocks into harness tool-call events. Local context summaries are sent as post-compaction input while older pre-summary history is dropped from the active request. Resolves the API key at call time from config or environment.",
        install: "When configured",
      },
      {
        crate: "roder-ext-gemini",
        provides: ["InferenceEngine(gemini)"],
        how: "Adapts harness turns to the Google Gemini generateContent streaming API with text and tool-call support. The default catalog includes Gemini 3.8 Flash and Gemini 3.7 Flash alongside older pinned Flash and Pro entries.",
        install: "When configured",
      },
      {
        crate: "roder-ext-vertex",
        provides: ["InferenceEngine(vertex)"],
        how: "Runs Gemini models on Vertex AI using service-account OAuth (credentials path or inline JSON) with project and location configuration, including the same Gemini 3.8 Flash and 3.7 Flash catalog entries.",
        install: "When configured",
      },
      {
        crate: "roder-ext-xai",
        provides: ["InferenceEngine(supergrok)", "InferenceEngine(xai)"],
        how: "Always registers the SuperGrok OAuth engine; when an xAI API key is declared it additionally installs a direct xAI surface built on the OpenAI Responses engine pointed at api.x.ai/v1. Both catalogs default to grok-4.7 with 500k context and high reasoning.",
        install: "Default · SuperGrok",
      },
      {
        crate: "roder-ext-claude-code",
        provides: ["InferenceEngine(claude-code)"],
        how: "Spawns and manages the Claude Code CLI through the claude-agent-sdk, streaming SDK events into harness inference events. Reuses the CLI session by default so conversation history stays on the Claude Code side. When a paired Claude-in-Chrome extension is detected, it can authorize the CLI's native browser tools and render their activity as hosted tool calls in Roder.",
        install: "Default",
      },
      {
        crate: "roder-ext-cursor",
        provides: ["InferenceEngine(cursor)"],
        how: "Talks directly to Cursor's AgentService backend APIs for Composer-style agent turns, including fast model variants, Grok 4.6, Gemini 3.7 Flash, Claude Fable 5.1, reasoning parameters, and stable per-thread conversation ids. Live turns require a Cursor User API key.",
        install: "Default",
      },
      {
        crate: "roder-ext-kimi-code",
        provides: ["InferenceEngine(kimi-code)"],
        how: "Kimi Code provider for Kimi subscription OAuth or API-key auth. The CLI can save keys with roder auth login kimi-code --api-key, and app-server auth status reports configured API-key state.",
        install: "Default · OAuth or key",
      },
      {
        crate: "roder-ext-fireworks",
        provides: ["InferenceEngine(fireworks)"],
        how: "First-party Fireworks AI provider using account-scoped model ids, offline catalog metadata, model discovery, and the OpenAI-compatible Responses transport.",
        install: "Default · needs key",
      },
      {
        crate: "roder-ext-openrouter",
        provides: ["InferenceEngine(openrouter)"],
        how: "OpenRouter API-key provider built on the OpenAI Responses engine, defaulting to x-ai/grok-4.6 and including the DeepSeek V4.1 Flash 1017 snapshot. Supports client-side compaction, optional attribution headers, price-first or per-model upstream routing and service tiers, and a stable conversation key for sticky routing and prompt caching.",
        install: "Default · needs key",
      },
      {
        crate: "roder-ext-opencode",
        provides: ["InferenceEngine(opencode)", "InferenceEngine(opencode-go)"],
        how: "Two OpenCode subscription providers (Zen and Go) speaking a chat-completions-style HTTP API at opencode.ai, with cached model lists, current Zen free models, paid DeepSeek flash/pro routes, coalesced parallel tool-call histories for DeepSeek rollouts, and structured OpenCode error messages.",
        install: "Default",
      },
      {
        crate: "roder-ext-deepseek",
        provides: ["InferenceEngine(deepseek)"],
        how: "First-party DeepSeek Platform provider over the OpenAI-compatible Chat Completions API at api.deepseek.com/v1. It resolves DEEPSEEK_API_KEY or RODER_DEEPSEEK_API_KEY, defaults to deepseek-chat, includes deepseek-chat, deepseek-reasoner, deepseek-v4-flash, and deepseek-v4-pro catalog entries, and preserves DeepSeek thinking-mode reasoning across streaming and tool-call turns.",
        install: "Default · needs key",
      },
      {
        crate: "roder-ext-poolside",
        provides: ["InferenceEngine(poolside)"],
        how: "Poolside Laguna API-key provider using chat completions at inference.poolside.ai/v1 with cached /models discovery.",
        install: "Default",
      },
      {
        crate: "roder-ext-roder-cloud",
        provides: ["InferenceEngine(roder-cloud)"],
        how: "Hosted roder.cloud inference: prunes requests down to a documented Responses-API subset, exchanges a roder_ API key for short-lived JWTs, and parses edge Responses payloads. Hosted tools are intentionally omitted.",
        install: "Default · needs key",
      },
      {
        crate: "roder-ext-xiaomi-mimo",
        provides: [
          "InferenceEngine(xiaomi-mimo)",
          "InferenceEngine(xiaomi-mimo-token-plan)",
          "SpeechSynthesizer(xiaomi-mimo)",
          "SpeechSynthesizer(xiaomi-mimo-token-plan)",
        ],
        how: "Xiaomi MiMo in both pay-as-you-go and Token Plan billing modes via OpenAI-compatible chat completions, plus matching text-to-speech synthesizer surfaces.",
        install: "Default",
      },
      {
        crate: "roder-ext-inference-router",
        provides: ["InferenceRouter(local)"],
        how: "Local policy router for adaptive model selection: when [inference_router] is enabled it scores turn signals and picks a tiered provider, model, and reasoning level from config before each turn.",
        install: "Default · off until configured",
      },
    ],
  },
  {
    id: "agent-backends",
    title: "Agent backends",
    intro:
      "A complete agent backend owns its own conversation, models, tools, and policy. Each one registers an AgentBackend service; the app-server maps Roder's thread, turn, event, and approval API onto it, so the TUI and Desktop work unchanged. Select one with --backend <id>.",
    extensions: [
      {
        crate: "roder-ext-codex-backend",
        provides: ["AgentBackend(codex)"],
        how: "Runs a private Codex app-server over its stable stdio JSONL transport and delegates each turn to it. Codex owns inference and tools; Roder maps Codex threads, items, approvals, and model and reasoning discovery onto its own protocol.",
        install: "When selected",
      },
      {
        crate: "roder-ext-antigravity-backend",
        provides: ["AgentBackend(antigravity)"],
        how: "Uses a Google Antigravity subscription through the official agy acp runtime. The TUI offers a verified managed install and official Google sign-in on first run. Roder never extracts tokens and never falls back to API-key billing.",
        install: "Opt-in feature",
      },
      {
        crate: "roder-ext-claude-code-backend",
        provides: ["AgentBackend(claude-code)"],
        how: "Drives the installed interactive Claude Code CLI in a private PTY and terminal emulator owned by Roder. Assistant text, tool activity, trust and permission prompts, and Claude's own menus (/workflows, /tasks) appear in Roder's UI, with resumable threads and no tmux dependency.",
        install: "When selected",
      },
    ],
  },
  {
    id: "image-generation",
    title: "Image generation",
    intro: "Image providers share the media request and artifact store across the CLI, TUI, tools and app-server clients. Image model selection is separate from chat inference.",
    extensions: [
      {
        crate: "roder-ext-openai-images",
        provides: ["MediaGenerator(openai)"],
        how: "Generates and edits images with GPT Image 2.5 Flare by default or explicitly selected Sunburst and older GPT Image models. Supports six GPT Image 2.5 quality levels and artifact-based editing inputs. Requires an OpenAI API key and separate API billing.",
        install: "Default · needs API credentials",
      },
      {
        crate: "roder-ext-google-images",
        provides: ["MediaGenerator(google)"],
        how: "Generates images through Gemini Nano Banana models with aspect ratio and model-specific image-size options, persisting outputs and SynthID watermark metadata as Roder media artifacts.",
        install: "Default · needs API credentials",
      },
    ],
  },
  {
    id: "speech",
    title: "Speech and transcription",
    intro:
      "Speech extensions install SpeechTranscriber (audio in) or SpeechSynthesizer (audio out) services used by voice-capable clients.",
    extensions: [
      {
        crate: "roder-ext-openai-speech",
        provides: ["SpeechTranscriber(openai-speech)"],
        how: "Posts captured audio to OpenAI transcription endpoints (Whisper-class models) and returns normalized transcripts with metadata.",
        install: "Default · needs key",
      },
      {
        crate: "roder-ext-google-speech",
        provides: ["SpeechTranscriber(google-speech)"],
        how: "Google Cloud Speech-to-Text client supporting OAuth access tokens, API keys, or Application Default Credentials, with project and location awareness.",
        install: "Default · needs credentials",
      },
    ],
  },
  {
    id: "embeddings",
    title: "Embeddings",
    intro:
      "Embedding extensions install an EmbeddingProvider used by the memory system for vector recall. The active provider is selected by memory configuration.",
    extensions: [
      {
        crate: "roder-ext-openai-embeddings",
        provides: ["EmbeddingProvider(openai)"],
        how: "Calls the OpenAI embeddings API (text-embedding-3 family). The default embedding provider for the SQLite memory store when an OpenAI key is present.",
        install: "Default · needs key",
      },
      {
        crate: "roder-ext-google-embeddings",
        provides: ["EmbeddingProvider(google)"],
        how: "Gemini Embedding 2 via the Generative Language API, with separate query and document input modes for retrieval.",
        install: "Default · needs key",
      },
      {
        crate: "roder-ext-zeroentropy-embeddings",
        provides: ["EmbeddingProvider(zeroentropy)"],
        how: "ZeroEntropy zembed-1 embeddings with configurable encoding format and latency tier, and query/document retrieval intent.",
        install: "Default · needs key",
      },
    ],
  },
  {
    id: "memory",
    title: "Memory and knowledge",
    intro:
      "Memory extensions bundle three services: a MemoryStore for persistence, a ContextProvider that injects recalled records into turns, and a ToolProvider with memory CRUD and search tools. Only one memory backend is active at a time, chosen by RODER_MEMORY_BACKEND.",
    extensions: [
      {
        crate: "roder-ext-disk-context",
        provides: ["Support library (no manifest)"],
        how: "A library that reads workspace files and local disk context into Roder sessions. The stock registry does not install it; file-backed context artifacts are handled by the core context system.",
        install: "Library",
      },
      {
        crate: "roder-ext-memory",
        provides: [
          "MemoryStore(sqlite-memory)",
          "ContextProvider(memory-context)",
          "ToolProvider(memory-tools)",
        ],
        how: "SQLite-backed project and global memory under {roder_home}/memory, with an optional embedding provider for vector recall. The default memory backend.",
        install: "Default backend",
      },
      {
        crate: "roder-ext-honcho",
        provides: [
          "MemoryStore(honcho-memory)",
          "ContextProvider(memory-context)",
          "ToolProvider(memory-tools)",
        ],
        how: "Remote Honcho workspace backend: a REST client maps memory scopes to Honcho sessions and peers, and semantic search is delegated to Honcho's hosted retrieval instead of local vectors.",
        install: "Config-selected",
      },
      {
        crate: "roder-ext-knowledge-md",
        provides: [
          "KnowledgeStore(markdown-knowledge)",
          "ToolProvider(knowledge-tools)",
          "ContextProvider(knowledge-context)",
        ],
        how: "Project knowledge base stored as Markdown files with YAML front matter under {roder_home}/knowledge. Exposes knowledge_* tools and, when recall is enabled, injects matching documents into context (default limit four).",
        install: "When enabled",
      },
    ],
  },
  {
    id: "persistence",
    title: "Session and thread persistence",
    intro:
      "Thread stores persist sessions, turn items, and events so resumes, forks, replays, and evals all read the same durable record.",
    extensions: [
      {
        crate: "roder-ext-mysql-session",
        provides: ["SessionStore(mysql)"],
        how: "MySQL port of the PostgreSQL session store: tenant-scoped thread metadata, events, item events, extension state, and context artifacts, with timestamps stored as unix microseconds to avoid MySQL TIMESTAMP range and timezone pitfalls.",
        install: "When configured",
      },
      {
        crate: "roder-ext-jsonl-thread-store",
        provides: ["ThreadStore(jsonl-thread-store)"],
        how: "Append-only JSONL event logs per thread under {roder_home}/threads/{thread_id}/, with a thread-index.json for listing, plus archive and restore support. The runtime keeps compaction boundaries and redacted lifecycle extension records so resumes can continue from compact state and flag interrupted turns that need recovery. The default store.",
        install: "Default",
      },
      {
        crate: "roder-ext-postgres-session",
        provides: ["ThreadStore(postgres-session)"],
        how: "Tenant-scoped PostgreSQL persistence for threads, context artifacts, and lifecycle extension state over async SQL, configured with a database_url. Built for multi-tenant hosted deployments.",
        install: "When configured",
      },
    ],
  },
  {
    id: "web-search",
    title: "Web search tools",
    intro:
      "Web search uses a canonical router plus optional provider-specific tools. The router exposes one unified web_search tool; namespaced mode installs the per-provider tools directly.",
    extensions: [
      {
        crate: "roder-ext-synthetic-search",
        provides: ["web_search backend (synthetic)"],
        how: "Wraps Synthetic's /v2/search HTTP API as a backend for the shared web_search tool.",
        install: "When configured",
      },
      {
        crate: "roder-ext-web-search",
        provides: ["ToolProvider(web-search)"],
        how: "The canonical web_search router: delegates each query to the configured backend (Firecrawl, Perplexity, Tavily, or Parallel) and normalizes results into one response shape.",
        install: "When enabled",
      },
      {
        crate: "roder-ext-firecrawl-search",
        provides: ["ToolProvider(firecrawl-search)"],
        how: "Firecrawl search API client exposing namespaced search and retrieval tools; also serves as a router backend.",
        install: "Router backend",
      },
      {
        crate: "roder-ext-perplexity-search",
        provides: ["ToolProvider(perplexity-search)"],
        how: "Perplexity raw Search API tools with request-id metadata extraction.",
        install: "Router backend",
      },
      {
        crate: "roder-ext-tavily-search",
        provides: ["ToolProvider(tavily-search)"],
        how: "Tavily search API adapter exposing Tavily-backed search tools.",
        install: "Router backend",
      },
      {
        crate: "roder-ext-parallel-search",
        provides: ["ToolProvider(parallel-search)", "Tool(parallel_extract)"],
        how: "Parallel.ai objective-oriented search and URL markdown extraction. It maps max_results, domain filters, location, and mode into Parallel V1 advanced_settings, auto-installs parallel_extract when Parallel is selected, and adds turn instructions for search-first/extract-deeper web workflows.",
        install: "Router backend",
      },
    ],
  },
  {
    id: "tools",
    title: "Tools, browser, VCS, and language",
    intro:
      "ToolProvider extensions add callable tools to the registry; the policy layer governs every invocation. This group also covers version control and workspace fork providers.",
    extensions: [
      {
        crate: "roder-ext-cua",
        provides: ["cua_* desktop tools"],
        how: "Desktop computer use through Cua Driver: a Linux runner or the local macOS desktop, chosen explicitly with no implicit fallback. Tools stay off until [cua] enabled = true.",
        install: "Opt-in config",
      },
      {
        crate: "roder-ext-browser-use",
        provides: ["browser_use_* tools"],
        how: "Runs the open-source browser-use MCP server (uvx --from 'browser-use[cli]' browser-use --mcp) over stdio. It starts on the first tool call with an allowlisted environment and stops with its browser when Roder exits.",
        install: "When enabled",
      },
      {
        crate: "roder-ext-github-review",
        provides: ["Review publisher(github)"],
        how: "Turns the structured findings of the read-only /review sub-turn into one GitHub pull-request review: a summary plus inline comments anchored to the diff. Publishes through the gh CLI (reusing gh auth) or REST with GITHUB_TOKEN, set by [review.publishers.github].mode.",
        install: "When configured",
      },
      {
        crate: "roder-ext-jev",
        provides: ["ToolProvider(jev)"],
        how: "Runs bounded browser goals in a thread-scoped Chrome session through Jev or OpenAI Decisions. Returns semantic DOM evidence, action effects, saved download results and optional completion verification. Request-aware waits, bounded frame reads and shared form-value generation reduce repeated work; opt-in DOM/image profiles retain approvals, origin restrictions and secret handling.",
        install: "Default · needs browser and decision credentials",
      },
      {
        crate: "roder-ext-chrome",
        provides: ["ToolProvider(chrome)"],
        how: "Registers chrome_* tools bound to the Roder browser-extension bridge, letting the agent inspect, control, debug, and record the user's live Chrome session.",
        install: "Default",
      },
      {
        crate: "roder-ext-webwright",
        provides: ["TaskExecutor(webwright.browser_task)", "ToolProvider(webwright)"],
        how: "Playwright-based browser automation: a background webwright.browser_task executor plus helper tools. Runs a shell preflight for Playwright dependencies and writes artifacts under Roder home.",
        install: "Default",
      },
      {
        crate: "roder-ext-mcp",
        provides: ["ToolProvider(mcp-tools)"],
        how: "Connects to configured MCP servers over streamable HTTP, registers their tools, and forwards optional per-thread bearer identity. Offline servers warn in discover mode or fail startup in discover_required mode.",
        install: "Opt-in",
      },
      {
        crate: "roder-ext-git",
        provides: ["VersionControlProvider(git)", "ForkProvider(git-worktree)"],
        how: "Shells out to git for status, diffs, snapshots, and line metadata, and creates linked git worktrees for workspace forks.",
        install: "Default",
      },
      {
        crate: "roder-ext-fork-rift",
        provides: ["ForkProvider(rift)"],
        how: "Copy-on-write workspace snapshots by shelling out to a configured rift binary (APFS clonefile, btrfs snapshots, reflinks) behind a narrow CLI adapter with typed errors, since the rift CLI is pre-1.0.",
        install: "Default · needs binary",
      },
      {
        crate: "roder-ext-zerolang",
        provides: ["ToolProvider(zerolang)"],
        how: "Invokes the configured zero compiler binary for diagnostics, graph inspection, validation, fix plans, and checked ProgramGraph edits (zerolang_edit, zerolang_check, and friends).",
        install: "Default · needs binary",
      },
      {
        crate: "roder-ext-task-ledger",
        provides: ["ToolProvider(task-ledger)"],
        how: "An in-process task_ledger.update tool that maintains a validated task snapshot — pending, in_progress, completed, blocked — with optional evidence per item.",
        install: "Default",
      },
      {
        crate: "roder-ext-verification",
        provides: ["ToolProvider(verification)"],
        how: "A verification_review gate tool for eval and non-interactive coding turns: the model submits structured completion evidence, and status, gap, and skip-reason rules are validated server-side.",
        install: "Default",
      },
    ],
  },
  {
    id: "policy",
    title: "Policy and local hooks",
    intro:
      "Policy contributors and local hooks participate in tool-call review alongside the core permission system.",
    extensions: [
      {
        crate: "roder-core",
        provides: ["LocalHookDispatcher"],
        how: "Loads `.roder/hooks.json` before falling back to `.codex/hooks.json`, dispatches Codex-compatible local hooks around sessions, prompts, approval requests, tool calls, compaction, subagents, and stop events, records hook diagnostics, runs SessionStart once for the opened thread session, and lets PreToolUse hooks deny or rewrite tool input before execution.",
        install: "Built in",
      },
      {
        crate: "roder-ext-plan-mode",
        provides: ["PolicyContributor(plan-mode)", "ToolProvider(plan-mode-tools)"],
        how: "Installs the plan-mode policy contributor plus the exit_plan_mode tool the model calls to leave planning and begin execution.",
        install: "Default",
      },
    ],
  },
  {
    id: "tasks",
    title: "Task executors and subagents",
    intro:
      "TaskExecutor extensions run background work outside the main turn; the SubagentDispatcher runs nested agents with their own budgets and tool registries.",
    extensions: [
      {
        crate: "roder-ext-task-process",
        provides: ["TaskExecutor(process)"],
        how: "Spawns background shell processes in the workspace (via the unix-local runner when remote), streaming stdout and stderr and tracking a process descriptor for stop and resume.",
        install: "Default",
      },
      {
        crate: "roder-ext-task-subagent",
        provides: ["TaskExecutor(subagent)"],
        how: "Background subagent tasks: deserializes task input and delegates to the first registered SubagentDispatcher, so it requires the subagents extension to be installed first.",
        install: "Opt-in",
      },
      {
        crate: "roder-ext-subagents",
        provides: [
          "SubagentDispatcher(in-process-subagents)",
          "ToolProvider(roder-subagents-task)",
          "ToolProvider(agent_swarm)",
        ],
        how: "An in-process dispatcher for child turns against the parent tool registry. Exposes task, bounded agent_swarm fanout, and Codex V2-style agent-control lifecycles with canonical paths, context forks, follow-up turns, mailbox-aware waiting, non-destructive interruption, and role/lane validation before child work starts.",
        install: "When enabled",
      },
    ],
  },
  {
    id: "notifications",
    title: "Notifications",
    intro:
      "NotificationSink extensions deliver turn and task lifecycle events (NeedsInput, TurnIdle, TaskCompleted, TaskFailed) to the user.",
    extensions: [
      {
        crate: "roder-ext-notify-terminal",
        provides: ["NotificationSink(terminal-bell)"],
        how: "Writes an ASCII bell to stderr for selected notification kinds, throttled to once every two seconds.",
        install: "Default",
      },
      {
        crate: "roder-ext-notify-desktop",
        provides: ["NotificationSink(desktop)"],
        how: "Best-effort native OS notifications via notify-rust when the desktop feature is enabled.",
        install: "When enabled",
      },
    ],
  },
  {
    id: "runners",
    title: "Remote runners",
    intro:
      "RemoteRunnerProvider extensions execute workspace commands and file I/O behind one common protocol covering files, commands, ports, snapshots, mounts, artifacts, and provider state. Most hosted runners share a single HTTP client from roder-ext-runner-hosted-common.",
    extensions: [
      {
        crate: "roder-ext-runner-unix-local",
        provides: ["RemoteRunnerProvider(unix-local)"],
        how: "Runs commands and file I/O directly against a canonical local workspace root with path-escape guards. No snapshot support.",
        install: "Default",
      },
      {
        crate: "roder-ext-runner-docker",
        provides: ["RemoteRunnerProvider(docker)"],
        how: "Starts a long-lived container with the workspace bind-mounted; commands and file ops run through docker exec, and snapshots use docker export.",
        install: "Default · needs Docker",
      },
      {
        crate: "roder-ext-runner-sprites",
        provides: ["RemoteRunnerProvider(sprites)"],
        how: "Fly Sprites sandboxes over HTTP and WebSocket: creates and restores sprites, applies policies, materializes runner manifests, and can deploy a managed remote app-server.",
        install: "Default · needs token",
      },
      {
        crate: "roder-ext-runner-blaxel",
        provides: ["RemoteRunnerProvider(blaxel)"],
        how: "First-party Blaxel Sandboxes provider over the control-plane plus per-sandbox process, filesystem, preview, and lifecycle APIs. It lazily initializes runner-bound threads on first approved workspace tool, routes coding tools into the selected sandbox, supports pause/resume plus durable detach/rejoin, reconciles standby/expiration policy, and proves tagged descendant cleanup before cancellation succeeds.",
        install: "Default · needs API key and workspace",
      },
      {
        crate: "roder-ext-runner-cloudflare",
        provides: ["RemoteRunnerProvider(cloudflare)"],
        how: "Hosted Cloudflare runner via the shared hosted-runner REST client.",
        install: "Default · needs token",
      },
      {
        crate: "roder-ext-runner-daytona",
        provides: ["RemoteRunnerProvider(daytona)"],
        how: "Hosted Daytona runner via the shared hosted-runner REST client.",
        install: "Default · needs key",
      },
      {
        crate: "roder-ext-runner-e2b",
        provides: ["RemoteRunnerProvider(e2b)"],
        how: "Hosted E2B runner via the shared hosted-runner REST client.",
        install: "Default · needs key",
      },
      {
        crate: "roder-ext-runner-modal",
        provides: ["RemoteRunnerProvider(modal)"],
        how: "Hosted Modal runner via the shared hosted-runner REST client.",
        install: "Default · needs token",
      },
      {
        crate: "roder-ext-runner-runloop",
        provides: ["RemoteRunnerProvider(runloop)"],
        how: "Hosted Runloop runner via the shared hosted-runner REST client.",
        install: "Default · needs key",
      },
      {
        crate: "roder-ext-runner-vercel",
        provides: ["RemoteRunnerProvider(vercel)"],
        how: "Hosted Vercel runner via the shared hosted-runner REST client.",
        install: "Default · needs token",
      },
    ],
  },
  {
    id: "infrastructure",
    title: "Infrastructure and support crates",
    intro:
      "These crates round out the extension system: one bridges out-of-process extensions, the others are libraries without runtime manifests of their own.",
    extensions: [
      {
        crate: "roder-extension-host",
        provides: ["Default registry builder"],
        how: "Composes the stock extension set into the runtime registry (build_default_registry). Its Cargo features decide which extensions a distribution contains: base is what the released binary ships, full enables everything.",
        install: "Library",
      },
      {
        crate: "roder-ext-process-host",
        provides: ["Dynamic: bridges any child-declared service"],
        how: "Spawns child processes declared in [[process_extensions]] config and speaks newline-delimited JSON-RPC over stdio, bridging the child's declared services (inference engines, event sinks, dispatchers, task executors) into the registry. This is how extensions written in any language plug in.",
        install: "Per config entry",
      },
      {
        crate: "roder-ext-runner-hosted-common",
        provides: ["Support library (no manifest)"],
        how: "The shared HTTP client implementing the hosted-runner session protocol (sessions, commands, files) used by the Cloudflare, Daytona, E2B, Modal, Runloop, and Vercel runner crates. Hosted runner commands can carry cancellation leases; Blaxel uses its provider-specific sandbox APIs.",
        install: "Library",
      },
    ],
  },
];

// Crates left out of the released `base` binary. Build with the Cargo feature (or `--features full`)
// to include them; Roder Desktop embeds the full build.
export const optInFeatures: Record<string, string> = {
  "roder-ext-vertex": "vertex",
  "roder-ext-opencode": "opencode",
  "roder-ext-fireworks": "fireworks",
  "roder-ext-poolside": "poolside",
  "roder-ext-cursor": "cursor",
  "roder-ext-xiaomi-mimo": "xiaomi-mimo",
  "roder-ext-kimi-code": "kimi-code",
  "roder-ext-synthetic": "synthetic",
  "roder-ext-deepseek": "deepseek",
  "roder-ext-hopper": "hopper",
  "roder-ext-antigravity-backend": "antigravity",
  "roder-ext-webwright": "webwright",
  "roder-ext-chrome": "chrome",
  "roder-ext-jev": "jev",
  "roder-ext-browser-use": "browser-use",
  "roder-ext-zerolang": "zerolang",
  "roder-ext-memory": "memory",
  "roder-ext-honcho": "honcho",
  "roder-ext-knowledge-md": "knowledge",
  "roder-ext-openai-embeddings": "embeddings",
  "roder-ext-google-embeddings": "embeddings",
  "roder-ext-zeroentropy-embeddings": "embeddings",
  "roder-ext-openai-images": "images",
  "roder-ext-google-images": "images",
  "roder-ext-openai-speech": "speech",
  "roder-ext-google-speech": "speech",
  "roder-ext-firecrawl-search": "firecrawl-search",
  "roder-ext-parallel-search": "parallel-search",
  "roder-ext-perplexity-search": "perplexity-search",
  "roder-ext-synthetic-search": "synthetic-search",
  "roder-ext-mysql-session": "mysql-session",
  "roder-ext-postgres-session": "postgres-session",
  "roder-ext-runner-blaxel": "hosted-runners",
  "roder-ext-runner-cloudflare": "hosted-runners",
  "roder-ext-runner-daytona": "hosted-runners",
  "roder-ext-runner-e2b": "hosted-runners",
  "roder-ext-runner-modal": "hosted-runners",
  "roder-ext-runner-runloop": "hosted-runners",
  "roder-ext-runner-sprites": "hosted-runners",
  "roder-ext-runner-vercel": "hosted-runners",
};
