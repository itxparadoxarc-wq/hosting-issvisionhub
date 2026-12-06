import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { PageHero } from "@/components/dashboard/PageHero";
import { StatCard } from "@/components/dashboard/StatCard";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useServerFn } from "@tanstack/react-start";
import {
  createInvoice,
  setInvoiceStatus,
  deleteInvoice,
  reissueInvoiceEmail,
} from "@/lib/admin.functions";
import {
  Receipt,
  TrendingUp,
  DollarSign,
  CheckCircle2,
  Plus,
  MoreVertical,
  Mail,
} from "lucide-react";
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
    const { data, error } = await supabase
      .from("invoices")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) return toast.error(error.message);
    setRows(data ?? []);
    const ids = Array.from(new Set((data ?? []).map((r) => r.user_id).filter(Boolean)));
    if (ids.length) {
      const { data: ps } = await supabase
        .from("profiles")
        .select("id,full_name,client_domain")
        .in("id", ids);
      setProfiles(Object.fromEntries((ps ?? []).map((p) => [p.id, p])));
    }
  };

  useEffect(() => {
    (async () => {
      await load();
      const [aps, roles, pls] = await Promise.all([
        supabase
          .from("profiles")
          .select("id,full_name,client_domain")
          .order("created_at", { ascending: false }),
        supabase.from("user_roles").select("user_id,role"),
        supabase
          .from("hosting_plans")
          .select("id,slug,name,price_monthly,currency")
          .eq("is_active", true)
          .order("sort_order"),
      ]);
      const clientIds = new Set(
        ((roles.data ?? []) as RoleRow[]).filter((r) => r.role === "client").map((r) => r.user_id),
      );
      setAllProfiles((aps.data ?? []).filter((p) => clientIds.has(p.id)));
      setPlans(pls.data ?? []);
    })();
  }, []);

  const stats = useMemo(() => {
    if (!rows) return null;
    const paid = rows.filter((r) => r.status === "paid");
    const total = paid.reduce((s, r) => s + Number(r.amount ?? 0), 0);
    const pending = rows
      .filter((r) => r.status === "pending" || r.status === "overdue" || r.status === "submitted")
      .reduce((s, r) => s + Number(r.amount ?? 0), 0);
    return { total, pending, count: paid.length };
  }, [rows]);

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHero
        eyebrow="Revenue"
        icon={Receipt}
        title="Invoices &"
        accent="revenue"
        description="Issue invoices to clients and confirm payments received via NayaPay, Bank, JazzCash, or Wise."
        actions={<CreateInvoiceDialog clients={allProfiles} plans={plans} onCreated={load} />}
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          icon={DollarSign}
          label="Total revenue"
          value={stats ? `PKR ${stats.total.toLocaleString()}` : "—"}
          accent
        />
        <StatCard
          icon={CheckCircle2}
          label="Paid invoices"
          value={stats ? String(stats.count) : "—"}
        />
        <StatCard
          icon={TrendingUp}
          label="Outstanding"
          value={stats ? `PKR ${stats.pending.toLocaleString()}` : "—"}
        />
      </div>

      <Card className="overflow-hidden border-border bg-card shadow-card">
        {rows === null ? (
          <div className="space-y-2 p-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-14" />
            ))}
          </div>
        ) : rows.length === 0 ? (
          <div className="p-12 text-center text-sm text-muted-foreground">
            No invoices yet. Click "New invoice" to bill a client.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-background/45 text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="p-3 text-left">Invoice</th>
                  <th className="p-3 text-left">Client</th>
                  <th className="p-3 text-left">Amount</th>
                  <th className="p-3 text-left">Status</th>
                  <th className="p-3 text-left">Submitted ref</th>
                  <th className="p-3 text-left">Date</th>
                  <th className="w-12 p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {rows.map((r) => {
                  const p = profiles[r.user_id];
                  return (
                    <tr key={r.id} className="transition-colors hover:bg-background/40">
                      <td className="p-3 font-mono text-xs">
                        {r.invoice_number ?? r.id.slice(0, 8)}
                      </td>
                      <td className="p-3">
                        <div className="text-sm font-medium">{p?.full_name ?? "—"}</div>
                        <div className="font-mono text-xs text-muted-foreground">
                          {p?.client_domain ?? ""}
                        </div>
                      </td>
                      <td className="p-3 font-mono tabular-nums">
                        {r.currency} {Number(r.amount ?? 0).toFixed(2)}
                      </td>
                      <td className="p-3">
                        <Badge
                          className={
                            r.status === "paid"
                              ? "border-success/30 bg-success/15 text-success"
                              : r.status === "submitted"
                                ? "border-primary/30 bg-primary/15 text-primary"
                                : r.status === "pending"
                                  ? "border-warning/30 bg-warning/15 text-warning"
                                  : r.status === "overdue"
                                    ? "border-destructive/30 bg-destructive/15 text-destructive"
                                    : "border-border text-muted-foreground"
                          }
                        >
                          {r.status}
                        </Badge>
                      </td>
                      <td className="p-3 text-xs">
                        {r.payment_reference ? (
                          <div>
                            <div className="font-mono">{r.payment_reference}</div>
                            <div className="text-muted-foreground">{r.payment_method}</div>
                          </div>
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </td>
                      <td className="p-3 text-xs text-muted-foreground tabular-nums">
                        {new Date(r.created_at).toLocaleDateString()}
                      </td>
                      <td className="p-3 text-right">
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

function InvoiceActions({ invoice, onChanged }: { invoice: Invoice; onChanged: () => void }) {
  const setStatus = useServerFn(setInvoiceStatus);
  const reissueEmail = useServerFn(reissueInvoiceEmail);
  const del = useServerFn(deleteInvoice);
  const [deleteOpen, setDeleteOpen] = useState(false);

  async function change(status: "pending" | "paid" | "failed" | "cancelled") {
    try {
      const res = await setStatus({ data: { invoice_id: invoice.id, status } });
      const sent = res.emailReceipts?.reduce((sum, r) => sum + r.recipients.length, 0) ?? 0;
      toast.success(
        sent
          ? `Marked ${status} — email sent to ${sent} recipient${sent > 1 ? "s" : ""}`
          : `Marked ${status}`,
      );
      onChanged();
    } catch (e) {
      toast.error((e as Error).message);
    }
  }

  async function confirmRemove() {
    try {
      await del({ data: { invoice_id: invoice.id } });
      toast.success("Invoice deleted");
      setDeleteOpen(false);
      onChanged();
    } catch (e) {
      toast.error((e as Error).message);
    }
  }

  async function sendInvoiceCopy() {
    try {
      const res = await reissueEmail({ data: { invoice_id: invoice.id } });
      const sent = res.emailReceipts?.reduce((sum, r) => sum + r.recipients.length, 0) ?? 0;
      const ids = res.emailReceipts
        ?.map((r) => r.id)
        .filter(Boolean)
        .join(", ");
      toast.success(
        sent
          ? `Invoice email sent to ${sent} recipient${sent > 1 ? "s" : ""}${ids ? ` (${ids})` : ""}`
          : "Invoice email sent",
      );
    } catch (e) {
      toast.error((e as Error).message);
    }
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            size="icon"
            variant="ghost"
            aria-label={`Actions for invoice ${invoice.invoice_number}`}
          >
            <MoreVertical className="h-4 w-4" aria-hidden="true" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-52">
          <DropdownMenuItem onClick={sendInvoiceCopy}>
            <Mail className="mr-2 h-4 w-4" aria-hidden="true" /> Send invoice email
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => change("paid")}>Mark as paid</DropdownMenuItem>
          <DropdownMenuItem onClick={() => change("pending")}>Mark as pending</DropdownMenuItem>
          <DropdownMenuItem onClick={() => change("failed")}>Mark as failed</DropdownMenuItem>
          <DropdownMenuItem onClick={() => change("cancelled")}>Cancel invoice</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={() => setDeleteOpen(true)}
            className="text-destructive focus:text-destructive"
          >
            Delete invoice
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete invoice {invoice.invoice_number}?</AlertDialogTitle>
            <AlertDialogDescription>
              This permanently removes the invoice record.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <Button variant="destructive" onClick={confirmRemove}>
              Delete invoice
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

function CreateInvoiceDialog({
  clients,
  plans,
  onCreated,
}: {
  clients: Profile[];
  plans: Plan[];
  onCreated: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [userId, setUserId] = useState<string>("");
  const [planSlug, setPlanSlug] = useState<string>("custom");
  const [amount, setAmount] = useState<string>("");
  const [currency, setCurrency] = useState<string>("PKR");
  const [description, setDescription] = useState<string>("");
  const [dueDate, setDueDate] = useState<string>("");
  const [saving, setSaving] = useState(false);
  const create = useServerFn(createInvoice);

  useEffect(() => {
    if (planSlug && planSlug !== "custom") {
      const p = plans.find((x) => x.slug === planSlug);
      if (p) {
        setAmount(String(p.price_monthly));
        setCurrency(p.currency ?? "PKR");
        setDescription(`${p.name} plan — monthly subscription`);
      }
    }
  }, [planSlug, plans]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!userId) return toast.error("Select a client");
    if (!amount || Number(amount) <= 0) return toast.error("Enter a valid amount");
    setSaving(true);
    try {
      const res = await create({
        data: {
          user_id: userId,
          amount: Number(amount),
          currency,
          description: description || undefined,
          due_date: dueDate || null,
        },
      });
      const sent = res.emailReceipts?.reduce((sum, r) => sum + r.recipients.length, 0) ?? 0;
      const ids = res.emailReceipts
        ?.map((r) => r.id)
        .filter(Boolean)
        .join(", ");
      toast.success(
        sent
          ? `Invoice created — email sent to ${sent} recipient${sent > 1 ? "s" : ""}${
              ids ? ` (${ids})` : ""
            }`
          : "Invoice created",
      );
      setOpen(false);
      setUserId("");
      setPlanSlug("custom");
      setAmount("");
      setDescription("");
      setDueDate("");
      onCreated();
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-gradient-brand font-semibold text-primary-foreground shadow-glow">
          <Plus className="h-4 w-4" aria-hidden="true" /> New invoice
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create invoice</DialogTitle>
          <DialogDescription>
            Bill a client for a monthly plan or one-off service.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-3.5">
          <div>
            <Label htmlFor="inv-client" className="text-xs font-medium">
              Client
            </Label>
            <Select value={userId} onValueChange={setUserId}>
              <SelectTrigger id="inv-client" className="mt-1.5 h-10 bg-background/60">
                <SelectValue placeholder="Select client…" />
              </SelectTrigger>
              <SelectContent>
                {clients.map((c) => (
                  <SelectItem key={c.id} value={c.id}>
                    {c.full_name ?? c.id} — {c.client_domain ?? "no domain"}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="inv-plan" className="text-xs font-medium">
              Plan (auto-fills amount)
            </Label>
            <Select value={planSlug} onValueChange={setPlanSlug}>
              <SelectTrigger id="inv-plan" className="mt-1.5 h-10 bg-background/60">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="custom">Custom (no plan)</SelectItem>
                {plans.map((p) => (
                  <SelectItem key={p.id} value={p.slug}>
                    {p.name} — {p.currency ?? "PKR"} {Number(p.price_monthly).toLocaleString()}
                    {Number(p.price_monthly) > 0 ? "/mo" : ""}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-2">
              <Label htmlFor="inv-amount" className="text-xs font-medium">
                Amount
              </Label>
              <Input
                id="inv-amount"
                type="number"
                step="0.01"
                className="mt-1.5 h-10 bg-background/60 tabular-nums"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="inv-curr" className="text-xs font-medium">
                Currency
              </Label>
              <Input
                id="inv-curr"
                className="mt-1.5 h-10 bg-background/60 font-mono"
                value={currency}
                onChange={(e) => setCurrency(e.target.value.toUpperCase())}
                maxLength={3}
              />
            </div>
          </div>
          <div>
            <Label htmlFor="inv-desc" className="text-xs font-medium">
              Description
            </Label>
            <Textarea
              id="inv-desc"
              className="mt-1.5 bg-background/60"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
            />
          </div>
          <div>
            <Label htmlFor="inv-due" className="text-xs font-medium">
              Due date (optional)
            </Label>
            <Input
              id="inv-due"
              type="date"
              className="mt-1.5 h-10 bg-background/60"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>
          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={saving}
              className="bg-gradient-brand font-semibold text-primary-foreground"
            >
              {saving ? "Creating…" : "Create invoice"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
