import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Rocket, GitBranch, CheckCircle2, XCircle, RefreshCw, AlertTriangle, ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import type { Tables } from "@/integrations/supabase/types";

type Deployment = Tables<"deployments"> & { projects: { name: string } | null };

export const Route = createFileRoute("/_authenticated/deployments")({
  head: () => ({ meta: [{ title: "Deployments — ISS VisionHub Portal" }] }),
  component: DeploymentsPage,
});

function DeploymentsPage() {
  const [items, setItems] = useState<Deployment[] | null>(null);

  useEffect(() => {
    supabase.from("deployments")
      .select("*, projects(name)")
      .order("created_at", { ascending: false }).limit(100)
      .then(({ data, error }) => {
        if (error) return toast.error(error.message);
        setItems((data ?? []) as Deployment[]);
      });
  }, []);

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-surface p-6 sm:p-8 shadow-elevated">
        <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: "var(--gradient-glow)" }} />
        <div className="relative">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground backdrop-blur">
            <Rocket className="h-3 w-3" /> Deployments
          </div>
          <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Deployment <span className="text-gradient-brand">timeline</span>
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">Every build across your workspace, latest first.</p>
        </div>
      </div>

      <Card className="border-border bg-card shadow-card">
        {items === null ? (
          <div className="p-4 space-y-2">{Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-14" />)}</div>
        ) : items.length === 0 ? (
          <div className="p-12 text-center text-sm text-muted-foreground">
            <Rocket className="mx-auto mb-2 h-6 w-6 text-primary" />
            No deployments yet. Trigger a deploy from any project.
          </div>
        ) : (
          <ol className="divide-y divide-border">
            {items.map((d) => (
              <li key={d.id} className="flex items-start gap-4 p-4 hover:bg-background/40 transition-colors">
                <StatusIcon status={d.status} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link to="/projects/$projectId" params={{ projectId: d.project_id }}
                          className="text-sm font-semibold hover:text-primary">
                      {d.projects?.name ?? "Project"}
                    </Link>
                    <span className="text-muted-foreground text-sm truncate">{d.commit_message ?? "Deployment"}</span>
                    <Badge variant="outline" className="border-border bg-background/40 text-[10px] capitalize">{d.environment}</Badge>
                  </div>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-3 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1"><GitBranch className="h-3 w-3" />{d.branch ?? "main"}</span>
                    {d.commit_sha && <span className="font-mono">{d.commit_sha.slice(0, 7)}</span>}
                    <span>{new Date(d.created_at).toLocaleString()}</span>
                    {d.duration_seconds != null && <span>{d.duration_seconds}s</span>}
                  </div>
                </div>
                <Link to="/projects/$projectId" params={{ projectId: d.project_id }}
                      className="text-muted-foreground hover:text-primary">
                  <ExternalLink className="h-4 w-4" />
                </Link>
              </li>
            ))}
          </ol>
        )}
      </Card>
    </div>
  );
}

function StatusIcon({ status }: { status: string }) {
  if (status === "success") return <CheckCircle2 className="h-5 w-5 text-success shrink-0" />;
  if (status === "building" || status === "pending") return <RefreshCw className="h-5 w-5 text-warning animate-spin shrink-0" />;
  if (status === "failed" || status === "error") return <XCircle className="h-5 w-5 text-destructive shrink-0" />;
  return <AlertTriangle className="h-5 w-5 text-muted-foreground shrink-0" />;
}
