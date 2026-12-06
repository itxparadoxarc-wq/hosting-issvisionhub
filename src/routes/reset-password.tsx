import { createFileRoute, useNavigate, useSearch, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import { Logo } from "@/components/brand/Logo";
import { ArrowLeft, Eye, EyeOff, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

const searchSchema = z.object({ token: z.string().optional(), code: z.string().optional() });

export const Route = createFileRoute("/reset-password")({
  head: () => ({ meta: [{ title: "Reset password — ISS VisionHub" }] }),
  validateSearch: searchSchema,
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  const navigate = useNavigate();
  const { token, code } = useSearch({ from: "/reset-password" });
  const [loading, setLoading] = useState(false);
  const [ready, setReady] = useState<boolean | null>(null);
  const [showPw, setShowPw] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    async function prepare() {
      if (code) await supabase.auth.exchangeCodeForSession(code).catch(() => null);
      const { data } = await supabase.auth.getSession();
      if (alive) setReady(Boolean(data.session));
    }
    void prepare();
    return () => {
      alive = false;
    };
  }, [code]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);
    const fd = new FormData(e.currentTarget);
    const password = String(fd.get("password") || "");
    const confirm = String(fd.get("confirm") || "");
    if (password.length < 8) {
      setErrorMsg("Password must be at least 8 characters");
      return;
    }
    if (password !== confirm) {
      setErrorMsg("Passwords do not match");
      return;
    }
    setLoading(true);
    try {
      if (token) {
        setErrorMsg("This reset link format is no longer supported. Request a new reset link.");
        return;
      }
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      await supabase.auth.signOut({ scope: "local" });
      toast.success("Password updated — sign in with your new password.");
      navigate({ to: "/auth", replace: true });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Password update failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      id="main-content"
      className="relative flex min-h-screen items-center justify-center bg-background p-4 sm:p-6"
    >
      <div className="w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <Logo asLink />
        </div>
        <Card className="border-border bg-card p-6 sm:p-8 shadow-elevated">
          <h1 className="font-display text-2xl font-semibold">Set a new password</h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            {ready === null
              ? "Verifying your reset link…"
              : ready
                ? "Choose a strong password of at least 8 characters."
                : "This reset link is invalid or expired. Request a new link from the sign-in page."}
          </p>

          {errorMsg && (
            <div
              role="alert"
              className="mt-4 rounded-xl border border-destructive/40 bg-destructive/10 px-3.5 py-2.5 text-xs font-medium text-destructive"
            >
              {errorMsg}
            </div>
          )}

          {ready ? (
            <form onSubmit={onSubmit} noValidate className="mt-6 space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="rp-password" className="text-xs font-medium">
                  New password
                </Label>
                <div className="relative">
                  <Input
                    id="rp-password"
                    name="password"
                    type={showPw ? "text" : "password"}
                    autoComplete="new-password"
                    className="h-11 bg-background/60 pr-10"
                    required
                    minLength={8}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw((v) => !v)}
                    aria-label={showPw ? "Hide password" : "Show password"}
                    className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:text-foreground cursor-pointer"
                  >
                    {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="rp-confirm" className="text-xs font-medium">
                  Confirm password
                </Label>
                <Input
                  id="rp-confirm"
                  name="confirm"
                  type={showPw ? "text" : "password"}
                  autoComplete="new-password"
                  className="h-11 bg-background/60"
                  required
                  minLength={8}
                />
              </div>
              <Button
                type="submit"
                disabled={loading}
                className="h-11 w-full bg-gradient-brand font-semibold text-primary-foreground shadow-glow"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Update password"}
              </Button>
            </form>
          ) : ready === false ? (
            <div className="mt-6">
              <Button asChild variant="outline" className="h-11 w-full">
                <Link to="/auth">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Back to sign in
                </Link>
              </Button>
            </div>
          ) : null}
        </Card>
      </div>
    </main>
  );
}
