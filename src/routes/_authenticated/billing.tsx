import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  CreditCard, Check, Sparkles, Download, Receipt, Cpu, MemoryStick, HardDrive, Wifi,
  CircleDollarSign,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import type { Tables } from "@/integrations/supabase/types";

type Plan = Tables<"hosting_plans">;
type Invoice = Tables<"invoices">;

export const Route = createFileRoute("/_authenticated/billing")({
  head: () => ({ meta: [{ title: "Billing — ISS VisionHub Portal" }] }),
  component: BillingPage,
});

function BillingPage() {
  const [plans, setPlans] = useState<Plan[] | null>(null);
  const [invoices, setInvoices] = useState<Invoice[] | null>(null);
  const [currentPlan, setCurrentPlan] = useState<string>("growth");

  useEffect(() => {
    supabase.from("hosting_plans").select("*").eq("is_active", true)
      .order("sort_order").then(({ data, error }) => {
        if (error) return toast.error(error.message);
        setPlans(data ?? []);
      });
    supabase.from("invoices").select("*").order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (error) return toast.error(error.message);
        setInvoices(data ?? []);
      });
  }, []);

  return (
    <div className="space-y-6">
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
              Manage your subscription and download invoices for accounting.
            </p>
          </div>
          <Card className="w-full sm:w-auto border-border bg-card/60 p-4 backdrop-blur">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-brand-soft ring-1 ring-inset ring-white/10">
                <CircleDollarSign className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Next invoice</div>
                <div className="font-display text-lg font-semibold">$29.00 · Nov 12</div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Plans */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold">Choose your plan</h2>
          <span className="text-xs text-muted-foreground">Billed monthly · cancel anytime</span>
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
                onSelect={() => { setCurrentPlan(p.slug); toast.success(`Switched to ${p.name}`); }}
              />
            ))}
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
              No invoices yet — your first invoice will appear after your next billing cycle.
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead>Invoice</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead className="w-10"></TableHead>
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
                      {new Intl.NumberFormat("en-US", { style: "currency", currency: inv.currency }).format(inv.amount)}
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="icon" onClick={() => toast.info("PDF generation coming soon")}>
                        <Download className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </Card>
      </section>
    </div>
  );
}

function PlanCard({ plan, featured, current, onSelect }: {
  plan: Plan; featured: boolean; current: boolean; onSelect: () => void;
}) {
  return (
    <Card className={`relative flex flex-col overflow-hidden p-5 shadow-card transition-all ${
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
            {featured ? "Upgrade" : "Switch plan"}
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
    status === "pending" || status === "open" ? "bg-warning/15 text-warning border-warning/30" :
    status === "failed" || status === "overdue" ? "bg-destructive/15 text-destructive border-destructive/30" :
    "bg-muted text-muted-foreground border-border";
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${cls}`}>
      {status}
    </span>
  );
}
