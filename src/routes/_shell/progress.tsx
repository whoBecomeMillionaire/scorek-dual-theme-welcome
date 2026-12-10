import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Award, Lock, Target, TrendingUp } from "lucide-react";
import { Area, AreaChart, CartesianGrid, PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Badge, Card, CardHeader, EmptyState, ErrorState, PageHeader, ProgressBar, Skeleton } from "@/components/app-ui";
import { badges, fetchMock, goals, scoreHistory, skills } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_shell/progress")({
  head: () => ({ meta: [{ title: "Progress · Scorek" }, { name: "description", content: "Your Skill Matrix, score trend, goals and badges." }] }),
  component: Progress,
});

const axis = { fontSize: 12, fill: "var(--muted-foreground)" };

function Progress() {
  const q = useQuery({ queryKey: ["progress"], queryFn: () => fetchMock({ skills, scoreHistory, goals, badges }) });
  return (
    <>
      <PageHeader title="Your progress" subtitle="Every game you finish sharpens your Skill Matrix." />
      {q.isError ? <ErrorState onRetry={() => q.refetch()} /> : !q.data ? (
        <div className="grid gap-6 lg:grid-cols-2"><Skeleton className="h-[420px]" /><Skeleton className="h-[420px]" /><Skeleton className="h-60" /><Skeleton className="h-60" /></div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader title="Skill Matrix" subtitle="Practice profile based on completed games" action={<Badge tone="success">Practice estimate</Badge>} />
            <div className="h-[300px] px-2"><ResponsiveContainer>
              <RadarChart data={q.data.skills} outerRadius="72%">
                <PolarGrid stroke="var(--border)" />
                <PolarAngleAxis dataKey="short" tick={{ ...axis, fontWeight: 600, fill: "var(--foreground)" }} />
                <Radar dataKey="value" stroke="var(--brand)" fill="var(--brand)" fillOpacity={0.25} strokeWidth={2} dot={{ r: 3, fill: "var(--brand)" }} />
              </RadarChart>
            </ResponsiveContainer></div>
            <ul className="grid gap-x-6 gap-y-2.5 border-t border-border p-5 text-sm sm:grid-cols-2 sm:p-6">
              {q.data.skills.map((s) => (
                <li key={s.code} className="grid grid-cols-[2.5rem_minmax(0,1fr)_2.5rem] items-center gap-2">
                  <span className="font-bold">{s.code}</span><span className="truncate text-muted-foreground">{s.name}</span>
                  <span className={cn("text-right font-semibold tabular-nums", s.value >= 70 ? "text-success" : s.value < 40 ? "text-warning" : "")}>{s.value}%</span>
                </li>
              ))}
            </ul>
            <p className="px-5 pb-5 text-xs text-muted-foreground sm:px-6">Scorek practice result — not an official Qiyas score or admission prediction.</p>
          </Card>

          <Card>
            <CardHeader title="Score over time" subtitle="Average score per day, last 7 days" action={<Badge tone="success"><TrendingUp className="size-3.5" />+30 pts</Badge>} />
            {q.data.scoreHistory.length === 0 ? <EmptyState title="No scores yet" text="Finish a game to start your trend line." /> : (
              <div className="h-[340px] p-4 pt-6"><ResponsiveContainer>
                <AreaChart data={q.data.scoreHistory} margin={{ left: -16, right: 8 }}>
                  <defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--brand)" stopOpacity={0.35} /><stop offset="100%" stopColor="var(--brand)" stopOpacity={0} /></linearGradient></defs>
                  <CartesianGrid stroke="var(--border)" vertical={false} />
                  <XAxis dataKey="day" tick={axis} axisLine={false} tickLine={false} />
                  <YAxis tick={axis} axisLine={false} tickLine={false} domain={[0, 100]} />
                  <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 12, color: "var(--popover-foreground)" }} />
                  <Area type="monotone" dataKey="score" stroke="var(--brand)" strokeWidth={2.5} fill="url(#sg)" animationDuration={600} />
                </AreaChart>
              </ResponsiveContainer></div>
            )}
          </Card>

          <Card>
            <CardHeader title="Goals" subtitle="This week" action={<Target className="size-5 text-muted-foreground" />} />
            <ul className="space-y-5 p-5 sm:p-6">
              {q.data.goals.map((g) => (
                <li key={g.label}>
                  <div className="mb-2 flex justify-between text-sm"><span className="font-semibold">{g.label}</span><span className="tabular-nums text-muted-foreground">{g.value}{g.unit ?? ""} / {g.target}{g.unit ?? ""}</span></div>
                  <ProgressBar value={(g.value / g.target) * 100} />
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <CardHeader title="Badges" subtitle={`${q.data.badges.filter((b) => b.earned).length} of ${q.data.badges.length} earned`} />
            <ul className="grid grid-cols-2 gap-3 p-5 sm:grid-cols-3 sm:p-6">
              {q.data.badges.map((b) => (
                <li key={b.id} className={cn("flex flex-col items-center rounded-xl border p-4 text-center transition-transform duration-200 hover:-translate-y-0.5", b.earned ? "border-brand/30 bg-brand/5" : "border-border opacity-60")}>
                  <span className={cn("grid size-11 place-items-center rounded-full", b.earned ? "bg-brand-gradient text-white shadow-md shadow-brand/30" : "bg-muted text-muted-foreground")}>
                    {b.earned ? <Award className="size-5" /> : <Lock className="size-4" />}
                  </span>
                  <span className="mt-2 text-xs font-semibold">{b.name}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      )}
    </>
  );
}
