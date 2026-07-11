import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Globe, Star, ExternalLink, ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import type { Tables } from "@/integrations/supabase/types";

type Domain = Tables<"domains"> & { projects: { name: string } | null };

export const Route = createFileRoute("/_authenticated/domains")({
  head: () => ({ meta: [{ title: "Domains — ISS VisionHub Portal" }] }),
  component: DomainsPage,
});

function DomainsPage() {
  const [items, setItems] = useState<Domain[] | null>(null);

  useEffect(() => {
    supabase.from("domains").select("*, projects(name)")
      .order("is_primary", { ascending: false })
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (error) return toast.error(error.message);
        setItems((data ?? []) as Domain[]);
      });
  }, []);

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-surface p-6 sm:p-8 shadow-elevated">
        <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: "var(--gradient-glow)" }} />
        <div className="relative">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground backdrop-blur">
            <Globe className="h-3 w-3" /> Domains
          </div>
          <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            All <span className="text-gradient-brand">domains</span>
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Add and manage domains inside each project's Domains tab.
          </p>
        </div>
      </div>

      <Card className="border-border bg-card shadow-card">
        {items === null ? (
          <div className="p-4 space-y-2">{Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-14" />)}</div>
        ) : items.length === 0 ? (
          <div className="p-12 text-center text-sm text-muted-foreground">
            <Globe className="mx-auto mb-2 h-6 w-6 text-primary" />
            No custom domains yet. Open a project to add one.
          </div>
        ) : (
          <ul className="divide-y divide-border">
            {items.map((d) => (
              <li key={d.id} className="flex flex-wrap items-center gap-4 p-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-brand-soft ring-1 ring-inset ring-white/10">
                  <Globe className="h-4 w-4 text-primary" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="truncate font-mono text-sm">{d.domain}</span>
                    {d.is_primary && (
                      <Badge className="bg-gradient-brand text-[oklch(0.14_0.03_250)] border-0 text-[10px]">
                        <Star className="mr-1 h-3 w-3" /> Primary
                      </Badge>
                    )}
                  </div>
                  <div className="mt-1 flex flex-wrap gap-2 text-xs">
                    <Chip label="DNS" value={d.dns_status} />
                    <Chip label="SSL" value={d.ssl_status} icon={ShieldCheck} />
                    <Link to="/projects/$projectId" params={{ projectId: d.project_id }} className="text-muted-foreground hover:text-primary">
                      {d.projects?.name ?? "project"}
                    </Link>
                  </div>
                </div>
                <Link to="/projects/$projectId" params={{ projectId: d.project_id }} className="text-muted-foreground hover:text-primary">
                  <ExternalLink className="h-4 w-4" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}

function Chip({ label, value, icon: Icon }: { label: string; value: string; icon?: React.ComponentType<{ className?: string }> }) {
  const tone =
    value === "verified" || value === "active" ? "bg-success/15 text-success border-success/30" :
    value === "pending" ? "bg-warning/15 text-warning border-warning/30" :
    "bg-destructive/15 text-destructive border-destructive/30";
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${tone}`}>
      {Icon && <Icon className="h-3 w-3" />} {label} · {value}
    </span>
  );
}
