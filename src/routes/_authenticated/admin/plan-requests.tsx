import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { PageHero } from "@/components/dashboard/PageHero";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Inbox, Mail, Trash2, CheckCircle2, Globe } from "lucide-react";
import { WhatsAppIcon } from "@/components/brand/PaymentBrandIcons";
import { mailtoLink } from "@/lib/contact";

export const Route = createFileRoute("/_authenticated/admin/plan-requests")({
  head: () => ({ meta: [{ title: "Plan requests — Admin — ISS VisionHub" }] }),
  component: PlanRequestsPage,
});

type Row = {
  id: string;
  full_name: string;
  email: string;
  website: string | null;
  company: string | null;
  plan: string;
  message: string | null;
  status: string;
  created_at: string;
};

function PlanRequestsPage() {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Row | null>(null);

  const load = useCallback(async () => {
    const { data, error } = await supabase
      .from("plan_requests")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) return toast.error(error.message);
    setRows(data as Row[]);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function markStatus(id: string, status: string) {
    const { error } = await supabase.from("plan_requests").update({ status }).eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Request updated");
    load();
  }

  async function confirmRemove() {
    if (!deleteTarget) return;
    const { error } = await supabase.from("plan_requests").delete().eq("id", deleteTarget.id);
    if (error) return toast.error(error.message);
    toast.success("Request deleted");
    setDeleteTarget(null);
    load();
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHero
        eyebrow="Plan requests"
        icon={Inbox}
        title="Incoming"
        accent="requests"
        description="Visitors requesting a custom Enterprise quote or hosting plan."
      />

      {rows === null ? (
        <div className="space-y-2">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-24" />
          ))}
        </div>
      ) : rows.length === 0 ? (
        <Card className="border-border bg-card p-12 text-center text-sm text-muted-foreground">
          No incoming requests yet.
        </Card>
      ) : (
        <div className="grid gap-3">
          {rows.map((r) => (
            <Card key={r.id} className="border-border bg-card p-5 shadow-card">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-foreground">{r.full_name}</span>
                    <Badge className="border-primary/30 bg-primary/15 text-primary">{r.plan}</Badge>
                    <Badge variant="outline" className="text-xs">
                      {r.status}
                    </Badge>
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <Mail className="h-3 w-3" aria-hidden="true" />
                      {r.email}
                    </span>
                    {r.website && (
                      <span className="inline-flex items-center gap-1 font-mono">
                        <Globe className="h-3 w-3" aria-hidden="true" />
                        {r.website}
                      </span>
                    )}
                    {r.company && <span>{r.company}</span>}
                    <span className="tabular-nums">{new Date(r.created_at).toLocaleString()}</span>
                  </div>
                  {r.message && (
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                      {r.message}
                    </p>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button asChild size="sm" variant="outline">
                    <a
                      href={mailtoLink(
                        `ISS VisionHub — ${r.plan} plan`,
                        `Hi ${r.full_name},\n\nThanks for your interest in our ${r.plan} plan.`,
                      )}
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" /> Email
                    </a>
                  </Button>
                  <Button
                    asChild
                    size="sm"
                    variant="outline"
                    className="border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/10"
                  >
                    <a
                      href={`https://wa.me/?text=${encodeURIComponent(
                        `Hi ${r.full_name}, ISS VisionHub here about your ${r.plan} plan request.`,
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <WhatsAppIcon className="h-4 w-4 text-[#25D366]" aria-hidden="true" />{" "}
                      WhatsApp
                    </a>
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => markStatus(r.id, "contacted")}>
                    Mark contacted
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => markStatus(r.id, "converted")}>
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> Converted
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    aria-label={`Delete plan request from ${r.full_name}`}
                    onClick={() => setDeleteTarget(r)}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(o) => {
          if (!o) setDeleteTarget(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete request from {deleteTarget?.full_name}?</AlertDialogTitle>
            <AlertDialogDescription>
              This removes the inquiry record permanently.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <Button variant="destructive" onClick={confirmRemove}>
              Delete request
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
