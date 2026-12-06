import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { Logo } from "@/components/brand/Logo";
import { resolveLandingRoute } from "@/lib/landing-route";
import { CONTACT } from "@/lib/contact";
import {
  Loader2,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Zap,
  Globe,
  KeyRound,
  Eye,
  EyeOff,
} from "lucide-react";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign in — ISS VisionHub Portal" },
      {
        name: "description",
        content: "Sign in or activate your ISS VisionHub managed hosting portal account.",
      },
    ],
  }),
  component: AuthPage,
});

const signInSchema = z.object({
  email: z.string().trim().email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});
const signUpSchema = z.object({
  email: z.string().trim().email("Enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  code: z.string().trim().min(4, "Enter the access code you were given"),
  full_name: z.string().trim().min(1, "Enter your full name"),
});

type Tab = "signin" | "signup" | "forgot";

function authErrorMessage(
  error: unknown,
  fallback = "Unable to complete sign-in. Check your details and try again.",
) {
  if (typeof error === "string" && error.trim()) return error;
  if (error instanceof Error && error.message.trim()) return error.message;
  if (typeof error === "object" && error !== null && "message" in error) {
    const message = String((error as { message?: unknown }).message ?? "").trim();
    if (message) return message;
  }
  if (typeof error === "object" && error !== null && "error_description" in error) {
    const message = String(
      (error as { error_description?: unknown }).error_description ?? "",
    ).trim();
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
  const [formError, setFormError] = useState<string | null>(null);
  const [legalModal, setLegalModal] = useState<"terms" | "privacy" | null>(null);

  useEffect(() => {
    supabase.auth
      .getSession()
      .then(async ({ data, error }) => {
        if (error) {
          void supabase.auth.signOut({ scope: "local" });
          return;
        }
        if (data.session?.user) navigate({ to: await resolveLandingRoute(), replace: true });
      })
      .catch(() => {
        void supabase.auth.signOut({ scope: "local" });
      });
  }, [navigate]);

  function switchTab(next: Tab) {
    setFormError(null);
    setTab(next);
  }

  async function onSignIn(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormError(null);
    const fd = new FormData(e.currentTarget);
    const parsed = signInSchema.safeParse({
      email: fd.get("email"),
      password: fd.get("password"),
    });
    if (!parsed.success) {
      const msg = parsed.error.issues[0].message;
      setFormError(msg);
      return;
    }
    setLoading(true);
    const { data: signInData, error } = await supabase.auth
      .signInWithPassword(parsed.data)
      .catch((err) => ({ data: null, error: err }));
    setLoading(false);
    if (error) {
      const msg = authErrorMessage(error, "Sign in failed. Check your email and password.");
      setFormError(msg);
      return;
    }
    const userId = signInData?.user?.id ?? (await supabase.auth.getSession()).data.session?.user.id;
    if (!userId) {
      setFormError("Sign in failed. Please try again.");
      return;
    }
    const { data: profile } = await supabase
      .from("profiles")
      .select("is_active")
      .eq("id", userId)
      .maybeSingle();
    if (!profile?.is_active) {
      await supabase.auth.signOut({ scope: "local" });
      setFormError("This account is not active. Contact ISS VisionHub support.");
      return;
    }
    toast.success("Welcome back");
    navigate({ to: await resolveLandingRoute(), replace: true });
  }

  async function onSignUp(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormError(null);
    const fd = new FormData(e.currentTarget);
    const parsed = signUpSchema.safeParse({
      email: fd.get("email"),
      password: fd.get("password"),
      code: fd.get("code"),
      full_name: fd.get("full_name"),
    });
    if (!parsed.success) {
      setFormError(parsed.error.issues[0].message);
      return;
    }
    setLoading(true);
    const code = parsed.data.code.trim().toUpperCase();
    const { error } = await supabase.auth
      .signUp({
        email: parsed.data.email,
        password: parsed.data.password,
        options: {
          emailRedirectTo: `${window.location.origin}/dashboard`,
          data: {
            full_name: parsed.data.full_name,
            access_code: code,
          },
        },
      })
      .catch((err) => ({ data: null, error: err }));
    if (error) {
      setLoading(false);
      const message = authErrorMessage(error, "Account activation failed.");
      const msg = message.toLowerCase();
      if (msg.includes("access code") || msg.includes("required")) {
        setFormError("Invalid, expired, or already-used access code.");
        return;
      }
      setFormError(message);
      return;
    }

    const { error: signInErr } = await supabase.auth.signInWithPassword({
      email: parsed.data.email,
      password: parsed.data.password,
    });
    if (signInErr) {
      setLoading(false);
      toast.success("Account created — check your email to confirm, then sign in.");
      switchTab("signin");
      return;
    }
    setLoading(false);
    toast.success("Account activated");
    navigate({ to: await resolveLandingRoute(), replace: true });
  }

  async function onForgot(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormError(null);
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") || "").trim();
    if (!z.string().email().safeParse(email).success) {
      setFormError("Enter a valid email address");
      return;
    }
    setLoading(true);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      if (error) throw error;
      toast.success("If that email exists, a reset link is on its way.");
      switchTab("signin");
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Password reset failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative flex min-h-screen bg-background text-foreground">
      <aside className="relative hidden flex-col justify-between overflow-hidden border-r border-border bg-gradient-surface p-12 lg:flex lg:w-[46%] xl:w-[50%]">
        <div
          className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-40"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{ backgroundImage: "var(--gradient-glow)" }}
          aria-hidden="true"
        />

        <div className="relative flex items-center justify-between gap-4">
          <Logo asLink />
          <Link
            to="/"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-card/70 px-3 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Plans & pricing
          </Link>
        </div>

        <div className="relative max-w-lg space-y-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-gradient-brand" aria-hidden="true" />
              Managed Hosting Platform
            </div>
            <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.06] tracking-tight">
              Deploy at the speed of <span className="text-gradient-brand">vision</span>.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Enterprise-grade hosting infrastructure, SSL automation, and billing — backed by the
              team at issvisionhub.online.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-3">
            {[
              {
                icon: Zap,
                title: "Instant deployments",
                body: "Global edge network and fast managed builds.",
              },
              {
                icon: ShieldCheck,
                title: "Automatic SSL",
                body: "Certificates provisioned and renewed automatically.",
              },
              {
                icon: Globe,
                title: "Custom domains",
                body: "Connect your brand domain with 24/7 monitoring.",
              },
            ].map((f) => (
              <div
                key={f.title}
                className="flex items-start gap-3.5 rounded-xl border border-border bg-card/70 p-4"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-gradient-brand-soft">
                  <f.icon className="h-4.5 w-4.5 text-primary" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground">{f.title}</div>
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

      <main
        id="main-content"
        className="flex flex-1 flex-col items-center justify-center px-4 py-8 sm:p-10"
      >
        <div className="w-full max-w-md">
          <div className="mb-6 flex items-center justify-between lg:hidden">
            <Logo asLink />
            <Link
              to="/"
              className="inline-flex h-9 items-center gap-1 rounded-lg border border-border bg-card px-3 text-xs font-medium text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Plans
            </Link>
          </div>

          <Card className="border-border bg-card p-6 sm:p-8 shadow-elevated">
            {tab !== "forgot" && (
              <div
                role="tablist"
                aria-label="Authentication mode"
                className="mb-6 grid grid-cols-2 rounded-xl border border-border bg-background/60 p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === "signin"}
                  onClick={() => switchTab("signin")}
                  className={`h-9 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    tab === "signin"
                      ? "bg-card text-foreground shadow-sm border border-border"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Sign in
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === "signup"}
                  onClick={() => switchTab("signup")}
                  className={`h-9 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    tab === "signup"
                      ? "bg-card text-foreground shadow-sm border border-border"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Activate account
                </button>
              </div>
            )}

            <div className="mb-5">
              <h2 className="font-display text-2xl font-semibold tracking-tight">
                {tab === "signin"
                  ? "Sign in to your portal"
                  : tab === "signup"
                    ? "Activate your account"
                    : "Reset your password"}
              </h2>
              <p className="mt-1.5 text-sm text-muted-foreground">
                {tab === "signin"
                  ? "Access your domain status, SSL health, and invoices."
                  : tab === "signup"
                    ? "Enter your details and the one-time access code from ISS VisionHub."
                    : "Enter your account email and we will send a password reset link."}
              </p>
            </div>

            {formError && (
              <div
                role="alert"
                className="mb-4 rounded-xl border border-destructive/40 bg-destructive/10 px-3.5 py-2.5 text-xs font-medium text-destructive"
              >
                {formError}
              </div>
            )}

            {tab === "signin" && (
              <form onSubmit={onSignIn} noValidate className="space-y-4">
                <Field
                  id="signin-email"
                  label="Email"
                  name="email"
                  type="email"
                  placeholder="you@company.com"
                  autoComplete="email"
                  required
                />
                <PasswordField
                  id="signin-password"
                  label="Password"
                  name="password"
                  placeholder="••••••••"
                  autoComplete="current-password"
                  required
                  trailing={
                    <button
                      type="button"
                      onClick={() => switchTab("forgot")}
                      className="text-xs font-medium text-muted-foreground hover:text-primary cursor-pointer"
                    >
                      Forgot password?
                    </button>
                  }
                />
                <SubmitButton loading={loading}>Sign in</SubmitButton>
              </form>
            )}

            {tab === "signup" && (
              <form onSubmit={onSignUp} noValidate className="space-y-4">
                <Field
                  id="signup-name"
                  label="Full name"
                  name="full_name"
                  placeholder="Ali Khan"
                  autoComplete="name"
                  required
                />
                <Field
                  id="signup-email"
                  label="Email"
                  name="email"
                  type="email"
                  placeholder="you@company.com"
                  autoComplete="email"
                  required
                />
                <PasswordField
                  id="signup-password"
                  label="Password"
                  name="password"
                  placeholder="Minimum 8 characters"
                  autoComplete="new-password"
                  required
                />
                <Field
                  id="signup-code"
                  label="One-time access code"
                  name="code"
                  placeholder="XXXX-XXXX-XXXX"
                  autoComplete="off"
                  required
                  className="font-mono uppercase tracking-widest"
                />
                <SubmitButton loading={loading}>Activate account</SubmitButton>
              </form>
            )}

            {tab === "forgot" && (
              <form onSubmit={onForgot} noValidate className="space-y-4">
                <Field
                  id="forgot-email"
                  label="Email"
                  name="email"
                  type="email"
                  placeholder="you@company.com"
                  autoComplete="email"
                  required
                />
                <SubmitButton loading={loading}>Send reset link</SubmitButton>
                <Button
                  type="button"
                  variant="ghost"
                  className="w-full h-10 text-xs text-muted-foreground hover:text-foreground"
                  onClick={() => switchTab("signin")}
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Back to sign in
                </Button>
              </form>
            )}

            <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-border bg-background/45 p-3.5 text-xs text-muted-foreground">
              <KeyRound className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span>
                Need a hosting plan or access code?{" "}
                <Link
                  to="/"
                  className="font-semibold text-primary hover:underline underline-offset-4"
                >
                  Choose a plan
                </Link>{" "}
                to get started in under a minute.
              </span>
            </div>
          </Card>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            By continuing you agree to the ISS VisionHub{" "}
            <button
              type="button"
              onClick={() => setLegalModal("terms")}
              className="underline underline-offset-4 hover:text-primary cursor-pointer"
            >
              Terms
            </button>{" "}
            and{" "}
            <button
              type="button"
              onClick={() => setLegalModal("privacy")}
              className="underline underline-offset-4 hover:text-primary cursor-pointer"
            >
              Privacy Policy
            </button>
            .
          </p>
        </div>
      </main>

      <Dialog
        open={!!legalModal}
        onOpenChange={(open) => {
          if (!open) setLegalModal(null);
        }}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display">
              {legalModal === "terms" ? "Managed Hosting Terms" : "Privacy Policy"}
            </DialogTitle>
            <DialogDescription>
              ISS VisionHub ({CONTACT.website.replace("https://", "")})
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
            {legalModal === "terms" ? (
              <>
                <p>
                  Hosting subscriptions are billed monthly in PKR. Services are provisioned using
                  one-time portal activation codes after payment confirmation.
                </p>
                <p>
                  You can request plan changes, domain updates, or cancellation anytime via the
                  billing portal or WhatsApp ({CONTACT.whatsappNumber}).
                </p>
              </>
            ) : (
              <>
                <p>
                  We collect only the contact, domain, and billing information required to provision
                  your hosting, send invoices, and provide support.
                </p>
                <p>
                  For data inquiries or account deletion, email {CONTACT.email} or use Security
                  settings inside your portal.
                </p>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Field({
  id,
  label,
  name,
  type = "text",
  trailing,
  className,
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: string;
  trailing?: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <Label htmlFor={id} className="text-xs font-medium">
          {label}
        </Label>
        {trailing}
      </div>
      <Input
        id={id}
        name={name}
        type={type}
        className={`h-11 bg-background/60 ${className ?? ""}`}
        {...rest}
      />
    </div>
  );
}

function PasswordField({
  id,
  label,
  name,
  trailing,
  className,
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: string;
  trailing?: React.ReactNode;
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <Label htmlFor={id} className="text-xs font-medium">
          {label}
        </Label>
        {trailing}
      </div>
      <div className="relative">
        <Input
          id={id}
          name={name}
          type={visible ? "text" : "password"}
          className={`h-11 bg-background/60 pr-10 ${className ?? ""}`}
          {...rest}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
          className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:text-foreground cursor-pointer"
        >
          {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
    </div>
  );
}

function SubmitButton({ loading, children }: { loading: boolean; children: React.ReactNode }) {
  return (
    <Button
      type="submit"
      disabled={loading}
      className="group h-11 w-full bg-gradient-brand text-primary-foreground shadow-glow hover:opacity-95"
    >
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
      ) : (
        <span className="inline-flex items-center gap-2 font-semibold">
          {children}{" "}
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      )}
    </Button>
  );
}
