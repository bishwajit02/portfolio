import type { Project } from "@/data/projects";

// Decorative, per-project illustrations. Purely visual: no real data is shown.

const glass = "rounded-xl border border-white/25 bg-white/15 shadow-2xl shadow-black/20 backdrop-blur-md";
const line = "h-1.5 rounded-full bg-white/50";

function Window({ title, children, className = "" }: { title?: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`${glass} overflow-hidden ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-white/20 px-3 py-2">
        <span className="size-2 rounded-full bg-white/60" />
        <span className="size-2 rounded-full bg-white/40" />
        <span className="size-2 rounded-full bg-white/30" />
        {title && <span className="ml-2 font-mono text-[10px] text-white/80">{title}</span>}
      </div>
      {children}
    </div>
  );
}

function BanglaArt() {
  const bars = [8, 16, 28, 18, 34, 46, 30, 52, 40, 24, 44, 58, 36, 20, 42, 30, 14, 26, 38, 22, 12, 30, 18, 8];
  return (
    <div className="flex h-full flex-col justify-center gap-3 px-6">
      <div className="flex h-16 items-center gap-[3px]">
        {bars.map((h, i) => (
          <span
            key={i}
            className="w-1.5 origin-center animate-[wave_1.6s_ease-in-out_infinite] rounded-full bg-white/80"
            style={{ height: h, animationDelay: `${i * 70}ms` }}
          />
        ))}
      </div>
      <div className={`${glass} max-w-[85%] px-3 py-2`}>
        <p className="flex items-center gap-2 font-mono text-[10px] text-white/70">
          <span className="rounded bg-emerald-300/30 px-1.5 py-px text-white">final</span> 640 ms
        </p>
        <p className="mt-1 text-sm font-medium text-white">আমার account এ একটা problem হচ্ছে</p>
      </div>
    </div>
  );
}

function UnpilotArt() {
  return (
    <div className="flex h-full items-center justify-center px-6">
      <Window title="main.py" className="w-full max-w-sm">
        <div className="space-y-1.5 p-3 font-mono text-[10px] leading-relaxed text-white/90">
          <p><span className="text-white/50">1</span> <span className="text-fuchsia-200">def</span> solve(n):</p>
          <p><span className="text-white/50">2</span> &nbsp;&nbsp;<span className="text-fuchsia-200">return</span> sum(range(n))</p>
          <p className="border-t border-white/20 pt-1.5 text-white/70">$ python main.py</p>
          <p className="flex items-center justify-between">
            <span>4950</span>
            <span className="rounded bg-black/25 px-1.5 py-px text-[9px] text-white">AI endpoints · blocked</span>
          </p>
        </div>
      </Window>
    </div>
  );
}

function TracebackArt() {
  return (
    <div className="flex h-full items-center justify-center gap-3 px-6">
      <div className={`${glass} w-1/2 p-3 font-mono text-[10px] text-white/90`}>
        <p className="text-white/60">POST /checkout</p>
        <p className="mt-1 font-semibold text-white">ZeroDivisionError</p>
        <div className="mt-2 space-y-1">
          <div className={`${line} w-full`} />
          <div className={`${line} w-3/4`} />
          <div className={`${line} w-5/6`} />
        </div>
        <p className="mt-2 inline-block rounded bg-black/25 px-1.5 py-px">500</p>
      </div>
      <div className="flex flex-col items-center gap-1 font-mono text-[9px] text-white/80">
        <span>replay</span>
        <span className="text-lg leading-none">→</span>
      </div>
      <div className={`${glass} w-1/3 p-3 font-mono text-[10px] text-white`}>
        <p className="text-white/60">case #12</p>
        <p className="mt-1 text-xl font-semibold">422</p>
        <p className="mt-1 rounded bg-emerald-300/30 px-1.5 py-px text-center">✓ passed</p>
      </div>
    </div>
  );
}

function WhiteCraneArt() {
  const steps = ["Applied", "In review", "Approved", "Listed"];
  return (
    <div className="flex h-full flex-col justify-center gap-4 px-6">
      <div className="flex items-center">
        {steps.map((s, i) => (
          <div key={s} className="flex flex-1 items-center last:flex-none">
            <div className="flex flex-col items-center gap-1.5">
              <span className={`flex size-7 items-center justify-center rounded-full border border-white/60 text-[10px] font-semibold text-white ${i < 3 ? "bg-white/30" : "bg-white text-sky-700"}`}>
                {i < 3 ? "✓" : "★"}
              </span>
              <span className="font-mono text-[9px] whitespace-nowrap text-white/85">{s}</span>
            </div>
            {i < steps.length - 1 && <span className="mx-1 mb-4 h-px flex-1 bg-white/50" />}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-2">
        {["board", "trainer", "directorate"].map((r) => (
          <div key={r} className={`${glass} px-2 py-1.5 text-center font-mono text-[9px] text-white`}>
            {r}
          </div>
        ))}
      </div>
    </div>
  );
}

function PinstackArt() {
  const cols = [
    { t: "To Do", n: 3 },
    { t: "In Progress", n: 2 },
    { t: "Done", n: 2 },
  ];
  return (
    <div className="grid h-full grid-cols-3 items-center gap-2.5 px-6">
      {cols.map((c, ci) => (
        <div key={c.t} className={`${glass} h-[78%] p-2`}>
          <p className="font-mono text-[9px] text-white/85">{c.t}</p>
          <div className="mt-2 space-y-1.5">
            {Array.from({ length: c.n }).map((_, i) => (
              <div key={i} className={`rounded-md bg-white/85 p-1.5 ${ci === 1 && i === 0 ? "-rotate-3 shadow-lg" : ""}`}>
                <div className="h-1 w-3/4 rounded-full bg-pink-300" />
                <div className="mt-1 h-1 w-1/2 rounded-full bg-zinc-300" />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function TalysArt() {
  const paths = [
    "M0 20 C 40 30, 80 60, 120 70 S 200 95, 260 100",
    "M0 34 C 40 40, 80 66, 120 80 S 200 104, 260 110",
    "M0 10 C 40 22, 80 50, 120 62 S 200 84, 260 92",
    "M0 44 C 40 52, 80 76, 120 88 S 200 112, 260 118",
  ];
  return (
    <div className="flex h-full items-center justify-center px-6 pt-6">
      <div className={`${glass} w-full max-w-sm p-3`}>
        <div className="flex justify-between font-mono text-[9px] text-white/85">
          <span>σ(n,γ) · NLD × PSF</span>
          <span>¹²⁸Xe</span>
        </div>
        <svg viewBox="0 0 260 125" preserveAspectRatio="none" className="mt-1 h-20 w-full sm:h-24" aria-hidden>
          {[30, 60, 90].map((y) => (
            <line key={y} x1="0" x2="260" y1={y} y2={y} stroke="white" strokeOpacity=".2" />
          ))}
          {paths.map((d, i) => (
            <path key={d} d={d} fill="none" stroke="white" strokeOpacity={1 - i * 0.2} strokeWidth="2" />
          ))}
        </svg>
      </div>
    </div>
  );
}

function SecureBankArt() {
  const accts = ["Savings", "Checking", "Business"];
  return (
    <div className="flex h-full items-center justify-center gap-3 px-6">
      {accts.map((a, i) => (
        <div
          key={a}
          className={`${glass} flex aspect-[1.6] w-1/3 flex-col justify-between p-2.5 ${i === 1 ? "-translate-y-2 bg-white/25" : ""}`}
        >
          <span className="size-4 rounded-sm bg-white/60" />
          <div>
            <p className="font-mono text-[9px] text-white/80">•••• {["4821", "1907", "3366"][i]}</p>
            <p className="text-[10px] font-semibold text-white">{a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

const art: Record<string, () => React.ReactElement> = {
  "bangla-call-assist": BanglaArt,
  unpilot: UnpilotArt,
  traceback: TracebackArt,
  "white-crane": WhiteCraneArt,
  pinstack: PinstackArt,
  "talys-xenon-automation": TalysArt,
  securebank: SecureBankArt,
};

export function ProjectArt({ project, size = "card" }: { project: Project; size?: "card" | "featured" | "hero" }) {
  const Art = art[project.slug];
  const h = size === "hero" ? "h-64 rounded-2xl sm:h-80" : size === "featured" ? "h-56 sm:h-64" : "h-48";
  return (
    <div className={`relative overflow-hidden bg-linear-to-br ${project.accent} ${h}`}>
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgb(255 255 255 / .4) 1px, transparent 1px), linear-gradient(to bottom, rgb(255 255 255 / .4) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          maskImage: "radial-gradient(ellipse at center, #000 30%, transparent 80%)",
        }}
      />
      <div className="absolute -top-20 -left-16 size-64 rounded-full bg-white/20 blur-3xl" />
      <div className={`relative h-full transition-transform duration-500 ease-out group-hover:scale-[1.03] ${size === "hero" ? "mx-auto max-w-xl" : ""}`}>
        {Art ? <Art /> : null}
      </div>
      <span className="absolute top-3 left-3 rounded-full bg-black/30 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">
        {project.status}
      </span>
    </div>
  );
}
