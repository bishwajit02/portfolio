import Link from "next/link";
import type { Project } from "@/data/projects";
import { CopyCommand } from "./CopyCommand";
import { ArrowRightIcon, ExternalIcon } from "./icons";
import { ProjectArt } from "./ProjectArt";
import { Spotlight } from "./Spotlight";

// The title link is stretched over the whole card (after:inset-0), so the card stays one
// click target while interactive bits like the copy button sit above it with z-10.
export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  const installCmd = project.install?.steps[0]?.command;
  const live = project.links.live;
  return (
    <Spotlight className="h-full rounded-2xl">
      <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-2xl hover:shadow-accent/10 has-[h3_a:focus-visible]:ring-2 has-[h3_a:focus-visible]:ring-accent">
        <ProjectArt project={project} size={featured ? "featured" : "card"} />
        <div className={`flex flex-1 flex-col ${featured ? "p-5 sm:p-7" : "p-5 sm:p-6"}`}>
          <p className="font-mono text-[11px] font-medium tracking-widest text-accent uppercase">{project.category}</p>
          <h3 className={`mt-2 font-semibold tracking-tight ${featured ? "text-xl sm:text-2xl" : "text-xl"}`}>
            <Link
              href={`/projects/${project.slug}`}
              className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
            >
              {project.title}
            </Link>
          </h3>
          <p className="mt-2 text-[15px] leading-relaxed text-muted">{project.tagline}</p>
          {featured && project.metrics && (
            <dl className="mt-5 grid grid-cols-3 gap-2 border-t sm:gap-3 border-line pt-5">
              {project.metrics.map((m) => (
                <div key={m.label}>
                  <dt className="sr-only">{m.label}</dt>
                  <dd className="text-base font-semibold tracking-tight sm:text-lg">{m.value}</dd>
                  <dd aria-hidden className="mt-0.5 line-clamp-2 text-xs leading-snug text-subtle">{m.label}</dd>
                </div>
              ))}
            </dl>
          )}
          {installCmd && <CopyCommand command={installCmd} className="relative z-10 mt-4" />}
          {live && (
            <a
              href={live}
              target="_blank"
              rel="noreferrer"
              aria-label={`Visit ${project.title} website (opens in a new tab)`}
              className="relative z-10 mt-4 inline-flex w-fit max-w-full items-center gap-2 rounded-lg border border-line bg-bg py-1.5 pr-2 pl-3 text-xs font-medium text-muted transition hover:border-accent/50 hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full rounded-full bg-emerald-500 opacity-40" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              {new URL(live).hostname.replace(/^www\./, "")}
              <ExternalIcon width={13} height={13} />
            </a>
          )}
          <div className="mt-auto flex items-end justify-between gap-4 pt-6">
            <ul className="flex flex-wrap gap-1.5">
              {project.tags.slice(0, featured ? 6 : 4).map((t) => (
                <li key={t} className="rounded-md bg-surface-2 px-2 py-1 font-mono text-[11px] text-muted">
                  {t}
                </li>
              ))}
            </ul>
            <span
              aria-hidden
              className="flex size-9 shrink-0 items-center justify-center rounded-full border border-line transition group-hover:border-fg group-hover:bg-fg group-hover:text-bg"
            >
              <ArrowRightIcon width={16} height={16} className="-rotate-45 transition-transform group-hover:rotate-0" />
            </span>
          </div>
        </div>
      </article>
    </Spotlight>
  );
}
