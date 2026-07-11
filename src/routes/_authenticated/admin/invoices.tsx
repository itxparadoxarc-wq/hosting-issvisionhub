import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Receipt, TrendingUp, DollarSign, CheckCircle2 } from "lucide-react";
import type { Tables } from "@/integrations/supabase/types";

export const Route = createFileRoute("/_authenticated/admin/invoices")({
  head: () => ({ meta: [{ title: "Revenue — Admin — ISS VisionHub" }] }),
  component: AdminInvoicesPage,
});

type Invoice = Tables<"invoices">;
type Profile = Pick<Tables<"profiles">, "id" | "full_name" | "client_domain">;

function AdminInvoicesPage() {
  const [rows, setRows] = useState<Invoice[] | null>(null);
  const [profiles, setProfiles] = useState<Record<string, Profile>>({});

  useEffect(() => {
    (async () => {
      const { data, error } = await supabase.from("invoices").select("*").order("created_at", { ascending: false });
      if (error) return toast.error(error.message);
      setRows(data ?? []);
      const ids = Array.from(new Set((data ?? []).map((r) => r.user_id).filter(Boolean)));
      if (ids.length) {
        const { data: ps } = await supabase.from("profiles").select("id,full_name,client_domain").in("id", ids);
        setProfiles(Object.fromEntries((ps ?? []).map((p) => [p.id, p])));
      }
    })();
  }, []);

  const stats = useMemo(() => {
    if (!rows) return null;
    const paid = rows.filter((r) => r.status === "paid");
    const total = paid.reduce((s, r) => s + Number(r.amount ?? 0), 0);
    const pending = rows.filter((r) => r.status === "pending").reduce((s, r) => s + Number(r.amount ?? 0), 0);
    return { total, pending, count: paid.length };
  }, [rows]);

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-surface p-6 sm:p-8 shadow-elevated">
        <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: "var(--gradient-glow)" }} />
        <div className="relative">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground backdrop-blur">
            <Receipt className="h-3 w-3" /> Revenue
          </div>
          <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Invoices & <span className="text-gradient-brand">revenue</span>
          </h1>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatTile icon={DollarSign} label="Total revenue" value={stats ? `$${stats.total.toFixed(2)}` : "—"} tone="primary" />
        <StatTile icon={CheckCircle2} label="Paid invoices" value={stats ? String(stats.count) : "—"} tone="success" />
        <StatTile icon={TrendingUp} label="Pending" value={stats ? `$${stats.pending.toFixed(2)}` : "—"} tone="warning" />
      </div>

      <Card className="border-border bg-card shadow-card overflow-hidden">
        {rows === null ? (
          <div className="p-4 space-y-2">{Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-14" />)}</div>
        ) : rows.length === 0 ? (
          <div className="p-12 text-center text-sm text-muted-foreground">No invoices yet.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-background/40 text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="p-3 text-left">Invoice</th>
                  <th className="p-3 text-left">Client</th>
                  <th className="p-3 text-left">Amount</th>
                  <th className="p-3 text-left">Status</th>
                  <th className="p-3 text-left">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {rows.map((r) => {
                  const p = profiles[r.user_id];
                  return (
                    <tr key={r.id} className="hover:bg-background/40">
                      <td className="p-3 font-mono text-xs">{r.invoice_number ?? r.id.slice(0, 8)}</td>
                      <td className="p-3">
                        <div className="text-sm">{p?.full_name ?? "—"}</div>
                        <div className="text-xs font-mono text-muted-foreground">{p?.client_domain ?? ""}</div>
                      </td>
                      <td className="p-3 font-mono">${Number(r.amount ?? 0).toFixed(2)}</td>
                      <td className="p-3">
                        <Badge className={
                          r.status === "paid" ? "bg-success/15 text-success border-success/30" :
                          r.status === "pending" ? "bg-warning/15 text-warning border-warning/30" :
                          "border-destructive/40 text-destructive"
                        }>{r.status}</Badge>
                      </td>
                      <td className="p-3 text-xs text-muted-foreground">{new Date(r.created_at).toLocaleDateString()}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}

function StatTile({ icon: Icon, label, value, tone }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string; tone: "primary" | "success" | "warning" }) {
  const toneCls = tone === "success" ? "text-success" : tone === "warning" ? "text-warning" : "text-primary";
  return (
    <Card className="border-border bg-card p-5 shadow-card">
      <div className="flex items-center justify-between">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{label}</div>
        <Icon className={`h-4 w-4 ${toneCls}`} />
      </div>
      <div className="mt-2 font-display text-2xl font-semibold">{value}</div>
    </Card>
  );
}
