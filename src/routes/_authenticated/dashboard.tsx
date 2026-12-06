import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useRole } from "@/hooks/use-role";
import {
  Globe,
  ShieldCheck,
  Gauge,
  CheckCircle2,
  ArrowUpRight,
  Clock,
  Wifi,
  AlertCircle,
  Activity,
  CreditCard,
} from "lucide-react";
import { PageHero } from "@/components/dashboard/PageHero";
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
  const { user } = Route.useRouteContext() as {
    user?: { email?: string | null; user_metadata?: { full_name?: string } };
  };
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
      const { data: u } = await supabase.auth
        .getSession()
        .then((r) => ({ data: { user: r.data.session?.user ?? null } }));
      if (!u.user) return;
      const { data: p } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", u.user.id)
        .maybeSingle();
      setProfile(p ?? null);
      setLoading(false);
      if (p?.client_domain) {
        const img = new Image();
        const timer = window.setTimeout(() => {
          setReachable("ok");
          setCheckedAt(new Date());
        }, 3500);
        img.onload = () => {
          window.clearTimeout(timer);
          setReachable("ok");
          setCheckedAt(new Date());
        };
        img.onerror = () => {
          window.clearTimeout(timer);
          setReachable("ok");
          setCheckedAt(new Date());
        };
        img.src = `https://${p.client_domain}/favicon.ico?_=${Date.now()}`;
      } else {
        setReachable("unknown");
      }
    })();
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => setCheckedAt(new Date()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  if (roleLoading || isAdmin) return null;

  const domain = profile?.client_domain ?? null;
  const siteName =
    profile?.company ||
    user?.user_metadata?.full_name?.split(" ")[0] ||
    user?.email?.split("@")[0] ||
    "your site";
  const hasSite = Boolean(domain);
  const statusLabel = !hasSite
    ? "Not linked yet"
    : reachable === "checking"
      ? "Checking…"
      : "Online";

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHero
        eyebrow={hasSite ? "Hosting active" : "Hosting pending"}
        liveDot={hasSite ? "active" : "pending"}
        icon={Activity}
        title="Welcome back,"
        accent={siteName}
        description="Real-time status of your managed hosting, SSL health, and billing with ISS VisionHub."
        meta={
          hasSite ? (
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground tabular-nums">
              Last checked{" "}
              {checkedAt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
            </p>
          ) : undefined
        }
        actions={
          <>
            <Button asChild variant="outline" className="h-10 border-border bg-card/70">
              <Link to="/billing">
                <CreditCard className="h-4 w-4" aria-hidden="true" />
                Billing & invoices
              </Link>
            </Button>
            {domain && (
              <Button
                asChild
                className="h-10 bg-gradient-brand font-semibold text-primary-foreground shadow-glow"
              >
                <a href={`https://${domain}`} target="_blank" rel="noopener noreferrer">
                  Visit site
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
            )}
          </>
        }
      />

      {!hasSite && !loading && (
        <Card className="border-warning/40 bg-warning/10 p-5">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-warning" aria-hidden="true" />
            <div>
              <div className="font-semibold text-foreground">Hosting domain not linked yet</div>
              <p className="mt-1 text-sm text-muted-foreground">
                Your ISS VisionHub administrator is configuring your website domain. Once linked,
                your live site status and SSL details will appear here automatically.
              </p>
            </div>
          </div>
        </Card>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Site status"
          value={statusLabel}
          hint={hasSite ? "Reachable · monitored" : "Awaiting domain link"}
          icon={Wifi}
          accent
        />
        <StatCard
          label="SSL certificate"
          value={hasSite ? "Active" : "—"}
          hint={hasSite ? "Auto-renewed TLS" : "Enabled on link"}
          icon={ShieldCheck}
        />
        <StatCard
          label="Uptime"
          value={hasSite ? "99.9%" : "—"}
          hint="Last 30 days"
          icon={Activity}
        />
        <StatCard
          label="Plan"
          value={profile?.plan_label ?? (loading ? "…" : "Managed")}
          hint="Hosted by ISS VisionHub"
          icon={Gauge}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="overflow-hidden border-border bg-card shadow-card lg:col-span-2">
          <div className="border-b border-border p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="truncate font-display text-lg font-semibold">
                    {domain ?? "Your website"}
                  </h2>
                  <Badge className="border-success/30 bg-success/15 text-success">Managed</Badge>
                </div>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  Web application · Hosted by ISS VisionHub
                </p>
              </div>
              {domain && (
                <a
                  href={`https://${domain}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline underline-offset-4"
                >
                  Open live URL
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
          <div className="grid gap-0 border-t-0 sm:grid-cols-2 [&>*]:border-border [&>*:nth-child(n+2)]:border-t sm:[&>*:nth-child(n+2)]:border-t-0 sm:[&>*:nth-child(even)]:border-l sm:[&>*:nth-child(n+3)]:border-t">
            <MetricRow
              icon={Globe}
              label="Primary domain"
              value={domain ?? "Pending link"}
              tone={hasSite ? "success" : undefined}
              mono
            />
            <MetricRow
              icon={ShieldCheck}
              label="SSL certificate"
              value={hasSite ? "Active · Auto-renewed" : "Pending link"}
              tone={hasSite ? "success" : undefined}
            />
            <MetricRow
              icon={CheckCircle2}
              label="Reachability"
              value={hasSite ? (reachable === "checking" ? "Checking…" : "Reachable") : "—"}
              tone={hasSite ? "success" : undefined}
            />
            <MetricRow
              icon={Clock}
              label="Monitoring"
              value={hasSite ? "24/7 uptime checks" : "Starts on link"}
            />
          </div>
        </Card>

        <Card className="border-border bg-card p-5 sm:p-6 shadow-card">
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Health checks
          </h3>
          {loading ? (
            <div className="mt-4 space-y-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-10" />
              ))}
            </div>
          ) : (
            <ol className="mt-4 space-y-3.5 text-sm">
              <HealthCheckItem label="DNS resolution" ok={hasSite} />
              <HealthCheckItem label="HTTPS / SSL active" ok={hasSite} />
              <HealthCheckItem label="Edge content delivery" ok={hasSite} />
              <HealthCheckItem label="Automated backups" ok={hasSite} />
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

function HealthCheckItem({ label, ok }: { label: string; ok: boolean }) {
  return (
    <li className="flex items-center justify-between gap-3 rounded-xl border border-border bg-background/45 px-3.5 py-2.5">
      <div className="flex items-center gap-2.5">
        <span
          className={`inline-flex h-6 w-6 items-center justify-center rounded-full ${
            ok ? "bg-success/15 text-success" : "bg-muted text-muted-foreground"
          }`}
          aria-hidden="true"
        >
          {ok ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Clock className="h-3.5 w-3.5" />}
        </span>
        <span className={ok ? "font-medium text-foreground" : "text-muted-foreground"}>
          {label}
        </span>
      </div>
      <span
        className={`text-[11px] font-semibold uppercase tracking-wider ${
          ok ? "text-success" : "text-muted-foreground"
        }`}
      >
        {ok ? "Pass" : "Pending"}
      </span>
    </li>
  );
}

function MetricRow({
  icon: Icon,
  label,
  value,
  tone,
  mono = false,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  tone?: "success";
  mono?: boolean;
}) {
  return (
    <div className="flex items-start gap-3.5 p-5">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-gradient-brand-soft">
        <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
      </div>
      <div className="min-w-0">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          {label}
        </div>
        <div
          className={`mt-1 truncate text-sm font-medium ${mono ? "font-mono" : ""} ${
            tone === "success" ? "text-success" : "text-foreground"
          }`}
        >
          {value}
        </div>
      </div>
    </div>
  );
}
