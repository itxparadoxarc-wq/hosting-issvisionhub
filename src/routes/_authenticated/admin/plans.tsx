import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Package, Plus, Pencil, Trash2, Star, Save } from "lucide-react";
import { PageHero } from "@/components/dashboard/PageHero";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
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
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import type { Tables } from "@/integrations/supabase/types";

type Plan = Tables<"hosting_plans">;

export const Route = createFileRoute("/_authenticated/admin/plans")({
  head: () => ({ meta: [{ title: "Plans — Admin — ISS VisionHub" }] }),
  component: PlansAdmin,
});

type FormState = {
  slug: string;
  name: string;
  tagline: string;
  price_label: string;
  price_monthly: string;
  currency: string;
  cadence: string;
  features: string;
  highlight: boolean;
  is_active: boolean;
  sort_order: string;
};

const emptyForm: FormState = {
  slug: "",
  name: "",
  tagline: "",
  price_label: "",
  price_monthly: "0",
  currency: "PKR",
  cadence: "/month",
  features: "",
  highlight: false,
  is_active: true,
  sort_order: "0",
};

function PlansAdmin() {
  const [rows, setRows] = useState<Plan[] | null>(null);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Plan | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Plan | null>(null);

  async function load() {
    const { data, error } = await supabase.from("hosting_plans").select("*").order("sort_order");
    if (error) toast.error(error.message);
    setRows(data ?? []);
  }

  useEffect(() => {
    load();
  }, []);

  function openNew() {
    setEditing(null);
    setForm({ ...emptyForm, sort_order: String((rows?.length ?? 0) + 1) });
    setOpen(true);
  }

  function openEdit(p: Plan) {
    setEditing(p);
    const feats = Array.isArray(p.features) ? (p.features as string[]) : [];
    setForm({
      slug: p.slug,
      name: p.name,
      tagline: (p as { tagline?: string | null }).tagline ?? "",
      price_label: (p as { price_label?: string | null }).price_label ?? "",
      price_monthly: String(p.price_monthly ?? 0),
      currency: p.currency ?? "PKR",
      cadence: (p as { cadence?: string | null }).cadence ?? "/month",
      features: feats.join("\n"),
      highlight: !!(p as { highlight?: boolean | null }).highlight,
      is_active: !!p.is_active,
      sort_order: String(p.sort_order ?? 0),
    });
    setOpen(true);
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!form.slug.trim() || !form.name.trim()) {
      return toast.error("Slug and name are required");
    }
    setSaving(true);
    try {
      const payload = {
        slug: form.slug.trim().toLowerCase(),
        name: form.name.trim(),
        tagline: form.tagline.trim() || null,
        description: form.tagline.trim() || null,
        price_label: form.price_label.trim() || null,
        price_monthly: Number(form.price_monthly) || 0,
        currency: form.currency.trim().toUpperCase() || "PKR",
        cadence: form.cadence.trim(),
        features: form.features
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
        highlight: form.highlight,
        is_active: form.is_active,
        sort_order: Number(form.sort_order) || 0,
      };
      if (editing) {
        const { error } = await supabase.from("hosting_plans").update(payload).eq("id", editing.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("hosting_plans").insert(payload);
        if (error) throw error;
      }
      toast.success(editing ? "Plan updated" : "Plan created");
      setOpen(false);
      load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  }

  async function confirmRemove() {
    if (!deleteTarget) return;
    const { error } = await supabase.from("hosting_plans").delete().eq("id", deleteTarget.id);
    if (error) return toast.error(error.message);
    toast.success("Plan removed");
    setDeleteTarget(null);
    load();
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHero
        eyebrow="Plans"
        icon={Package}
        title="Hosting"
        accent="plans"
        description="Manage the plans shown on the landing page, checkout, and invoice generator."
        actions={
          <Button
            onClick={openNew}
            className="bg-gradient-brand font-semibold text-primary-foreground shadow-glow"
          >
            <Plus className="h-4 w-4" aria-hidden="true" /> New plan
          </Button>
        }
      />

      {rows === null ? (
        <div className="grid gap-4 md:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-56" />
          ))}
        </div>
      ) : rows.length === 0 ? (
        <Card className="border-border bg-card p-12 text-center text-sm text-muted-foreground">
          No plans yet — create your first plan.
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {rows.map((p) => {
            const feats = Array.isArray(p.features) ? (p.features as string[]) : [];
            const priceLabel =
              (p as { price_label?: string | null }).price_label ??
              (p.price_monthly > 0
                ? `${p.currency} ${Number(p.price_monthly).toLocaleString()}`
                : "Custom");
            const tagline = (p as { tagline?: string | null }).tagline ?? p.description ?? "";
            const highlight = !!(p as { highlight?: boolean | null }).highlight;
            return (
              <Card
                key={p.id}
                className={`relative flex flex-col border-border bg-card p-5 shadow-card ${
                  highlight ? "ring-1 ring-primary/50" : ""
                }`}
              >
                {highlight && (
                  <Badge className="absolute -top-2.5 right-4 border-0 bg-gradient-brand text-primary-foreground">
                    <Star className="mr-1 h-3 w-3" aria-hidden="true" /> Featured
                  </Badge>
                )}
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-display text-xl font-semibold">{p.name}</div>
                    <div className="font-mono text-[11px] text-muted-foreground">/{p.slug}</div>
                  </div>
                  {!p.is_active && (
                    <Badge variant="outline" className="text-muted-foreground">
                      Hidden
                    </Badge>
                  )}
                </div>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="font-display text-2xl font-semibold tabular-nums">
                    {priceLabel}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {(p as { cadence?: string | null }).cadence ?? ""}
                  </span>
                </div>
                {tagline && <p className="mt-2 text-xs text-muted-foreground">{tagline}</p>}
                {feats.length > 0 && (
                  <ul className="mt-3 flex-1 space-y-1 text-xs text-muted-foreground">
                    {feats.slice(0, 5).map((f, i) => (
                      <li key={i}>• {f}</li>
                    ))}
                  </ul>
                )}
                <div className="mt-4 flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1"
                    onClick={() => openEdit(p)}
                  >
                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" /> Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    aria-label={`Delete plan ${p.name}`}
                    className="text-destructive hover:text-destructive"
                    onClick={() => setDeleteTarget(p)}
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit plan" : "New plan"}</DialogTitle>
            <DialogDescription>
              Shown on the landing page and used when issuing invoices.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={save} className="space-y-3.5">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="pl-slug">Slug</Label>
                <Input
                  id="pl-slug"
                  className="mt-1 h-10 bg-background/60 font-mono"
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: e.target.value })}
                  placeholder="starter"
                />
              </div>
              <div>
                <Label htmlFor="pl-name">Name</Label>
                <Input
                  id="pl-name"
                  className="mt-1 h-10 bg-background/60"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Starter"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="pl-tagline">Tagline</Label>
              <Input
                id="pl-tagline"
                className="mt-1 h-10 bg-background/60"
                value={form.tagline}
                onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                placeholder="For a single-site presence."
              />
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <Label htmlFor="pl-pricelabel">Price label</Label>
                <Input
                  id="pl-pricelabel"
                  className="mt-1 h-10 bg-background/60"
                  value={form.price_label}
                  onChange={(e) => setForm({ ...form, price_label: e.target.value })}
                  placeholder="PKR 4,999"
                />
              </div>
              <div>
                <Label htmlFor="pl-amount">Amount</Label>
                <Input
                  id="pl-amount"
                  type="number"
                  className="mt-1 h-10 bg-background/60 tabular-nums"
                  value={form.price_monthly}
                  onChange={(e) => setForm({ ...form, price_monthly: e.target.value })}
                  placeholder="4999"
                />
              </div>
              <div>
                <Label htmlFor="pl-currency">Currency</Label>
                <Input
                  id="pl-currency"
                  className="mt-1 h-10 bg-background/60 font-mono"
                  value={form.currency}
                  maxLength={3}
                  onChange={(e) => setForm({ ...form, currency: e.target.value.toUpperCase() })}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="pl-cadence">Cadence</Label>
                <Input
                  id="pl-cadence"
                  className="mt-1 h-10 bg-background/60"
                  value={form.cadence}
                  onChange={(e) => setForm({ ...form, cadence: e.target.value })}
                  placeholder="/month"
                />
              </div>
              <div>
                <Label htmlFor="pl-sort">Sort order</Label>
                <Input
                  id="pl-sort"
                  type="number"
                  className="mt-1 h-10 bg-background/60 tabular-nums"
                  value={form.sort_order}
                  onChange={(e) => setForm({ ...form, sort_order: e.target.value })}
                />
              </div>
            </div>
            <div>
              <Label htmlFor="pl-features">Features (one per line)</Label>
              <Textarea
                id="pl-features"
                rows={4}
                className="mt-1 bg-background/60"
                value={form.features}
                onChange={(e) => setForm({ ...form, features: e.target.value })}
                placeholder={"1 website hosted\nAutomatic SSL\nCustom domain"}
              />
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border bg-background/40 p-3">
              <label htmlFor="pl-featured" className="cursor-pointer">
                <div className="text-sm font-medium">Featured</div>
                <div className="text-xs text-muted-foreground">
                  Highlight this plan on the landing page.
                </div>
              </label>
              <Switch
                id="pl-featured"
                checked={form.highlight}
                onCheckedChange={(v) => setForm({ ...form, highlight: v })}
              />
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border bg-background/40 p-3">
              <label htmlFor="pl-active" className="cursor-pointer">
                <div className="text-sm font-medium">Active</div>
                <div className="text-xs text-muted-foreground">
                  Only active plans are visible to clients.
                </div>
              </label>
              <Switch
                id="pl-active"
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
                <Save className="h-4 w-4" aria-hidden="true" />
                {saving ? "Saving…" : editing ? "Save changes" : "Create plan"}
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
            <AlertDialogTitle>Delete plan "{deleteTarget?.name}"?</AlertDialogTitle>
            <AlertDialogDescription>
              This removes the plan from the catalog permanently and cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <Button variant="destructive" onClick={confirmRemove}>
              Delete plan
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
