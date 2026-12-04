import type { ProjectLinks } from "@/data/projects";
import { DocIcon, ExternalIcon, GithubIcon } from "./icons";

const labels: Record<keyof ProjectLinks, string> = {
  live: "Visit live site",
  demo: "Watch demo",
  github: "Source code",
  docs: "Documentation",
};

const order: (keyof ProjectLinks)[] = ["live", "demo", "github", "docs"];

export function LinkButtons({ links }: { links: ProjectLinks }) {
  const present = order.filter((k) => links[k]);

  if (!present.length) {
    return (
      <p className="inline-flex items-center gap-2 rounded-lg border border-dashed border-line px-4 py-2.5 text-sm text-subtle">
        Links coming soon
      </p>
    );
  }

  return (
    <div className="flex flex-wrap gap-3">
      {present.map((k, i) => (
        <a
          key={k}
          href={links[k]}
          target="_blank"
          rel="noreferrer"
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition ${
            i === 0 ? "bg-fg text-bg hover:opacity-85" : "border border-line bg-surface hover:bg-surface-2"
          }`}
        >
          {k === "github" ? <GithubIcon width={16} height={16} /> : k === "docs" ? <DocIcon width={16} height={16} /> : <ExternalIcon width={16} height={16} />}
          {labels[k]}
        </a>
      ))}
    </div>
  );
}
