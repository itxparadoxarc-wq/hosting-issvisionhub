import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger,
} from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useServerFn } from "@tanstack/react-start";
import { upsertPaymentMethod, deletePaymentMethod } from "@/lib/admin.functions";
import { CreditCard, Plus, Trash2, Pencil, Building2, Smartphone, Globe, Landmark } from "lucide-react";
import type { Tables } from "@/integrations/supabase/types";

type PM = Tables<"payment_methods">;

export const Route = createFileRoute("/_authenticated/admin/payment-methods")({
  head: () => ({ meta: [{ title: "Payment methods — Admin — ISS VisionHub" }] }),
  component: PaymentMethodsPage,
});

function PaymentMethodsPage() {
  const [rows, setRows] = useState<PM[] | null>(null);

  const load = async () => {
    const { data, error } = await supabase.from("payment_methods").select("*").order("sort_order");
    if (error) return toast.error(error.message);
    setRows(data ?? []);
  };
  useEffect(() => { load(); }, []);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-surface p-6 sm:p-8 shadow-elevated">
        <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: "var(--gradient-glow)" }} />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground backdrop-blur">
              <CreditCard className="h-3 w-3" /> Payment methods
            </div>
            <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              How clients <span className="text-gradient-brand">pay you</span>
            </h1>
            <p className="mt-1.5 text-sm text-muted-foreground max-w-2xl">
              Edit the bank / JazzCash / Easypaisa / Wise details clients see on their billing page. Placeholders like <span className="font-mono">[Your bank name]</span> must be replaced with your real details.
            </p>
          </div>
          <EditDialog onSaved={load} trigger={
            <Button className="bg-gradient-brand text-[oklch(0.14_0.03_250)] font-semibold shadow-glow">
              <Plus className="mr-2 h-4 w-4" /> Add method
            </Button>
          } />
        </div>
      </div>

      {rows === null ? (
        <div className="grid gap-4 sm:grid-cols-2">{Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-48 rounded-2xl" />)}</div>
      ) : rows.length === 0 ? (
        <Card className="p-12 text-center text-sm text-muted-foreground">
          No payment methods yet — clients can't see how to pay.
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {rows.map((m) => <MethodCard key={m.id} method={m} onChanged={load} />)}
        </div>
      )}
    </div>
  );
}

function MethodCard({ method, onChanged }: { method: PM; onChanged: () => void }) {
  const del = useServerFn(deletePaymentMethod);
  const Icon = method.method_type === "bank" ? Building2
    : method.method_type === "wise" ? Globe
    : method.method_type === "iban" ? Landmark
    : Smartphone;
  async function handleDelete() {
    if (!confirm(`Delete "${method.label}"?`)) return;
    try { await del({ data: { id: method.id } }); toast.success("Deleted"); onChanged(); }
    catch (e) { toast.error((e as Error).message); }
  }
  return (
    <Card className="p-5 border-border bg-card shadow-card transition-all hover:shadow-elevated">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-brand-soft ring-1 ring-inset ring-white/10">
            <Icon className="h-5 w-5 text-primary" />
          </div>
          <div>
            <div className="font-display font-semibold">{method.label}</div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">{method.method_type}</span>
              {!method.is_active && <Badge variant="outline" className="text-[10px] border-muted-foreground/40">Inactive</Badge>}
            </div>
          </div>
        </div>
        <div className="flex gap-1">
          <EditDialog method={method} onSaved={onChanged} trigger={<Button size="icon" variant="ghost"><Pencil className="h-3.5 w-3.5" /></Button>} />
          <Button size="icon" variant="ghost" onClick={handleDelete}><Trash2 className="h-3.5 w-3.5 text-destructive" /></Button>
        </div>
      </div>
      <pre className="mt-3 whitespace-pre-wrap rounded-lg bg-background/60 p-3 text-xs font-mono text-foreground/90">{method.details}</pre>
      {method.instructions && (
        <p className="mt-2 text-xs text-muted-foreground">{method.instructions}</p>
      )}
    </Card>
  );
}

function EditDialog({ method, onSaved, trigger }: { method?: PM; onSaved: () => void; trigger: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [label, setLabel] = useState(method?.label ?? "");
  const [type, setType] = useState(method?.method_type ?? "bank");
  const [details, setDetails] = useState(method?.details ?? "");
  const [instructions, setInstructions] = useState(method?.instructions ?? "");
  const [active, setActive] = useState(method?.is_active ?? true);
  const [order, setOrder] = useState<number>(method?.sort_order ?? 0);
  const [saving, setSaving] = useState(false);
  const save = useServerFn(upsertPaymentMethod);

  async function submit() {
    if (!label.trim() || !details.trim()) return toast.error("Label and details are required");
    setSaving(true);
    try {
      await save({ data: {
        id: method?.id, label: label.trim(), method_type: type, details, instructions: instructions || undefined,
        is_active: active, sort_order: order,
      }});
      toast.success("Saved"); setOpen(false); onSaved();
    } catch (e) { toast.error((e as Error).message); }
    finally { setSaving(false); }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent>
        <DialogHeader><DialogTitle>{method ? "Edit" : "Add"} payment method</DialogTitle></DialogHeader>
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>Label</Label>
              <Input value={label} onChange={(e) => setLabel(e.target.value)} placeholder="Bank Transfer (Pakistan)" />
            </div>
            <div>
              <Label>Type</Label>
              <select className="w-full mt-1 h-10 rounded-md border border-border bg-background px-3 text-sm" value={type} onChange={(e) => setType(e.target.value)}>
                <option value="bank">Bank</option>
                <option value="jazzcash">JazzCash</option>
                <option value="easypaisa">Easypaisa</option>
                <option value="wise">Wise</option>
                <option value="iban">IBAN</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
          <div>
            <Label>Details (shown to clients — multi-line OK)</Label>
            <Textarea rows={5} value={details} onChange={(e) => setDetails(e.target.value)} className="font-mono text-sm" />
          </div>
          <div>
            <Label>Instructions (optional)</Label>
            <Textarea rows={2} value={instructions} onChange={(e) => setInstructions(e.target.value)} />
          </div>
          <div className="flex items-center justify-between rounded-lg border border-border p-3">
            <div>
              <Label className="mb-0">Active</Label>
              <div className="text-xs text-muted-foreground">Only active methods are shown to clients.</div>
            </div>
            <Switch checked={active} onCheckedChange={setActive} />
          </div>
          <div>
            <Label>Sort order</Label>
            <Input type="number" value={order} onChange={(e) => setOrder(Number(e.target.value))} />
          </div>
        </div>
        <DialogFooter>
          <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={submit} disabled={saving} className="bg-gradient-brand text-[oklch(0.14_0.03_250)] font-semibold">
            {saving ? "Saving…" : "Save"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
