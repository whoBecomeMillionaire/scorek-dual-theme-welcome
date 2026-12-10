import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { z } from "zod";
import { Crown, MapPin, Trophy } from "lucide-react";
import { Avatar, Card, CardHeader, EmptyState, ErrorState, PageHeader, Skeleton } from "@/components/app-ui";
import { currentUser, fetchMock, leaderboard, type Player } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_shell/leaderboard")({
  validateSearch: z.object({ period: z.string().default("weekly").catch("weekly") }),
  head: () => ({ meta: [{ title: "Leaderboard · Scorek" }, { name: "description", content: "See how you rank against other Scorek players." }] }),
  component: Leaderboard,
});

const PERIODS = [["weekly", "Weekly"], ["monthly", "Monthly"], ["all", "All time"]] as const;

function Leaderboard() {
  const { period } = Route.useSearch();
  const key = (PERIODS.some(([v]) => v === period) ? period : "weekly") as keyof typeof leaderboard;
  const q = useQuery({ queryKey: ["leaderboard", key], queryFn: () => fetchMock(leaderboard[key]) });
  const me = q.data?.findIndex((p) => p.id === currentUser.id) ?? -1;
  return (
    <>
      <PageHeader title="Leaderboard" subtitle="Top players this period." action={
        <div className="flex rounded-xl border border-border bg-card p-1 text-sm font-semibold">
          {PERIODS.map(([v, l]) => (
            <Link key={v} to="/leaderboard" search={{ period: v }} className={cn("rounded-lg px-3.5 py-1.5 transition-colors duration-150", key === v ? "bg-brand-gradient text-white" : "text-muted-foreground hover:text-foreground")}>{l}</Link>
          ))}
        </div>
      } />
      {q.isError ? <ErrorState onRetry={() => q.refetch()} /> : !q.data ? (
        <div className="space-y-6"><Skeleton className="h-72" /><Skeleton className="h-20" /><Skeleton className="h-64" /></div>
      ) : q.data.length === 0 ? (
        <Card><EmptyState icon={Trophy} title="No rankings yet" text="Play a game to put yourself on the board." /></Card>
      ) : (
        <div className="grid gap-6 xl:grid-cols-[1fr_1.3fr]">
          <div className="space-y-6">
            <Podium players={q.data.slice(0, 3)} />
            {me >= 0 && (
              <div className="flex items-center gap-4 rounded-2xl border border-brand/40 bg-brand/5 p-5">
                <MapPin className="size-5 shrink-0 text-brand dark:text-brand-2" />
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-semibold text-brand dark:text-brand-2">Your rank</div>
                  <div className="truncate font-display text-lg font-bold">#{me + 1} · {q.data[me]!.name}</div>
                </div>
                <div className="font-display text-2xl font-extrabold tabular-nums">{q.data[me]!.points}<span className="ml-1 text-sm font-semibold text-muted-foreground">pts</span></div>
              </div>
            )}
          </div>
          <Card className="overflow-hidden">
            <CardHeader title="Full leaderboard" subtitle={`${q.data.length} players`} />
            <table className="mt-4 w-full text-sm">
              <thead><tr className="border-b border-border text-left text-xs uppercase tracking-wider text-muted-foreground">
                <th className="px-6 py-3 font-semibold">Rank</th><th className="py-3 font-semibold">Player</th><th className="hidden py-3 font-semibold sm:table-cell">Games</th><th className="px-6 py-3 text-right font-semibold">Points</th>
              </tr></thead>
              <tbody>
                {q.data.map((p, i) => {
                  const mine = p.id === currentUser.id;
                  return (
                    <tr key={p.id} className={cn("border-b border-border transition-colors last:border-0", mine ? "bg-brand/10" : "hover:bg-accent/60")}>
                      <td className="px-6 py-3.5 font-display text-base font-bold tabular-nums text-muted-foreground">{i + 1}</td>
                      <td className="py-3.5"><span className="flex items-center gap-3"><Avatar name={p.name} size="sm" /><span className="font-semibold">{p.name}</span>{mine && <span className="rounded-full bg-brand px-2 py-0.5 text-[10px] font-bold text-white">YOU</span>}</span></td>
                      <td className="hidden py-3.5 text-muted-foreground sm:table-cell">{p.games}</td>
                      <td className="px-6 py-3.5 text-right font-semibold tabular-nums">{p.points}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </Card>
        </div>
      )}
    </>
  );
}

function Podium({ players }: { players: Player[] }) {
  const order = [players[1], players[0], players[2]].filter(Boolean) as Player[];
  const h: Record<number, string> = { 0: "h-32", 1: "h-24", 2: "h-16" };
  const medal = ["bg-gold text-black", "bg-muted-foreground text-background", "bg-warning text-black"];
  return (
    <div className="relative overflow-hidden rounded-2xl bg-hero p-6 pt-10 text-hero-foreground shadow-card">
      <div className="pointer-events-none absolute left-1/2 top-0 size-64 -translate-x-1/2 rounded-full bg-brand/40 blur-3xl" />
      <div className="relative grid grid-cols-3 items-end gap-3">
        {order.map((p) => {
          const r = players.indexOf(p);
          return (
            <div key={p.id} className="anim-rise flex flex-col items-center text-center">
              {r === 0 && <Crown className="mb-1 size-6 text-gold" />}
              <div className="relative">
                <Avatar name={p.name} size={r === 0 ? "lg" : "md"} className={cn(r === 0 && "ring-4 ring-gold/40")} />
                <span className={cn("absolute -bottom-1.5 -right-2.5 grid size-6 place-items-center rounded-full text-xs font-bold ring-2 ring-hero", medal[r])}>{r + 1}</span>
              </div>
              <div className="mt-3 w-full truncate text-sm font-semibold">{p.name}</div>
              <div className="text-xs text-hero-foreground/60">{p.points} pts</div>
              <div className={cn("mt-3 w-full rounded-t-xl bg-hero-foreground/10", h[r])} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
