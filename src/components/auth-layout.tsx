import { Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";

function useTheme() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    setDark(localStorage.getItem("scorek-theme") === "dark");
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("scorek-theme", dark ? "dark" : "light");
  }, [dark]);
  return [dark, setDark] as const;
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 font-display text-2xl font-extrabold tracking-tight ${className}`}>
      <svg viewBox="0 0 24 24" className="size-6 text-brand" aria-hidden="true">
        <path fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
      </svg>
      Scorek
    </span>
  );
}

export function AuthLayout({ children }: { children: ReactNode }) {
  const [dark, setDark] = useTheme();
  const [lang, setLang] = useState<"EN" | "AR">("EN");
  return (
    <div className="grid min-h-screen bg-background text-foreground lg:grid-cols-[1.1fr_1fr]">
      <aside className="relative hidden overflow-hidden bg-panel text-panel-foreground lg:flex lg:flex-col lg:justify-between lg:p-12 xl:p-16">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-60" />
        <div className="pointer-events-none absolute -right-40 -top-40 size-[520px] rounded-full bg-brand/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-20 size-[420px] rounded-full bg-brand-2/15 blur-3xl" />
        <Link to="/" className="relative"><Logo /></Link>
        <GameScene />
        <div className="relative max-w-xl">
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.25em] text-panel-foreground/60">Qiyas · GAT practice</p>
          <h2 className="font-display text-5xl font-extrabold leading-[1.05] xl:text-6xl">
            Master Qiyas<br /><span className="text-brand-gradient">the way you play.</span>
          </h2>
          <p className="mt-6 text-lg text-panel-foreground/70">
            Game-mode practice built around the real exam. Jump in with a 15-minute Quick Scan or go the distance with a Full 120.
          </p>
          <div className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-panel-foreground/15 pt-8">
            {[["15", "min Quick Scan"], ["120", "question Full test"], ["1v1", "Play with others"]].map(([n, l]) => (
              <div key={l}>
                <div className="font-display text-3xl font-extrabold">{n}</div>
                <div className="mt-1 text-sm text-panel-foreground/60">{l}</div>
              </div>
            ))}
          </div>
        </div>
        <p className="relative text-sm text-panel-foreground/50">© {new Date().getFullYear()} Scorek</p>
      </aside>

      <main className="flex min-h-screen flex-col px-6 py-6 sm:px-10">
        <header className="flex items-center justify-between gap-4">
          <Link to="/" className="lg:invisible"><Logo className="text-xl" /></Link>
          <div className="flex items-center gap-2">
            <div className="flex rounded-full border border-border p-1 text-xs font-semibold">
              {(["EN", "AR"] as const).map((l) => (
                <button key={l} type="button" onClick={() => setLang(l)}
                  className={`rounded-full px-3 py-1 transition-colors ${lang === l ? "bg-brand-gradient text-white" : "text-muted-foreground hover:text-foreground"}`}>
                  {l}
                </button>
              ))}
            </div>
            <button type="button" onClick={() => setDark(!dark)} aria-label="Toggle theme"
              className="grid size-9 place-items-center rounded-full border border-border text-foreground transition-colors hover:bg-accent">
              {dark ? (
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
              ) : (
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>
              )}
            </button>
          </div>
        </header>
        <div className="flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-[420px]">{children}</div>
        </div>
        <p className="text-center text-xs text-muted-foreground">Version 1.0.139 (build 140)</p>
      </main>
    </div>
  );
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold">{label}</span>
      {children}
    </label>
  );
}

export const inputCls =
  "h-12 w-full rounded-xl border border-input bg-card px-4 text-base outline-hidden transition-colors placeholder:text-muted-foreground focus:border-brand focus:ring-3 focus:ring-brand/20";

export function PhoneInput() {
  return (
    <div className="flex h-12 overflow-hidden rounded-xl border border-input bg-card transition-colors focus-within:border-brand focus-within:ring-3 focus-within:ring-brand/20">
      <select aria-label="Country code" className="shrink-0 border-r border-input bg-transparent px-3 text-base font-medium outline-hidden">
        <option>🇸🇦 +966</option><option>🇦🇪 +971</option><option>🇰🇼 +965</option><option>🇧🇭 +973</option><option>🇶🇦 +974</option><option>🇴🇲 +968</option>
      </select>
      <input type="tel" inputMode="numeric" placeholder="5X XXX XXXX" className="min-w-0 flex-1 bg-transparent px-4 text-base outline-hidden placeholder:text-muted-foreground" />
    </div>
  );
}

export const primaryBtn =
  "inline-flex h-12 w-full items-center justify-center rounded-xl bg-brand-gradient text-base font-semibold text-white shadow-lg shadow-brand/25 transition-all hover:opacity-90 active:scale-[0.99]";
export const outlineBtn =
  "inline-flex h-12 w-full items-center justify-center rounded-xl border border-brand/40 bg-transparent text-base font-semibold text-foreground transition-colors hover:bg-accent";

function GameScene() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute right-10 top-24 hidden h-[340px] w-[380px] xl:right-20 xl:block">
      <div className="anim-orbit absolute left-1/2 top-1/2 size-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-panel-foreground/20" style={{ marginLeft: -150, marginTop: -150, translate: "none" }}>
        <span className="absolute -top-2 left-1/2 size-4 rounded-full bg-brand-2 shadow-[0_0_20px] shadow-brand-2" />
      </div>
      <div className="anim-orbit-rev absolute left-1/2 top-1/2 size-[220px] rounded-full border border-panel-foreground/10" style={{ marginLeft: -110, marginTop: -110 }}>
        <span className="absolute -bottom-1.5 left-1/2 size-3 rounded-full bg-brand" />
      </div>

      <div className="anim-float-a absolute left-6 top-10 w-56 rounded-2xl border border-panel-foreground/10 bg-panel-foreground/[0.06] p-4 backdrop-blur-md">
        <div className="flex items-center gap-2 text-xs font-semibold text-panel-foreground/70">
          <span className="relative grid size-6 place-items-center rounded-full bg-brand-gradient text-white">
            <span className="anim-pulse-ring absolute inset-0 rounded-full bg-brand" />
            <svg viewBox="0 0 24 24" className="relative size-3.5" fill="currentColor"><path d="M13 2L4 14h6l-1 8 9-12h-6z" /></svg>
          </span>
          Quick Scan · Q4/8
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-panel-foreground/10">
          <div className="anim-fill h-full rounded-full bg-brand-gradient" />
        </div>
        <div className="mt-3 space-y-1.5">
          {["A", "B", "C"].map((o, i) => (
            <div key={o} className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs ${i === 1 ? "bg-brand/30 text-panel-foreground" : "bg-panel-foreground/5 text-panel-foreground/60"}`}>
              <span>Option {o}</span>
              {i === 1 && <span className="anim-tick font-bold text-brand-2">✓</span>}
            </div>
          ))}
        </div>
      </div>

      <div className="anim-float-b absolute bottom-6 right-0 flex items-center gap-3 rounded-2xl border border-panel-foreground/10 bg-panel-foreground/[0.06] px-4 py-3 backdrop-blur-md">
        <span className="font-display text-3xl font-extrabold text-brand-gradient">+120</span>
        <span className="text-xs leading-tight text-panel-foreground/70">XP earned<br />streak 🔥 7</span>
      </div>
    </div>
  );
}
