import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useServerFn } from "@tanstack/react-start";
import { createInvoice, setInvoiceStatus, deleteInvoice, resendInvoiceEmail } from "@/lib/admin.functions";
import { Receipt, TrendingUp, DollarSign, CheckCircle2, Plus, MoreVertical, Mail } from "lucide-react";
import type { Tables } from "@/integrations/supabase/types";

export const Route = createFileRoute("/_authenticated/admin/invoices")({
  head: () => ({ meta: [{ title: "Revenue — Admin — ISS VisionHub" }] }),
  component: AdminInvoicesPage,
});

type Invoice = Tables<"invoices">;
type Profile = Pick<Tables<"profiles">, "id" | "full_name" | "client_domain">;
type Plan = Pick<Tables<"hosting_plans">, "id" | "slug" | "name" | "price_monthly" | "currency">;
type RoleRow = Pick<Tables<"user_roles">, "user_id" | "role">;

function AdminInvoicesPage() {
  const [rows, setRows] = useState<Invoice[] | null>(null);
  const [profiles, setProfiles] = useState<Record<string, Profile>>({});
  const [allProfiles, setAllProfiles] = useState<Profile[]>([]);
  const [plans, setPlans] = useState<Plan[]>([]);

  const load = async () => {
    const { data, error } = await supabase.from("invoices").select("*").order("created_at", { ascending: false });
    if (error) return toast.error(error.message);
    setRows(data ?? []);
    const ids = Array.from(new Set((data ?? []).map((r) => r.user_id).filter(Boolean)));
    if (ids.length) {
      const { data: ps } = await supabase.from("profiles").select("id,full_name,client_domain").in("id", ids);
      setProfiles(Object.fromEntries((ps ?? []).map((p) => [p.id, p])));
    }
  };

  useEffect(() => {
    (async () => {
      await load();
      const [aps, roles, pls] = await Promise.all([
        supabase.from("profiles").select("id,full_name,client_domain").order("created_at", { ascending: false }),
        supabase.from("user_roles").select("user_id,role"),
        supabase.from("hosting_plans").select("id,slug,name,price_monthly,currency").eq("is_active", true).order("sort_order"),
      ]);
      const clientIds = new Set(((roles.data ?? []) as RoleRow[]).filter((r) => r.role === "client").map((r) => r.user_id));
      setAllProfiles((aps.data ?? []).filter((p) => clientIds.has(p.id)));
      setPlans(pls.data ?? []);
    })();
  }, []);

  const stats = useMemo(() => {
    if (!rows) return null;
    const paid = rows.filter((r) => r.status === "paid");
    const total = paid.reduce((s, r) => s + Number(r.amount ?? 0), 0);
    const pending = rows.filter((r) => r.status === "pending" || r.status === "overdue" || r.status === "submitted")
      .reduce((s, r) => s + Number(r.amount ?? 0), 0);
    return { total, pending, count: paid.length };
  }, [rows]);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-surface p-6 sm:p-8 shadow-elevated">
        <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: "var(--gradient-glow)" }} />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground backdrop-blur">
              <Receipt className="h-3 w-3" /> Revenue
            </div>
            <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Invoices & <span className="text-gradient-brand">revenue</span>
            </h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Issue invoices to clients and confirm payments received via bank / JazzCash / Easypaisa / Wise.
            </p>
          </div>
          <CreateInvoiceDialog clients={allProfiles} plans={plans} onCreated={load} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatTile icon={DollarSign} label="Total revenue" value={stats ? `PKR ${stats.total.toLocaleString()}` : "—"} tone="primary" />
        <StatTile icon={CheckCircle2} label="Paid invoices" value={stats ? String(stats.count) : "—"} tone="success" />
        <StatTile icon={TrendingUp} label="Outstanding" value={stats ? `PKR ${stats.pending.toLocaleString()}` : "—"} tone="warning" />
      </div>

      <Card className="border-border bg-card shadow-card overflow-hidden">
        {rows === null ? (
          <div className="p-4 space-y-2">{Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-14" />)}</div>
        ) : rows.length === 0 ? (
          <div className="p-12 text-center text-sm text-muted-foreground">
            No invoices yet. Click "New invoice" to bill a client.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-background/40 text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="p-3 text-left">Invoice</th>
                  <th className="p-3 text-left">Client</th>
                  <th className="p-3 text-left">Amount</th>
                  <th className="p-3 text-left">Status</th>
                  <th className="p-3 text-left">Submitted ref</th>
                  <th className="p-3 text-left">Date</th>
                  <th className="p-3 w-10"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {rows.map((r) => {
                  const p = profiles[r.user_id];
                  return (
                    <tr key={r.id} className="hover:bg-background/40 transition-colors">
                      <td className="p-3 font-mono text-xs">{r.invoice_number ?? r.id.slice(0, 8)}</td>
                      <td className="p-3">
                        <div className="text-sm">{p?.full_name ?? "—"}</div>
                        <div className="text-xs font-mono text-muted-foreground">{p?.client_domain ?? ""}</div>
                      </td>
                      <td className="p-3 font-mono">{r.currency} {Number(r.amount ?? 0).toFixed(2)}</td>
                      <td className="p-3">
                        <Badge className={
                          r.status === "paid" ? "bg-success/15 text-success border-success/30" :
                          r.status === "submitted" ? "bg-primary/15 text-primary border-primary/30" :
                          r.status === "pending" ? "bg-warning/15 text-warning border-warning/30" :
                          r.status === "overdue" ? "bg-destructive/15 text-destructive border-destructive/30" :
                          "border-border text-muted-foreground"
                        }>{r.status}</Badge>
                      </td>
                      <td className="p-3 text-xs">
                        {r.payment_reference ? (
                          <div>
                            <div className="font-mono">{r.payment_reference}</div>
                            <div className="text-muted-foreground">{r.payment_method}</div>
                          </div>
                        ) : <span className="text-muted-foreground">—</span>}
                      </td>
                      <td className="p-3 text-xs text-muted-foreground">{new Date(r.created_at).toLocaleDateString()}</td>
                      <td className="p-3">
                        <InvoiceActions invoice={r} onChanged={load} />
                      </td>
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

function InvoiceActions({ invoice, onChanged }: { invoice: Invoice; onChanged: () => void }) {
  const setStatus = useServerFn(setInvoiceStatus);
  const resendEmail = useServerFn(resendInvoiceEmail);
  const del = useServerFn(deleteInvoice);
  async function change(status: "pending" | "paid" | "failed" | "cancelled") {
    try {
      const res = await setStatus({ data: { invoice_id: invoice.id, status } });
      const sent = res.emailReceipts?.reduce((sum, r) => sum + r.recipients.length, 0) ?? 0;
      toast.success(sent ? `Marked ${status} — email sent to ${sent} recipient${sent > 1 ? "s" : ""}` : `Marked ${status}`);
      onChanged();
    }
    catch (e) { toast.error((e as Error).message); }
  }
  async function remove() {
    if (!confirm("Delete this invoice?")) return;
    try { await del({ data: { invoice_id: invoice.id } }); toast.success("Deleted"); onChanged(); }
    catch (e) { toast.error((e as Error).message); }
  }
  async function resend() {
    try {
      const res = await resendEmail({ data: { invoice_id: invoice.id } });
      const sent = res.emailReceipts?.reduce((sum, r) => sum + r.recipients.length, 0) ?? 0;
      const ids = res.emailReceipts?.map((r) => r.id).filter(Boolean).join(", ");
      toast.success(sent ? `Invoice email sent to ${sent} recipient${sent > 1 ? "s" : ""}${ids ? ` (${ids})` : ""}` : "Invoice email sent");
    }
    catch (e) { toast.error((e as Error).message); }
  }
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button size="icon" variant="ghost"><MoreVertical className="h-4 w-4" /></Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        <DropdownMenuItem onClick={resend}><Mail className="mr-2 h-4 w-4" /> Resend email</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => change("paid")}>Mark as paid</DropdownMenuItem>
        <DropdownMenuItem onClick={() => change("pending")}>Mark as pending</DropdownMenuItem>
        <DropdownMenuItem onClick={() => change("failed")}>Mark as failed</DropdownMenuItem>
        <DropdownMenuItem onClick={() => change("cancelled")}>Cancel invoice</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={remove} className="text-destructive focus:text-destructive">Delete</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function CreateInvoiceDialog({ clients, plans, onCreated }: { clients: Profile[]; plans: Plan[]; onCreated: () => void }) {
  const [open, setOpen] = useState(false);
  const [userId, setUserId] = useState<string>("");
  const [planSlug, setPlanSlug] = useState<string>("");
  const [amount, setAmount] = useState<string>("");
  const [currency, setCurrency] = useState<string>("PKR");
  const [description, setDescription] = useState<string>("");
  const [dueDate, setDueDate] = useState<string>("");
  const [saving, setSaving] = useState(false);
  const create = useServerFn(createInvoice);

  useEffect(() => {
    if (planSlug) {
      const p = plans.find((x) => x.slug === planSlug);
      if (p) {
        setAmount(String(p.price_monthly));
        setCurrency(p.currency ?? "PKR");
        setDescription(`${p.name} plan — monthly subscription`);
      }
    }
  }, [planSlug, plans]);

  async function submit() {
    if (!userId) return toast.error("Select a client");
    if (!amount || Number(amount) <= 0) return toast.error("Enter a valid amount");
    setSaving(true);
    try {
      const res = await create({ data: {
        user_id: userId,
        amount: Number(amount),
        currency,
        description: description || undefined,
        due_date: dueDate || null,
      }});
      const sent = res.emailReceipts?.reduce((sum, r) => sum + r.recipients.length, 0) ?? 0;
      const ids = res.emailReceipts?.map((r) => r.id).filter(Boolean).join(", ");
      toast.success(sent ? `Invoice created — email sent to ${sent} recipient${sent > 1 ? "s" : ""}${ids ? ` (${ids})` : ""}` : "Invoice created");
      setOpen(false); setUserId(""); setPlanSlug(""); setAmount(""); setDescription(""); setDueDate("");
      onCreated();
    } catch (e) { toast.error((e as Error).message); }
    finally { setSaving(false); }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-gradient-brand text-[oklch(0.14_0.03_250)] font-semibold shadow-glow">
          <Plus className="mr-2 h-4 w-4" /> New invoice
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create invoice</DialogTitle>
          <DialogDescription>Bill a client for a monthly plan or one-off service.</DialogDescription>
        </DialogHeader>
        <div className="space-y-3">
          <div>
            <Label>Client</Label>
            <select className="w-full mt-1 h-10 rounded-md border border-border bg-background px-3 text-sm"
                    value={userId} onChange={(e) => setUserId(e.target.value)}>
              <option value="">Select client…</option>
              {clients.map((c) => <option key={c.id} value={c.id}>{c.full_name ?? c.id} — {c.client_domain ?? "no domain"}</option>)}
            </select>
          </div>
          <div>
            <Label>Plan (auto-fills amount)</Label>
            <select className="w-full mt-1 h-10 rounded-md border border-border bg-background px-3 text-sm"
                    value={planSlug} onChange={(e) => setPlanSlug(e.target.value)}>
              <option value="">Custom (no plan)</option>
              {plans.map((p) => <option key={p.id} value={p.slug}>{p.name} — {p.currency ?? "PKR"} {Number(p.price_monthly).toLocaleString()}{Number(p.price_monthly) > 0 ? "/mo" : ""}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-2">
              <Label>Amount</Label>
              <Input type="number" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} />
            </div>
            <div>
              <Label>Currency</Label>
              <Input value={currency} onChange={(e) => setCurrency(e.target.value.toUpperCase())} maxLength={3} />
            </div>
          </div>
          <div>
            <Label>Description</Label>
            <Textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={2} />
          </div>
          <div>
            <Label>Due date (optional)</Label>
            <Input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
          </div>
        </div>
        <DialogFooter>
          <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={submit} disabled={saving} className="bg-gradient-brand text-[oklch(0.14_0.03_250)] font-semibold">
            {saving ? "Creating…" : "Create invoice"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
