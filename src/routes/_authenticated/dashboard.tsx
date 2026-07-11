import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Activity, Rocket, HardDrive, Globe, ShieldCheck, Zap, Server, Gauge, CheckCircle2,
  ArrowUpRight, Clock, Wifi, GitBranch, FileText, LifeBuoy, Circle,
} from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — ISS VisionHub Portal" }] }),
  component: DashboardPage,
});

function DashboardPage() {
  const [name, setName] = useState<string>("there");

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data }) => {
      if (!data.user) return;
      const meta = data.user.user_metadata as { full_name?: string };
      if (meta?.full_name) return setName(meta.full_name.split(" ")[0]);
      const { data: p } = await supabase.from("profiles").select("full_name").eq("id", data.user.id).maybeSingle();
      if (p?.full_name) setName(p.full_name.split(" ")[0]);
      else setName((data.user.email ?? "there").split("@")[0]);
    });
  }, []);

  return (
    <div className="space-y-6">
      {/* Hero header */}
      <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-surface p-6 sm:p-8 shadow-elevated">
        <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: "var(--gradient-glow)" }} />
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground backdrop-blur">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success" />
              </span>
              All systems operational
            </div>
            <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Welcome back, <span className="text-gradient-brand">{name}</span>
            </h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Here's what's happening across your projects today.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" className="border-border bg-card/60"><FileText className="mr-2 h-4 w-4" />View invoice</Button>
            <Button className="bg-gradient-brand text-[oklch(0.14_0.03_250)] font-semibold shadow-glow">
              <Rocket className="mr-2 h-4 w-4" /> New deployment
            </Button>
          </div>
        </div>
      </div>

      {/* Stat grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Website status" value="Online" hint="99.98% uptime" icon={Wifi} delta="+0.02%" deltaTone="positive" accent />
        <StatCard label="Deployments" value="128" hint="14 this week" icon={Rocket} delta="+18%" deltaTone="positive" />
        <StatCard label="Bandwidth" value="342 GB" hint="of 1,000 GB" icon={HardDrive} delta="+12%" deltaTone="neutral" />
        <StatCard label="Avg. load time" value="184 ms" hint="p75 global" icon={Gauge} delta="-9%" deltaTone="positive" />
      </div>

      {/* Two column layout */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Primary project card */}
        <Card className="lg:col-span-2 overflow-hidden border-border bg-card shadow-card">
          <div className="border-b border-border p-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-display text-lg font-semibold">visionhub-portal</h2>
                  <Badge className="bg-success/15 text-success border-success/30">Production</Badge>
                </div>
                <p className="mt-0.5 text-sm text-muted-foreground">Next.js · US East · Team plan</p>
              </div>
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                Manage <ArrowUpRight className="ml-1 h-4 w-4" />
              </Button>
            </div>
          </div>
          <div className="grid gap-0 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-border">
            <MetricRow icon={Globe} label="Primary domain" value="portal.issvisionhub.online" />
            <MetricRow icon={ShieldCheck} label="SSL" value="Active · renews Oct 12" tone="success" />
            <MetricRow icon={GitBranch} label="Latest commit" value="feat: analytics chart · main" />
            <MetricRow icon={Clock} label="Last deploy" value="2 minutes ago · succeeded" tone="success" />
          </div>
          <div className="border-t border-border p-5 space-y-4">
            <UsageBar label="Bandwidth" used={342} total={1000} unit="GB" />
            <UsageBar label="Storage" used={18.4} total={50} unit="GB" />
          </div>
        </Card>

        {/* Quick actions + status */}
        <div className="space-y-6">
          <Card className="border-border bg-card p-5 shadow-card">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">Quick actions</h3>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {[
                { icon: Rocket, label: "Deploy" },
                { icon: Globe, label: "Add domain" },
                { icon: Server, label: "Upgrade" },
                { icon: LifeBuoy, label: "Get help" },
              ].map((a) => (
                <button key={a.label} className="group flex flex-col items-start gap-2 rounded-xl border border-border bg-background/40 p-3 text-left transition-all hover:-translate-y-0.5 hover:border-primary/40">
                  <a.icon className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium">{a.label}</span>
                </button>
              ))}
            </div>
          </Card>

          <Card className="border-border bg-card p-5 shadow-card">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">Recent activity</h3>
            <ol className="mt-4 space-y-4">
              {[
                { icon: CheckCircle2, tone: "success", title: "Deployment succeeded", meta: "visionhub-portal · 2m ago" },
                { icon: ShieldCheck, tone: "primary", title: "SSL certificate renewed", meta: "portal.issvisionhub.online · 1h ago" },
                { icon: Zap, tone: "primary", title: "New API key issued", meta: "Automation · 4h ago" },
                { icon: Activity, tone: "muted", title: "Bandwidth threshold 30%", meta: "Yesterday" },
              ].map((e, i) => (
                <li key={i} className="relative flex gap-3 pl-4">
                  <span className="absolute left-0 top-1 h-full w-px bg-border" />
                  <span className="absolute left-[-3px] top-1.5">
                    <Circle className="h-1.5 w-1.5 fill-primary text-primary" />
                  </span>
                  <e.icon className={`h-4 w-4 shrink-0 ${e.tone === "success" ? "text-success" : e.tone === "primary" ? "text-primary" : "text-muted-foreground"}`} />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-medium">{e.title}</div>
                    <div className="text-xs text-muted-foreground">{e.meta}</div>
                  </div>
                </li>
              ))}
            </ol>
          </Card>
        </div>
      </div>
    </div>
  );
}

function MetricRow({ icon: Icon, label, value, tone }: {
  icon: React.ComponentType<{ className?: string }>; label: string; value: string; tone?: "success";
}) {
  return (
    <div className="flex items-start gap-3 p-5">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-brand-soft ring-1 ring-inset ring-white/10">
        <Icon className="h-4 w-4 text-primary" />
      </div>
      <div className="min-w-0">
        <div className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">{label}</div>
        <div className={`mt-1 truncate text-sm font-medium ${tone === "success" ? "text-success" : ""}`}>{value}</div>
      </div>
    </div>
  );
}

function UsageBar({ label, used, total, unit }: { label: string; used: number; total: number; unit: string }) {
  const pct = Math.min(100, Math.round((used / total) * 100));
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-xs">
        <span className="font-medium text-muted-foreground">{label}</span>
        <span className="font-mono tabular-nums">{used} / {total} {unit} · {pct}%</span>
      </div>
      <Progress value={pct} className="h-2 bg-muted [&>div]:bg-gradient-brand" />
    </div>
  );
}
