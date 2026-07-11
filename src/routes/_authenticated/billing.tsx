import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  CreditCard, Check, Sparkles, Receipt, Cpu, MemoryStick, HardDrive, Wifi,
  CircleDollarSign, Copy, Info, Building2, Smartphone, Globe,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useServerFn } from "@tanstack/react-start";
import { submitInvoicePayment } from "@/lib/admin.functions";
import type { Tables } from "@/integrations/supabase/types";

type Plan = Tables<"hosting_plans">;
type Invoice = Tables<"invoices">;
type PaymentMethod = Tables<"payment_methods">;

export const Route = createFileRoute("/_authenticated/billing")({
  head: () => ({
    meta: [
      { title: "Billing — ISS VisionHub Portal" },
      { name: "description", content: "Manage your hosting plan, view invoices, and submit payments via bank transfer, JazzCash, Easypaisa, or Wise." },
    ],
  }),
  component: BillingPage,
});

function BillingPage() {
  const [plans, setPlans] = useState<Plan[] | null>(null);
  const [invoices, setInvoices] = useState<Invoice[] | null>(null);
  const [methods, setMethods] = useState<PaymentMethod[] | null>(null);
  const [currentPlan, setCurrentPlan] = useState<string>("growth");

  useEffect(() => {
    (async () => {
      const [pRes, iRes, mRes] = await Promise.all([
        supabase.from("hosting_plans").select("*").eq("is_active", true).order("sort_order"),
        supabase.from("invoices").select("*").order("created_at", { ascending: false }),
        supabase.from("payment_methods").select("*").eq("is_active", true).order("sort_order"),
      ]);
      if (pRes.error) toast.error(pRes.error.message);
      if (iRes.error) toast.error(iRes.error.message);
      if (mRes.error) toast.error(mRes.error.message);
      setPlans(pRes.data ?? []);
      setInvoices(iRes.data ?? []);
      setMethods(mRes.data ?? []);
    })();
  }, []);

  const outstanding = useMemo(
    () => (invoices ?? []).filter((i) => i.status === "pending" || i.status === "overdue" || i.status === "submitted"),
    [invoices],
  );
  const nextInvoice = outstanding[0];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-surface p-6 sm:p-8 shadow-elevated">
        <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: "var(--gradient-glow)" }} />
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground backdrop-blur">
              <CreditCard className="h-3 w-3" /> Billing
            </div>
            <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Plans & <span className="text-gradient-brand">invoices</span>
            </h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Pay your invoices via bank transfer, JazzCash, Easypaisa, or Wise. Auto-charge is not available on Pakistani accounts yet.
            </p>
          </div>
          <Card className="w-full sm:w-auto border-border bg-card/60 p-4 backdrop-blur">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-brand-soft ring-1 ring-inset ring-white/10">
                <CircleDollarSign className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                  {nextInvoice ? "Amount due" : "No pending invoice"}
                </div>
                <div className="font-display text-lg font-semibold">
                  {nextInvoice
                    ? `${nextInvoice.currency} ${Number(nextInvoice.amount).toFixed(2)}${nextInvoice.due_date ? ` · due ${new Date(nextInvoice.due_date).toLocaleDateString()}` : ""}`
                    : "You're all caught up"}
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Payment instructions */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold">How to pay</h2>
          <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            <Info className="h-3.5 w-3.5" /> Always include the invoice number in the reference
          </span>
        </div>
        {methods === null ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {Array.from({ length: 2 }).map((_, i) => <Skeleton key={i} className="h-40 rounded-2xl" />)}
          </div>
        ) : methods.length === 0 ? (
          <Card className="p-6 text-sm text-muted-foreground">Payment methods will be published here shortly.</Card>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {methods.map((m) => <PaymentMethodCard key={m.id} method={m} />)}
          </div>
        )}
      </section>

      {/* Invoices */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold">Invoices</h2>
        </div>
        <Card className="border-border bg-card shadow-card">
          {invoices === null ? (
            <div className="p-4 space-y-2">{Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-12" />)}</div>
          ) : invoices.length === 0 ? (
            <div className="p-12 text-center text-sm text-muted-foreground">
              <Receipt className="mx-auto mb-2 h-6 w-6 text-primary" />
              No invoices yet — your admin will issue your first invoice shortly.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-border hover:bg-transparent">
                    <TableHead>Invoice</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead className="w-32"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {invoices.map((inv) => (
                    <TableRow key={inv.id} className="border-border">
                      <TableCell className="font-mono text-sm">{inv.invoice_number}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{inv.description ?? "—"}</TableCell>
                      <TableCell className="text-sm">{new Date(inv.created_at).toLocaleDateString()}</TableCell>
                      <TableCell><InvoiceStatus status={inv.status} /></TableCell>
                      <TableCell className="text-right font-mono">
                        {new Intl.NumberFormat("en-US", { style: "currency", currency: inv.currency }).format(Number(inv.amount))}
                      </TableCell>
                      <TableCell>
                        {(inv.status === "pending" || inv.status === "overdue") && methods && (
                          <SubmitPaymentDialog invoice={inv} methods={methods} onDone={(updated) => {
                            setInvoices((prev) => prev?.map((x) => (x.id === updated.id ? updated : x)) ?? null);
                          }} />
                        )}
                        {inv.status === "submitted" && (
                          <Badge variant="outline" className="text-warning border-warning/40">Awaiting verification</Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </Card>
      </section>

      {/* Plans */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold">Available plans</h2>
          <span className="text-xs text-muted-foreground">Ask your admin to switch — invoices are issued manually.</span>
        </div>
        {plans === null ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-72 rounded-2xl" />)}
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {plans.map((p, i) => (
              <PlanCard
                key={p.id}
                plan={p}
                featured={i === 1}
                current={p.slug === currentPlan}
                onSelect={() => { setCurrentPlan(p.slug); toast.info(`Contact support to switch to ${p.name}`); }}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function PaymentMethodCard({ method }: { method: PaymentMethod }) {
  const Icon = method.method_type === "bank" ? Building2
    : method.method_type === "wise" ? Globe
    : Smartphone;
  const copy = async () => {
    await navigator.clipboard.writeText(method.details);
    toast.success("Copied to clipboard");
  };
  return (
    <Card className="p-5 border-border bg-card shadow-card transition-all hover:shadow-elevated">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-brand-soft ring-1 ring-inset ring-white/10">
            <Icon className="h-5 w-5 text-primary" />
          </div>
          <div>
            <div className="font-display font-semibold">{method.label}</div>
            <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">{method.method_type}</div>
          </div>
        </div>
        <Button size="sm" variant="ghost" onClick={copy}><Copy className="h-3.5 w-3.5" /></Button>
      </div>
      <pre className="mt-3 whitespace-pre-wrap rounded-lg bg-background/60 p-3 text-xs font-mono text-foreground/90">{method.details}</pre>
      {method.instructions && (
        <p className="mt-2 text-xs text-muted-foreground">{method.instructions}</p>
      )}
    </Card>
  );
}

function SubmitPaymentDialog({ invoice, methods, onDone }: { invoice: Invoice; methods: PaymentMethod[]; onDone: (i: Invoice) => void }) {
  const [open, setOpen] = useState(false);
  const [method, setMethod] = useState(methods[0]?.label ?? "");
  const [reference, setReference] = useState("");
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);
  const submit = useServerFn(submitInvoicePayment);

  async function handleSubmit() {
    if (!reference.trim()) return toast.error("Reference/transaction ID is required");
    setSaving(true);
    try {
      await submit({ data: { invoice_id: invoice.id, payment_method: method, payment_reference: reference.trim(), payment_note: note.trim() || undefined } });
      toast.success("Payment submitted — we'll verify shortly");
      onDone({ ...invoice, status: "submitted", payment_method: method, payment_reference: reference, payment_note: note, submitted_at: new Date().toISOString() });
      setOpen(false);
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" className="bg-gradient-brand text-[oklch(0.14_0.03_250)] font-semibold">I paid this</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Submit payment for {invoice.invoice_number}</DialogTitle>
          <DialogDescription>
            After we verify your payment, the invoice will be marked paid and you'll get a notification.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-3">
          <div>
            <Label>Method used</Label>
            <select
              className="w-full mt-1 h-10 rounded-md border border-border bg-background px-3 text-sm"
              value={method}
              onChange={(e) => setMethod(e.target.value)}
            >
              {methods.map((m) => <option key={m.id} value={m.label}>{m.label}</option>)}
            </select>
          </div>
          <div>
            <Label>Transaction reference / TID</Label>
            <Input value={reference} onChange={(e) => setReference(e.target.value)} placeholder="e.g. TID 12345678 or bank ref" />
          </div>
          <div>
            <Label>Note (optional)</Label>
            <Textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder="Any details that help us match your payment" rows={3} />
          </div>
        </div>
        <DialogFooter>
          <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={handleSubmit} disabled={saving} className="bg-gradient-brand text-[oklch(0.14_0.03_250)] font-semibold">
            {saving ? "Submitting…" : "Submit payment"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function PlanCard({ plan, featured, current, onSelect }: {
  plan: Plan; featured: boolean; current: boolean; onSelect: () => void;
}) {
  return (
    <Card className={`relative flex flex-col overflow-hidden p-5 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-elevated ${
      featured ? "border-primary/40 bg-gradient-surface shadow-elevated" : "border-border bg-card"
    }`}>
      {featured && (
        <div className="absolute right-3 top-3">
          <Badge className="bg-gradient-brand text-[oklch(0.14_0.03_250)] border-0 text-[10px]">
            <Sparkles className="mr-1 h-3 w-3" /> Popular
          </Badge>
        </div>
      )}
      <div>
        <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{plan.name}</div>
        <div className="mt-2 flex items-baseline gap-1">
          <span className="font-display text-3xl font-semibold">${plan.price_monthly}</span>
          <span className="text-xs text-muted-foreground">/month</span>
        </div>
        {plan.description && (
          <p className="mt-1 text-xs text-muted-foreground">{plan.description}</p>
        )}
      </div>
      <ul className="mt-4 space-y-2 text-sm">
        <Feature icon={Cpu} label={`${plan.cpu_cores} vCPU`} />
        <Feature icon={MemoryStick} label={`${(plan.ram_mb / 1024).toFixed(plan.ram_mb < 1024 ? 2 : 0)} GB RAM`} />
        <Feature icon={HardDrive} label={`${plan.storage_gb} GB SSD storage`} />
        <Feature icon={Wifi} label={`${plan.bandwidth_gb.toLocaleString()} GB bandwidth`} />
        <Feature icon={Check} label="Free SSL & global CDN" />
        <Feature icon={Check} label="Automated backups" />
      </ul>
      <div className="mt-5 pt-4 border-t border-border">
        {current ? (
          <Button disabled className="w-full" variant="outline">Current plan</Button>
        ) : (
          <Button onClick={onSelect}
                  className={`w-full ${featured ? "bg-gradient-brand text-[oklch(0.14_0.03_250)] font-semibold shadow-glow" : ""}`}
                  variant={featured ? "default" : "outline"}>
            {featured ? "Request upgrade" : "Request switch"}
          </Button>
        )}
      </div>
    </Card>
  );
}

function Feature({ icon: Icon, label }: { icon: React.ComponentType<{ className?: string }>; label: string }) {
  return (
    <li className="flex items-center gap-2">
      <Icon className="h-3.5 w-3.5 text-primary shrink-0" />
      <span className="text-muted-foreground">{label}</span>
    </li>
  );
}

function InvoiceStatus({ status }: { status: string }) {
  const cls =
    status === "paid" ? "bg-success/15 text-success border-success/30" :
    status === "submitted" ? "bg-primary/15 text-primary border-primary/30" :
    status === "pending" || status === "open" ? "bg-warning/15 text-warning border-warning/30" :
    status === "failed" || status === "overdue" ? "bg-destructive/15 text-destructive border-destructive/30" :
    "bg-muted text-muted-foreground border-border";
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${cls}`}>
      {status}
    </span>
  );
}
