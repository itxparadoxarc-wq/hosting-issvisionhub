import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { CreditCard, Receipt, CircleDollarSign, ShieldCheck, Clock, CheckCircle2, AlertTriangle, Upload, MessageCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useServerFn } from "@tanstack/react-start";
import { submitPaymentProof } from "@/lib/admin.functions";
import type { Tables } from "@/integrations/supabase/types";
import { ContactCard } from "@/components/contact/ContactCard";
import { PaymentMethodsList } from "@/components/billing/PaymentMethodsList";
import { supportWaLink } from "@/lib/contact";

type Invoice = Tables<"invoices">;
type Profile = Tables<"profiles">;

export const Route = createFileRoute("/_authenticated/billing")({
  head: () => ({
    meta: [
      { title: "Billing — ISS VisionHub Portal" },
      { name: "description", content: "View your hosting subscription, payment method on file, and monthly invoices." },
    ],
  }),
  component: BillingPage,
});

function BillingPage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [invoices, setInvoices] = useState<Invoice[] | null>(null);

  const load = async () => {
    const { data: sess } = await supabase.auth.getSession();
    const uid = sess.session?.user?.id;
    if (!uid) return;
    const [pRes, iRes] = await Promise.all([
      supabase.from("profiles").select("*").eq("id", uid).maybeSingle(),
      supabase.from("invoices").select("*").eq("user_id", uid).order("created_at", { ascending: false }),
    ]);
    if (pRes.error) toast.error(pRes.error.message);
    if (iRes.error) toast.error(iRes.error.message);
    setProfile(pRes.data ?? null);
    setInvoices(iRes.data ?? []);
  };

  useEffect(() => { load(); }, []);

  const currency = profile?.currency ?? "PKR";
  const monthly = ((profile?.monthly_amount_cents ?? 0) / 100).toFixed(2);
  const outstanding = useMemo(
    () => (invoices ?? []).filter((i) => i.status === "pending" || i.status === "failed" || i.status === "overdue"),
    [invoices],
  );
  const pastDue = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10);
    return (invoices ?? []).filter((i) =>
      (i.status === "pending" || i.status === "failed" || i.status === "overdue") &&
      i.due_date && i.due_date < today,
    );
  }, [invoices]);

  return (
    <div className="space-y-6 animate-fade-in">
      {pastDue.length > 0 && (
        <div className="rounded-2xl border border-destructive/40 bg-destructive/10 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-3">
          <AlertTriangle className="h-5 w-5 text-destructive shrink-0" />
          <div className="flex-1 text-sm">
            <div className="font-semibold text-destructive">
              {pastDue.length} invoice{pastDue.length > 1 ? "s" : ""} past due
            </div>
            <div className="text-destructive/80 mt-0.5">
              Please settle outstanding invoices to keep your hosting active. Contact us on WhatsApp if you need help.
            </div>
          </div>
          <a href={supportWaLink("Hi ISS VisionHub, I need help settling an overdue invoice.")}
             target="_blank" rel="noopener noreferrer"
             className="inline-flex items-center gap-2 rounded-lg bg-destructive px-3 py-2 text-xs font-semibold text-destructive-foreground hover:opacity-90">
            <MessageCircle className="h-4 w-4" /> WhatsApp us
          </a>
        </div>
      )}
      <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-surface p-6 sm:p-8 shadow-elevated">
        <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: "var(--gradient-glow)" }} />
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground backdrop-blur">
              <CreditCard className="h-3 w-3" /> Billing
            </div>
            <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Subscription & <span className="text-gradient-brand">payments</span>
            </h1>
            <p className="mt-1.5 text-sm text-muted-foreground max-w-2xl">
              Your hosting is billed monthly and charged automatically to the card we hold on file.
            </p>
          </div>
          <Card className="w-full sm:w-auto border-border bg-card/60 p-4 backdrop-blur">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-brand-soft ring-1 ring-inset ring-white/10">
                <CircleDollarSign className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Monthly plan</div>
                <div className="font-display text-lg font-semibold">
                  {profile ? `${currency} ${monthly}` : "—"}
                  {profile?.plan_label && <span className="ml-2 text-xs text-muted-foreground">· {profile.plan_label}</span>}
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="border-border bg-card p-5 shadow-card">
          <div className="flex items-center gap-2">
            <CreditCard className="h-4 w-4 text-primary" />
            <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Payment method</div>
          </div>
          {profile?.card_last4 ? (
            <div className="mt-3">
              <div className="font-display text-lg font-semibold capitalize">
                {profile.card_brand ?? "Card"} •••• {profile.card_last4}
              </div>
              <div className="mt-1 text-xs text-muted-foreground">Charged automatically each month.</div>
            </div>
          ) : (
            <div className="mt-3 space-y-3">
              <div className="text-sm text-muted-foreground">No card on file yet.</div>
              <Button disabled className="w-full" variant="outline">
                <ShieldCheck className="mr-2 h-4 w-4" /> Add card (coming soon)
              </Button>
              <div className="text-[11px] text-muted-foreground">
                Secure card capture is being connected. Your admin will notify you when it's live.
              </div>
            </div>
          )}
        </Card>

        <Card className="border-border bg-card p-5 shadow-card">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-primary" />
            <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Next charge</div>
          </div>
          <div className="mt-3 font-display text-lg font-semibold">
            {profile?.next_billing_date
              ? new Date(profile.next_billing_date).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" })
              : "Not scheduled"}
          </div>
          <div className="mt-1 text-xs text-muted-foreground">
            {profile?.billing_status === "past_due"
              ? "Account is past due — please update your card."
              : outstanding.length > 0
                ? `${outstanding.length} invoice${outstanding.length > 1 ? "s" : ""} awaiting settlement.`
                : "All invoices settled. You're all set."}
          </div>
        </Card>
      </div>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold">Payment history</h2>
        </div>
        <Card className="border-border bg-card shadow-card">
          {invoices === null ? (
            <div className="p-4 space-y-2">{Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-12" />)}</div>
          ) : invoices.length === 0 ? (
            <div className="p-12 text-center text-sm text-muted-foreground">
              <Receipt className="mx-auto mb-2 h-6 w-6 text-primary" />
              No invoices yet — your first invoice will appear here on the billing date.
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
                    <TableHead className="text-right w-40">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {invoices.map((inv) => (
                    <TableRow key={inv.id} className="border-border">
                      <TableCell className="font-mono text-sm">{inv.invoice_number}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{inv.description ?? "Monthly hosting"}</TableCell>
                      <TableCell className="text-sm">{new Date(inv.created_at).toLocaleDateString()}</TableCell>
                      <TableCell><InvoiceStatus status={inv.status} /></TableCell>
                      <TableCell className="text-right font-mono">
                        {inv.currency} {Number(inv.amount).toLocaleString()}
                      </TableCell>
                      <TableCell className="text-right">
                        {(inv.status === "pending" || inv.status === "failed" || inv.status === "overdue") ? (
                          <SubmitProofDialog invoice={inv} onDone={load} />
                        ) : inv.status === "submitted" ? (
                          <span className="text-[11px] text-muted-foreground">Awaiting review</span>
                        ) : null}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </Card>
      </section>

      <PaymentMethodsList />

      <ContactCard
        title="Billing questions?"
        subject={`Billing help — ${profile?.client_domain ?? "my account"}`}
        prefill={`Hi ISS VisionHub, I have a question about my hosting invoice for ${profile?.client_domain ?? "my site"}.`}
      />
    </div>
  );
}

function InvoiceStatus({ status }: { status: string }) {
  const cls =
    status === "paid" ? "bg-success/15 text-success border-success/30" :
    status === "submitted" ? "bg-primary/15 text-primary border-primary/30" :
    status === "pending" ? "bg-warning/15 text-warning border-warning/30" :
    status === "overdue" ? "bg-destructive/15 text-destructive border-destructive/30" :
    status === "failed" ? "bg-destructive/15 text-destructive border-destructive/30" :
    "bg-muted text-muted-foreground border-border";
  const Icon = status === "paid" ? CheckCircle2 : status === "submitted" ? Upload : Clock;
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${cls}`}>
      <Icon className="h-3 w-3" /> {status}
    </span>
  );
}

function SubmitProofDialog({ invoice, onDone }: { invoice: Invoice; onDone: () => void }) {
  const [open, setOpen] = useState(false);
  const [method, setMethod] = useState("Bank transfer");
  const [reference, setReference] = useState("");
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);
  const submit = useServerFn(submitPaymentProof);

  const waMsg = `Hi ISS VisionHub, I just paid invoice ${invoice.invoice_number} (${invoice.currency} ${Number(invoice.amount).toLocaleString()}). Reference: ${reference || "<attach screenshot>"}. Method: ${method}.`;

  async function save() {
    if (!reference.trim()) return toast.error("Enter your transaction reference / TXID");
    setSaving(true);
    try {
      await submit({ data: { invoice_id: invoice.id, payment_method: method, payment_reference: reference.trim(), note: note || undefined } });
      toast.success("Payment submitted — we'll confirm shortly");
      setOpen(false); setReference(""); setNote("");
      onDone();
    } catch (e) { toast.error((e as Error).message); }
    finally { setSaving(false); }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" variant="outline" className="h-8 text-xs">
          <Upload className="mr-1.5 h-3.5 w-3.5" /> Submit payment
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Submit payment proof</DialogTitle>
          <DialogDescription>
            Paid this invoice? Share the reference so we can confirm it. Or send the screenshot on WhatsApp for the fastest turnaround.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-3">
          <div>
            <Label>Payment method</Label>
            <select value={method} onChange={(e) => setMethod(e.target.value)}
                    className="w-full mt-1 h-10 rounded-md border border-border bg-background px-3 text-sm">
              <option>Bank transfer</option>
              <option>JazzCash</option>
              <option>Easypaisa</option>
              <option>Wise</option>
              <option>Other</option>
            </select>
          </div>
          <div>
            <Label>Transaction reference / TXID</Label>
            <Input value={reference} onChange={(e) => setReference(e.target.value)} placeholder="e.g. TXN-19283746" />
          </div>
          <div>
            <Label>Note (optional)</Label>
            <Textarea value={note} onChange={(e) => setNote(e.target.value)} rows={2} placeholder="Anything we should know" />
          </div>
          <a href={supportWaLink(waMsg)} target="_blank" rel="noopener noreferrer"
             className="inline-flex items-center gap-2 rounded-lg border border-border bg-card/60 px-3 py-2 text-xs font-semibold hover:bg-card">
            <MessageCircle className="h-4 w-4 text-success" /> Send proof on WhatsApp
          </a>
        </div>
        <DialogFooter>
          <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={save} disabled={saving} className="bg-gradient-brand text-[oklch(0.14_0.03_250)] font-semibold">
            {saving ? "Submitting…" : "Submit payment"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
