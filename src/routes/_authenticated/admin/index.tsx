import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { ShieldCheck, Users, FolderGit2, Receipt, Layers, Megaphone, ScrollText, ArrowRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/admin/")({
  head: () => ({ meta: [{ title: "Admin — ISS VisionHub Portal" }] }),
  component: AdminHome,
});

function AdminHome() {
  const [stats, setStats] = useState<{ users?: number; projects?: number; invoices?: number; plans?: number }>({});

  useEffect(() => {
    const cached = sessionStorage.getItem("admin_dashboard_stats");
    if (cached) {
      const parsed = JSON.parse(cached) as { at: number; stats: typeof stats };
      if (Date.now() - parsed.at < 60_000) setStats(parsed.stats);
    }

    const run = async () => {
      const [u, p, i, pl] = await Promise.all([
        supabase.from("profiles").select("id", { count: "exact", head: true }),
        supabase.from("projects").select("id", { count: "exact", head: true }),
        supabase.from("invoices").select("id", { count: "exact", head: true }),
        supabase.from("hosting_plans").select("id", { count: "exact", head: true }),
      ]);
      const nextStats = { users: u.count ?? 0, projects: p.count ?? 0, invoices: i.count ?? 0, plans: pl.count ?? 0 };
      setStats(nextStats);
      sessionStorage.setItem("admin_dashboard_stats", JSON.stringify({ at: Date.now(), stats: nextStats }));
    };

    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(run, { timeout: 1200 });
      return () => window.cancelIdleCallback(id);
    }
    const id = globalThis.setTimeout(run, 250);
    return () => globalThis.clearTimeout(id);
  }, []);

  const tiles = [
    { to: "/admin/users", icon: Users, label: "Users", desc: "Create, disable & manage accounts", count: stats.users },
    { to: "/admin/projects", icon: FolderGit2, label: "All projects", desc: "Every client's projects at a glance", count: stats.projects },
    { to: "/admin/invoices", icon: Receipt, label: "Revenue & invoices", desc: "Financial overview across clients", count: stats.invoices },
    { to: "/admin/plans", icon: Layers, label: "Hosting plans", desc: "Edit tiers, pricing and features", count: stats.plans },
    { to: "/admin/broadcasts", icon: Megaphone, label: "Broadcasts", desc: "Announcements to all users" },
    { to: "/admin/logs", icon: ScrollText, label: "Activity logs", desc: "System-wide audit trail" },
  ];

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-surface p-6 sm:p-8 shadow-elevated">
        <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: "var(--gradient-glow)" }} />
        <div className="relative">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground backdrop-blur">
            <ShieldCheck className="h-3 w-3 text-primary" /> Administrator
          </div>
          <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Admin <span className="text-gradient-brand">console</span>
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Manage users, projects, plans, revenue and platform-wide broadcasts.
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tiles.map((t) => (
          <Link key={t.to} to={t.to}>
            <Card className="group h-full border-border bg-card p-5 shadow-card transition-colors hover:border-primary/40">
              <div className="flex items-start justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-brand-soft ring-1 ring-inset ring-white/10">
                  <t.icon className="h-5 w-5 text-primary" />
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
              </div>
              <div className="mt-4 flex items-baseline gap-2">
                <h3 className="font-display text-lg font-semibold">{t.label}</h3>
                {typeof t.count === "number" && (
                  <span className="text-xs font-mono tabular-nums text-muted-foreground">· {t.count}</span>
                )}
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{t.desc}</p>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
