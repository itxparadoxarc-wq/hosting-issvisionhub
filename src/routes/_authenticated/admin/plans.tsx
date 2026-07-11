import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Layers, Plus, Pencil, Trash2 } from "lucide-react";
import type { Tables } from "@/integrations/supabase/types";

export const Route = createFileRoute("/_authenticated/admin/plans")({
  head: () => ({ meta: [{ title: "Plans — Admin — ISS VisionHub" }] }),
  component: PlansPage,
});

type Plan = Tables<"hosting_plans">;

function PlansPage() {
  const [rows, setRows] = useState<Plan[] | null>(null);
  const [editing, setEditing] = useState<Plan | null>(null);
  const [openNew, setOpenNew] = useState(false);

  async function load() {
    const { data, error } = await supabase.from("hosting_plans").select("*").order("sort_order", { ascending: true });
    if (error) return toast.error(error.message);
    setRows(data ?? []);
  }
  useEffect(() => { load(); }, []);

  async function remove(id: string) {
    if (!confirm("Delete this plan?")) return;
    const { error } = await supabase.from("hosting_plans").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Plan deleted");
    load();
  }

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-surface p-6 sm:p-8 shadow-elevated">
        <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: "var(--gradient-glow)" }} />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground backdrop-blur">
              <Layers className="h-3 w-3" /> Hosting plans
            </div>
            <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Plan <span className="text-gradient-brand">catalog</span>
            </h1>
          </div>
          <Button onClick={() => setOpenNew(true)} className="bg-gradient-brand text-[oklch(0.14_0.03_250)] font-semibold shadow-glow">
            <Plus className="mr-2 h-4 w-4" /> New plan
          </Button>
        </div>
      </div>

      {rows === null ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-56 rounded-2xl" />)}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {rows.map((p) => (
            <Card key={p.id} className="border-border bg-card p-5 shadow-card">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold">{p.name}</h3>
                {p.is_active && <span className="text-[10px] font-semibold uppercase tracking-wider text-success">Active</span>}
              </div>
              <div className="mt-2 font-display text-3xl font-semibold">
                ${Number(p.price_monthly).toFixed(0)}<span className="text-sm text-muted-foreground font-sans">/mo</span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{p.description ?? ""}</p>
              <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <Stat label="CPU" value={`${p.cpu_cores} cores`} />
                <Stat label="RAM" value={`${p.ram_mb} MB`} />
                <Stat label="Bandwidth" value={`${p.bandwidth_gb} GB`} />
                <Stat label="Storage" value={`${p.storage_gb} GB`} />
              </div>
              <div className="mt-4 flex gap-2">
                <Button variant="outline" size="sm" className="flex-1" onClick={() => setEditing(p)}>
                  <Pencil className="mr-2 h-3.5 w-3.5" /> Edit
                </Button>
                <Button variant="outline" size="sm" onClick={() => remove(p.id)} className="border-destructive/40 text-destructive">
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {(openNew || editing) && (
        <PlanDialog
          initial={editing ?? undefined}
          onClose={() => { setOpenNew(false); setEditing(null); }}
          onSaved={() => { setOpenNew(false); setEditing(null); load(); }}
        />
      )}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-border bg-background/40 p-2">
      <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="mt-0.5 font-mono">{value}</div>
    </div>
  );
}

function PlanDialog({ initial, onClose, onSaved }: { initial?: Plan; onClose: () => void; onSaved: () => void }) {
  const [name, setName] = useState(initial?.name ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [price, setPrice] = useState(String(initial?.price_monthly ?? 0));
  const [cpu, setCpu] = useState(String(initial?.cpu_cores ?? 1));
  const [ram, setRam] = useState(String(initial?.ram_mb ?? 1024));
  const [bandwidth, setBandwidth] = useState(String(initial?.bandwidth_gb ?? 100));
  const [storage, setStorage] = useState(String(initial?.storage_gb ?? 10));
  const [order, setOrder] = useState(String(initial?.sort_order ?? 0));
  const [active, setActive] = useState(initial?.is_active ?? true);
  const [saving, setSaving] = useState(false);

  async function save() {
    if (!name || !slug) return toast.error("Name and slug are required");
    setSaving(true);
    const payload = {
      name, slug, description: description ?? "",
      price_monthly: Number(price),
      cpu_cores: Number(cpu),
      ram_mb: Number(ram),
      bandwidth_gb: Number(bandwidth),
      storage_gb: Number(storage),
      sort_order: Number(order),
      is_active: active,
    };
    const { error } = initial
      ? await supabase.from("hosting_plans").update(payload).eq("id", initial.id)
      : await supabase.from("hosting_plans").insert(payload);
    setSaving(false);
    if (error) return toast.error(error.message);
    toast.success(initial ? "Plan updated" : "Plan created");
    onSaved();
  }

  return (
    <Dialog open onOpenChange={(o) => { if (!o) onClose(); }}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader><DialogTitle>{initial ? "Edit plan" : "New plan"}</DialogTitle></DialogHeader>
        <div className="grid grid-cols-2 gap-3">
          <F label="Name"><Input value={name} onChange={(e) => setName(e.target.value)} /></F>
          <F label="Slug"><Input value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="starter" /></F>
          <div className="col-span-2">
            <Label className="text-xs">Description</Label>
            <Textarea className="mt-1" value={description ?? ""} onChange={(e) => setDescription(e.target.value)} />
          </div>
          <F label="Price / mo (USD)"><Input type="number" value={price} onChange={(e) => setPrice(e.target.value)} /></F>
          <F label="Sort order"><Input type="number" value={order} onChange={(e) => setOrder(e.target.value)} /></F>
          <F label="CPU cores"><Input type="number" value={cpu} onChange={(e) => setCpu(e.target.value)} /></F>
          <F label="RAM (MB)"><Input type="number" value={ram} onChange={(e) => setRam(e.target.value)} /></F>
          <F label="Bandwidth (GB)"><Input type="number" value={bandwidth} onChange={(e) => setBandwidth(e.target.value)} /></F>
          <F label="Storage (GB)"><Input type="number" value={storage} onChange={(e) => setStorage(e.target.value)} /></F>
          <div className="col-span-2 flex items-center justify-between rounded-lg border border-border p-3">
            <div>
              <div className="text-sm font-medium">Active</div>
              <div className="text-xs text-muted-foreground">Show this plan to clients on the billing page.</div>
            </div>
            <Switch checked={active} onCheckedChange={setActive} />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={save} disabled={saving} className="bg-gradient-brand text-[oklch(0.14_0.03_250)]">
            {saving ? "Saving…" : "Save plan"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function F({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <Label className="text-xs">{label}</Label>
      <div className="mt-1">{children}</div>
    </div>
  );
}
