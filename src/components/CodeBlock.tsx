"use client";

import { useCopy } from "./CopyCommand";
import { CheckIcon, CopyIcon } from "./icons";

export function CodeBlock({ code, language = "bash", label }: { code: string; language?: string; label?: string }) {
  const { copied, copy } = useCopy(code);

  return (
    <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 text-zinc-100 shadow-lg shadow-black/10">
      <div className="flex items-center justify-between border-b border-zinc-800 py-1.5 pr-2 pl-4">
        <span className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase">{label ?? language}</span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={copy}
            aria-label={copied ? "Copied" : "Copy to clipboard"}
            className="inline-flex size-7 items-center justify-center rounded-md text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
          >
            {copied ? <CheckIcon width={14} height={14} className="text-emerald-400" /> : <CopyIcon width={14} height={14} />}
          </button>
        </div>
      </div>
      <pre className="overflow-x-auto px-4 py-3.5 font-mono text-[13px] leading-relaxed">
        <code>
          {language === "bash" && <span className="text-zinc-500 select-none">$ </span>}
          {code}
        </code>
      </pre>
    </div>
  );
}
