import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon, TerminalIcon } from "@/components/icons";
import { LinkButtons } from "@/components/LinkButtons";
import { CodeBlock } from "@/components/CodeBlock";
import { ProjectArt } from "@/components/ProjectArt";
import { getProject, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.tagline,
    openGraph: { title: project.title, description: project.summary },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <article>
      <header className="relative overflow-hidden">
        <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden />
        <div className={`pointer-events-none absolute -top-40 left-1/2 h-96 w-3xl -translate-x-1/2 rounded-full bg-linear-to-r ${project.accent} opacity-20 blur-3xl`} aria-hidden />
        <div className="relative mx-auto max-w-5xl px-5 pt-10 sm:px-8 sm:pt-14">
          <Link href="/#work" className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/70 px-3 py-1.5 text-sm text-muted backdrop-blur transition hover:text-fg">
            <ArrowLeftIcon width={15} height={15} /> All projects
          </Link>
          <p className="mt-8 font-mono text-xs font-medium sm:mt-10 tracking-widest text-accent uppercase">{project.category}</p>
          <h1 className="mt-3 text-[clamp(2rem,8vw,3.75rem)] leading-tight font-semibold tracking-tight text-balance">{project.title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed sm:text-xl text-pretty text-muted">{project.tagline}</p>
          {project.context && <p className="mt-3 text-sm text-subtle">{project.context}</p>}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <LinkButtons links={project.links} />
            {project.install && (
              <a href="#get-started" className="inline-flex max-w-full items-center gap-2 rounded-lg border border-line bg-surface px-4 py-2.5 font-mono text-sm transition hover:bg-surface-2">
                <TerminalIcon width={16} height={16} className="shrink-0 text-accent" />
                <span className="min-w-0 truncate">{project.install.steps[0].command}</span>
              </a>
            )}
          </div>
          <div className="mt-10 rounded-2xl border border-line bg-surface p-1.5 sm:mt-12 sm:rounded-3xl sm:p-2 shadow-2xl shadow-black/5">
            <ProjectArt project={project} size="hero" />
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-5xl gap-12 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1fr_17rem] lg:gap-14">
        <div className="min-w-0 space-y-14">
          <Block title="Overview">
            <p className="text-[17px] leading-relaxed">{project.summary}</p>
          </Block>

          {project.install && (
            <section id="get-started" className="scroll-mt-24">
              <h2 className="mb-2 text-sm font-medium tracking-wide text-subtle uppercase">Get started</h2>
              <p className="text-xl font-semibold tracking-tight">{project.install.title}</p>
              {project.install.description && <p className="mt-2 text-[15px] leading-relaxed text-muted">{project.install.description}</p>}
              <ol className="mt-6 space-y-5">
                {project.install.steps.map((step, i) => (
                  <li key={step.command} className="flex gap-4">
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-fg font-mono text-xs text-bg">{i + 1}</span>
                    <div className="min-w-0 flex-1">
                      <p className="mb-2 pt-0.5 text-sm font-medium">{step.label}</p>
                      <CodeBlock code={step.command} language={step.language} />
                    </div>
                  </li>
                ))}
              </ol>
              {project.install.note && <p className="mt-4 text-sm text-subtle">{project.install.note}</p>}
            </section>
          )}

          <Block title="The problem">
            <ul className="space-y-3">
              {project.problem.map((p) => (
                <li key={p} className="flex gap-3 text-[16px] leading-relaxed text-muted">
                  <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                  {p}
                </li>
              ))}
            </ul>
          </Block>

          {project.metrics && (
            <Block title="By the numbers">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
                {project.metrics.map((m) => (
                  <div key={m.label} className="rounded-xl border border-line bg-surface p-4 sm:p-5">
                    <p className="text-xl sm:text-2xl font-semibold tracking-tight">{m.value}</p>
                    <p className="mt-1.5 text-sm leading-snug text-muted">{m.label}</p>
                  </div>
                ))}
              </div>
              {project.metricsNote && <p className="mt-4 text-sm text-subtle">{project.metricsNote}</p>}
            </Block>
          )}

          <Block title="Highlights">
            <ul className="grid gap-3 sm:grid-cols-2">
              {project.highlights.map((h) => (
                <li key={h} className="flex gap-3 rounded-xl border border-line bg-surface p-4 text-[15px] leading-relaxed">
                  <CheckIcon width={18} height={18} className="mt-0.5 shrink-0 text-accent" />
                  {h}
                </li>
              ))}
            </ul>
          </Block>

          <Block title="Features">
            <div className="grid gap-8 sm:grid-cols-2">
              {project.features.map((g) => (
                <div key={g.title}>
                  <h3 className="font-semibold">{g.title}</h3>
                  <ul className="mt-3 space-y-2">
                    {g.items.map((i) => (
                      <li key={i} className="flex gap-2.5 text-[15px] leading-relaxed text-muted">
                        <span className="mt-2.5 h-px w-3 shrink-0 bg-subtle" />
                        {i}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Block>

          <Block title="Architecture">
            <ol className="space-y-4">
              {project.architecture.map((a, i) => (
                <li key={a} className="flex gap-4 text-[16px] leading-relaxed text-muted">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-line bg-surface font-mono text-xs text-fg">
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{a}</span>
                </li>
              ))}
            </ol>
          </Block>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-line bg-surface p-6">
            <dl className="space-y-5 text-sm">
              <div>
                <dt className="text-subtle">Status</dt>
                <dd className="mt-1 font-medium">{project.status}</dd>
              </div>
              <div>
                <dt className="text-subtle">Domain</dt>
                <dd className="mt-1 font-medium">{project.category}</dd>
              </div>
              <div>
                <dt className="text-subtle">Tech stack</dt>
                <dd className="mt-2 space-y-3">
                  {project.stack.map((s) => (
                    <div key={s.layer}>
                      <p className="font-mono text-[11px] tracking-wide text-subtle uppercase">{s.layer}</p>
                      <p className="mt-0.5 leading-snug">{s.tech}</p>
                    </div>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>

      <nav className="border-t border-line" aria-label="More projects">
        <div className="mx-auto grid max-w-5xl gap-4 px-5 py-10 sm:grid-cols-2 sm:px-8">
          <Link href={`/projects/${prev.slug}`} className="group min-w-0 rounded-xl border border-line p-5 transition hover:border-accent/50 hover:bg-surface">
            <p className="flex items-center gap-1.5 text-xs text-subtle">
              <ArrowLeftIcon width={14} height={14} /> Previous
            </p>
            <p className="mt-1.5 font-semibold">{prev.title}</p>
          </Link>
          <Link href={`/projects/${next.slug}`} className="group min-w-0 rounded-xl border border-line p-5 text-right transition hover:border-accent/50 hover:bg-surface">
            <p className="flex items-center justify-end gap-1.5 text-xs text-subtle">
              Next <ArrowRightIcon width={14} height={14} />
            </p>
            <p className="mt-1.5 font-semibold">{next.title}</p>
          </Link>
        </div>
      </nav>
    </article>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-5 text-sm font-medium tracking-wide text-subtle uppercase">{title}</h2>
      {children}
    </section>
  );
}
