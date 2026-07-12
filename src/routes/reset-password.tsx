import { createFileRoute, useNavigate, useSearch } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import { Logo } from "@/components/brand/Logo";
import { Loader2 } from "lucide-react";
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
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let alive = true;
    async function prepare() {
      if (code) await supabase.auth.exchangeCodeForSession(code).catch(() => null);
      const { data } = await supabase.auth.getSession();
      if (alive) setReady(Boolean(data.session));
    }
    void prepare();
    return () => { alive = false; };
  }, [code]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const password = String(fd.get("password") || "");
    const confirm = String(fd.get("confirm") || "");
    if (password.length < 8) return toast.error("Password must be at least 8 characters");
    if (password !== confirm) return toast.error("Passwords do not match");
    setLoading(true);
    try {
      if (token) {
        toast.error("This reset link format is no longer supported. Request a new reset link.");
        return;
      }
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      await supabase.auth.signOut({ scope: "local" });
      toast.success("Password updated — please sign in.");
      navigate({ to: "/auth", replace: true });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Reset failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="mb-8 flex justify-center"><Logo /></div>
        <Card className="glass-panel shadow-elevated p-8">
          <h2 className="font-display text-2xl font-semibold">Set a new password</h2>
          <p className="mt-1.5 text-sm text-muted-foreground">
            {ready ? "Choose a strong password you haven't used before." : "This link is invalid or expired. Request a new one from the sign-in page."}
          </p>
          {ready && (
            <form onSubmit={onSubmit} className="mt-6 space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="password" className="text-xs font-medium">New password</Label>
                <Input id="password" name="password" type="password" className="h-11 bg-background/60" required minLength={8} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="confirm" className="text-xs font-medium">Confirm password</Label>
                <Input id="confirm" name="confirm" type="password" className="h-11 bg-background/60" required minLength={8} />
              </div>
              <Button type="submit" disabled={loading} className="h-11 w-full bg-gradient-brand text-[oklch(0.14_0.03_250)] shadow-glow font-semibold">
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Update password"}
              </Button>
            </form>
          )}
        </Card>
      </div>
    </div>
  );
}
