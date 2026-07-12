import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Landmark, Plus, Trash2, Eye, EyeOff, Wallet } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import type { Tables } from "@/integrations/supabase/types";

type Method = Tables<"payment_methods">;

export const Route = createFileRoute("/_authenticated/admin/payment-methods")({
  head: () => ({ meta: [{ title: "Payment methods — Admin" }] }),
  component: PaymentMethodsAdmin,
});

const METHOD_TYPES = [
  { value: "bank", label: "Bank transfer" },
  { value: "jazzcash", label: "JazzCash" },
  { value: "easypaisa", label: "Easypaisa" },
  { value: "wise", label: "Wise" },
  { value: "paypal", label: "PayPal" },
  { value: "crypto", label: "Crypto" },
  { value: "other", label: "Other" },
];

function PaymentMethodsAdmin() {
  const [rows, setRows] = useState<Method[] | null>(null);
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    label: "",
    method_type: "bank",
    details: "",
    instructions: "",
    is_active: true,
    sort_order: 0,
  });

  async function load() {
    const { data, error } = await supabase
      .from("payment_methods")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true });
    if (error) toast.error(error.message);
    setRows(data ?? []);
  }
  useEffect(() => { void load(); }, []);

  async function save() {
    if (!form.label.trim() || !form.details.trim()) {
      toast.error("Label and details are required");
      return;
    }
    setSaving(true);
    const { error } = await supabase.from("payment_methods").insert({
      label: form.label.trim(),
      method_type: form.method_type,
      details: form.details.trim(),
      instructions: form.instructions.trim() || null,
      is_active: form.is_active,
      sort_order: Number(form.sort_order) || 0,
    });
    setSaving(false);
    if (error) return toast.error(error.message);
    toast.success("Payment method added");
    setOpen(false);
    setForm({ label: "", method_type: "bank", details: "", instructions: "", is_active: true, sort_order: 0 });
    void load();
  }

  async function toggleActive(m: Method) {
    const { error } = await supabase.from("payment_methods").update({ is_active: !m.is_active }).eq("id", m.id);
    if (error) return toast.error(error.message);
    void load();
  }

  async function remove(m: Method) {
    if (!confirm(`Delete "${m.label}"?`)) return;
    const { error } = await supabase.from("payment_methods").delete().eq("id", m.id);
    if (error) return toast.error(error.message);
    toast.success("Deleted");
    void load();
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-surface p-6 sm:p-8 shadow-elevated">
        <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: "var(--gradient-glow)" }} />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground backdrop-blur">
              <Wallet className="h-3 w-3" /> Payment methods
            </div>
            <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              How clients <span className="text-gradient-brand">pay you</span>
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground">
              Add your bank account, JazzCash, Easypaisa, Wise, or any other channel. Active methods appear on every client's billing page with instructions.
            </p>
          </div>
          <Button onClick={() => setOpen(true)} className="bg-gradient-brand text-primary-foreground">
            <Plus className="mr-2 h-4 w-4" /> Add method
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {rows === null ? (
          Array.from({ length: 2 }).map((_, i) => <Skeleton key={i} className="h-40" />)
        ) : rows.length === 0 ? (
          <Card className="col-span-full border-border bg-card p-12 text-center">
            <Landmark className="mx-auto mb-3 h-8 w-8 text-primary" />
            <div className="font-display text-lg font-semibold">No payment methods yet</div>
            <p className="mt-1 text-sm text-muted-foreground">Add your first channel so clients know where to send monthly payments.</p>
          </Card>
        ) : (
          rows.map((m) => (
            <Card key={m.id} className="border-border bg-card p-5 shadow-card">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">{m.method_type}</div>
                  <div className="mt-1 font-display text-lg font-semibold">{m.label}</div>
                </div>
                <div className="flex items-center gap-2">
                  <Switch checked={m.is_active} onCheckedChange={() => toggleActive(m)} />
                  <Button size="icon" variant="ghost" onClick={() => remove(m)}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </div>
              <pre className="mt-3 whitespace-pre-wrap rounded-lg border border-border bg-background/60 p-3 font-mono text-xs">{m.details}</pre>
              {m.instructions && <p className="mt-2 text-xs text-muted-foreground">{m.instructions}</p>}
              <div className="mt-3 flex items-center gap-1 text-[11px] text-muted-foreground">
                {m.is_active ? <><Eye className="h-3 w-3" /> Visible to clients</> : <><EyeOff className="h-3 w-3" /> Hidden</>}
              </div>
            </Card>
          ))
        )}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Add payment method</DialogTitle>
            <DialogDescription>Clients will see this on their billing page.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid gap-2">
              <Label>Label</Label>
              <Input placeholder="e.g. HBL Bank Account" value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })} />
            </div>
            <div className="grid gap-2">
              <Label>Type</Label>
              <Select value={form.method_type} onValueChange={(v) => setForm({ ...form, method_type: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {METHOD_TYPES.map((t) => <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label>Account details</Label>
              <Textarea rows={4} placeholder={"Account title: ISS VisionHub\nAccount #: 1234-5678-9012\nIBAN: PK00 HABB 0000..."} value={form.details} onChange={(e) => setForm({ ...form, details: e.target.value })} />
            </div>
            <div className="grid gap-2">
              <Label>Instructions (optional)</Label>
              <Textarea rows={2} placeholder="Send screenshot of receipt to WhatsApp +92 371 9069998" value={form.instructions} onChange={(e) => setForm({ ...form, instructions: e.target.value })} />
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border p-3">
              <div>
                <Label>Active</Label>
                <p className="text-xs text-muted-foreground">Show to clients on billing page</p>
              </div>
              <Switch checked={form.is_active} onCheckedChange={(v) => setForm({ ...form, is_active: v })} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={save} disabled={saving} className="bg-gradient-brand text-primary-foreground">{saving ? "Saving…" : "Save method"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
