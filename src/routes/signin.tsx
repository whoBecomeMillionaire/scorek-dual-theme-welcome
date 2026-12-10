import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { AuthLayout, Field, PhoneInput, primaryBtn } from "@/components/auth-layout";

export const Route = createFileRoute("/signin")({
  head: () => ({
    meta: [
      { title: "Sign in · Scorek" },
      { name: "description", content: "Sign in to Scorek and continue your Qiyas practice." },
      { property: "og:title", content: "Sign in · Scorek" },
      { property: "og:description", content: "Sign in to Scorek and continue your Qiyas practice." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SignIn,
});

function SignIn() {
  const navigate = useNavigate();
  return (
    <AuthLayout>
      <h1 className="font-display text-4xl font-extrabold tracking-tight">Welcome back</h1>
      <p className="mt-2 text-muted-foreground">Sign in with your mobile number to keep playing.</p>
      <form className="mt-10 space-y-6" onSubmit={(e) => { e.preventDefault(); navigate({ to: "/dashboard" }); }}>
        <Field label="Mobile number"><PhoneInput /></Field>
        <button type="submit" className={primaryBtn}>Sign in</button>
      </form>
      <p className="mt-8 text-center text-sm text-muted-foreground">
        Don't have an account?{" "}
        <Link to="/signup" className="font-semibold text-foreground underline underline-offset-4">Sign up</Link>
      </p>
    </AuthLayout>
  );
}
