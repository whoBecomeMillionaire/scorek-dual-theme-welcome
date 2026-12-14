import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, Crown, Infinity as InfinityIcon, RefreshCw, Sparkles, Unlock } from "lucide-react";
import { Badge, Btn, Card, PageHeader } from "@/components/app-ui";
import { PRO_PLAN, PRO_PRICE } from "@/lib/pro-plan";
import { currentUser } from "@/lib/mock-data";

export const Route = createFileRoute("/_shell/upgrade")({
  head: () => ({
    meta: [
      { title: "Upgrade to Pro · Scorek" },
      { name: "description", content: "Upgrade to Scorek Pro for unlimited games and unrestricted practice." },
      { property: "og:title", content: "Upgrade to Pro · Scorek" },
      { property: "og:description", content: "Upgrade to Scorek Pro for unlimited games and unrestricted practice." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Upgrade,
});

const BENEFITS = [
  { icon: InfinityIcon, title: "Unlimited games", text: "Keep practicing without a game limit." },
  { icon: Unlock, title: "No restrictions", text: "Open up the complete Scorek experience." },
  { icon: RefreshCw, title: "Cancel anytime", text: "A flexible monthly plan, on your terms." },
];

function Upgrade() {
  return (
    <div className="mx-auto w-full max-w-[1080px]">
      <Link to="/profile" className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground">
        <ArrowLeft className="size-4" />Back to profile
      </Link>
      <PageHeader title="Upgrade to Pro" subtitle="More practice, every mode, one simple monthly plan." />

      <div className="grid items-stretch gap-6 lg:grid-cols-[minmax(0,1.08fr)_minmax(340px,0.92fr)]">
        <section className="anim-rise relative flex min-h-[470px] flex-col overflow-hidden rounded-2xl bg-hero p-7 text-hero-foreground shadow-card sm:p-9">
          <div className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-brand/45 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/4 size-64 rounded-full bg-brand-2/20 blur-3xl" />
          <div className="relative">
            <div className="flex items-center justify-between gap-4">
              <span className="grid size-14 place-items-center rounded-2xl bg-gold text-hero shadow-lg shadow-gold/20"><Crown className="size-7" /></span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-hero-foreground/10 px-3 py-1.5 text-xs font-semibold"><Sparkles className="size-3.5 text-gold" />Scorek Pro</span>
            </div>
            <h2 className="mt-8 max-w-md font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Your practice, without the pauses.</h2>
            <p className="mt-3 max-w-md text-hero-foreground/70">Unlock unlimited games and premium features with Pro Monthly.</p>
          </div>

          <ul className="relative mt-8 space-y-5">
            {BENEFITS.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex items-start gap-3.5">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-hero-foreground/10 text-brand-2"><Icon className="size-5" /></span>
                <div className="min-w-0">
                  <div className="font-semibold">{title}</div>
                  <p className="mt-0.5 text-sm text-hero-foreground/60">{text}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="relative mt-auto flex items-center gap-3 border-t border-hero-foreground/15 pt-6 text-sm">
            <span className="size-2 shrink-0 rounded-full bg-gold" />
            <span className="text-hero-foreground/70">Currently on {currentUser.plan} Plan · {currentUser.planNote}</span>
          </div>
        </section>

        <Card className="anim-rise flex flex-col p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-muted-foreground">Choose your plan</p>
              <h2 className="mt-1 font-display text-2xl font-extrabold">{PRO_PLAN.name}</h2>
            </div>
            <Badge tone="brand">Monthly</Badge>
          </div>

          <div className="mt-7 rounded-2xl border border-brand/35 bg-brand/5 p-5">
            <div className="flex items-end gap-2">
              <span className="font-display text-5xl font-extrabold tabular-nums tracking-tight text-brand dark:text-brand-2">{PRO_PLAN.price}</span>
              <span className="pb-1.5 text-sm font-semibold text-muted-foreground">{PRO_PLAN.currency} / {PRO_PLAN.interval}</span>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">One plan. Everything included.</p>
          </div>

          <ul className="mt-7 space-y-4">
            {PRO_PLAN.features.map((feature) => (
              <li key={feature} className="flex items-center gap-3 text-sm font-medium">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-success/12 text-success"><Check className="size-3.5" /></span>
                {feature}
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-8">
            <Link to="/payment" className="block">
              <Btn className="h-12 w-full text-base">Continue to payment<ArrowRight className="size-4" /></Btn>
            </Link>
            <p className="mt-4 text-center text-xs text-muted-foreground">{PRO_PRICE} · Cancel anytime</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
