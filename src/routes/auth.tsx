import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import { Logo } from "@/components/brand/Logo";
import { resolveLandingRoute } from "@/lib/landing-route";
import { Loader2, ArrowRight, ShieldCheck, Zap, Globe, KeyRound } from "lucide-react";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign in — ISS VisionHub Portal" },
      { name: "description", content: "Sign in or activate your ISS VisionHub managed hosting portal account." },
    ],
  }),
  component: AuthPage,
});

const signInSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(6, "Password must be at least 6 characters"),
});
const signUpSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(8, "Password must be at least 8 characters"),
  code: z.string().trim().min(4, "Enter the access code you were given"),
  full_name: z.string().trim().min(1, "Enter your name"),
});

type Tab = "signin" | "signup" | "forgot";

function authErrorMessage(error: unknown, fallback = "Something went wrong. Please try again.") {
  if (typeof error === "string" && error.trim()) return error;
  if (error instanceof Error && error.message.trim()) return error.message;
  if (typeof error === "object" && error !== null && "message" in error) {
    const message = String((error as { message?: unknown }).message ?? "").trim();
    if (message) return message;
  }
  if (typeof error === "object" && error !== null && "error_description" in error) {
    const message = String((error as { error_description?: unknown }).error_description ?? "").trim();
    if (message) return message;
  }
  if (typeof error === "object" && error !== null && "code" in error) {
    const code = String((error as { code?: unknown }).code ?? "").trim();
    if (code) return `Authentication error: ${code}`;
  }
  return fallback;
}

