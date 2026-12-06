import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  CreditCard,
  Receipt,
  CircleDollarSign,
  ShieldCheck,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Upload,
  ArrowDown,
} from "lucide-react";
import {
  NayaPayIcon,
  SadaPayIcon,
  StandardCharteredIcon,
  WhatsAppIcon,
} from "@/components/brand/PaymentBrandIcons";
import { PageHero } from "@/components/dashboard/PageHero";
import { Card } from "@/components/ui/card";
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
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
      {
        name: "description",
        content: "View your hosting subscription, payment method on file, and monthly invoices.",
      },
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
      supabase
        .from("invoices")
        .select("*")
        .eq("user_id", uid)
        .order("created_at", { ascending: false }),
    ]);
    if (pRes.error) toast.error(pRes.error.message);
    if (iRes.error) toast.error(iRes.error.message);
    setProfile(pRes.data ?? null);
    setInvoices(iRes.data ?? []);
  };

  useEffect(() => {
    load();
  }, []);

  const currency = profile?.currency ?? "PKR";
  const monthlyFormatted = ((profile?.monthly_amount_cents ?? 0) / 100).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const outstanding = useMemo(
    () =>
      (invoices ?? []).filter(
        (i) => i.status === "pending" || i.status === "failed" || i.status === "overdue",
      ),
    [invoices],
  );

  const pastDue = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10);
    return (invoices ?? []).filter(
      (i) =>
        (i.status === "pending" || i.status === "failed" || i.status === "overdue") &&
        i.due_date &&
        i.due_date < today,
    );
  }, [invoices]);

  return (
    <div className="space-y-6 animate-fade-in">
      {pastDue.length > 0 && (
        <div
          role="alert"
          className="flex flex-col gap-3 rounded-2xl border border-destructive/40 bg-destructive/10 p-4 sm:flex-row sm:items-center sm:p-5"
        >
          <AlertTriangle className="h-5 w-5 shrink-0 text-destructive" aria-hidden="true" />
          <div className="flex-1 text-sm">
            <div className="font-semibold text-destructive">
              {pastDue.length} invoice{pastDue.length > 1 ? "s" : ""} past due
            </div>
            <div className="mt-0.5 text-destructive/85">
              Please settle outstanding invoices to keep your hosting active. Message us on WhatsApp
              if you need assistance.
            </div>
          </div>
          <a
            href={supportWaLink("Hi ISS VisionHub, I need help settling an overdue invoice.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-destructive px-4 text-xs font-semibold text-destructive-foreground hover:opacity-90"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
            WhatsApp us
          </a>
        </div>
      )}

      <PageHero
        eyebrow="Billing"
        icon={CreditCard}
        title="Subscription &"
        accent="payments"
        description="View your active plan, submit manual transfer references, and track monthly invoices."
        actions={
          <Card className="w-full border-border bg-background/60 p-4 sm:w-auto">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-gradient-brand-soft">
                <CircleDollarSign className="h-5 w-5 text-primary" aria-hidden="true" />
              </div>
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Monthly plan
                </div>
                <div className="font-display text-lg font-semibold tabular-nums">
                  {profile ? `${currency} ${monthlyFormatted}` : "—"}
                  {profile?.plan_label && (
                    <span className="ml-2 text-xs font-normal text-muted-foreground">
                      · {profile.plan_label}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </Card>
        }
      />

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="border-border bg-card p-5 shadow-card">
          <div className="flex items-center gap-2">
            <CreditCard className="h-4 w-4 text-primary" aria-hidden="true" />
            <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Payment method
            </div>
          </div>
          {profile?.card_last4 ? (
            <div className="mt-3">
              <div className="font-display text-lg font-semibold capitalize tabular-nums">
                {profile.card_brand ?? "Card"} •••• {profile.card_last4}
              </div>
              <div className="mt-1 text-xs text-muted-foreground">
                Saved on file for monthly billing.
              </div>
            </div>
          ) : (
            <div className="mt-3 space-y-3">
              <div className="text-sm text-muted-foreground">
                Invoices can be settled via NayaPay, SadaPay, Standard Chartered, Bank transfer,
                JazzCash, or Wise.
              </div>
              <a
                href="#payment-methods"
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-border bg-background/50 px-4 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:bg-background"
              >
                <ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />
                View payment channels
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          )}
        </Card>

        <Card className="border-border bg-card p-5 shadow-card">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-primary" aria-hidden="true" />
            <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Next billing date
            </div>
          </div>
          <div className="mt-3 font-display text-lg font-semibold tabular-nums">
            {profile?.next_billing_date
              ? new Date(profile.next_billing_date).toLocaleDateString(undefined, {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })
              : "Not scheduled"}
          </div>
          <div className="mt-1 text-xs text-muted-foreground">
            {profile?.billing_status === "past_due"
              ? "Account is past due — please settle your open invoice."
              : outstanding.length > 0
                ? `${outstanding.length} invoice${outstanding.length > 1 ? "s" : ""} awaiting settlement.`
                : "All invoices are settled."}
          </div>
        </Card>
      </div>

      <section aria-labelledby="payment-history-heading">
        <div className="mb-3 flex items-center justify-between">
          <h2 id="payment-history-heading" className="font-display text-lg font-semibold">
            Payment history
          </h2>
          {invoices && invoices.length > 0 && (
            <span className="text-xs text-muted-foreground tabular-nums">
              {invoices.length} invoice{invoices.length === 1 ? "" : "s"}
            </span>
          )}
        </div>
        <Card className="overflow-hidden border-border bg-card shadow-card">
          {invoices === null ? (
            <div className="space-y-2 p-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-12" />
              ))}
            </div>
          ) : invoices.length === 0 ? (
            <div className="p-12 text-center text-sm text-muted-foreground">
              <Receipt className="mx-auto mb-2.5 h-7 w-7 text-primary" aria-hidden="true" />
              <div className="font-medium text-foreground">No invoices yet</div>
              <p className="mt-1 text-xs text-muted-foreground">
                Your first invoice will appear here when issued by your account manager.
              </p>
            </div>
          ) : (
            <>
              {/* Mobile Card List */}
              <div className="divide-y divide-border md:hidden">
                {invoices.map((inv) => (
                  <div key={inv.id} className="space-y-3 p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="font-mono text-sm font-semibold">{inv.invoice_number}</div>
                        <div className="mt-0.5 text-xs text-muted-foreground">
                          {inv.description ?? "Monthly hosting"} ·{" "}
                          {new Date(inv.created_at).toLocaleDateString()}
                        </div>
                      </div>
                      <InvoiceStatus status={inv.status} />
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-sm font-semibold tabular-nums">
                        {inv.currency} {Number(inv.amount).toLocaleString()}
                      </span>
                      {inv.status === "pending" ||
                      inv.status === "failed" ||
                      inv.status === "overdue" ? (
                        <SubmitProofDialog invoice={inv} onDone={load} />
                      ) : inv.status === "submitted" ? (
                        <span className="text-xs text-muted-foreground">Awaiting review</span>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop Table */}
              <div className="hidden overflow-x-auto md:block">
                <Table>
                  <TableHeader>
                    <TableRow className="border-border hover:bg-transparent">
                      <TableHead>Invoice</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Amount</TableHead>
                      <TableHead className="w-40 text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {invoices.map((inv) => (
                      <TableRow key={inv.id} className="border-border">
                        <TableCell className="font-mono text-sm">{inv.invoice_number}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {inv.description ?? "Monthly hosting"}
                        </TableCell>
                        <TableCell className="text-sm tabular-nums">
                          {new Date(inv.created_at).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          <InvoiceStatus status={inv.status} />
                        </TableCell>
                        <TableCell className="text-right font-mono tabular-nums">
                          {inv.currency} {Number(inv.amount).toLocaleString()}
                        </TableCell>
                        <TableCell className="text-right">
                          {inv.status === "pending" ||
                          inv.status === "failed" ||
                          inv.status === "overdue" ? (
                            <SubmitProofDialog invoice={inv} onDone={load} />
                          ) : inv.status === "submitted" ? (
                            <span className="text-xs text-muted-foreground">Awaiting review</span>
                          ) : null}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </>
          )}
        </Card>
      </section>

      <div id="payment-methods">
        <PaymentMethodsList />
      </div>

      <ContactCard
        title="Billing questions?"
        subject={`Billing help — ${profile?.client_domain ?? "my account"}`}
        prefill={`Hi ISS VisionHub, I have a question about my hosting invoice for ${
          profile?.client_domain ?? "my site"
        }.`}
      />
    </div>
  );
}

function InvoiceStatus({ status }: { status: string }) {
  const cls =
    status === "paid"
      ? "bg-success/15 text-success border-success/30"
      : status === "submitted"
        ? "bg-primary/15 text-primary border-primary/30"
        : status === "pending"
          ? "bg-warning/15 text-warning border-warning/30"
          : status === "overdue" || status === "failed"
            ? "bg-destructive/15 text-destructive border-destructive/30"
            : "bg-muted text-muted-foreground border-border";
  const Icon = status === "paid" ? CheckCircle2 : status === "submitted" ? Upload : Clock;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${cls}`}
    >
      <Icon className="h-3 w-3" aria-hidden="true" /> {status}
    </span>
  );
}

function SubmitProofDialog({ invoice, onDone }: { invoice: Invoice; onDone: () => void }) {
  const [open, setOpen] = useState(false);
  const [method, setMethod] = useState("NayaPay");
  const [reference, setReference] = useState("");
  const [note, setNote] = useState("");
  const [refError, setRefError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const submit = useServerFn(submitPaymentProof);

  const waMsg = `Hi ISS VisionHub, I just paid invoice ${invoice.invoice_number} (${
    invoice.currency
  } ${Number(invoice.amount).toLocaleString()}). Reference: ${
    reference || "<attach screenshot>"
  }. Method: ${method}.`;

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setRefError(null);
    if (!reference.trim()) {
      setRefError("Enter your transaction reference / TXID");
      return;
    }
    setSaving(true);
    try {
      await submit({
        data: {
          invoice_id: invoice.id,
          payment_method: method,
          payment_reference: reference.trim(),
          note: note.trim() || undefined,
        },
      });
      toast.success("Payment submitted — we will confirm shortly");
      setOpen(false);
      setReference("");
      setNote("");
      onDone();
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" variant="outline" className="h-9 text-xs">
          <Upload className="h-3.5 w-3.5" aria-hidden="true" /> Submit payment
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Submit payment proof</DialogTitle>
          <DialogDescription>
            Invoice {invoice.invoice_number} ({invoice.currency}{" "}
            {Number(invoice.amount).toLocaleString()}). Share your transaction reference or send the
            screenshot on WhatsApp.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={save} noValidate className="space-y-4">
          <div>
            <Label htmlFor={`pm-method-${invoice.id}`} className="text-xs font-medium">
              Payment method
            </Label>
            <Select value={method} onValueChange={setMethod}>
              <SelectTrigger
                id={`pm-method-${invoice.id}`}
                className="mt-1.5 h-11 bg-background/60"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="NayaPay">
                  <span className="inline-flex items-center gap-2">
                    <NayaPayIcon className="h-3.5 w-3.5" /> NayaPay (Ibtsam Anser · 0349 9876739)
                  </span>
                </SelectItem>
                <SelectItem value="SadaPay">
                  <span className="inline-flex items-center gap-2">
                    <SadaPayIcon className="h-3.5 w-3.5" /> SadaPay
                  </span>
                </SelectItem>
                <SelectItem value="Standard Chartered">
                  <span className="inline-flex items-center gap-2">
                    <StandardCharteredIcon className="h-3.5 w-3.5" /> Standard Chartered
                  </span>
                </SelectItem>
                <SelectItem value="Bank transfer">Bank transfer</SelectItem>
                <SelectItem value="JazzCash">JazzCash</SelectItem>
                <SelectItem value="Wise">Wise</SelectItem>
                <SelectItem value="Other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor={`pm-ref-${invoice.id}`} className="text-xs font-medium">
              Transaction reference / TXID *
            </Label>
            <Input
              id={`pm-ref-${invoice.id}`}
              value={reference}
              onChange={(e) => {
                setReference(e.target.value);
                if (refError) setRefError(null);
              }}
              aria-invalid={Boolean(refError)}
              aria-describedby={refError ? `pm-ref-err-${invoice.id}` : undefined}
              placeholder="e.g. TXN-19283746"
              className="mt-1.5 h-11 bg-background/60 font-mono"
            />
            {refError && (
              <p id={`pm-ref-err-${invoice.id}`} className="mt-1.5 text-xs text-destructive">
                {refError}
              </p>
            )}
          </div>
          <div>
            <Label htmlFor={`pm-note-${invoice.id}`} className="text-xs font-medium">
              Note (optional)
            </Label>
            <Textarea
              id={`pm-note-${invoice.id}`}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={2}
              placeholder="Anything we should know"
              className="mt-1.5 bg-background/60"
            />
          </div>
          <a
            href={supportWaLink(waMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-lg border border-border bg-background/50 px-3 py-2 text-xs font-semibold hover:border-primary/40 hover:bg-background"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
            Send screenshot on WhatsApp instead
          </a>
          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={saving}
              className="bg-gradient-brand font-semibold text-primary-foreground shadow-glow"
            >
              {saving ? "Submitting…" : "Submit payment"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
