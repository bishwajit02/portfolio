import { site } from "@/data/site";
import { GithubIcon, LinkedinIcon, MailIcon } from "./icons";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-subtle sm:flex-row sm:px-8">
        <p className="text-center sm:text-left">
          © <Year /> {site.name}. Built with Next.js.
        </p>
        <div className="flex items-center gap-1">
          {site.socials.github && (
            <SocialLink href={site.socials.github} label="GitHub">
              <GithubIcon />
            </SocialLink>
          )}
          <SocialLink href={site.socials.linkedin} label="LinkedIn">
            <LinkedinIcon />
          </SocialLink>
          <SocialLink href="/#contact" label="Contact">
            <MailIcon />
          </SocialLink>
        </div>
      </div>
    </footer>
  );
}

// Cached so the page stays static; refreshed on revalidation.
async function Year() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export function SocialLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className="inline-flex size-9 items-center justify-center rounded-lg text-muted transition hover:bg-surface-2 hover:text-fg"
    >
      {children}
    </a>
  );
}
