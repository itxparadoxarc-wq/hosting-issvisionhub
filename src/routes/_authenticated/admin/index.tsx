import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { PageHero } from "@/components/dashboard/PageHero";
import { StatCard } from "@/components/dashboard/StatCard";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ShieldCheck,
  Users,
  Receipt,
  ArrowRight,
  CircleDollarSign,
  Activity,
  MailCheck,
  KeyRound,
  Inbox,
  Package,
  Wallet,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { sendTestEmail } from "@/lib/email.functions";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/admin/")({
  head: () => ({ meta: [{ title: "Admin — ISS VisionHub Portal" }] }),
  component: AdminHome,
});

function AdminHome() {
  const [stats, setStats] = useState<{ clients?: number; invoices?: number; mrrCents?: number }>(
    {},
  );
  const [testingEmail, setTestingEmail] = useState(false);
  const testEmail = useServerFn(sendTestEmail);

  useEffect(() => {
    (async () => {
      const [u, i, activeMonthly] = await Promise.all([
        supabase.from("profiles").select("id", { count: "exact", head: true }),
        supabase.from("invoices").select("id", { count: "exact", head: true }),
        supabase.from("profiles").select("monthly_amount_cents").eq("billing_status", "active"),
      ]);
      const mrrCents = (activeMonthly.data ?? []).reduce(
        (s, r) => s + (r.monthly_amount_cents ?? 0),
        0,
      );
      setStats({ clients: u.count ?? 0, invoices: i.count ?? 0, mrrCents });
    })();
  }, []);

  const tiles = [
    {
      to: "/admin/users" as const,
      icon: Users,
      label: "Clients & users",
      desc: "Create activation codes, set live domains, and manage monthly billing.",
    },
    {
      to: "/admin/invoices" as const,
      icon: Receipt,
      label: "Invoices & revenue",
      desc: "Issue invoices, review payment proofs, and trigger receipt emails.",
    },
    {
      to: "/admin/access-codes" as const,
      icon: KeyRound,
      label: "Access codes",
      desc: "Generate single-use invite codes for new clients and administrators.",
    },
    {
      to: "/admin/plan-requests" as const,
      icon: Inbox,
      label: "Plan requests",
      desc: "Follow up on Enterprise and custom hosting quote inquiries.",
    },
    {
      to: "/admin/plans" as const,
      icon: Package,
      label: "Hosting plans",
      desc: "Configure plan tiers, pricing, and featured highlights shown on the homepage.",
    },
    {
      to: "/admin/payment-methods" as const,
      icon: Wallet,
      label: "Payment methods",
      desc: "Manage NayaPay, SadaPay, Standard Chartered, Bank, JazzCash, and Wise accounts shown on billing.",
    },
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
    <div className="space-y-6 animate-fade-in">
      <PageHero
        eyebrow="Administrator"
        icon={ShieldCheck}
        title="Admin"
        accent="console"
        description="Manage clients, hosting links, plans, access codes, and monthly invoices."
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          icon={Users}
          label="Total accounts"
          value={stats.clients !== undefined ? String(stats.clients) : "—"}
        />
        <StatCard
          icon={CircleDollarSign}
          label="Active MRR"
          value={
            stats.mrrCents !== undefined ? `PKR ${(stats.mrrCents / 100).toLocaleString()}` : "—"
          }
          accent
        />
        <StatCard
          icon={Activity}
          label="Invoices"
          value={stats.invoices !== undefined ? String(stats.invoices) : "—"}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tiles.map((t) => (
          <Link
            key={t.to}
            to={t.to}
            className="rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Card className="group h-full border-border bg-card p-5 shadow-card transition-colors hover:border-primary/45">
              <div className="flex items-start justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-gradient-brand-soft">
                  <t.icon className="h-5 w-5 text-primary" aria-hidden="true" />
                </div>
                <ArrowRight
                  className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                  aria-hidden="true"
                />
              </div>
              <h2 className="mt-4 font-display text-lg font-semibold">{t.label}</h2>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{t.desc}</p>
            </Card>
          </Link>
        ))}
      </div>

      <Card className="border-border bg-card p-5 shadow-card">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-gradient-brand-soft">
              <MailCheck className="h-5 w-5 text-primary" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-base font-semibold">Email delivery check</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Send a live branded test email to your administrator inbox via ISS VisionHub Email.
              </p>
            </div>
          </div>
          <Button
            onClick={sendTest}
            disabled={testingEmail}
            variant="outline"
            className="h-10 shrink-0"
          >
            {testingEmail ? "Sending…" : "Send test email"}
          </Button>
        </div>
      </Card>
    </div>
  );
}
