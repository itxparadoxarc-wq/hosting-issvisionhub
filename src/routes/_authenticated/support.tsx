import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { LifeBuoy, Plus, MessageSquare } from "lucide-react";
import type { Tables } from "@/integrations/supabase/types";

export const Route = createFileRoute("/_authenticated/support")({
  head: () => ({ meta: [{ title: "Support — ISS VisionHub Portal" }] }),
  component: SupportPage,
});

type Ticket = Tables<"support_tickets">;

function SupportPage() {
  const [rows, setRows] = useState<Ticket[] | null>(null);

  async function load() {
    const { data, error } = await supabase.from("support_tickets").select("*").order("updated_at", { ascending: false });
    if (error) return toast.error(error.message);
    setRows(data ?? []);
  }
  useEffect(() => { load(); }, []);

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-surface p-6 sm:p-8 shadow-elevated">
        <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: "var(--gradient-glow)" }} />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground backdrop-blur">
              <LifeBuoy className="h-3 w-3" /> Support
            </div>
            <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Help <span className="text-gradient-brand">center</span>
            </h1>
            <p className="mt-1.5 text-sm text-muted-foreground">Open a ticket and our team will get back within one business day.</p>
          </div>
          <NewTicketDialog onCreated={load} />
        </div>
      </div>

      <Card className="border-border bg-card shadow-card overflow-hidden">
        {rows === null ? (
          <div className="p-4 space-y-2">{Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-14" />)}</div>
        ) : rows.length === 0 ? (
          <div className="p-12 text-center text-sm text-muted-foreground">
            <MessageSquare className="mx-auto mb-2 h-6 w-6 text-primary" />
            No tickets yet. Open your first ticket to get help.
          </div>
        ) : (
          <ul className="divide-y divide-border">
            {rows.map((t) => (
              <li key={t.id}>
                <Link to="/support/$ticketId" params={{ ticketId: t.id }} className="flex items-center gap-4 p-4 hover:bg-background/40">
                  <div className="flex-1 min-w-0">
                    <div className="font-medium truncate">{t.subject}</div>
                    <div className="mt-0.5 text-xs text-muted-foreground">Updated {new Date(t.updated_at).toLocaleString()}</div>
                  </div>
                  <Badge className={t.priority === "high" ? "bg-destructive/15 text-destructive border-destructive/30" : t.priority === "low" ? "text-muted-foreground" : "bg-warning/15 text-warning border-warning/30"}>{t.priority}</Badge>
                  <Badge className={t.status === "open" ? "bg-success/15 text-success border-success/30" : "text-muted-foreground"}>{t.status}</Badge>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}

function NewTicketDialog({ onCreated }: { onCreated: () => void }) {
  const [open, setOpen] = useState(false);
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [priority, setPriority] = useState("normal");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!subject || !body) return toast.error("Subject and message are required");
    setBusy(true);
    const { data: u } = await supabase.auth.getUser();
    if (!u.user) { setBusy(false); return toast.error("Not signed in"); }
    const { data: ticket, error } = await supabase
      .from("support_tickets")
      .insert({ user_id: u.user.id, subject, priority })
      .select("id")
      .single();
    if (error || !ticket) { setBusy(false); return toast.error(error?.message ?? "Failed"); }
    await supabase.from("support_messages").insert({ ticket_id: ticket.id, author_id: u.user.id, body });
    setBusy(false);
    toast.success("Ticket opened");
    setOpen(false); setSubject(""); setBody(""); setPriority("normal");
    onCreated();
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-gradient-brand text-[oklch(0.14_0.03_250)] font-semibold shadow-glow">
          <Plus className="mr-2 h-4 w-4" /> New ticket
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader><DialogTitle>Open a support ticket</DialogTitle></DialogHeader>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <Label className="text-xs">Subject</Label>
            <Input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Deployment failing on staging" className="mt-1" />
          </div>
          <div>
            <Label className="text-xs">Priority</Label>
            <Select value={priority} onValueChange={setPriority}>
              <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="normal">Normal</SelectItem>
                <SelectItem value="high">High</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-xs">Message</Label>
            <Textarea value={body} onChange={(e) => setBody(e.target.value)} className="mt-1 min-h-[140px]" placeholder="Describe what's happening…" />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={busy} className="bg-gradient-brand text-[oklch(0.14_0.03_250)]">
              {busy ? "Opening…" : "Open ticket"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
