import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { z } from "zod";
import { CheckCircle2, Clock, Gamepad2, HelpCircle, Lock, Play, RotateCw, Swords, Users, Zap } from "lucide-react";
import { Avatar, Badge, Btn, Card, CardHeader, EmptyState, ErrorState, PageHeader, ProgressBar, Skeleton, fmtDate } from "@/components/app-ui";
import { currentUser, fetchMock, games, modes, type Mode } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_shell/arena")({
  validateSearch: z.object({ tab: z.string().default("all").catch("all") }),
  head: () => ({ meta: [{ title: "Arena · Scorek" }, { name: "description", content: "Pick a mode, join a match and pick up your games." }] }),
  component: Arena,
});

const TABS = [["all", "All"], ["in_progress", "In progress"], ["completed", "Completed"]] as const;

function Arena() {
  const { tab } = Route.useSearch();
  const q = useQuery({ queryKey: ["arena"], queryFn: () => fetchMock({ modes, games }) });
  const list = q.data?.games.filter((g) => tab === "all" || g.status === tab) ?? [];
  return (
    <>
      <PageHeader title="Arena" subtitle="Choose your challenge — solo, 1v1 or with friends."
        action={<Btn><Users className="size-4" />Join a match</Btn>} />
      {q.isError ? <ErrorState onRetry={() => q.refetch()} /> : !q.data ? (
        <div className="space-y-8"><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{[0, 1, 2].map((i) => <Skeleton key={i} className="h-60" />)}</div><Skeleton className="h-72" /></div>
      ) : (
        <div className="space-y-10">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {q.data.modes.map((m, i) => <ModeCard key={m.id} mode={m} featured={i === 1} />)}
          </div>

          <Card>
            <CardHeader title="My games" subtitle={`${q.data.games.length} games`} action={
              <div className="flex rounded-xl bg-muted p-1 text-sm font-semibold">
                {TABS.map(([v, l]) => (
                  <Link key={v} to="/arena" search={{ tab: v }} className={cn("rounded-lg px-3 py-1.5 transition-colors duration-150", tab === v ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground")}>{l}</Link>
                ))}
              </div>
            } />
            {list.length === 0 ? <EmptyState icon={Gamepad2} title="Nothing here yet" text="Games that match this filter will appear here." /> : (
              <ul className="grid gap-3 p-5 sm:p-6 lg:grid-cols-2">
                {list.map((g) => (
                  <li key={g.id} className="group rounded-xl border border-border p-4 transition-all duration-200 hover:border-brand/50 hover:shadow-card">
                    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                      <div className="min-w-0">
                        <div className="text-xs text-muted-foreground">{fmtDate(g.date)}</div>
                        <div className="mt-0.5 truncate font-display text-lg font-bold">{g.mode}</div>
                      </div>
                      {g.status === "completed" ? <Badge tone="brand"><CheckCircle2 className="size-3.5" />Completed</Badge> : <Badge tone="success">In progress</Badge>}
                    </div>
                    <div className="mt-4 flex items-center gap-3">
                      <ProgressBar value={(g.answered / g.total) * 100} className="flex-1" />
                      <span className="text-xs font-semibold tabular-nums text-muted-foreground">{g.answered}/{g.total}</span>
                      {g.status === "in_progress" ? <Avatar name={currentUser.name} size="sm" /> : (
                        <span className="grid size-8 place-items-center rounded-full border border-border text-muted-foreground"><Gamepad2 className="size-4" /></span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
      )}
    </>
  );
}

function ModeCard({ mode, featured }: { mode: Mode; featured?: boolean }) {
  const locked = mode.state === "locked";
  const Icon = mode.players === "1v1" ? Swords : Zap;
  const cta = { available: ["Start", Play], in_progress: ["Continue", Play], completed: ["Play again", RotateCw], locked: ["Locked", Lock] }[mode.state] as [string, typeof Play];
  const CtaIcon = cta[1];
  const state = { available: <Badge tone="neutral">Available</Badge>, in_progress: <Badge tone="success">In progress</Badge>, completed: <Badge tone="brand"><CheckCircle2 className="size-3.5" />Completed</Badge>, locked: <Badge tone="warning"><Lock className="size-3" />Pro</Badge> }[mode.state];
  return (
    <div className={cn("anim-rise group relative flex flex-col overflow-hidden rounded-2xl border p-6 shadow-card transition-all duration-200",
      featured ? "border-transparent bg-hero text-hero-foreground" : "border-border bg-card",
      locked ? "opacity-70" : "hover:-translate-y-1 hover:shadow-lg hover:shadow-brand/10")}>
      {featured && <div className="pointer-events-none absolute -right-12 -top-12 size-48 rounded-full bg-brand/45 blur-3xl" />}
      <div className="relative flex items-start justify-between">
        <span className={cn("grid size-12 place-items-center rounded-2xl", locked ? "bg-muted text-muted-foreground" : "bg-brand-gradient text-white shadow-md shadow-brand/30")}><Icon className="size-5" /></span>
        {state}
      </div>
      <h3 className="relative mt-5 font-display text-2xl font-extrabold tracking-tight">{mode.name}</h3>
      <p className={cn("relative mt-1 text-sm", featured ? "text-hero-foreground/70" : "text-muted-foreground")}>{mode.tagline}</p>
      <div className={cn("relative mt-5 flex gap-4 text-xs font-semibold", featured ? "text-hero-foreground/70" : "text-muted-foreground")}>
        <span className="inline-flex items-center gap-1"><HelpCircle className="size-3.5" />{mode.questions} questions</span>
        <span className="inline-flex items-center gap-1"><Clock className="size-3.5" />{mode.minutes} min</span>
        <span className="inline-flex items-center gap-1"><Users className="size-3.5" />{mode.players}</span>
      </div>
      {locked ? <Btn variant="outline" disabled className="relative mt-6 w-full"><CtaIcon className="size-4" />{cta[0]}</Btn> : <Link to="/play" className="relative mt-6 inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-brand-gradient px-4 text-sm font-semibold text-white shadow-md shadow-brand/25 transition-opacity hover:opacity-90"><CtaIcon className="size-4" />{cta[0]}</Link>}
    </div>
  );
}
