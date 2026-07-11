import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Bell, Check, CheckCheck, CircleDot, Rocket, ShieldCheck, CreditCard, AlertTriangle, Info, ExternalLink,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import type { Tables } from "@/integrations/supabase/types";

type Notification = Tables<"notifications">;

export const Route = createFileRoute("/_authenticated/notifications")({
  head: () => ({ meta: [{ title: "Notifications — ISS VisionHub Portal" }] }),
  component: NotificationsPage,
});

function NotificationsPage() {
  const [items, setItems] = useState<Notification[] | null>(null);
  const [filter, setFilter] = useState<"all" | "unread">("all");

  async function load() {
    const { data, error } = await supabase.from("notifications")
      .select("*").order("created_at", { ascending: false }).limit(100);
    if (error) return toast.error(error.message);
    setItems(data ?? []);
  }

  useEffect(() => { load(); }, []);

  async function markAll() {
    if (!items) return;
    const ids = items.filter(i => !i.read).map(i => i.id);
    if (!ids.length) return;
    const { error } = await supabase.from("notifications").update({ read: true }).in("id", ids);
    if (error) return toast.error(error.message);
    toast.success("All notifications marked as read");
    load();
  }

  async function markOne(id: string) {
    const { error } = await supabase.from("notifications").update({ read: true }).eq("id", id);
    if (error) return toast.error(error.message);
    load();
  }

  const shown = items?.filter(i => filter === "all" ? true : !i.read) ?? null;
  const unread = items?.filter(i => !i.read).length ?? 0;

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-surface p-6 sm:p-8 shadow-elevated">
        <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: "var(--gradient-glow)" }} />
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground backdrop-blur">
              <Bell className="h-3 w-3" /> Notifications
            </div>
            <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Activity <span className="text-gradient-brand">inbox</span>
            </h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              {unread > 0 ? `${unread} unread notification${unread === 1 ? "" : "s"}` : "You're all caught up."}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Tabs value={filter} onValueChange={(v) => setFilter(v as typeof filter)}>
              <TabsList className="bg-card/60 border border-border">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="unread">Unread</TabsTrigger>
              </TabsList>
            </Tabs>
            <Button variant="outline" onClick={markAll} disabled={unread === 0}>
              <CheckCheck className="mr-2 h-4 w-4" /> Mark all read
            </Button>
          </div>
        </div>
      </div>

      <Card className="border-border bg-card shadow-card">
        {shown === null ? (
          <div className="p-4 space-y-2">{Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-16" />)}</div>
        ) : shown.length === 0 ? (
          <div className="p-12 text-center text-sm text-muted-foreground">
            <Bell className="mx-auto mb-2 h-6 w-6 text-primary" />
            {filter === "unread" ? "No unread notifications." : "No notifications yet."}
          </div>
        ) : (
          <ul className="divide-y divide-border">
            {shown.map((n) => (
              <li key={n.id} className={`flex items-start gap-4 p-4 transition-colors hover:bg-background/40 ${!n.read ? "bg-primary/[0.03]" : ""}`}>
                <TypeIcon type={n.type} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">{n.title}</span>
                    {!n.read && <CircleDot className="h-3 w-3 text-primary fill-primary" />}
                  </div>
                  {n.body && <div className="mt-0.5 text-sm text-muted-foreground">{n.body}</div>}
                  <div className="mt-1 text-xs text-muted-foreground">
                    {new Date(n.created_at).toLocaleString()}
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  {n.link && (
                    <a href={n.link} className="text-muted-foreground hover:text-primary p-2">
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                  {!n.read && (
                    <Button variant="ghost" size="icon" onClick={() => markOne(n.id)} title="Mark as read">
                      <Check className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}

function TypeIcon({ type }: { type: string }) {
  const map: Record<string, { icon: React.ComponentType<{ className?: string }>; tone: string }> = {
    deployment: { icon: Rocket, tone: "text-primary" },
    ssl: { icon: ShieldCheck, tone: "text-success" },
    billing: { icon: CreditCard, tone: "text-warning" },
    alert: { icon: AlertTriangle, tone: "text-destructive" },
    info: { icon: Info, tone: "text-primary" },
  };
  const { icon: Icon, tone } = map[type] ?? map.info;
  return (
    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-brand-soft ring-1 ring-inset ring-white/10">
      <Icon className={`h-4 w-4 ${tone}`} />
    </div>
  );
}
