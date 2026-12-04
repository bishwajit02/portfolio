// Public URL for the sitemap, robots.txt and metadata. Set NEXT_PUBLIC_SITE_URL; on Vercel the
// production domain is used automatically. Otherwise a production build warns, because the
// sitemap would point at localhost.
function siteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  if (process.env.NODE_ENV === "production") {
    console.warn("NEXT_PUBLIC_SITE_URL is not set: sitemap, robots.txt and metadata will point to localhost.");
  }
  return "http://localhost:3000";
}

export const site = {
  name: "Bishwajit Karmakar",
  role: "Software Engineer · AI & Full-Stack",
  intro:
    "I work across the stack: real-time speech recognition for Bangla, secure sandboxes and developer tooling, production web platforms for clients, and automation for scientific research. I care about systems that are measured honestly, secured by design and pleasant to use.",
  email: "bishwajitkmk22@gmail.com",
  location: "Bangladesh",
  url: siteUrl(),
  socials: {
    // Hidden for now: put "https://github.com/bishwajitkmk" back here to show GitHub links again.
    github: "",
    linkedin: "https://www.linkedin.com/in/bishwajit-karmakar-04290b19a/",
  },
  // Drop a PDF at public/resume.pdf and set this to "/resume.pdf" to show a Résumé button.
  resume: "",
};

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "Go", "C++", "SQL"],
  },
  {
    group: "AI & Data",
    items: ["Whisper / ASR", "PyTorch", "Hugging Face", "RAG & FAISS", "Ollama / local LLMs", "Evaluation (WER/CER)"],
  },
  {
    group: "Backend",
    items: ["FastAPI", "Flask", "SQLAlchemy & Alembic", "PostgreSQL", "Redis", "WebSockets"],
  },
  {
    group: "Frontend",
    items: ["React 19", "Next.js", "Vite", "Tailwind CSS", "TanStack Query", "Monaco & xterm.js"],
  },
  {
    group: "Infrastructure",
    items: ["Linux", "Docker & Compose", "gVisor / Firecracker", "Firebase", "Cloudflare R2 / S3", "GitHub Actions", "Caddy"],
  },
  {
    group: "Practices",
    items: ["Security & threat modelling", "Automated testing (pytest, Vitest, Playwright)", "ADRs & PRDs", "Reproducible research"],
  },
];
