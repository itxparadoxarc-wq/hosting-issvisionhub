import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useRole } from "@/hooks/use-role";
import { useServerFn } from "@tanstack/react-start";
import {
  Rocket, Globe, ShieldCheck, Gauge, CheckCircle2, ArrowUpRight, Clock, Wifi,
  GitBranch, Server, AlertCircle,
} from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { getVercelDeployments, getVercelProject, getVercelDomains } from "@/lib/vercel.functions";
import type { Tables } from "@/integrations/supabase/types";
import { ContactCard, WhatsAppFab } from "@/components/contact/ContactCard";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — ISS VisionHub Portal" }] }),
  component: DashboardPage,
});

type Profile = Tables<"profiles">;
type VercelDeployment = {
  uid: string; name: string; url: string; state: string; readyState: string; created: number; target: string | null; creator: string | null;
};
type VercelProject = { name?: string; framework?: string | null; updatedAt?: number };
type VercelDomainsResp = { domains?: Array<{ name: string; verified?: boolean }> };

function DashboardPage() {
  const { user } = Route.useRouteContext() as { user?: { email?: string | null; user_metadata?: { full_name?: string } } };
  const name = user?.user_metadata?.full_name?.split(" ")[0] || user?.email?.split("@")[0] || "there";
  const navigate = useNavigate();
  const { isAdmin, loading: roleLoading } = useRole();
  useEffect(() => {
    if (!roleLoading && isAdmin) navigate({ to: "/admin", replace: true });
  }, [isAdmin, roleLoading, navigate]);

  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [deployments, setDeployments] = useState<VercelDeployment[] | null>(null);
  const [project, setProject] = useState<VercelProject | null>(null);
  const [domains, setDomains] = useState<Array<{ name: string; verified?: boolean }>>([]);
  const [vercelError, setVercelError] = useState<string | null>(null);

  const fetchDeployments = useServerFn(getVercelDeployments);
  const fetchProject = useServerFn(getVercelProject);
  const fetchDomains = useServerFn(getVercelDomains);

  useEffect(() => {
    (async () => {
      const { data: u } = await supabase.auth.getSession().then(r => ({ data: { user: r.data.session?.user ?? null } }));
      if (!u.user) return;
      const { data: p } = await supabase.from("profiles").select("*").eq("id", u.user.id).maybeSingle();
      setProfile(p ?? null);
      const pname = p?.vercel_project_name;
      if (!pname) { setLoading(false); return; }
      try {
        const [dep, proj, dom] = await Promise.all([
          fetchDeployments({ data: { projectName: pname, limit: 6 } }),
          fetchProject({ data: { projectName: pname } }),
          fetchDomains({ data: { projectName: pname } }),
        ]);
        setDeployments(dep.deployments);
        setProject(proj as VercelProject);
        setDomains(((dom as VercelDomainsResp).domains ?? []).map((d) => ({ name: d.name, verified: d.verified })));
      } catch (e) {
        setVercelError(e instanceof Error ? e.message : "Failed to load hosting data");
      } finally {
        setLoading(false);
      }
    })();
  }, [fetchDeployments, fetchProject, fetchDomains]);

  const latest = deployments?.[0];
  const primaryDomain = domains.find((d) => d.verified)?.name ?? domains[0]?.name ?? profile?.client_domain ?? "—";
  const successRatio = deployments && deployments.length
    ? Math.round((deployments.filter((d) => d.readyState === "READY" || d.state === "READY").length / deployments.length) * 100)
    : null;

  if (roleLoading || isAdmin) return null;

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-surface p-6 sm:p-8 shadow-card">
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              <span className="relative flex h-1.5 w-1.5">
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success" />
              </span>
              {latest?.readyState === "READY" ? "Your site is live" : "Hosting active"}
            </div>
            <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Welcome back, <span className="text-gradient-brand">{name}</span>
            </h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Real-time status of your managed hosting with ISS VisionHub.
            </p>
          </div>
          {primaryDomain !== "—" && (
            <Button asChild variant="outline" className="border-border bg-card/60">
              <a href={`https://${primaryDomain}`} target="_blank" rel="noopener noreferrer">
                Visit site <ArrowUpRight className="ml-1 h-4 w-4" />
              </a>
            </Button>
          )}
        </div>
      </div>

      {!profile?.vercel_project_name && !loading && (
        <Card className="border-warning/40 bg-warning/5 p-5">
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-warning shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold">Hosting not yet linked</div>
              <p className="text-sm text-muted-foreground mt-0.5">
                Your admin will link your website shortly. Once linked, you'll see live deployments, domains, and uptime here.
              </p>
            </div>
          </div>
        </Card>
      )}

      {vercelError && (
        <Card className="border-destructive/40 bg-destructive/5 p-5">
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold">Couldn't load live hosting data</div>
              <p className="text-sm text-muted-foreground mt-0.5">{vercelError}</p>
            </div>
          </div>
        </Card>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Site status"
          value={latest?.readyState === "READY" ? "Online" : latest ? latest.readyState : loading ? "…" : "—"}
          hint={latest ? `Last deploy ${timeAgo(latest.created)}` : "No deployments yet"}
          icon={Wifi}
          deltaTone="positive"
          accent
        />
        <StatCard
          label="Deployments"
          value={deployments ? String(deployments.length) : loading ? "…" : "0"}
          hint="Recent activity"
          icon={Rocket}
          deltaTone="neutral"
        />
        <StatCard
          label="Success rate"
          value={successRatio !== null ? `${successRatio}%` : loading ? "…" : "—"}
          hint="Last builds"
          icon={CheckCircle2}
          deltaTone="positive"
        />
        <StatCard
          label="Framework"
          value={project?.framework ?? (loading ? "…" : "—")}
          hint="Detected on Vercel"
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
                  <h2 className="font-display text-lg font-semibold">{profile?.vercel_project_name ?? "Your website"}</h2>
                  <Badge className="bg-success/15 text-success border-success/30">Managed</Badge>
                </div>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {project?.framework ?? "Web app"} · Hosted by ISS VisionHub
                </p>
              </div>
            </div>
          </div>
          <div className="grid gap-0 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-border">
            <MetricRow icon={Globe} label="Primary domain" value={primaryDomain} />
            <MetricRow icon={ShieldCheck} label="SSL" value="Auto-managed" tone="success" />
            <MetricRow icon={GitBranch} label="Latest deploy" value={latest ? latest.target ?? "production" : "—"} />
            <MetricRow
              icon={Clock}
              label="Last deploy"
              value={latest ? `${timeAgo(latest.created)} · ${latest.readyState.toLowerCase()}` : "—"}
              tone={latest?.readyState === "READY" ? "success" : undefined}
            />
          </div>
        </Card>

        <Card className="border-border bg-card p-5 shadow-card">
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">Recent deployments</h3>
          {loading ? (
            <div className="mt-4 space-y-3">{Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-10" />)}</div>
          ) : !deployments || deployments.length === 0 ? (
            <div className="mt-4 text-sm text-muted-foreground flex items-center gap-2">
              <Server className="h-4 w-4" /> No deployments recorded yet.
            </div>
          ) : (
            <ol className="mt-4 space-y-3">
              {deployments.slice(0, 5).map((d) => (
                <li key={d.uid} className="flex items-start gap-3">
                  <span className={`mt-1 h-2 w-2 shrink-0 rounded-full ${
                    d.readyState === "READY" ? "bg-success" :
                    d.readyState === "ERROR" ? "bg-destructive" : "bg-warning animate-pulse"
                  }`} />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-medium">{d.target ?? "preview"}</div>
                    <div className="text-xs text-muted-foreground">{timeAgo(d.created)} · {d.readyState.toLowerCase()}</div>
                  </div>
                  <a href={`https://${d.url}`} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary">
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ol>
          )}
        </Card>
      </div>

      <ContactCard
        title="Need a hand with your site?"
        subject={`Hosting support — ${profile?.client_domain ?? profile?.vercel_project_name ?? "my site"}`}
        prefill={`Hi ISS VisionHub, I need help with ${profile?.client_domain ?? "my hosting"}.`}
      />

      <WhatsAppFab prefill={`Hi ISS VisionHub, I need help with ${profile?.client_domain ?? "my hosting"}.`} />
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

function timeAgo(ts: number) {
  const s = Math.floor((Date.now() - ts) / 1000);
  if (s < 60) return `${s}s ago`;
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  return `${Math.floor(s / 86400)}d ago`;
}

// suppress unused import warning if StatCard delta prop is optional
void toast;
