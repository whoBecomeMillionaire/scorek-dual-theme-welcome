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
      <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
        <path fill="currentColor" d="M4 2h5l3 5 3-5h5l-5.5 10L20 22h-5l-3-5-3 5H4l5.5-10z" />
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
        <div className="pointer-events-none absolute -bottom-40 -right-40 size-[520px] rounded-full border border-panel-foreground/15" />
        <div className="pointer-events-none absolute -bottom-20 -right-20 size-[360px] rounded-full border border-panel-foreground/10" />
        <Link to="/" className="relative"><Logo /></Link>
        <div className="relative max-w-xl">
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.25em] text-panel-foreground/60">Qiyas · GAT practice</p>
          <h2 className="font-display text-5xl font-extrabold leading-[1.05] xl:text-6xl">
            Master Qiyas<br />the way you play.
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
                  className={`rounded-full px-3 py-1 transition-colors ${lang === l ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>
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
  "h-12 w-full rounded-xl border border-input bg-card px-4 text-base outline-hidden transition-colors placeholder:text-muted-foreground focus:border-foreground focus:ring-3 focus:ring-ring/20";

export function PhoneInput() {
  return (
    <div className="flex h-12 overflow-hidden rounded-xl border border-input bg-card transition-colors focus-within:border-foreground focus-within:ring-3 focus-within:ring-ring/20">
      <select aria-label="Country code" className="shrink-0 border-r border-input bg-transparent px-3 text-base font-medium outline-hidden">
        <option>🇸🇦 +966</option><option>🇦🇪 +971</option><option>🇰🇼 +965</option><option>🇧🇭 +973</option><option>🇶🇦 +974</option><option>🇴🇲 +968</option>
      </select>
      <input type="tel" inputMode="numeric" placeholder="5X XXX XXXX" className="min-w-0 flex-1 bg-transparent px-4 text-base outline-hidden placeholder:text-muted-foreground" />
    </div>
  );
}

export const primaryBtn =
  "inline-flex h-12 w-full items-center justify-center rounded-xl bg-primary text-base font-semibold text-primary-foreground transition-all hover:opacity-90 active:scale-[0.99]";
export const outlineBtn =
  "inline-flex h-12 w-full items-center justify-center rounded-xl border border-border bg-transparent text-base font-semibold text-foreground transition-colors hover:bg-accent";
