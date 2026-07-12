import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Inbox, Mail, Trash2, CheckCircle2, Globe, MessageCircle } from "lucide-react";
import { mailtoLink } from "@/lib/contact";

export const Route = createFileRoute("/_authenticated/admin/plan-requests")({
  head: () => ({ meta: [{ title: "Plan requests — Admin — ISS Vision Hub" }] }),
  component: PlanRequestsPage,
});

type Row = {
  id: string; full_name: string; email: string; website: string | null; company: string | null;
  plan: string; message: string | null; status: string; created_at: string;
};

function PlanRequestsPage() {
  const [rows, setRows] = useState<Row[] | null>(null);

  const load = useCallback(async () => {
    const { data, error } = await supabase.from("plan_requests").select("*").order("created_at", { ascending: false });
    if (error) return toast.error(error.message);
    setRows(data as Row[]);
  }, []);

  useEffect(() => { load(); }, [load]);

  async function markStatus(id: string, status: string) {
    const { error } = await supabase.from("plan_requests").update({ status }).eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Updated"); load();
  }
  async function remove(id: string) {
    if (!confirm("Delete this request?")) return;
    const { error } = await supabase.from("plan_requests").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Deleted"); load();
  }

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-border bg-gradient-surface p-6 sm:p-8 shadow-card">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          <Inbox className="h-3 w-3 text-primary" /> Plan requests
        </div>
        <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Incoming <span className="text-gradient-brand">requests</span>
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">Visitors from the landing page requesting a hosting plan.</p>
      </div>

      {rows === null ? (
        <div className="space-y-2">{Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-24" />)}</div>
      ) : rows.length === 0 ? (
        <Card className="p-12 text-center text-sm text-muted-foreground">No requests yet.</Card>
      ) : (
        <div className="grid gap-3">
          {rows.map((r) => (
            <Card key={r.id} className="border-border bg-card p-5 shadow-card">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{r.full_name}</span>
                    <Badge className="bg-primary/15 text-primary border-primary/30">{r.plan}</Badge>
                    <Badge variant="outline" className="text-xs">{r.status}</Badge>
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1"><Mail className="h-3 w-3" />{r.email}</span>
                    {r.website && <span className="inline-flex items-center gap-1"><Globe className="h-3 w-3" />{r.website}</span>}
                    {r.company && <span>{r.company}</span>}
                    <span>{new Date(r.created_at).toLocaleString()}</span>
                  </div>
                  {r.message && <p className="mt-2 text-sm text-muted-foreground">{r.message}</p>}
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button asChild size="sm" variant="outline">
                    <a href={mailtoLink(`ISS Vision Hub — ${r.plan} plan`, `Hi ${r.full_name},\n\nThanks for your interest in our ${r.plan} plan.`)}>
                      <Mail className="h-4 w-4 mr-1" /> Email
                    </a>
                  </Button>
                  <Button asChild size="sm" variant="outline" className="border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/10">
                    <a href={`https://wa.me/?text=${encodeURIComponent(`Hi ${r.full_name}, ISS Vision Hub here about your ${r.plan} plan request.`)}`} target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="h-4 w-4 mr-1" /> WhatsApp
                    </a>
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => markStatus(r.id, "contacted")}>Mark contacted</Button>
                  <Button size="sm" variant="outline" onClick={() => markStatus(r.id, "converted")}>
                    <CheckCircle2 className="h-4 w-4 mr-1" /> Converted
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => remove(r.id)}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
