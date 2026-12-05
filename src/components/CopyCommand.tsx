"use client";

import { useState } from "react";
import { CheckIcon, CopyIcon, TerminalIcon } from "./icons";

// Copies text and reports `copied` for a moment, for the check-mark feedback.
export function useCopy(text: string) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  }
  return { copied, copy };
}

// A one-line shell command with a copy button, small enough to sit on a card.
export function CopyCommand({ command, className = "" }: { command: string; className?: string }) {
  const { copied, copy } = useCopy(command);

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? `Copied: ${command}` : `Copy command: ${command}`}
      title="Copy to clipboard"
      className={`group/copy inline-flex w-fit max-w-full items-center gap-2 rounded-lg border border-line bg-bg py-1.5 pr-1.5 pl-3 font-mono text-xs text-muted transition hover:border-accent/50 hover:text-fg focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none ${className}`}
    >
      <TerminalIcon width={14} height={14} className="shrink-0 text-accent" />
      <span className="min-w-0 truncate">{command}</span>
      <span
        aria-hidden
        className={`flex size-6 shrink-0 items-center justify-center rounded-md transition ${
          copied ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400" : "bg-surface-2 group-hover/copy:bg-accent-soft group-hover/copy:text-accent"
        }`}
      >
        {copied ? <CheckIcon width={13} height={13} /> : <CopyIcon width={13} height={13} />}
      </span>
      <span role="status" className="sr-only">
        {copied ? "Copied to clipboard" : ""}
      </span>
    </button>
  );
}
