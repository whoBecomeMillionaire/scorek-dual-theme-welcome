import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ArrowLeft, Check, CreditCard, Crown, LockKeyhole, ShieldCheck } from "lucide-react";
import { Badge, Btn, Card, CardHeader, PageHeader } from "@/components/app-ui";
import { PRO_PLAN, PRO_PRICE } from "@/lib/pro-plan";

export const Route = createFileRoute("/_shell/payment")({
  head: () => ({
    meta: [
      { title: "Payment · Scorek" },
      { name: "description", content: "Review your Scorek Pro Monthly plan and enter your payment details." },
      { property: "og:title", content: "Payment · Scorek" },
      { property: "og:description", content: "Review your Scorek Pro Monthly plan and enter your payment details." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Payment,
});

const inputCls = "h-12 w-full rounded-xl border border-input bg-background px-4 text-base outline-hidden transition-colors placeholder:text-muted-foreground focus:border-brand focus:ring-3 focus:ring-brand/20";

function formatCard(value: string) {
  return value.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
}

function formatExpiry(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
}

function Payment() {
  const [card, setCard] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [previewNotice, setPreviewNotice] = useState(false);
  const ready = card.replace(/\D/g, "").length === 16 && /^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry) && cvv.length >= 3;

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (ready) setPreviewNotice(true);
  };

  return (
    <div className="mx-auto w-full max-w-[1040px]">
      <Link to="/upgrade" className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground">
        <ArrowLeft className="size-4" />Back to plan
      </Link>
      <PageHeader title="Payment" subtitle="Review your plan and complete your Pro subscription." />

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)]">
        <Card className="anim-rise overflow-hidden">
          <CardHeader title="Card details" subtitle="Enter your card information below" action={<span className="grid size-10 place-items-center rounded-xl bg-brand/10 text-brand dark:text-brand-2"><CreditCard className="size-5" /></span>} />
          <form className="space-y-5 p-5 sm:p-6" onSubmit={submit}>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold">Card number</span>
              <span className="relative block">
                <CreditCard className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <input value={card} onChange={(e) => { setCard(formatCard(e.target.value)); setPreviewNotice(false); }} className={`${inputCls} pl-11`} placeholder="1234 5678 9012 3456" inputMode="numeric" autoComplete="cc-number" aria-label="Card number" />
              </span>
            </label>

            <div className="grid grid-cols-2 gap-4">
              <label className="block">
                <span className="mb-2 block text-sm font-semibold">Expiry date</span>
                <input value={expiry} onChange={(e) => { setExpiry(formatExpiry(e.target.value)); setPreviewNotice(false); }} className={inputCls} placeholder="MM/YY" inputMode="numeric" autoComplete="cc-exp" aria-label="Expiry date" />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold">CVV</span>
                <input value={cvv} onChange={(e) => { setCvv(e.target.value.replace(/\D/g, "").slice(0, 4)); setPreviewNotice(false); }} className={inputCls} placeholder="123" inputMode="numeric" autoComplete="cc-csc" type="password" aria-label="CVV" />
              </label>
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-border pt-5">
              <span className="mr-1 text-xs font-medium text-muted-foreground">We accept</span>
              {["mada", "VISA", "Mastercard"].map((brand) => <span key={brand} className="rounded-md border border-border bg-muted px-2.5 py-1 text-xs font-bold">{brand}</span>)}
            </div>

            <Btn type="submit" disabled={!ready} className="h-12 w-full text-base"><LockKeyhole className="size-4" />Pay now · {PRO_PRICE}</Btn>
            <p aria-live="polite" className="text-center text-xs text-muted-foreground">
              {previewNotice ? "Payment processing isn't connected in this design preview." : "Your card details are encrypted and securely processed."}
            </p>
          </form>
        </Card>

        <div className="space-y-5">
          <Card className="anim-rise overflow-hidden">
            <div className="border-b border-border bg-brand/5 p-6">
              <div className="flex items-center justify-between gap-4">
                <span className="grid size-11 place-items-center rounded-xl bg-gold/15 text-gold"><Crown className="size-5" /></span>
                <Badge tone="brand">Selected plan</Badge>
              </div>
              <h2 className="mt-5 font-display text-2xl font-extrabold">{PRO_PLAN.name}</h2>
              <div className="mt-2 font-display text-3xl font-extrabold text-brand dark:text-brand-2">{PRO_PRICE}</div>
            </div>
            <div className="p-6">
              <ul className="space-y-3.5">
                {PRO_PLAN.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm">
                    <span className="grid size-5 shrink-0 place-items-center rounded-full bg-success/12 text-success"><Check className="size-3" /></span>{feature}
                  </li>
                ))}
              </ul>
              <div className="my-6 border-t border-border" />
              <div className="flex items-center justify-between gap-4">
                <span className="font-semibold">Total due today</span>
                <span className="font-display text-xl font-extrabold tabular-nums">{PRO_PLAN.price} {PRO_PLAN.currency}</span>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">Then {PRO_PRICE}, until you cancel.</p>
            </div>
          </Card>

          <div className="flex items-start gap-3 rounded-2xl border border-border bg-card p-4 text-sm">
            <ShieldCheck className="mt-0.5 size-5 shrink-0 text-success" />
            <div>
              <div className="font-semibold">Secure payment by Tap</div>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">Card details are tokenised by Tap Payments. We never see or store your card.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
