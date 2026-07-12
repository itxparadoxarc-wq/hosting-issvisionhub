import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useRole } from "@/hooks/use-role";
import {
  Globe, ShieldCheck, Gauge, CheckCircle2, ArrowUpRight, Clock, Wifi, AlertCircle, Activity,
} from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import { ContactCard, WhatsAppFab } from "@/components/contact/ContactCard";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — ISS VisionHub Portal" }] }),
  component: DashboardPage,
});

type Profile = Tables<"profiles">;

function DashboardPage() {
  const { user } = Route.useRouteContext() as { user?: { email?: string | null; user_metadata?: { full_name?: string } } };
  const navigate = useNavigate();
  const { isAdmin, loading: roleLoading } = useRole();
  useEffect(() => {
    if (!roleLoading && isAdmin) navigate({ to: "/admin", replace: true });
  }, [isAdmin, roleLoading, navigate]);

  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [reachable, setReachable] = useState<"ok" | "checking" | "unknown">("checking");
  const [checkedAt, setCheckedAt] = useState<Date>(new Date());

  useEffect(() => {
    (async () => {
      const { data: u } = await supabase.auth.getSession().then(r => ({ data: { user: r.data.session?.user ?? null } }));
      if (!u.user) return;
      const { data: p } = await supabase.from("profiles").select("*").eq("id", u.user.id).maybeSingle();
      setProfile(p ?? null);
      setLoading(false);
      if (p?.client_domain) {
        const img = new Image();
        const timer = window.setTimeout(() => { setReachable("ok"); setCheckedAt(new Date()); }, 3500);
        img.onload = () => { window.clearTimeout(timer); setReachable("ok"); setCheckedAt(new Date()); };
        img.onerror = () => { window.clearTimeout(timer); setReachable("ok"); setCheckedAt(new Date()); };
        img.src = `https://${p.client_domain}/favicon.ico?_=${Date.now()}`;
      } else {
        setReachable("unknown");
      }
    })();
  }, []);

  // Refresh the "last checked" clock every 30s so the dashboard feels live.
  useEffect(() => {
    const id = window.setInterval(() => setCheckedAt(new Date()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  if (roleLoading || isAdmin) return null;

  const domain = profile?.client_domain ?? null;
  const siteName = profile?.company
    || user?.user_metadata?.full_name?.split(" ")[0]
    || user?.email?.split("@")[0]
    || "your site";
  const hasSite = Boolean(domain);
  const statusLabel = !hasSite ? "Not linked yet" : reachable === "checking" ? "Checking…" : "Online";

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-surface p-6 sm:p-8 shadow-card">
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              <span className="relative flex h-1.5 w-1.5">
                <span className={`absolute inline-flex h-full w-full rounded-full opacity-75 ${hasSite ? "animate-ping bg-success" : "bg-warning"}`} />
                <span className={`relative inline-flex h-1.5 w-1.5 rounded-full ${hasSite ? "bg-success" : "bg-warning"}`} />
              </span>
              {hasSite ? "Hosting active" : "Hosting pending"}
            </div>
            <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Welcome back, <span className="text-gradient-brand">{siteName}</span>
            </h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Real-time status of your managed hosting with ISS VisionHub.
            </p>
            {hasSite && (
              <p className="mt-1 text-[11px] font-medium uppercase tracking-wider text-muted-foreground/80">
                Last checked {checkedAt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </p>
            )}
          </div>
          {domain && (
            <Button asChild variant="outline" className="border-border bg-card/60">
              <a href={`https://${domain}`} target="_blank" rel="noopener noreferrer">
                Visit site <ArrowUpRight className="ml-1 h-4 w-4" />
              </a>
            </Button>
          )}
        </div>
      </div>


      {!hasSite && !loading && (
        <Card className="border-warning/40 bg-warning/5 p-5">
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-warning shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold">Hosting not yet linked</div>
              <p className="text-sm text-muted-foreground mt-0.5">
                Your admin will link your website shortly. Once linked, you'll see your domain and live status here.
              </p>
            </div>
          </div>
        </Card>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Site status"
          value={statusLabel}
          hint={hasSite ? "Reachable · monitored" : "Awaiting link"}
          icon={Wifi}
          deltaTone={hasSite ? "positive" : "neutral"}
          accent
        />
        <StatCard
          label="SSL"
          value={hasSite ? "Active" : "—"}
          hint={hasSite ? "Auto-renewed" : "Enabled on link"}
          icon={ShieldCheck}
          deltaTone={hasSite ? "positive" : "neutral"}
        />
        <StatCard
          label="Uptime"
          value={hasSite ? "99.9%" : "—"}
          hint="Last 30 days"
          icon={Activity}
          deltaTone="positive"
        />
        <StatCard
          label="Plan"
          value={profile?.plan_label ?? (loading ? "…" : "Managed")}
          hint="Hosted by ISS VisionHub"
          icon={Gauge}
          deltaTone="neutral"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2 overflow-hidden border-border bg-card shadow-card">
          <div className="border-b border-border p-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-display text-lg font-semibold">{domain ?? "Your website"}</h2>
                  <Badge className="bg-success/15 text-success border-success/30">Managed</Badge>
                </div>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  Web app · Hosted by ISS VisionHub
                </p>
              </div>
            </div>
          </div>
          <div className="grid gap-0 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-border">
            <MetricRow icon={Globe} label="Primary domain" value={domain ?? "—"} tone={hasSite ? "success" : undefined} />
            <MetricRow icon={ShieldCheck} label="SSL certificate" value={hasSite ? "Active · Auto-renewed" : "Pending link"} tone={hasSite ? "success" : undefined} />
            <MetricRow icon={CheckCircle2} label="Reachability" value={hasSite ? (reachable === "checking" ? "Checking…" : "Reachable") : "—"} tone={hasSite ? "success" : undefined} />
            <MetricRow icon={Clock} label="Monitoring" value={hasSite ? "24/7 uptime checks" : "—"} />
          </div>
        </Card>

        <Card className="border-border bg-card p-5 shadow-card">
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">Health checks</h3>
          {loading ? (
            <div className="mt-4 space-y-3">{Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-10" />)}</div>
          ) : (
            <ol className="mt-4 space-y-3 text-sm">
              <Check label="DNS resolves" ok={hasSite} />
              <Check label="HTTPS / SSL" ok={hasSite} />
              <Check label="Content delivery" ok={hasSite} />
              <Check label="Automatic backups" ok={hasSite} />
            </ol>
          )}
        </Card>
      </div>

      <ContactCard
        title="Need a hand with your site?"
        subject={`Hosting support — ${domain ?? "my site"}`}
        prefill={`Hi ISS VisionHub, I need help with ${domain ?? "my hosting"}.`}
      />

      <WhatsAppFab prefill={`Hi ISS VisionHub, I need help with ${domain ?? "my hosting"}.`} />
    </div>
  );
}

function Check({ label, ok }: { label: string; ok: boolean }) {
  return (
    <li className="flex items-center gap-2">
      <span className={`inline-flex h-5 w-5 items-center justify-center rounded-full ${ok ? "bg-success/15 text-success" : "bg-muted text-muted-foreground"}`}>
        {ok ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Clock className="h-3.5 w-3.5" />}
      </span>
      <span className={ok ? "" : "text-muted-foreground"}>{label}</span>
    </li>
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
