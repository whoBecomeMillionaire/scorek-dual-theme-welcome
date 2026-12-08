import { createFileRoute, Link } from "@tanstack/react-router";
import { AuthLayout, Field, PhoneInput, inputCls, outlineBtn, primaryBtn } from "@/components/auth-layout";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Sign up · Scorek" },
      { name: "description", content: "Create your Scorek account and master Qiyas the way you play." },
      { property: "og:title", content: "Sign up · Scorek" },
      { property: "og:description", content: "Create your Scorek account and master Qiyas the way you play." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SignUp,
});

function SignUp() {
  return (
    <AuthLayout>
      <h1 className="font-display text-4xl font-extrabold tracking-tight">Create your account</h1>
      <p className="mt-2 text-muted-foreground">Let's get you started in under a minute.</p>
      <form className="mt-10 space-y-5" onSubmit={(e) => e.preventDefault()}>
        <Field label="Full name"><input className={inputCls} placeholder="Full name or nickname" /></Field>
        <Field label="Mobile number"><PhoneInput /></Field>
        <div className="space-y-3 pt-3">
          <button type="submit" className={primaryBtn}>Sign up</button>
          <button type="button" className={outlineBtn}>Try Quick Scan</button>
        </div>
      </form>
      <p className="mt-8 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link to="/signin" className="font-semibold text-foreground underline underline-offset-4">Sign in</Link>
      </p>
    </AuthLayout>
  );
}
