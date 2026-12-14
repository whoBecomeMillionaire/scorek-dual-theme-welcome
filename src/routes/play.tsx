import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Flag, Repeat2, SplitSquareHorizontal, X } from "lucide-react";
import { Logo } from "@/components/auth-layout";
import { sampleGame } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/play")({
  head: () => ({ meta: [{ title: "Playing · Scorek" }, { name: "description", content: "Answer questions against the clock." }] }),
  component: Play,
});

const L = ["A", "B", "C", "D"];

function Play() {
  const g = sampleGame;
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [done, setDone] = useState(false);
  const [hidden, setHidden] = useState<number[]>([]);
  const [used, setUsed] = useState({ fifty: false, flip: false });
  const [left, setLeft] = useState(g.seconds - 49);
  const q = g.questions[i % g.questions.length];
  const num = g.startAt + i + 1;

  useEffect(() => {
    const t = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, []);

  const next = () => { setI((n) => n + 1); setPick(null); setDone(false); setHidden([]); };
  const fifty = () => {
    const wrong = q.options.map((_, k) => k).filter((k) => k !== q.answer && k !== pick).slice(0, 2);
    setHidden(wrong); setUsed((u) => ({ ...u, fifty: true }));
    if (pick !== null && wrong.includes(pick)) setPick(null);
  };
  const flip = () => { setUsed((u) => ({ ...u, flip: true })); next(); };
  const mm = String(Math.floor(left / 60)).padStart(2, "0"), ss = String(left % 60).padStart(2, "0");
  const pct = left / g.seconds;

  return (
    <div className="relative min-h-dvh overflow-hidden bg-background">
      <div className="pointer-events-none absolute -left-40 -top-40 size-[520px] rounded-full bg-brand/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 size-[520px] rounded-full bg-brand-2/15 blur-3xl" />

      <header className="relative z-10 mx-auto grid max-w-6xl grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 px-4 py-4 sm:px-6">
        <Link to="/arena" search={{ tab: "all" }} aria-label="Leave game" className="grid size-10 place-items-center rounded-xl border border-border bg-card transition-colors hover:bg-accent"><ArrowLeft className="size-4" /></Link>
        <div className="flex min-w-0 items-center justify-center gap-3"><Logo compact /><span className="hidden truncate font-display font-bold sm:inline">{g.mode}</span></div>
        <TimerRing pct={pct} label={`${mm}:${ss}`} />
      </header>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
          <span>Question <span className="text-foreground">{num}</span> of {g.total}</span>
          <span>{Math.round((num / g.total) * 100)}%</span>
        </div>
        <div className="mt-2 flex gap-1">
          {Array.from({ length: g.total }, (_, k) => (
            <span key={k} className={cn("h-1.5 flex-1 rounded-full transition-colors duration-300", k < num - 1 ? "bg-brand-gradient" : k === num - 1 ? "bg-brand" : "bg-muted")} />
          ))}
        </div>
      </div>

      <main key={q.id + i} className="anim-rise relative z-10 mx-auto grid max-w-6xl gap-5 px-4 pb-32 pt-6 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-8 lg:pb-12 lg:pt-10">
        <section className="flex flex-col gap-4">
          <div className="relative overflow-hidden rounded-3xl bg-hero p-6 text-hero-foreground shadow-card sm:p-8 lg:min-h-[340px]">
            <div className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-brand/40 blur-3xl" />
            <span className="relative inline-flex rounded-full bg-hero-foreground/10 px-3 py-1 text-xs font-semibold">{q.section}</span>
            <p className="relative mt-5 font-display text-xl font-bold leading-snug sm:text-2xl lg:text-[1.7rem]">{q.text}</p>
          </div>
          <div>
            <div className="mb-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">Lifelines</div>
            <div className="grid grid-cols-2 gap-3">
              <Lifeline icon={SplitSquareHorizontal} label="50/50" hint="Remove 2 wrong" used={used.fifty} disabled={done} onClick={fifty} />
              <Lifeline icon={Repeat2} label="Flip" hint="Swap question" used={used.flip} disabled={done} onClick={flip} />
            </div>
          </div>
          <button className="inline-flex items-center gap-2 self-start rounded-lg px-2 py-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"><Flag className="size-4" />Report question</button>
        </section>

        <section className="flex flex-col gap-3">
          <div role="radiogroup" aria-label="Answers" className="flex flex-col gap-3">
            {q.options.map((o, k) => {
              const gone = hidden.includes(k), sel = pick === k, right = done && k === q.answer, wrong = done && sel && k !== q.answer;
              return (
                <button key={k} role="radio" aria-checked={sel} disabled={gone || done} onClick={() => setPick(k)}
                  className={cn("group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl border-2 bg-card p-4 text-left transition-all duration-200 sm:p-5",
                    gone && "pointer-events-none scale-[0.98] opacity-30",
                    !done && !sel && "border-border hover:-translate-y-0.5 hover:border-brand/50 hover:shadow-card",
                    sel && !done && "border-brand bg-brand/5 shadow-lg shadow-brand/15",
                    right && "border-success bg-success/10", wrong && "border-destructive bg-destructive/10",
                    done && !right && !wrong && "border-border opacity-60")}>
                  <span className={cn("grid size-10 place-items-center rounded-xl font-display font-bold transition-colors",
                    right ? "bg-success text-white" : wrong ? "bg-destructive text-white" : sel ? "bg-brand-gradient text-white" : "bg-muted text-muted-foreground group-hover:text-foreground")}>
                    {right ? <Check className="size-5" /> : wrong ? <X className="size-5" /> : L[k]}
                  </span>
                  <span className={cn("font-medium", gone && "line-through")}>{o}</span>
                  {sel && !done && <span className="size-2.5 rounded-full bg-brand anim-pulse-ring" />}
                </button>
              );
            })}
          </div>
          {done && (
            <p role="status" className={cn("anim-rise rounded-xl px-4 py-3 text-sm font-semibold", pick === q.answer ? "bg-success/12 text-success" : "bg-destructive/10 text-destructive")}>
              {pick === q.answer ? "Correct! +10 XP" : `Not quite — the answer is ${L[q.answer]}.`}
            </p>
          )}
          <div className="fixed inset-x-0 bottom-0 z-20 border-t border-border bg-background/85 p-4 backdrop-blur-lg lg:static lg:mt-2 lg:border-0 lg:bg-transparent lg:p-0">
            <button disabled={pick === null} onClick={() => (done ? next() : setDone(true))}
              className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-brand-gradient font-display text-lg font-bold text-white shadow-lg shadow-brand/25 transition-all hover:opacity-90 active:scale-[0.99] disabled:opacity-40">
              {done ? <>Next question<ArrowRight className="size-5" /></> : "Confirm"}
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}

function TimerRing({ pct, label }: { pct: number; label: string }) {
  const r = 26, c = 2 * Math.PI * r;
  return (
    <div className="relative grid size-16 place-items-center" role="timer" aria-label={`Time left ${label}`}>
      <svg viewBox="0 0 64 64" className="absolute inset-0 -rotate-90">
        <defs><linearGradient id="tg" x1="0" x2="1"><stop offset="0" stopColor="var(--brand-2)" /><stop offset="1" stopColor="var(--brand)" /></linearGradient></defs>
        <circle cx="32" cy="32" r={r} fill="none" strokeWidth="5" className="stroke-muted" />
        <circle cx="32" cy="32" r={r} fill="none" strokeWidth="5" stroke="url(#tg)" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - pct)} className="transition-[stroke-dashoffset] duration-1000 ease-linear" />
      </svg>
      <span className="font-display text-sm font-bold tabular-nums">{label}</span>
    </div>
  );
}

function Lifeline({ icon: Icon, label, hint, used, disabled, onClick }: { icon: typeof Flag; label: string; hint: string; used: boolean; disabled: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick} disabled={used || disabled}
      className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-2xl border border-brand/30 bg-brand/5 p-3 text-left transition-all hover:-translate-y-0.5 hover:border-brand disabled:pointer-events-none disabled:opacity-40">
      <span className="grid size-10 place-items-center rounded-xl bg-brand-gradient text-white"><Icon className="size-4" /></span>
      <span className="min-w-0"><span className="block font-display font-bold">{label}</span><span className="block truncate text-xs text-muted-foreground">{used ? "Used" : hint}</span></span>
    </button>
  );
}
