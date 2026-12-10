import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Clock, Flame, Gamepad2, HelpCircle, Medal, Star, Users, Zap } from "lucide-react";
import { Badge, Btn, Card, CardHeader, EmptyState, ErrorState, PageHeader, Skeleton, StatCard, fmtDate } from "@/components/app-ui";
import { currentUser, fetchMock, games, modes } from "@/lib/mock-data";

export const Route = createFileRoute("/_shell/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard · Scorek" }, { name: "description", content: "Your Scorek home: stats, challenges and recent games." }] }),
  component: Dashboard,
});

function Dashboard() {
  const q = useQuery({ queryKey: ["dashboard"], queryFn: () => fetchMock({ user: currentUser, games, modes }) });
  return (
    <>
      <PageHeader title={`Ready, ${currentUser.name}?`} subtitle="Pick the Scorek challenge that fits your time today."
        action={<Link to="/arena"><Btn variant="outline"><Users className="size-4" />Join a match</Btn></Link>} />
      {q.isError ? <ErrorState onRetry={() => q.refetch()} /> : !q.data ? <DashSkeleton /> : (
        <div className="space-y-8">
          <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
            <StatCard icon={Star} label="Total points" value={q.data.user.points} hint="+40 this week" highlight />
            <StatCard icon={Medal} label="Your rank" value={q.data.user.rank} suffix="" hint="On the weekly board" />
            <StatCard icon={Flame} label="Day streak" value={q.data.user.streak} hint="Keep it going today" />
            <StatCard icon={Gamepad2} label="Games played" value={q.data.games.length} hint="Since you joined" />
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
            <FeaturedMode />
            <Card>
              <CardHeader title="Quick start" subtitle="Jump straight into a mode" />
              <div className="space-y-2 p-5 sm:p-6">
                {q.data.modes.filter((m) => m.state !== "locked").map((m) => (
                  <Link key={m.id} to="/arena" className="group flex items-center gap-3 rounded-xl border border-border p-3 transition-all duration-200 hover:border-brand/50 hover:bg-accent">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand dark:text-brand-2"><Zap className="size-4" /></span>
                    <div className="min-w-0 flex-1">
                      <div className="truncate font-semibold">{m.name}</div>
                      <div className="text-xs text-muted-foreground">{m.questions} questions · {m.minutes} min</div>
                    </div>
                    <ArrowRight className="size-4 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-foreground" />
                  </Link>
                ))}
              </div>
            </Card>
          </div>

          <Card>
            <CardHeader title="Recent activity" subtitle="Your latest games" action={<Link to="/arena" className="text-sm font-semibold text-brand dark:text-brand-2">View all</Link>} />
            {q.data.games.length === 0 ? <EmptyState title="No games yet" text="Your games will show up here once you play." /> : (
              <ul className="divide-y divide-border p-2 sm:p-3">
                {q.data.games.slice(0, 4).map((g) => (
                  <li key={g.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-xl px-3 py-3 sm:grid-cols-[minmax(0,1fr)_10rem_auto]">
                    <div className="min-w-0">
                      <div className="truncate font-semibold">{g.mode}</div>
                      <div className="text-xs text-muted-foreground">{fmtDate(g.date)}</div>
                    </div>
                    <div className="hidden text-sm text-muted-foreground sm:block">{g.answered}/{g.total} questions</div>
                    {g.status === "completed" ? <Badge tone="brand">Completed</Badge> : <Badge tone="success">In progress</Badge>}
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

function FeaturedMode() {
  return (
    <div className="anim-rise relative overflow-hidden rounded-2xl bg-hero p-7 text-hero-foreground shadow-card sm:p-9">
      <div className="pointer-events-none absolute -right-16 -top-16 size-72 rounded-full bg-brand/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 left-1/3 size-60 rounded-full bg-brand-2/25 blur-3xl" />
      <div className="relative flex flex-wrap gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-hero-foreground/10 px-3 py-1 text-xs font-semibold"><HelpCircle className="size-3.5" />8 questions</span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-hero-foreground/10 px-3 py-1 text-xs font-semibold"><Clock className="size-3.5" />6 min</span>
      </div>
      <h2 className="relative mt-16 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">Quick Scan</h2>
      <p className="relative mt-2 text-hero-foreground/70">Solo taster — where do you stand?</p>
      <Link to="/arena" className="relative mt-7 inline-block"><Btn className="h-12 px-6 text-base">Play now<ArrowRight className="size-4" /></Btn></Link>
    </div>
  );
}

function DashSkeleton() {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">{[0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-36" />)}</div>
      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]"><Skeleton className="h-80" /><Skeleton className="h-80" /></div>
      <Skeleton className="h-64" />
    </div>
  );
}
