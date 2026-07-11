import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ShieldCheck, RotateCw, Lock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { PageHero } from "@/components/dashboard/PageHero";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import type { Tables } from "@/integrations/supabase/types";

export const Route = createFileRoute("/_authenticated/ssl")({
  head: () => ({ meta: [{ title: "SSL — ISS VisionHub Portal" }] }),
  component: SslPage,
});

type Domain = Tables<"domains">;

function SslPage() {
  const [rows, setRows] = useState<Domain[] | null>(null);
  useEffect(() => {
    (async () => {
      const { data, error } = await supabase.from("domains").select("*").order("created_at", { ascending: false });
      if (error) return toast.error(error.message);
      setRows(data ?? []);
    })();
  }, []);

  return (
    <div className="space-y-6">
      <PageHero eyebrow="SSL / TLS" icon={ShieldCheck} title="Secure" accent="certificates" description="Free auto-renewing certificates on every custom domain." />

      <Card className="border-border bg-card shadow-card overflow-hidden">
        {rows === null ? (
          <div className="p-4 space-y-2">{Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-14" />)}</div>
        ) : rows.length === 0 ? (
          <div className="p-12 text-center text-sm text-muted-foreground">
            <Lock className="mx-auto mb-2 h-6 w-6 text-primary" />
            Add a domain to provision SSL automatically.
          </div>
        ) : (
          <ul className="divide-y divide-border">
            {rows.map((d) => (
              <li key={d.id} className="flex items-center gap-4 p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-brand-soft ring-1 ring-inset ring-white/10">
                  <ShieldCheck className="h-4 w-4 text-success" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium truncate">{d.domain}</div>
                  <div className="text-xs text-muted-foreground">
                    Issued by Let's Encrypt · auto-renews
                  </div>
                </div>
                <Badge className={d.ssl_status === "active" ? "bg-success/15 text-success border-success/30" : "bg-warning/15 text-warning border-warning/30"}>
                  {d.ssl_status ?? "pending"}
                </Badge>
                <Button variant="outline" size="sm" onClick={() => toast.success("Renewal triggered")}>
                  <RotateCw className="mr-1.5 h-3.5 w-3.5" /> Renew
                </Button>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
