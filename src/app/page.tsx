import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { SocialLink } from "@/components/Footer";
import {
  ArrowRightIcon,
  AtomIcon,
  GithubIcon,
  LayersIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
  ShieldIcon,
  SparkIcon,
} from "@/components/icons";
import { ProjectCard } from "@/components/ProjectCard";
import { ResearchList } from "@/components/ResearchList";
import { Reveal } from "@/components/Reveal";
import { projects } from "@/data/projects";
import { research } from "@/data/research";
import { site, skills } from "@/data/site";

const focusAreas = [
  {
    icon: SparkIcon,
    title: "Applied AI",
    body: "Speech recognition, retrieval-augmented generation and local LLMs, with evaluation suites that report honest numbers.",
  },
  {
    icon: ShieldIcon,
    title: "Secure systems",
    body: "Sandboxed execution, egress control, SSRF-safe replay and role-based access designed in from the start.",
  },
  {
    icon: LayersIcon,
    title: "Product engineering",
    body: "Full-stack web platforms for clients and users, from wireframes and PRDs to tested, deployed software.",
  },
  {
    icon: AtomIcon,
    title: "Scientific computing",
    body: "Automated, reproducible simulation pipelines for nuclear-physics research.",
  },
];

// Bracketed focus chips in the hero; each gets its own tint from the site palette.
const heroTags = [
  { label: "speech_ai", cls: "border-accent/40 bg-accent/5 text-accent" },
  { label: "secure_systems", cls: "border-pink-500/40 bg-pink-500/5 text-pink-600 dark:text-pink-400" },
  { label: "full_stack", cls: "border-sky-500/40 bg-sky-500/5 text-sky-700 dark:text-sky-400" },
  { label: "scientific_computing", cls: "border-emerald-500/40 bg-emerald-500/5 text-emerald-700 dark:text-emerald-400" },
];

// Bento layout on a 6-column grid: featured cards go two per row, the rest three per row.
// A short last row stretches its cards so no row is left half empty.
const colSpan = { 2: "lg:col-span-2", 3: "lg:col-span-3", 6: "lg:col-span-6" } as const;
function span(i: number, count: number, perRow: 2 | 3) {
  const lastRow = count % perRow;
  const inLastRow = lastRow > 0 && i >= count - lastRow;
  return colSpan[(inLastRow ? 6 / lastRow : 6 / perRow) as 2 | 3 | 6];
}
const featured = projects.filter((p) => p.featured);
const others = projects.filter((p) => !p.featured);
const grid = [
  ...featured.map((p, i) => ({ p, featured: true, span: span(i, featured.length, 2) })),
  ...others.map((p, i) => ({ p, featured: false, span: span(i, others.length, 3) })),
];

