import type { ResearchWork } from "@/data/research";
import { ExternalIcon, FlaskIcon } from "./icons";
import { ResearchCharts } from "./ResearchCharts";

export function ResearchList({ items }: { items: ResearchWork[] }) {
  if (!items.length) {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-dashed border-line bg-surface p-10 text-center sm:p-14">
        <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-accent-soft text-accent">
          <FlaskIcon width={22} height={22} />
        </div>
        <h3 className="mt-5 text-lg font-semibold">Research projects are on their way</h3>
        <p className="mx-auto mt-2 max-w-lg text-[15px] leading-relaxed text-muted">
          Research projects will be listed here soon.
        </p>
      </div>
    );
  }

  return (
    <ol className="space-y-6">
      {items.map((r) => {
        const links = Object.entries(r.links ?? {}).filter(([, v]) => v);
        return (
          <li
            key={r.title}
            className="relative overflow-hidden rounded-2xl border border-line bg-surface p-5 sm:p-10"
          >
            <div className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-accent/10 blur-3xl" aria-hidden />
            <div className="relative">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent">
                  <FlaskIcon width={14} height={14} /> Research project
                </span>
                <span className="font-mono text-xs text-subtle">{r.field}</span>
              </div>
              <h3 className="mt-5 max-w-3xl text-xl font-semibold sm:text-2xl tracking-tight text-balance">{r.title}</h3>
              {(r.affiliation || r.collaborators) && (
                <p className="mt-2 text-sm text-subtle">
                  {[r.affiliation, r.collaborators].filter(Boolean).join(" · ")}
                </p>
              )}
              <p className="mt-5 max-w-3xl text-[15px] leading-relaxed text-muted">{r.summary}</p>

              {r.figures?.length ? (
                <div className="mt-8">
                  <ResearchCharts figures={r.figures} />
                </div>
              ) : null}

              {(r.tags?.length || links.length) ? (
                <div className="mt-6 flex flex-wrap items-center gap-2">
                  {r.tags?.map((t) => (
                    <span key={t} className="rounded-md bg-surface-2 px-2 py-1 font-mono text-[11px] text-muted">
                      {t}
                    </span>
                  ))}
                  {links.map(([k, href]) => (
                    <a
                      key={k}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-sm font-medium text-accent capitalize hover:underline"
                    >
                      {k}
                      <ExternalIcon width={14} height={14} />
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
