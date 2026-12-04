// All portfolio projects live here.
// To add links later, fill in `links` on a project: { github, live, demo, docs }.
// Any link left empty is simply not rendered.

export type ProjectLinks = {
  github?: string;
  live?: string;
  demo?: string;
  docs?: string;
};

export type FeatureGroup = {
  title: string;
  items: string[];
};

export type Metric = {
  value: string;
  label: string;
};

export type InstallStep = {
  label: string;
  command: string;
  language?: string; // shown in the code block header, e.g. "bash"
};

export type Install = {
  title: string;
  description?: string;
  steps: InstallStep[];
  note?: string;
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  status: string;
  context?: string;
  summary: string;
  problem: string[];
  highlights: string[];
  metrics?: Metric[];
  metricsNote?: string;
  features: FeatureGroup[];
  architecture: string[];
  stack: { layer: string; tech: string }[];
  install?: Install;
  tags: string[];
  links: ProjectLinks;
  accent: string; // tailwind gradient classes for the card visual
  featured?: boolean; // shown first, as a large card with metrics
};

export const projects: Project[] = [
  {
    slug: "bangla-call-assist",
    featured: true,
    title: "Bangla Call Assist",
    tagline: "Real-time speech AI for Bangla and Bangla-English call-centre conversations.",
    category: "AI / Speech",
    status: "In development",
    summary:
      "Transcribes phone calls in Bangla and code-mixed Bangla-English, live over a WebSocket or from audio files, then summarises the call, tags sentiment and complaint type, and suggests a reply grounded in a knowledge base. It ships with a reproducible evaluation suite that measures how accuracy changes with fine-tuning, code-mixing and 8 kHz telephony audio.",
    problem: [
      "Bangla is under-resourced: general-purpose speech models are trained mostly on English.",
      "Real calls are code-mixed: agents and customers switch between Bangla and English mid-sentence.",
      "Phone audio is degraded: calls arrive as 8 kHz G.711 μ-law, discarding everything above 4 kHz.",
      "The project measures each of these effects separately, then builds a working real-time assistant on top of the best configuration.",
    ],
    highlights: [
      "Live streaming ASR over WebSocket with Silero VAD, partial transcripts every second and a final at end of speech",
      "Agent-assist panel: summary, sentiment, complaint type and RAG-grounded replies from a local LLM (Gemma 3 via Ollama)",
      "Reads typos, phonetic spelling and romanized Bangla (\"taka pathate partasi na\") and shows how it understood each message",
      "Whole system fits in 4 GB of VRAM: Whisper on the GPU, VAD, embeddings and LLM on the CPU",
    ],
    metrics: [
      { value: "67% → 92%", label: "Complaint-type accuracy on noisy held-out messages" },
      { value: "77% → 86%", label: "Sentiment accuracy on the clean set" },
      { value: "4 GB", label: "VRAM budget for the full pipeline (GTX 1650)" },
    ],
    metricsNote:
      "Accuracy gains come from a Banglish lexicon and from reading each message on its own, without the retrieved FAQ text. WER results are published only after measured runs.",
    features: [
      {
        title: "Speech recognition",
        items: [
          "Batch transcription of Bangla and Bangla-English audio with Whisper",
          "General model (whisper-small) compared with a Bangla fine-tune (whisper-small-bn)",
          "Fast inference with faster-whisper (CTranslate2, int8)",
        ],
      },
      {
        title: "Real-time streaming",
        items: [
          "WebSocket endpoint accepting 16 kHz, 16-bit mono PCM chunks",
          "Silero VAD for speech start and end events",
          "Latency logging: end-of-speech-to-final time and real-time factor",
          "Long utterances cut at the quietest frame to keep each transcription bounded",
        ],
      },
      {
        title: "Agent assist",
        items: [
          "Call summary, sentiment and complaint tagging with a local LLM",
          "Suggested replies grounded in a FAISS-indexed knowledge base",
          "Conversation with short-term memory: 10 messages, a heads-up at the 7th, automatic wipe after the 10th",
          "Text chat mode with neural Bangla and English spoken replies (edge-tts)",
        ],
      },
      {
        title: "Evaluation",
        items: [
          "WER and CER with a Bangla-aware text normaliser",
          "Code-mixed test set scored three ways to separate recognition errors from script mismatches",
          "Telephony simulation via an 8 kHz μ-law round trip",
          "Results logged to CSV (optionally MLflow) with a written error analysis",
        ],
      },
    ],
    architecture: [
      "Offline evaluation and the live call path share the same ASR module, so the accuracy measured offline is the accuracy of the model the live demo runs.",
      "Browser mic → PCM over WebSocket → Silero VAD → streaming transcriber (partials + final) → LLM with FAISS retrieval → agent-assist panel.",
      "Transcription runs on a worker thread separate from audio intake, with at most one partial in flight.",
    ],
    stack: [
      { layer: "ASR", tech: "OpenAI Whisper, faster-whisper (CTranslate2, int8)" },
      { layer: "Deep learning", tech: "PyTorch, Hugging Face Transformers" },
      { layer: "VAD & audio", tech: "Silero VAD, ffmpeg, torchaudio" },
      { layer: "API", tech: "FastAPI, Uvicorn, WebSockets" },
      { layer: "LLM & retrieval", tech: "Ollama (Gemma 3 4B), multilingual-e5-small, FAISS" },
      { layer: "Frontend", tech: "HTML + JavaScript (Web Audio API)" },
      { layer: "Quality", tech: "jiwer, pytest, MLflow (optional)" },
      { layer: "Packaging", tech: "Docker, Docker Compose" },
    ],
    tags: ["Python", "Whisper", "FastAPI", "RAG", "LLM", "WebSockets"],
    links: {},
    accent: "from-emerald-500 via-teal-500 to-cyan-600",
  },
  {
    slug: "unpilot",
    featured: true,
    title: "Unpilot",
    tagline: "A web IDE with zero AI. Just you, your code, and a real terminal.",
    category: "Developer Tools / Infrastructure",
    status: "Pre-alpha · v0.1 core loop working",
    summary:
      "A browser-based coding environment for deliberate practice. It gives you Monaco, a real Linux terminal in an isolated sandbox, one-click execution for Python, JavaScript/TypeScript and C++, live previews and an extension system, and it does not let AI write your code. The no-AI rule is enforced by the network and the extension policy, not by a settings toggle.",
    problem: [
      "AI pair programmers are useful at work, but for learning they cut out the struggle: recalling syntax, reading errors, getting the logic wrong and finding out why.",
      "Most editors ship AI by default, and switching it off is a setting you can switch back on.",
      "Unpilot puts the decision at the infrastructure level, so every line in your file is one you typed.",
    ],
    highlights: [
      "Five-layer AI-free guarantee: product, deny-by-default network egress, browser CSP, extension policy and edit provenance",
      "Real PTY terminal per workspace in a gVisor sandbox (Firecracker microVMs planned for production)",
      "Practice modes (Normal, Focus, Interview) with paste policies, timers and session reports",
      "CI fails the build if any blocked AI endpoint becomes reachable from a sandbox",
    ],
    metrics: [
      { value: "< 150 ms", label: "Target p50 for a Python \"hello world\" run" },
      { value: "< 900 ms", label: "Target p50 for C++ single-file compile + run" },
      { value: "5 layers", label: "Of AI-free enforcement" },
    ],
    metricsNote: "Latency figures are design budgets the system is built and load-tested against, not measured results yet.",
    features: [
      {
        title: "Editor",
        items: [
          "Monaco with multi-file tabs, split panes, multi-cursor and regex find/replace",
          "Language intelligence only from deterministic language servers (basedpyright, clangd, typescript-language-server)",
          "Format on save, quick open, command palette and ripgrep search",
          "Git integration: status, diff, stage/commit, branch switch",
        ],
      },
      {
        title: "Execution",
        items: [
          "Run button / Ctrl+Enter with sensible per-language defaults",
          "stdin panel and test-case runner for competitive-programming practice",
          "Run configurations for multi-file projects",
          "Wall time, CPU time, peak memory and exit code shown for each run",
        ],
      },
      {
        title: "Web & docs",
        items: [
          "Live HTML/CSS/JS preview in a sandboxed iframe with hot reload",
          "Port forwarding to private preview URLs",
          "Markdown with Mermaid and KaTeX, plus reStructuredText, AsciiDoc and Org previews",
        ],
      },
      {
        title: "Workspaces & extensions",
        items: [
          "Persistent workspaces with templates, Git/zip import and snapshots",
          "Extension API: themes, grammars, snippets, keymaps, linters, language servers",
          "Extensions run in a network-less sandboxed iframe from a curated registry",
          ".vsix import of static parts (themes, grammars, snippets)",
        ],
      },
    ],
    architecture: [
      "Go control plane (API, WebSocket gateway, orchestrator) manages sandbox lifecycle, warm pools and scheduling.",
      "A static Go agent inside each sandbox handles the PTY, file system, runs and the LSP bridge over a binary msgpack protocol.",
      "Sandbox egress goes through an allowlist proxy only (PyPI, npm, apt, vcpkg, GitHub), with an AI blocklist applied as a second check.",
    ],
    stack: [
      { layer: "Frontend", tech: "React 19, TypeScript, Vite, Monaco, xterm.js, Zustand, TanStack Query, Tailwind" },
      { layer: "Control plane", tech: "Go services: API, gateway, orchestrator" },
      { layer: "Isolation", tech: "Docker + gVisor (dev), Firecracker microVMs on KVM (prod)" },
      { layer: "Data", tech: "PostgreSQL 16, Redis/Valkey, S3-compatible storage" },
      { layer: "Egress & caches", tech: "Envoy/Squid allowlist proxy, devpi, Verdaccio, apt-cacher-ng" },
      { layer: "Auth", tech: "OIDC (GitHub/Google) + magic link, HttpOnly cookies" },
      { layer: "Observability", tech: "OpenTelemetry, Prometheus, Grafana, Loki" },
      { layer: "Edge", tech: "Caddy with automatic TLS and wildcard preview subdomains" },
    ],
    tags: ["Go", "React", "TypeScript", "gVisor", "Sandboxing", "LSP"],
    links: {},
    accent: "from-violet-500 via-indigo-500 to-blue-600",
  },
  {
    slug: "traceback",
    title: "Traceback",
    tagline: "Turn a production bug report into a repeatable test case.",
    category: "Developer Tools / Observability",
    status: "MVP",
    summary:
      "Traceback captures failures from Python/FastAPI applications, groups them into incidents, replays the captured request against a safe local or staging target, and saves it as a regression case that proves a fix works, either in the dashboard or from CI with the CLI.",
    problem: [
      "Production bugs are often hard to reproduce: the request that broke things is gone by the time someone looks.",
      "Traceback keeps the failing request, replays it safely and turns it into a regression test that fails until the bug is fixed.",
    ],
    highlights: [
      "Drop-in FastAPI/ASGI middleware SDK that fails open, so it never breaks the host application",
      "Guarded replay with SSRF protection: metadata endpoints, private ranges, redirects and connect-time DNS checks",
      "Secrets redacted before persistence; ingestion is idempotent under concurrency",
      "CLI with JUnit output and exit codes, so regression cases run in CI",
    ],
    features: [
      {
        title: "Capture & triage",
        items: [
          "SDK captures failing requests and responses, preserving the original response",
          "Failures grouped into incidents with filters, pagination and stats",
          "Retention purge and readiness/liveness endpoints for operations",
        ],
      },
      {
        title: "Replay & regression",
        items: [
          "Replay a captured request against a configured local or staging target",
          "Save a replay as a regression case with an expected status",
          "Response diffs, run history and pass/fail per case",
          "Run every case from CI with `traceback run --target …`",
        ],
      },
      {
        title: "Security",
        items: [
          "Session auth with CSRF protection and cross-project isolation",
          "Replay SSRF rules, size limits and time limits",
          "API refuses to start in production with a default secret or private-network replay enabled",
          "Written threat model and architecture decision records",
        ],
      },
    ],
    architecture: [
      "FastAPI backend with SQLAlchemy 2 and Alembic on PostgreSQL handles auth, ingestion, incidents, replay, regression cases and CI endpoints.",
      "React + TypeScript dashboard, also runnable against an in-browser mock API for frontend work without a backend.",
      "End-to-end Playwright test walks the full MVP: register → key → real SDK capture → incident → replay → case fails → fix → case passes.",
    ],
    stack: [
      { layer: "Backend", tech: "FastAPI, SQLAlchemy 2, Alembic, PostgreSQL" },
      { layer: "SDK & CLI", tech: "Python ASGI middleware + traceback CLI" },
      { layer: "Frontend", tech: "React, TypeScript, Vite, Tailwind, TanStack Query, React Router" },
      { layer: "Testing", tech: "pytest (real Postgres), Vitest, Playwright" },
      { layer: "Tooling", tech: "Docker Compose, ruff" },
    ],
    install: {
      title: "Install the SDK",
      description:
        "The SDK ships as one package: FastAPI/ASGI middleware that captures failures, plus the traceback CLI for running regression cases.",
      steps: [
        { label: "Install from PyPI", command: "pip install traceback-sdk", language: "bash" },
        { label: "Import in your app", command: "import traceback_sdk", language: "python" },
        {
          label: "Run regression cases from a terminal or CI",
          command: "TRACEBACK_API_KEY=tb_… traceback run --target http://localhost:9101",
          language: "bash",
        },
      ],
      note: "Get an ingestion key (tb_…) from your project in the Traceback dashboard.",
    },
    tags: ["Python", "FastAPI", "PostgreSQL", "React", "Security", "Testing"],
    links: {},
    accent: "from-rose-500 via-orange-500 to-amber-500",
  },
  {
    slug: "white-crane",
    title: "White Crane Training Collective",
    tagline: "Public website and role-gated dashboard with a clinical-directory workflow.",
    category: "Client Work / Full-Stack",
    status: "Client project",
    context: "Built for a training organisation as client work with Autolinium.",
    summary:
      "A public website plus a role-gated dashboard for a training collective. Its core is a DBT clinical directory with an application → review → publish workflow, alongside trainings, resources, subscribers and a lightweight CMS for landing content. Built from a 28-screen wireframe set to a written PRD.",
    problem: [
      "The organisation needed one place for the public to browse trainings, find clinicians and apply to the directory, and for staff to review applications and manage content.",
      "Different staff roles must see only their part of the dashboard, and directory listings must expire unless renewed.",
    ],
    highlights: [
      "Four roles (board, trainer, directorate, public), enforced on the API as the source of truth and mirrored in the router",
      "Directory workflow: apply → review (approve, decline, request info) → listing, with yearly renewals and automatic hiding when overdue",
      "Invite-based onboarding, password resets and transactional email with Jinja templates",
      "Presigned uploads to S3-compatible storage (Cloudflare R2) and CSV export of subscribers",
    ],
    features: [
      {
        title: "Public site",
        items: [
          "Home, About, trainings (list, upcoming, detail) and resources",
          "Searchable clinical directory with an application form",
          "Newsletter subscribe with confirmation and a contact form",
        ],
      },
      {
        title: "Dashboard",
        items: [
          "Role-based sidebar and landing page per role",
          "Applications queue, review screen, listings and renewals due",
          "Trainings CRUD with a built-in registration form",
          "Resources, subscribers, users, board members and landing content",
        ],
      },
      {
        title: "Engineering",
        items: [
          "Typed API client with cookie-based token refresh",
          "Frontend can run fully on in-memory mock data for demos and QA",
          "CI runs lint, typecheck, build, ruff and pytest on every change",
        ],
      },
    ],
    architecture: [
      "React 19 + Vite frontend with lazy-loaded routes, TanStack Query and react-hook-form + zod validation.",
      "FastAPI backend with SQLAlchemy 2 + Alembic on PostgreSQL 16; JWT in httpOnly cookies with bcrypt password hashing.",
      "Design tokens map 1:1 to the wireframe placeholders, so client branding drops in without code changes.",
    ],
    stack: [
      { layer: "Frontend", tech: "React 19, Vite, TypeScript, React Router 7, TanStack Query, Tailwind v4" },
      { layer: "Forms", tech: "react-hook-form + zod" },
      { layer: "Backend", tech: "FastAPI, SQLAlchemy 2, Alembic, Pydantic v2" },
      { layer: "Auth", tech: "JWT (httpOnly cookies), bcrypt, invites" },
      { layer: "Data & storage", tech: "PostgreSQL 16, Cloudflare R2 (S3)" },
      { layer: "Email", tech: "Resend / Postmark, Jinja2 templates, Mailpit locally" },
      { layer: "Tooling", tech: "pnpm, uv, Docker Compose, GitHub Actions" },
    ],
    tags: ["React", "TypeScript", "FastAPI", "PostgreSQL", "RBAC", "Client"],
    links: { live: "https://whitecranetraining.org/" },
    accent: "from-sky-500 via-blue-500 to-indigo-600",
  },
  {
    slug: "pinstack",
    title: "Pinstack",
    tagline: "A fast, good-looking Kanban workspace with infinite idea canvases.",
    category: "Product / Web App",
    status: "Live · v1.0",
    summary:
      "A Kanban management system that pairs Notion-like simplicity with Trello-like power, built for creators and developers who value speed, aesthetics and organisation. Beyond the board, Pinstack adds PureRef-style infinite canvases for collecting references, with folder sharing and role-based access.",
    problem: [
      "Task boards and reference boards usually live in separate tools.",
      "Pinstack keeps project flow and visual research in one fast workspace, without needing a paid storage bucket.",
    ],
    highlights: [
      "Fluid drag-and-drop Kanban with priorities, due dates, attachments, GitHub links and @mentions",
      "Infinite canvases with pan/zoom and embeds for YouTube, Figma, CodePen, Spotify and more",
      "Folder sharing as Visitor, Commenter or Editor, enforced by Firestore security rules",
      "Per-user 100 MB upload quota charged and refunded atomically in security rules, so it can't be bypassed from the client",
    ],
    features: [
      {
        title: "Kanban",
        items: [
          "To Do, In Progress and Done columns with smooth drag and drop",
          "Priorities, due dates, image attachments and linked repositories",
          "Kanban and spreadsheet-style table views with live statistics",
        ],
      },
      {
        title: "Ideas (infinite canvases)",
        items: [
          "Paste or drop images, files, text and links",
          "360p thumbnails on the canvas, full-quality originals on click",
          "Originals stored in 1 MB Firestore chunks, up to 8 MB per file",
        ],
      },
      {
        title: "Platform",
        items: [
          "Firebase Auth (Google and email/password)",
          "Dark and light themes that follow system preference",
          "Hosting with CSP, HSTS and long-lived caching for hashed assets",
        ],
      },
    ],
    architecture: [
      "React 19 SPA on Firebase Hosting; all data, including image chunks, lives in Firestore.",
      "Firestore security rules enforce sharing roles, unique folder names and upload quotas server-side, with a rules test suite run against the emulators.",
      "Custom atomic design system (Button, Input, Badge, Card, Modal) with Framer Motion animations.",
    ],
    stack: [
      { layer: "Frontend", tech: "React 19, Tailwind CSS 4" },
      { layer: "Animation", tech: "Framer Motion 12" },
      { layer: "Backend", tech: "Firebase 11: Firestore, Auth, Hosting" },
      { layer: "Interaction", tech: "@hello-pangea/dnd, React Icons" },
    ],
    tags: ["React", "Firebase", "Tailwind", "Framer Motion"],
    links: { live: "https://pinstack.xyz" },
    accent: "from-fuchsia-500 via-pink-500 to-rose-500",
  },
  {
    slug: "talys-xenon-automation",
    title: "TALYS Xenon Neutron-Capture Automation",
    tagline: "Automated nuclear-reaction simulations across level-density and photon-strength models.",
    category: "Scientific Computing / Nuclear Physics",
    status: "Research tooling",
    summary:
      "An automated workflow for studying neutron-capture cross sections of xenon isotopes (¹²⁸Xe and ¹³⁰Xe) with TALYS. It sweeps every combination of Nuclear Level Density (NLD) and Photon Strength Function (PSF) models, then extracts the (n,γ) cross sections, averages them into energy bins and produces CSV datasets and comparison plots.",
    problem: [
      "Neutron-capture cross sections depend strongly on the nuclear models chosen, and running every NLD–PSF combination by hand is slow and error-prone.",
      "The automation makes the full model space reproducible, so model-to-model variations and energy dependence can be studied systematically.",
    ],
    highlights: [
      "Generates TALYS inputs, runs simulations and parses xs000000.tot output for every NLD × PSF combination",
      "Energy-bin averaging of (n,γ) cross sections with per-model CSV output",
      "Individual and combined model-comparison plots for sensitivity analysis",
      "Compares legacy and modern TALYS models for astrophysically relevant capture",
    ],
    features: [
      {
        title: "Pipeline",
        items: [
          "Select isotope → NLD model → PSF model",
          "Generate input, run TALYS, extract the (n,γ) cross section",
          "Average into energy bins, save CSV, plot",
          "Repeat across the full model space, then build combined comparisons",
        ],
      },
      {
        title: "Science questions",
        items: [
          "Sensitivity of capture cross sections to nuclear inputs",
          "Energy dependence of the cross section",
          "Differences between legacy and modern TALYS models",
        ],
      },
    ],
    architecture: [
      "Python orchestration around the TALYS nuclear-reaction code, run under WSL on Linux.",
      "Outputs are organised per isotope and model pair for reproducible re-runs and easy extension with new models or energy ranges.",
    ],
    stack: [
      { layer: "Simulation", tech: "TALYS nuclear-reaction code" },
      { layer: "Automation", tech: "Python" },
      { layer: "Analysis", tech: "CSV datasets, scientific plotting" },
      { layer: "Environment", tech: "Linux (WSL), Git" },
    ],
    tags: ["Python", "Nuclear Physics", "Simulation", "Data Analysis"],
    links: {},
    accent: "from-amber-500 via-yellow-500 to-lime-500",
  },
  {
    slug: "securebank",
    title: "SecureBank",
    tagline: "A full-stack bank management system with JWT auth and an admin panel.",
    category: "Full-Stack / Web App",
    status: "Core complete",
    summary:
      "A bank management system with a Python Flask API and a React frontend. Users hold multiple accounts and can deposit, withdraw and transfer between them, while administrators monitor users, transactions and system statistics.",
    problem: [
      "A practical exercise in building the core of a financial system correctly: authentication, account integrity and a clear transaction record.",
    ],
    highlights: [
      "JWT authentication with access and refresh tokens, and automatic token refresh in the client",
      "Multi-account support (savings, checking, business) with auto-generated account numbers",
      "Deposits, withdrawals and inter-account transfers with reference numbers and history",
      "Admin panel for user management, transaction oversight and system statistics",
    ],
    features: [
      {
        title: "Security",
        items: [
          "Werkzeug password hashing",
          "Protected routes with role-based access control",
          "Input validation and sanitisation",
        ],
      },
      {
        title: "Banking",
        items: [
          "Real-time balance tracking and account status management",
          "Transaction history with detailed records",
          "Dashboard with statistics and recent transactions",
        ],
      },
    ],
    architecture: [
      "Flask API organised into models, routes, services and validators, with SQLAlchemy on SQLite (upgradeable to PostgreSQL).",
      "React 18 frontend with a context-based auth store and an Axios service layer.",
    ],
    stack: [
      { layer: "Backend", tech: "Flask, SQLAlchemy, Flask-JWT-Extended, Flask-CORS" },
      { layer: "Database", tech: "SQLite (PostgreSQL-ready)" },
      { layer: "Frontend", tech: "React 18, React Router, Axios, Tailwind CSS, Vite" },
    ],
    tags: ["Python", "Flask", "React", "JWT", "SQLAlchemy"],
    links: {},
    accent: "from-slate-500 via-slate-600 to-zinc-700",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