export default function Home() {
  const pad = (n: number) => String(n).padStart(2, "0");
  const stats = [
    { value: pad(projects.length), label: "projects" },
    { value: pad(focusAreas.length), label: "focus_areas" },
    { value: research.length ? pad(research.length) : "soon", label: research.length === 1 ? "research_project" : "research_projects" },
  ];
  const tech = Array.from(new Set(skills.flatMap((s) => s.items).filter((t) => t.length < 22)));

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden />
        <div className="pointer-events-none absolute -top-48 left-1/3 h-112 w-3xl -translate-x-1/2 rounded-full bg-accent/20 blur-3xl" aria-hidden />
        <div className="pointer-events-none absolute top-24 right-0 h-80 w-80 rounded-full bg-pink-500/10 blur-3xl" aria-hidden />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pt-12 pb-16 sm:px-8 sm:pt-24 sm:pb-28 lg:gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div>
            {/* Status pill: a glowing dot inside soft concentric rings */}
            <p className="animate-fade-up inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/5 py-1 pr-3.5 pl-1 font-mono text-[11px] font-medium tracking-wider text-emerald-700 uppercase backdrop-blur dark:text-emerald-300">
              <span aria-hidden className="relative flex size-5 items-center justify-center rounded-full bg-emerald-500/10">
                <span className="absolute size-3.5 rounded-full bg-emerald-500/20" />
                <span className="absolute size-full animate-ping rounded-full bg-emerald-500/20 [animation-duration:2.4s]" />
                <span className="relative size-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_2px] shadow-emerald-500/60" />
              </span>
              status: open_to_work
            </p>

            <h1 className="animate-fade-up mt-7 text-[clamp(2.5rem,11vw,4.5rem)] leading-[0.95] font-bold tracking-tighter [animation-delay:80ms]">
              <span className="text-name">{site.name}</span>
            </h1>
            <p className="animate-fade-up mt-5 font-mono text-base text-muted [animation-delay:140ms] sm:text-xl lg:text-2xl">
              {site.role}
              <span aria-hidden className="ml-1 inline-block h-[1em] w-[0.5em] translate-y-[0.15em] bg-accent" />
            </p>

            <ul className="animate-fade-up mt-7 flex flex-wrap gap-2 font-mono text-[11px] sm:gap-2.5 sm:text-xs [animation-delay:200ms]" aria-label="Focus areas">
              {heroTags.map((t) => (
                <li key={t.label} className={`rounded-md border px-2.5 py-1.5 tracking-wide uppercase sm:px-3 ${t.cls}`}>
                  [ {t.label} ]
                </li>
              ))}
            </ul>

            <p className="animate-fade-up mt-7 max-w-lg border-l-2 border-accent/50 pl-4 font-mono text-sm leading-relaxed text-muted [animation-delay:260ms]">
              <span className="text-accent">&gt;</span> I build reliable software, from speech AI to sandboxed developer tools.
            </p>

            <div className="animate-fade-up mt-9 flex flex-wrap items-center gap-3 font-mono text-sm [animation-delay:320ms]">
              <Link
                href="/#work"
                className="group inline-flex items-center gap-2 rounded-lg border border-accent/50 bg-accent/10 px-5 py-3 font-medium text-accent shadow-[0_0_24px_-6px] shadow-accent/50 transition hover:bg-accent/20"
              >
                view_work()
                <ArrowRightIcon width={15} height={15} className="transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface/80 px-5 py-3 font-medium backdrop-blur transition hover:border-fg/30 hover:bg-surface-2"
              >
                init_contact()
              </Link>
              {site.resume && (
                <a href={site.resume} className="inline-flex items-center rounded-lg border border-line px-5 py-3 font-medium transition hover:bg-surface-2">
                  view_resume<span className="text-accent">.pdf</span>
                </a>
              )}
              <div className="flex items-center">
                {site.socials.github && (
                  <SocialLink href={site.socials.github} label="GitHub">
                    <GithubIcon />
                  </SocialLink>
                )}
                <SocialLink href={site.socials.linkedin} label="LinkedIn">
                  <LinkedinIcon />
                </SocialLink>
              </div>
            </div>

            <dl className="animate-fade-up mt-10 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-subtle [animation-delay:380ms]">
              {stats.map((s) => (
                <div key={s.label} className="flex items-baseline gap-2">
                  <dd className="text-base font-semibold text-fg">{s.value}</dd>
                  <dt>{s.label}</dt>
                </div>
              ))}
            </dl>
          </div>

          <ProfileTerminal />
        </div>

        {/* Tech marquee */}
        <div className="marquee relative overflow-hidden border-y border-line bg-surface/60 py-4 backdrop-blur" aria-label="Technologies I use">
          <div className="flex w-max gap-3">
            {[...tech, ...tech].map((t, i) => (
              <span
                key={i}
                aria-hidden={i >= tech.length}
                className="rounded-full border border-line bg-bg px-3.5 py-1.5 font-mono text-xs whitespace-nowrap text-muted"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="relative isolate overflow-hidden">
        <Backdrop grid="at 85% 0%" glows={["-top-40 -left-40 bg-accent/10 dark:bg-accent/12", "top-1/2 -right-48 bg-pink-500/7 dark:bg-pink-500/8"]} />
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
            <Reveal>
              <SectionLabel n="01">About</SectionLabel>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                Engineering across the stack, <span className="text-subtle">backed by evidence.</span>
              </h2>
              <p className="mt-5 text-[17px] leading-relaxed text-muted">{site.intro}</p>
              <p className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1 text-sm text-subtle">
                <MapPinIcon width={15} height={15} /> {site.location}
              </p>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2">
              {focusAreas.map((f, i) => (
                <Reveal key={f.title} delay={i * 80}>
                  <div className="group h-full rounded-2xl border border-line bg-surface p-6 transition hover:border-accent/40">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-accent-soft text-accent transition group-hover:scale-110">
                      <f.icon width={20} height={20} />
                    </span>
                    <h3 className="mt-5 font-semibold">{f.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{f.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal className="mt-16">
            <h3 className="text-sm font-medium tracking-wide text-subtle uppercase">Toolkit</h3>
            <div className="mt-5 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
              {skills.map((s) => (
                <div key={s.group} className="bg-surface p-6">
                  <p className="font-medium">{s.group}</p>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {s.items.map((i) => (
                      <li key={i} className="rounded-md bg-surface-2 px-2.5 py-1 text-[13px] text-muted">
                        {i}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="relative isolate overflow-hidden border-t border-line bg-surface/50">
        <Backdrop grid="at 50% 0%" glows={["-top-48 left-1/2 -translate-x-1/2 bg-accent/10 dark:bg-accent/12", "bottom-0 -left-40 bg-pink-500/7 dark:bg-pink-500/8", "-right-40 bottom-1/3 bg-sky-500/7 dark:bg-sky-500/8"]} />
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24 lg:py-28">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <SectionLabel n="02">Selected work</SectionLabel>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Projects I&apos;ve built</h2>
              <p className="mt-3 max-w-2xl text-[17px] text-muted">
                Speech AI, sandboxed infrastructure, client platforms and research tooling. Each has a full case study.
              </p>
            </div>
            <p className="font-mono text-sm text-subtle">{String(projects.length).padStart(2, "0")} projects</p>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-6">
            {grid.map(({ p, featured, span }, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 80} className={span}>
                <ProjectCard project={p} featured={featured} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Research */}
      <section id="research" className="relative isolate overflow-hidden border-t border-line">
        <Backdrop grid="at 15% 0%" glows={["-top-40 -right-32 bg-accent/10 dark:bg-accent/12", "bottom-0 -left-40 bg-emerald-500/7 dark:bg-emerald-500/8"]} />
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24 lg:py-28">
          <Reveal>
            <SectionLabel n="03">Research</SectionLabel>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Research project</h2>
            <p className="mt-3 max-w-2xl text-[17px] text-muted">Physics-driven modelling, tested on real survey data.</p>
          </Reveal>
          <Reveal className="mt-12">
            <ResearchList items={research} />
          </Reveal>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative isolate overflow-hidden border-t border-line">
        <Backdrop grid="at 50% 100%" glows={["-bottom-48 left-1/4 bg-accent/10 dark:bg-accent/12", "-bottom-48 right-0 bg-pink-500/7 dark:bg-pink-500/8"]} />
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24 lg:py-28">
          <Reveal className="relative overflow-hidden rounded-2xl border border-line bg-surface sm:rounded-3xl">
            <div className="pointer-events-none absolute -top-32 -left-32 size-96 rounded-full bg-accent/10 blur-3xl" aria-hidden />
            <div className="pointer-events-none absolute -right-24 -bottom-32 size-96 rounded-full bg-pink-500/7 blur-3xl" aria-hidden />
            <div className="relative grid gap-10 p-5 sm:gap-12 sm:p-10 lg:grid-cols-[1fr_1.35fr] lg:p-14">
              <div>
                <SectionLabel n="04">Contact</SectionLabel>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">Let&apos;s build something together.</h2>
                <p className="mt-5 text-[17px] leading-relaxed text-muted">
                  Have a role, a project or a research collaboration in mind? Send a message and it goes straight to my inbox. I usually reply within a couple of days.
                </p>
                <div className="mt-8 space-y-2.5 text-sm">
                  <ContactRow href={`mailto:${site.email}`} icon={<MailIcon width={16} height={16} />} label={site.email} />
                  <ContactRow href={site.socials.linkedin} icon={<LinkedinIcon width={16} height={16} />} label="LinkedIn" external />
                  {site.socials.github && (
                    <ContactRow href={site.socials.github} icon={<GithubIcon width={16} height={16} />} label="GitHub" external />
                  )}
                </div>
              </div>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function ProfileTerminal() {
  return (
    <div className="animate-fade-up relative [animation-delay:200ms]">
      <div className="absolute -inset-2 rounded-3xl sm:-inset-4 bg-linear-to-br from-accent/30 via-transparent to-pink-500/20 blur-2xl" aria-hidden />
      <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950/95 font-mono text-[12px] text-zinc-300 sm:text-[13px] shadow-2xl shadow-black/30">
        <div className="flex items-center gap-1.5 border-b border-zinc-800 px-4 py-3">
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
          <span className="ml-3 text-xs text-zinc-500">~/portfolio</span>
        </div>
        <div className="space-y-4 p-4 leading-relaxed sm:p-5">
          <div>
            <Prompt cmd="whoami" />
            <p className="text-white">{site.name}</p>
            <p className="text-zinc-500">{site.role}</p>
          </div>
          <div>
            <Prompt cmd="ls projects/" />
            <p className="grid grid-cols-2 gap-x-4 text-indigo-300">
              {projects.map((p) => (
                <Link key={p.slug} href={`/projects/${p.slug}`} className="truncate hover:text-white hover:underline">
                  {p.slug}/
                </Link>
              ))}
            </p>
          </div>
          <div>
            <Prompt cmd="cat focus.txt" />
            <p className="text-emerald-300">applied-ai · secure-systems · product · science</p>
          </div>
          <p>
            <span className="text-pink-400">❯</span> <span className="inline-block h-4 w-2 translate-y-0.5 bg-zinc-300" />
          </p>
        </div>
      </div>
    </div>
  );
}

function Prompt({ cmd }: { cmd: string }) {
  return (
    <p>
      <span className="text-pink-400">❯</span> <span className="text-zinc-100">{cmd}</span>
    </p>
  );
}

function ContactRow({ href, icon, label, external }: { href: string; icon: React.ReactNode; label: string; external?: boolean }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className="group flex items-center gap-3 rounded-xl border border-transparent p-1.5 text-muted transition hover:border-line hover:bg-bg hover:text-fg"
    >
      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-line bg-bg">{icon}</span>
      <span className="min-w-0 break-all">{label}</span>
      <ArrowRightIcon width={14} height={14} className="ml-auto -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
    </a>
  );
}

// Ambient background for a section: a faint grid that fades out from one point, plus soft colour glows.
// Sits behind the content (the section is `isolate`, this layer is -z-10).
function Backdrop({ grid, glows }: { grid: string; glows: string[] }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div
        className="bg-grid absolute inset-0 opacity-50 dark:opacity-60"
        style={{ maskImage: `radial-gradient(ellipse 60% 70% ${grid}, #000 10%, transparent 75%)` }}
      />
      {glows.map((g) => (
        <div key={g} className={`absolute size-72 rounded-full blur-3xl sm:size-120 ${g}`} />
      ))}
    </div>
  );
}

function SectionLabel({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3 font-mono text-xs font-medium tracking-widest text-accent uppercase">
      <span className="text-subtle">{n}</span>
      <span className="h-px w-8 bg-accent/50" />
      {children}
    </p>
  );
}