function AuthPage() {
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>("signin");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    supabase.auth.getSession()
      .then(async ({ data, error }) => {
        if (error) {
          void supabase.auth.signOut({ scope: "local" });
          return;
        }
        if (data.session?.user) navigate({ to: await resolveLandingRoute(), replace: true });
      })
      .catch(() => { void supabase.auth.signOut({ scope: "local" }); });
  }, [navigate]);

  async function onSignIn(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = signInSchema.safeParse({ email: fd.get("email"), password: fd.get("password") });
    if (!parsed.success) return toast.error(parsed.error.issues[0].message);
    setLoading(true);
    const { data: signInData, error } = await supabase.auth
      .signInWithPassword(parsed.data)
      .catch((err) => ({ data: null, error: err }));
    setLoading(false);
    if (error) return toast.error(authErrorMessage(error, "Sign in failed. Check your email and password."));
    const userId = signInData?.user?.id ?? (await supabase.auth.getSession()).data.session?.user.id;
    if (!userId) return toast.error("Sign in failed. Please try again.");
    const { data: profile } = await supabase
      .from("profiles")
      .select("is_active")
      .eq("id", userId)
      .maybeSingle();
    if (!profile?.is_active) {
      await supabase.auth.signOut({ scope: "local" });
      return toast.error("This account is not active. Contact ISS VisionHub support.");
    }
    toast.success("Welcome back");
    navigate({ to: await resolveLandingRoute(), replace: true });
  }

  async function onSignUp(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = signUpSchema.safeParse({
      email: fd.get("email"),
      password: fd.get("password"),
      code: fd.get("code"),
      full_name: fd.get("full_name"),
    });
    if (!parsed.success) return toast.error(parsed.error.issues[0].message);
    setLoading(true);
    const code = parsed.data.code.trim().toUpperCase();
    const { error } = await supabase.auth.signUp({
      email: parsed.data.email,
      password: parsed.data.password,
      options: {
        emailRedirectTo: `${window.location.origin}/dashboard`,
        data: {
          full_name: parsed.data.full_name,
          access_code: code,
        },
      },
    }).catch((err) => ({ data: null, error: err }));
    if (error) {
      setLoading(false);
      const message = authErrorMessage(error, "Account activation failed.");
      const msg = message.toLowerCase();
      if (msg.includes("access code") || msg.includes("required")) {
        return toast.error("Invalid, expired or already-used access code.");
      }
      return toast.error(message);
    }
    // Try to sign in immediately (works when email confirmation is disabled)
    const { error: signInErr } = await supabase.auth.signInWithPassword({
      email: parsed.data.email, password: parsed.data.password,
    });
    if (signInErr) {
      setLoading(false);
      toast.success("Account created — check your email to confirm, then sign in.");
      setTab("signin");
      return;
    }
    const { data: sessionData } = await supabase.auth.getSession();
    const user = sessionData.session?.user;
    if (!user) {
      setLoading(false);
      toast.error("Account created, but activation could not start. Please sign in and try again.");
      setTab("signin");
      return;
    }
    const { data: accessCode, error: codeError } = await supabase
      .from("access_codes")
      .select("id, role, email, full_name, company, phone, whatsapp, client_domain, vercel_project_name, plan_label, monthly_amount_cents, currency, billing_start_date")
      .eq("code", code)
      .maybeSingle();
    if (codeError || !accessCode) {
      await supabase.auth.signOut({ scope: "local" });
      setLoading(false);
      toast.error("Invalid, expired or already-used access code.");
      return;
    }
    const { error: claimError } = await supabase
      .from("access_codes")
      .update({ used_at: new Date().toISOString(), used_by: user.id })
      .eq("id", accessCode.id);
    if (claimError) {
      await supabase.auth.signOut({ scope: "local" });
      setLoading(false);
      toast.error(authErrorMessage(claimError, "Could not claim this access code."));
      return;
    }
    const billingStart = (accessCode as { billing_start_date?: string | null }).billing_start_date ?? null;
    const { error: profileError } = await supabase.from("profiles").insert({
      id: user.id,
      email: user.email,
      full_name: (accessCode as { full_name?: string | null }).full_name || parsed.data.full_name,
      company: (accessCode as { company?: string | null }).company ?? null,
      phone: (accessCode as { phone?: string | null }).phone ?? null,
      whatsapp: (accessCode as { whatsapp?: string | null }).whatsapp ?? null,
      client_domain: (accessCode as { client_domain?: string | null }).client_domain ?? null,
      vercel_project_name: (accessCode as { vercel_project_name?: string | null }).vercel_project_name ?? null,
      plan_label: (accessCode as { plan_label?: string | null }).plan_label ?? null,
      monthly_amount_cents: (accessCode as { monthly_amount_cents?: number | null }).monthly_amount_cents ?? null,
      currency: (accessCode as { currency?: string | null }).currency ?? "PKR",
      billing_start_date: billingStart,
      next_billing_date: billingStart,
      billing_status: (accessCode as { plan_label?: string | null; monthly_amount_cents?: number | null }).plan_label || (accessCode as { monthly_amount_cents?: number | null }).monthly_amount_cents ? "active" : null,
      is_active: true,
    });
    if (profileError) {
      await supabase.auth.signOut({ scope: "local" });
      setLoading(false);
      toast.error(authErrorMessage(profileError, "Could not activate your profile."));
      return;
    }
    const role = ((accessCode as { role?: "admin" | "client" }).role === "admin" ? "admin" : "client") as "admin" | "client";
    const { error: roleError } = await supabase.from("user_roles").insert({ user_id: user.id, role });
    if (roleError) {
      await supabase.auth.signOut({ scope: "local" });
      setLoading(false);
      toast.error(authErrorMessage(roleError, "Could not activate your access role."));
      return;
    }
    setLoading(false);
    toast.success("Account activated");
    navigate({ to: await resolveLandingRoute(), replace: true });
  }

  async function onForgot(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") || "");
    if (!z.string().email().safeParse(email).success) return toast.error("Enter a valid email");
    setLoading(true);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      if (error) throw error;
      toast.success("If that email exists, a reset link is on its way.");
      setTab("signin");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Password reset failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative flex min-h-screen">
      <aside className="relative hidden lg:flex lg:w-[46%] xl:w-[52%] flex-col justify-between overflow-hidden border-r border-border p-12 bg-gradient-surface">
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "var(--gradient-glow)" }} />
        <div className="relative"><Logo /></div>
        <div className="relative space-y-8 max-w-lg">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-[11px] font-medium uppercase tracking-widest text-muted-foreground backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-gradient-brand" />
              Managed Hosting Platform
            </div>
            <h1 className="mt-5 font-display text-5xl leading-[1.05] font-semibold tracking-tight">
              Deploy at the speed of <span className="text-gradient-brand">vision</span>.
            </h1>
            <p className="mt-4 text-base text-muted-foreground">
              Enterprise-grade infrastructure, wrapped in the ISS VisionHub experience.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-3">
            {[
              { icon: Zap, title: "Instant deployments", body: "Global edge network, sub-second builds." },
              { icon: ShieldCheck, title: "Automatic SSL", body: "Free certificates, renewed automatically." },
              { icon: Globe, title: "Custom domains", body: "Connect your brand in a single click." },
            ].map((f) => (
              <div key={f.title} className="flex items-start gap-3 rounded-xl border border-border bg-card/50 p-4 backdrop-blur">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-brand-soft ring-1 ring-inset ring-white/10">
                  <f.icon className="h-4.5 w-4.5 text-primary" />
                </div>
                <div>
                  <div className="text-sm font-semibold">{f.title}</div>
                  <div className="text-xs text-muted-foreground">{f.body}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative text-xs text-muted-foreground">
          © {new Date().getFullYear()} ISS VisionHub · Turning Vision into Success
        </div>
      </aside>

      <main className="flex flex-1 items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-8 flex justify-center"><Logo /></div>
          <Card className="glass-panel shadow-elevated p-6 sm:p-8">
            <div className="mb-6">
              <h2 className="font-display text-2xl font-semibold tracking-tight">
                {tab === "signin" ? "Sign in to your portal"
                  : tab === "signup" ? "Activate your account"
                  : "Reset your password"}
              </h2>
              <p className="mt-1.5 text-sm text-muted-foreground">
                {tab === "signin"
                  ? "Access your projects, domains and deployments."
                  : tab === "signup"
                  ? "Enter your details and the one-time access code from your account manager."
                  : "We'll email you a secure reset link."}
              </p>
            </div>

            {tab === "signin" && (
              <form onSubmit={onSignIn} className="space-y-4">
                <Field label="Email" name="email" type="email" placeholder="you@company.com" autoComplete="email" required />
                <Field
                  label="Password" name="password" type="password" placeholder="••••••••"
                  autoComplete="current-password" required
                  trailing={
                    <button type="button" onClick={() => setTab("forgot")} className="text-xs text-muted-foreground hover:text-primary">
                      Forgot?
                    </button>
                  }
                />
                <SubmitButton loading={loading}>Sign in</SubmitButton>
                <button
                  type="button" onClick={() => setTab("signup")}
                  className="w-full text-center text-xs text-muted-foreground hover:text-primary"
                >
                  Have an access code? <span className="font-semibold text-primary">Activate account →</span>
                </button>
              </form>
            )}

            {tab === "signup" && (
              <form onSubmit={onSignUp} className="space-y-4">
                <Field label="Full name" name="full_name" placeholder="Ada Lovelace" required />
                <Field label="Email" name="email" type="email" placeholder="you@company.com" autoComplete="email" required />
                <Field label="Password" name="password" type="password" placeholder="Min. 8 characters" autoComplete="new-password" required />
                <Field
                  label="One-time access code"
                  name="code"
                  placeholder="XXXX-XXXX-XXXX"
                  autoComplete="off"
                  required
                  className="font-mono uppercase tracking-widest"
                />
                <SubmitButton loading={loading}>Activate account</SubmitButton>
                <button
                  type="button" onClick={() => setTab("signin")}
                  className="w-full text-center text-xs text-muted-foreground hover:text-primary"
                >
                  ← Back to sign in
                </button>
              </form>
            )}

            {tab === "forgot" && (
              <form onSubmit={onForgot} className="space-y-4">
                <Field label="Email" name="email" type="email" placeholder="you@company.com" required />
                <SubmitButton loading={loading}>Send reset link</SubmitButton>
                <button
                  type="button" onClick={() => setTab("signin")}
                  className="w-full text-center text-xs text-muted-foreground hover:text-primary"
                >
                  ← Back to sign in
                </button>
              </form>
            )}

            <div className="mt-6 flex items-start gap-2 rounded-lg border border-border bg-background/40 p-3 text-xs text-muted-foreground">
              <KeyRound className="h-3.5 w-3.5 shrink-0 mt-0.5 text-primary" />
              <span>
                Sign-ups require a one-time access code issued by an ISS VisionHub administrator.
              </span>
            </div>
          </Card>
          <p className="mt-6 text-center text-xs text-muted-foreground">
            By continuing you agree to the ISS VisionHub{" "}
            <Link to="/" className="underline underline-offset-4 hover:text-primary">Terms</Link>{" "}
            and{" "}
            <Link to="/" className="underline underline-offset-4 hover:text-primary">Privacy Policy</Link>.
          </p>
        </div>
      </main>
    </div>
  );
}

function Field({
  label, name, type = "text", trailing, className, ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string; trailing?: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <Label htmlFor={name} className="text-xs font-medium">{label}</Label>
        {trailing}
      </div>
      <Input id={name} name={name} type={type} className={`h-11 bg-background/60 ${className ?? ""}`} {...rest} />
    </div>
  );
}

function SubmitButton({ loading, children }: { loading: boolean; children: React.ReactNode }) {
  return (
    <Button
      type="submit" disabled={loading}
      className="group h-11 w-full bg-gradient-brand text-[oklch(0.14_0.03_250)] hover:opacity-95 shadow-glow"
    >
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <span className="inline-flex items-center gap-2 font-semibold">
          {children} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </span>
      )}
    </Button>
  );
}
