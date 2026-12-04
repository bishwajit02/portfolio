"use client";

// Tracks the pointer so CSS can paint a soft spotlight under it (see .spotlight in globals.css).
export function Spotlight({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  }
  return (
    <div onPointerMove={onMove} className={`spotlight ${className}`}>
      {children}
    </div>
  );
}
