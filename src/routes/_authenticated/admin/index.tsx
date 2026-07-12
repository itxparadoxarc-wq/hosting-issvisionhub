import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Users, Receipt, ArrowRight, CircleDollarSign, Activity, MailCheck } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { sendResendTestEmail } from "@/lib/email.functions";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/admin/")({
  head: () => ({ meta: [{ title: "Admin — ISS VisionHub Portal" }] }),
  component: AdminHome,
});

function AdminHome() {
  const [stats, setStats] = useState<{ clients?: number; invoices?: number; mrrCents?: number }>({});
  const [testingEmail, setTestingEmail] = useState(false);
  const testEmail = useServerFn(sendResendTestEmail);

  useEffect(() => {
    (async () => {
      const [u, i, activeMonthly] = await Promise.all([
        supabase.from("profiles").select("id", { count: "exact", head: true }),
        supabase.from("invoices").select("id", { count: "exact", head: true }),
        supabase.from("profiles").select("monthly_amount_cents").eq("billing_status", "active"),
      ]);
      const mrrCents = (activeMonthly.data ?? []).reduce((s, r) => s + (r.monthly_amount_cents ?? 0), 0);
      setStats({ clients: u.count ?? 0, invoices: i.count ?? 0, mrrCents });
    })();
  }, []);

  const tiles = [
    { to: "/admin/users", icon: Users, label: "Clients", desc: "Create client accounts, set website domains, and manage monthly billing" },
    { to: "/admin/invoices", icon: Receipt, label: "Invoices", desc: "Issue and track monthly invoices" },
  ];

  async function sendTest() {
    setTestingEmail(true);
    try {
      const res = await testEmail();
      toast.success(res.id ? `Test email sent (${res.id})` : "Test email sent");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Email test failed");
    } finally {
      setTestingEmail(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-surface p-6 sm:p-8 shadow-card">
        <div className="relative">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            <ShieldCheck className="h-3 w-3 text-primary" /> Administrator
          </div>
          <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Admin <span className="text-gradient-brand">console</span>
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Manage clients, hosting links, and monthly invoices.
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatTile icon={Users} label="Clients" value={stats.clients ?? "—"} />
        <StatTile icon={CircleDollarSign} label="Active MRR" value={stats.mrrCents !== undefined ? `PKR ${(stats.mrrCents/100).toLocaleString()}` : "—"} />
        <StatTile icon={Activity} label="Invoices" value={stats.invoices ?? "—"} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {tiles.map((t) => (
          <Link key={t.to} to={t.to}>
            <Card className="group h-full border-border bg-card p-5 shadow-card transition-colors hover:border-primary/40">
              <div className="flex items-start justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-brand-soft ring-1 ring-inset ring-white/10">
                  <t.icon className="h-5 w-5 text-primary" />
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold">{t.label}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{t.desc}</p>
            </Card>
          </Link>
        ))}
      </div>

      <Card className="border-border bg-card p-5 shadow-card">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-brand-soft ring-1 ring-inset ring-white/10">
              <MailCheck className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-display text-base font-semibold">Email delivery check</h3>
              <p className="mt-1 text-sm text-muted-foreground">Send a real branded test email to your admin inbox.</p>
            </div>
          </div>
          <Button onClick={sendTest} disabled={testingEmail} variant="outline">
            {testingEmail ? "Sending…" : "Send test email"}
          </Button>
        </div>
      </Card>
    </div>
  );
}

function StatTile({ icon: Icon, label, value }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string | number }) {
  return (
    <Card className="border-border bg-card p-5 shadow-card">
      <div className="flex items-center justify-between">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{label}</div>
        <Icon className="h-4 w-4 text-primary" />
      </div>
      <div className="mt-2 font-display text-2xl font-semibold">{value}</div>
    </Card>
  );
}
