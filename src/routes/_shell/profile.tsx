import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Award, ChevronRight, Crown, Phone, Receipt, TimerOff, User } from "lucide-react";
import { Avatar, Badge, Btn, Card, CardHeader, ErrorState, Skeleton } from "@/components/app-ui";
import { badges, currentUser, fetchMock, games } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_shell/profile")({
  head: () => ({ meta: [{ title: "Profile · Scorek" }, { name: "description", content: "Manage your Scorek profile, plan and settings." }] }),
  component: Profile,
});

const field = "h-12 w-full rounded-xl border border-input bg-background pl-11 pr-4 text-base outline-hidden transition-colors focus:border-brand focus:ring-3 focus:ring-brand/20 disabled:text-muted-foreground";

function Profile() {
  const q = useQuery({ queryKey: ["profile"], queryFn: () => fetchMock({ user: currentUser, games, badges }) });
  const [practice, setPractice] = useState(false);
  if (q.isError) return <ErrorState onRetry={() => q.refetch()} />;
  if (!q.data) return <div className="space-y-6"><Skeleton className="h-48" /><div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]"><Skeleton className="h-80" /><Skeleton className="h-80" /></div></div>;
  const { user } = q.data;
  return (
    <div className="space-y-6">
      <Card className="anim-rise relative overflow-hidden">
        <div className="h-28 bg-hero"><div className="h-full bg-brand-gradient opacity-60" /></div>
        <div className="flex flex-col gap-5 px-6 pb-6 sm:flex-row sm:items-end sm:px-8">
          <Avatar name={user.name} size="xl" className="-mt-12 ring-4 ring-card" />
          <div className="min-w-0 flex-1">
            <h1 className="truncate font-display text-3xl font-extrabold tracking-tight">{user.name}</h1>
            <p className="text-sm text-muted-foreground">{user.plan} plan · {user.planNote}</p>
          </div>
          <div className="grid grid-cols-3 gap-6 sm:gap-10">
            {[["Points", user.points], ["Rank", `#${user.rank}`], ["Games", q.data.games.length]].map(([l, v]) => (
              <div key={l}><div className="font-display text-2xl font-extrabold tabular-nums">{v}</div><div className="text-xs text-muted-foreground">{l}</div></div>
            ))}
          </div>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          <Card>
            <CardHeader title="Personal info" subtitle="How you appear to other players" />
            <form className="space-y-5 p-5 sm:p-6" onSubmit={(e) => e.preventDefault()}>
              <label className="block"><span className="mb-2 block text-sm font-semibold">Full name</span>
                <span className="relative block"><User className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" /><input defaultValue={user.name} className={field} /></span>
              </label>
              <label className="block"><span className="mb-2 block text-sm font-semibold">Phone number</span>
                <span className="relative block"><Phone className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" /><input defaultValue={user.phone} disabled className={field} /></span>
                <span className="mt-1.5 block text-xs text-muted-foreground">Your phone number is used to sign in and can't be changed here.</span>
              </label>
              <div className="flex justify-end"><Btn type="submit">Save changes</Btn></div>
            </form>
          </Card>
          <Card>
            <CardHeader title="Settings" />
            <div className="divide-y divide-border p-2 sm:p-3">
              <div className="flex items-center gap-4 rounded-xl p-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand dark:text-brand-2"><TimerOff className="size-4" /></span>
                <div className="min-w-0 flex-1"><div className="font-semibold">Practice mode</div><div className="text-sm text-muted-foreground">Play solo games without timer</div></div>
                <button type="button" role="switch" aria-checked={practice} aria-label="Practice mode" onClick={() => setPractice(!practice)}
                  className={cn("relative h-7 w-12 shrink-0 rounded-full transition-colors duration-200", practice ? "bg-brand-gradient" : "bg-muted")}>
                  <span className={cn("absolute top-1 size-5 rounded-full bg-white shadow transition-transform duration-200", practice ? "translate-x-6" : "translate-x-1")} />
                </button>
              </div>
              <button type="button" className="flex w-full items-center gap-4 rounded-xl p-3 text-left transition-colors hover:bg-accent">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand dark:text-brand-2"><Receipt className="size-4" /></span>
                <div className="min-w-0 flex-1 font-semibold">My invoices</div>
                <ChevronRight className="size-4 text-muted-foreground" />
              </button>
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <div className="relative overflow-hidden rounded-2xl bg-hero p-6 text-hero-foreground shadow-card">
            <div className="pointer-events-none absolute -right-10 -top-10 size-44 rounded-full bg-gold/30 blur-3xl" />
            <Badge tone="neutral">{user.plan} plan</Badge>
            <h3 className="relative mt-4 font-display text-2xl font-extrabold">Unlock every mode</h3>
            <p className="relative mt-1 text-sm text-hero-foreground/70">You're on {user.planNote}. Go Pro for unlimited games, Section Sprints and the Full 120.</p>
            <Link to="/upgrade" className="relative mt-5 inline-flex h-11 items-center gap-2 rounded-xl bg-gold px-5 text-sm font-bold text-hero shadow-lg shadow-gold/30 transition-all hover:opacity-90 active:scale-[0.98]"><Crown className="size-4" />Upgrade to Pro</Link>
          </div>
          <Card>
            <CardHeader title="Achievements" subtitle={`${q.data.badges.filter((b) => b.earned).length} earned`} />
            <ul className="flex flex-wrap gap-2 p-5 sm:p-6">
              {q.data.badges.filter((b) => b.earned).map((b) => <li key={b.id}><Badge tone="brand"><Award className="size-3.5" />{b.name}</Badge></li>)}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}
