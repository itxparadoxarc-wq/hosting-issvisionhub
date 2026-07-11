import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Megaphone, Send } from "lucide-react";
import { broadcastNotification } from "@/lib/admin.functions";
import type { Tables } from "@/integrations/supabase/types";

export const Route = createFileRoute("/_authenticated/admin/broadcasts")({
  head: () => ({ meta: [{ title: "Broadcasts — Admin — ISS VisionHub" }] }),
  component: BroadcastsPage,
});

type Broadcast = Tables<"broadcasts">;

function BroadcastsPage() {
  const send = useServerFn(broadcastNotification);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [sending, setSending] = useState(false);
  const [rows, setRows] = useState<Broadcast[] | null>(null);

  async function load() {
    const { data, error } = await supabase.from("broadcasts").select("*").order("created_at", { ascending: false });
    if (error) return toast.error(error.message);
    setRows(data ?? []);
  }
  useEffect(() => { load(); }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!title || !body) return toast.error("Title and body are required");
    setSending(true);
    try {
      const res = await send({ data: { title, body } });
      toast.success(`Broadcast delivered to ${res.delivered} users`);
      setTitle(""); setBody(""); load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-surface p-6 sm:p-8 shadow-elevated">
        <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: "var(--gradient-glow)" }} />
        <div className="relative">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground backdrop-blur">
            <Megaphone className="h-3 w-3" /> Broadcasts
          </div>
          <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Send an <span className="text-gradient-brand">announcement</span>
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">Fan out a notification to every user in the portal.</p>
        </div>
      </div>

      <Card className="border-border bg-card p-6 shadow-card">
        <form onSubmit={submit} className="space-y-4">
          <div>
            <Label className="text-xs font-medium">Title</Label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Scheduled maintenance window" className="mt-1" />
          </div>
          <div>
            <Label className="text-xs font-medium">Body</Label>
            <Textarea value={body} onChange={(e) => setBody(e.target.value)} placeholder="Details, timing, expected impact…" className="mt-1 min-h-[120px]" />
          </div>
          <div className="flex justify-end">
            <Button type="submit" disabled={sending} className="bg-gradient-brand text-[oklch(0.14_0.03_250)] font-semibold shadow-glow">
              <Send className="mr-2 h-4 w-4" /> {sending ? "Sending…" : "Broadcast"}
            </Button>
          </div>
        </form>
      </Card>

      <div>
        <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">Sent broadcasts</h2>
        <Card className="border-border bg-card shadow-card">
          {rows === null ? (
            <div className="p-4 space-y-2">{Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-16" />)}</div>
          ) : rows.length === 0 ? (
            <div className="p-8 text-center text-sm text-muted-foreground">No broadcasts sent yet.</div>
          ) : (
            <ul className="divide-y divide-border">
              {rows.map((b) => (
                <li key={b.id} className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="font-medium text-sm">{b.title}</div>
                    <div className="text-xs text-muted-foreground">{new Date(b.created_at).toLocaleString()}</div>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground whitespace-pre-wrap">{b.body}</p>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}
