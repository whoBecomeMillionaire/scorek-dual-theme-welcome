import { useEffect, useRef, useState, type ReactNode } from "react";
import { AlertTriangle, Inbox, RotateCw, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("rounded-2xl border border-border bg-card text-card-foreground shadow-card", className)}>{children}</div>;
}

export function CardHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4 p-5 pb-0 sm:p-6 sm:pb-0">
      <div className="min-w-0">
        <h2 className="truncate font-display text-lg font-bold tracking-tight">{title}</h2>
        {subtitle && <p className="mt-0.5 text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function PageHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h1>
        {subtitle && <p className="mt-1.5 text-muted-foreground">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function Btn({ variant = "primary", className, children, ...p }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "outline" | "ghost" }) {
  const v = {
    primary: "bg-brand-gradient text-white shadow-md shadow-brand/25 hover:opacity-90",
    outline: "border border-border bg-card hover:bg-accent",
    ghost: "hover:bg-accent",
  }[variant];
  return (
    <button {...p} className={cn("inline-flex h-10 items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold transition-all duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50", v, className)}>
      {children}
    </button>
  );
}

export function Badge({ tone = "neutral", children }: { tone?: "neutral" | "brand" | "success" | "warning"; children: ReactNode }) {
  const t = {
    neutral: "bg-muted text-muted-foreground",
    brand: "bg-brand/10 text-brand dark:bg-brand/20 dark:text-brand-2",
    success: "bg-success/12 text-success",
    warning: "bg-warning/15 text-warning",
  }[tone];
  return <span className={cn("inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold", t)}>{children}</span>;
}

export function Avatar({ name, size = "md", className }: { name: string; size?: "sm" | "md" | "lg" | "xl"; className?: string }) {
  const s = { sm: "size-8 text-sm", md: "size-10 text-base", lg: "size-16 text-2xl", xl: "size-24 text-4xl" }[size];
  return <span className={cn("grid shrink-0 place-items-center rounded-full bg-brand-gradient font-display font-bold text-white", s, className)}>{name.charAt(0).toUpperCase()}</span>;
}

export function ProgressBar({ value, className }: { value: number; className?: string }) {
  return (
    <div className={cn("h-2 overflow-hidden rounded-full bg-muted", className)}>
      <div className="anim-grow h-full rounded-full bg-brand-gradient" style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
    </div>
  );
}

export function useCountUp(target: number, ms = 700) {
  const [v, setV] = useState(0);
  const raf = useRef(0);
  useEffect(() => {
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / ms);
      setV(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [target, ms]);
  return v;
}

export function StatCard({ icon: Icon, label, value, suffix, hint, highlight }: { icon: LucideIcon; label: string; value: number; suffix?: string; hint?: string; highlight?: boolean }) {
  const n = useCountUp(value);
  return (
    <Card className={cn("anim-rise relative overflow-hidden p-5 transition-transform duration-200 hover:-translate-y-0.5", highlight && "border-transparent bg-hero text-hero-foreground")}>
      {highlight && <div className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-brand/40 blur-2xl" />}
      <div className="relative flex items-center justify-between">
        <span className={cn("text-sm font-medium", highlight ? "text-hero-foreground/70" : "text-muted-foreground")}>{label}</span>
        <span className={cn("grid size-9 place-items-center rounded-xl", highlight ? "bg-hero-foreground/10" : "bg-brand/10 text-brand dark:text-brand-2")}><Icon className="size-4" /></span>
      </div>
      <div className="relative mt-4 font-display text-4xl font-extrabold tabular-nums tracking-tight">{n}{suffix}</div>
      {hint && <p className={cn("relative mt-1 text-xs", highlight ? "text-hero-foreground/60" : "text-muted-foreground")}>{hint}</p>}
    </Card>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("animate-pulse rounded-xl bg-muted", className)} />;
}

export function EmptyState({ icon: Icon = Inbox, title, text, action }: { icon?: LucideIcon; title: string; text: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
      <span className="grid size-12 place-items-center rounded-2xl bg-muted text-muted-foreground"><Icon className="size-5" /></span>
      <h3 className="mt-4 font-display text-lg font-bold">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-muted-foreground">{text}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function ErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <Card>
      <EmptyState icon={AlertTriangle} title="Couldn't load this" text="Something went wrong while loading. Check your connection and try again."
        action={<Btn variant="outline" onClick={onRetry}><RotateCw className="size-4" />Try again</Btn>} />
    </Card>
  );
}

export function fmtDate(iso: string) {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}
