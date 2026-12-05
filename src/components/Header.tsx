"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { CloseIcon, MenuIcon } from "./icons";
import { ThemeToggle } from "./ThemeToggle";

const nav = [
  { href: "/#about", label: "About" },
  { href: "/#work", label: "Work" },
  { href: "/#research", label: "Research" },
  { href: "/#contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on Escape, or when the screen grows past the mobile breakpoint.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 48rem)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  const handle = site.name.replace(/\s+/g, "");

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors ${
        scrolled || open ? "border-line bg-bg/80 backdrop-blur-lg" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-8">
        {/* Terminal-prompt wordmark: root@BishwajitKarmakar▍ */}
        <Link
          href="/"
          aria-label={`${site.name}, home`}
          className="group flex min-w-0 items-baseline text-[15px] tracking-tight sm:text-[17px]"
          onClick={() => setOpen(false)}
        >
          <span aria-hidden className="font-mono text-[13px] font-medium text-accent sm:text-[15px] transition group-hover:opacity-80">
            root@
          </span>
          <span aria-hidden className="text-sheen ml-0.5 truncate font-bold">
            {handle}
          </span>
          <span aria-hidden className="cursor-blink ml-1 inline-block h-[1.05em] shrink-0 w-[0.45em] translate-y-[0.18em] rounded-[1px] bg-accent" />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm text-muted transition hover:bg-surface-2 hover:text-fg"
            >
              {item.label}
            </Link>
          ))}
          <span className="mx-2 h-5 w-px bg-line" />
          <ThemeToggle />
          <Link
            href="/#contact"
            className="ml-2 rounded-lg bg-fg px-4 py-2 text-sm font-medium text-bg transition hover:opacity-85"
          >
            Get in touch
          </Link>
        </nav>

        <div className="flex shrink-0 items-center gap-1 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((o) => !o)}
            className="inline-flex size-9 items-center justify-center rounded-lg text-muted hover:bg-surface-2 hover:text-fg"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line px-4 pb-5 sm:px-8 md:hidden" aria-label="Mobile">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block border-b border-line py-3.5 text-base text-muted last:border-0 hover:text-fg"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            onClick={() => setOpen(false)}
            className="mt-3 block rounded-lg bg-fg px-4 py-3 text-center text-sm font-medium text-bg transition hover:opacity-85"
          >
            Get in touch
          </Link>
        </nav>
      )}
    </header>
  );
}
