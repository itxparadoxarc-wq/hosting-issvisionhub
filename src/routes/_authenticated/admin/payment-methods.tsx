import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Landmark, Plus, Trash2, Eye, EyeOff, Wallet } from "lucide-react";
import { PageHero } from "@/components/dashboard/PageHero";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import type { Tables } from "@/integrations/supabase/types";

type Method = Tables<"payment_methods">;

export const Route = createFileRoute("/_authenticated/admin/payment-methods")({
  head: () => ({ meta: [{ title: "Payment methods — Admin" }] }),
  component: PaymentMethodsAdmin,
});

const METHOD_TYPES = [
  { value: "nayapay", label: "NayaPay" },
  { value: "sadapay", label: "SadaPay" },
  { value: "standard-chartered", label: "Standard Chartered" },
  { value: "bank", label: "Bank transfer" },
  { value: "jazzcash", label: "JazzCash" },
  { value: "wise", label: "Wise" },
  { value: "paypal", label: "PayPal" },
  { value: "crypto", label: "Crypto" },
  { value: "other", label: "Other" },
];

function PaymentMethodsAdmin() {
  const [rows, setRows] = useState<Method[] | null>(null);
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Method | null>(null);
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
  useEffect(() => {
    void load();
  }, []);

  async function save(e: React.FormEvent) {
    e.preventDefault();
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
    setForm({
      label: "",
      method_type: "bank",
      details: "",
      instructions: "",
      is_active: true,
      sort_order: 0,
    });
    void load();
  }

  async function toggleActive(m: Method) {
    const { error } = await supabase
      .from("payment_methods")
      .update({ is_active: !m.is_active })
      .eq("id", m.id);
    if (error) return toast.error(error.message);
    void load();
  }

  async function confirmRemove() {
    if (!deleteTarget) return;
    const { error } = await supabase.from("payment_methods").delete().eq("id", deleteTarget.id);
    if (error) return toast.error(error.message);
    toast.success("Payment method deleted");
    setDeleteTarget(null);
    void load();
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHero
        eyebrow="Payment methods"
        icon={Wallet}
        title="How clients"
        accent="pay you"
        description="Add NayaPay, SadaPay, Standard Chartered, bank, JazzCash, or Wise accounts. Active methods appear on every client's billing page."
        actions={
          <Button
            onClick={() => setOpen(true)}
            className="bg-gradient-brand font-semibold text-primary-foreground shadow-glow"
          >
            <Plus className="h-4 w-4" aria-hidden="true" /> Add method
          </Button>
        }
      />

      <div className="grid gap-4 md:grid-cols-2">
        {rows === null ? (
          Array.from({ length: 2 }).map((_, i) => <Skeleton key={i} className="h-40" />)
        ) : rows.length === 0 ? (
          <Card className="col-span-full border-border bg-card p-12 text-center">
            <Landmark className="mx-auto mb-3 h-8 w-8 text-primary" aria-hidden="true" />
            <div className="font-display text-lg font-semibold">No payment methods yet</div>
            <p className="mt-1 text-sm text-muted-foreground">
              Add your first channel so clients know where to send monthly payments.
            </p>
          </Card>
        ) : (
          rows.map((m) => (
            <Card key={m.id} className="border-border bg-card p-5 shadow-card">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {m.method_type}
                  </div>
                  <div className="mt-1 truncate font-display text-lg font-semibold">{m.label}</div>
                </div>
                <div className="flex items-center gap-2">
                  <Switch
                    aria-label={`Toggle visibility for ${m.label}`}
                    checked={m.is_active}
                    onCheckedChange={() => toggleActive(m)}
                  />
                  <Button
                    size="icon"
                    variant="ghost"
                    aria-label={`Delete ${m.label}`}
                    onClick={() => setDeleteTarget(m)}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" aria-hidden="true" />
                  </Button>
                </div>
              </div>
              <pre className="mt-3 whitespace-pre-wrap rounded-lg border border-border bg-background/60 p-3 font-mono text-xs">
                {m.details}
              </pre>
              {m.instructions && (
                <p className="mt-2 text-xs text-muted-foreground">{m.instructions}</p>
              )}
              <div className="mt-3 flex items-center gap-1.5 text-[11px] text-muted-foreground">
                {m.is_active ? (
                  <>
                    <Eye className="h-3.5 w-3.5 text-success" aria-hidden="true" /> Visible to
                    clients
                  </>
                ) : (
                  <>
                    <EyeOff className="h-3.5 w-3.5" aria-hidden="true" /> Hidden
                  </>
                )}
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
          <form onSubmit={save} className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="pm-add-label">Label</Label>
              <Input
                id="pm-add-label"
                className="h-11 bg-background/60"
                placeholder="e.g. HBL Bank Account"
                value={form.label}
                onChange={(e) => setForm({ ...form, label: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="pm-add-type">Type</Label>
              <Select
                value={form.method_type}
                onValueChange={(v) => setForm({ ...form, method_type: v })}
              >
                <SelectTrigger id="pm-add-type" className="h-11 bg-background/60">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {METHOD_TYPES.map((t) => (
                    <SelectItem key={t.value} value={t.value}>
                      {t.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="pm-add-details">Account details</Label>
              <Textarea
                id="pm-add-details"
                className="bg-background/60 font-mono text-xs"
                rows={4}
                placeholder={
                  "Account title: ISS VisionHub\nAccount #: 1234-5678-9012\nIBAN: PK00 HABB 0000..."
                }
                value={form.details}
                onChange={(e) => setForm({ ...form, details: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="pm-add-inst">Instructions (optional)</Label>
              <Textarea
                id="pm-add-inst"
                className="bg-background/60"
                rows={2}
                placeholder="Send screenshot of receipt to WhatsApp +92 371 9069998"
                value={form.instructions}
                onChange={(e) => setForm({ ...form, instructions: e.target.value })}
              />
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border p-3">
              <label htmlFor="pm-add-active" className="cursor-pointer">
                <div className="text-sm font-medium">Active</div>
                <p className="text-xs text-muted-foreground">Show to clients on billing page</p>
              </label>
              <Switch
                id="pm-add-active"
                checked={form.is_active}
                onCheckedChange={(v) => setForm({ ...form, is_active: v })}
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
                {saving ? "Saving…" : "Save method"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(o) => {
          if (!o) setDeleteTarget(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete "{deleteTarget?.label}"?</AlertDialogTitle>
            <AlertDialogDescription>
              Clients will no longer see this payment method on their billing page.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <Button variant="destructive" onClick={confirmRemove}>
              Delete method
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
