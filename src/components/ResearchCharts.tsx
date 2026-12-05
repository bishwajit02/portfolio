import type { Figure } from "@/data/research";

// Small, dependency-free charts drawn with HTML so they scale with the layout and follow the theme.
// Every mark is direct-labelled and has a hover/focus tooltip; each chart also carries an sr-only table.

const toneClass = { neutral: "bg-viz-0", 1: "bg-viz-1", 2: "bg-viz-2", 3: "bg-viz-3" } as const;
const n = (v: number) => v.toLocaleString("en-US");

function Tooltip({ children }: { children: React.ReactNode }) {
  return (
    <span
      role="presentation"
      className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 rounded-md border border-line bg-surface px-2.5 py-1.5 text-xs whitespace-nowrap text-fg opacity-0 shadow-lg transition group-hover/mark:opacity-100 group-focus-visible/mark:opacity-100"
    >
      {children}
    </span>
  );
}

function Frame({ title, caption, children }: { title: string; caption: string; children: React.ReactNode }) {
  return (
    <figure className="flex h-full flex-col rounded-xl border border-line bg-bg p-4 sm:p-5">
      <h4 className="text-sm font-semibold">{title}</h4>
      <div className="mt-5 flex-1">{children}</div>
      <figcaption className="mt-5 text-xs leading-relaxed text-subtle">{caption}</figcaption>
    </figure>
  );
}

function StackChart({ fig }: { fig: Extract<Figure, { kind: "stack" }> }) {
  const total = fig.segments.reduce((s, x) => s + x.value, 0);
  return (
    <Frame title={fig.title} caption={fig.caption}>
      <div className="flex h-10 gap-0.5">
        {fig.segments.map((s) => {
          const pct = (s.value / total) * 100;
          return (
            <span
              key={s.label}
              tabIndex={0}
              aria-label={`${s.label}: ${n(s.value)} ${fig.unit} (${pct.toFixed(1)}%)`}
              className={`group/mark relative rounded-sm first:rounded-l-md last:rounded-r-md transition hover:brightness-110 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none ${toneClass[s.tone]}`}
              style={{ width: `${pct}%` }}
            >
              <Tooltip>
                <span className="font-medium">{s.label}</span> · {n(s.value)} ({pct.toFixed(1)}%)
              </Tooltip>
            </span>
          );
        })}
      </div>
      <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3">
        {fig.segments.map((s) => (
          <li key={s.label} className="flex items-start gap-2">
            <span className={`mt-1 size-2.5 shrink-0 rounded-sm ${toneClass[s.tone]}`} aria-hidden />
            <span className="text-xs leading-tight">
              <span className="block text-muted">{s.label}</span>
              <span className="font-semibold tabular-nums">{n(s.value)}</span>
              <span className="text-subtle"> · {((s.value / total) * 100).toFixed(0)}%</span>
            </span>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

function BarChart({ fig }: { fig: Extract<Figure, { kind: "bars" }> }) {
  const fmt = (v: number) => (fig.format === "r2" ? (v === 0 ? "0" : v.toFixed(v > 0.99 ? 4 : 3)) : `${v}%`);
  return (
    <Frame title={fig.title} caption={fig.caption}>
      <ul className="space-y-3.5">
        {fig.rows.map((r) => {
          // Keep tiny non-zero values visible; a true zero draws no bar.
          const w = r.value === 0 ? 0 : Math.max((r.value / fig.max) * 100, 1.5);
          return (
            <li key={r.label}>
              <div className="flex items-baseline justify-between gap-3 text-xs">
                <span className="text-muted">
                  {r.label}
                  {r.note && <span className="text-subtle"> · {r.note}</span>}
                </span>
                <span className="font-semibold tabular-nums">{fmt(r.value)}</span>
              </div>
              <div className="mt-1.5 h-2.5 rounded-full bg-surface-2">
                <span
                  tabIndex={0}
                  aria-label={`${r.label}: ${fmt(r.value)}`}
                  className={`group/mark relative block h-full rounded-full transition hover:brightness-110 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none ${
                    r.tone ? toneClass[r.tone] : "bg-viz-2"
                  }`}
                  style={{ width: `${w}%` }}
                >
                  <Tooltip>
                    <span className="font-medium">{r.label}</span> · {fmt(r.value)}
                  </Tooltip>
                </span>
              </div>
            </li>
          );
        })}
      </ul>
    </Frame>
  );
}

function DataTable({ fig }: { fig: Figure }) {
  const rows = fig.kind === "stack" ? fig.segments : fig.rows;
  return (
    <table className="sr-only">
      <caption>{fig.title}</caption>
      <tbody>
        {rows.map((r) => (
          <tr key={r.label}>
            <th scope="row">{r.label}</th>
            <td>{fig.kind === "stack" ? n(r.value) : fig.format === "percent" ? `${r.value}%` : r.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function ResearchCharts({ figures }: { figures: Figure[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {figures.map((f) => (
        <div key={f.title} className="md:last:odd:col-span-2 lg:last:odd:col-span-1">
          {f.kind === "stack" ? <StackChart fig={f} /> : <BarChart fig={f} />}
          <DataTable fig={f} />
        </div>
      ))}
    </div>
  );
}
