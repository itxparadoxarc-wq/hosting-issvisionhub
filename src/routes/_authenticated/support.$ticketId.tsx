import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { ArrowLeft, Send, CheckCircle2 } from "lucide-react";
import type { Tables } from "@/integrations/supabase/types";

export const Route = createFileRoute("/_authenticated/support/$ticketId")({
  head: () => ({ meta: [{ title: "Ticket — ISS VisionHub Portal" }] }),
  component: TicketDetail,
});

type Ticket = Tables<"support_tickets">;
type Msg = Tables<"support_messages">;

function TicketDetail() {
  const { ticketId } = Route.useParams();
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [messages, setMessages] = useState<Msg[] | null>(null);
  const [reply, setReply] = useState("");
  const [busy, setBusy] = useState(false);
  const [me, setMe] = useState<string | null>(null);

  async function load() {
    const [{ data: t }, { data: m }, { data: u }] = await Promise.all([
      supabase.from("support_tickets").select("*").eq("id", ticketId).maybeSingle(),
      supabase.from("support_messages").select("*").eq("ticket_id", ticketId).order("created_at", { ascending: true }),
      supabase.auth.getUser(),
    ]);
    setTicket(t ?? null); setMessages(m ?? []); setMe(u.user?.id ?? null);
  }
  useEffect(() => { load(); }, [ticketId]);

  async function send() {
    if (!reply.trim() || !me) return;
    setBusy(true);
    const { error } = await supabase.from("support_messages").insert({ ticket_id: ticketId, author_id: me, body: reply });
    if (error) { setBusy(false); return toast.error(error.message); }
    await supabase.from("support_tickets").update({ updated_at: new Date().toISOString() }).eq("id", ticketId);
    setReply(""); setBusy(false); load();
  }

  async function close() {
    const { error } = await supabase.from("support_tickets").update({ status: "closed" }).eq("id", ticketId);
    if (error) return toast.error(error.message);
    toast.success("Ticket closed"); load();
  }

  return (
    <div className="space-y-6">
      <Link to="/support" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Back to tickets
      </Link>

      {ticket === null ? <Skeleton className="h-24 rounded-3xl" /> : (
        <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-surface p-6 shadow-elevated">
          <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: "var(--gradient-glow)" }} />
          <div className="relative flex items-start justify-between gap-4">
            <div>
              <h1 className="font-display text-2xl font-semibold tracking-tight">{ticket.subject}</h1>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                <Badge className={ticket.status === "open" ? "bg-success/15 text-success border-success/30" : ""}>{ticket.status}</Badge>
                <Badge variant="outline">{ticket.priority}</Badge>
                <span>Opened {new Date(ticket.created_at).toLocaleString()}</span>
              </div>
            </div>
            {ticket.status !== "closed" && (
              <Button variant="outline" onClick={close}><CheckCircle2 className="mr-2 h-4 w-4" /> Close ticket</Button>
            )}
          </div>
        </div>
      )}

      <Card className="border-border bg-card shadow-card">
        {messages === null ? (
          <div className="p-4 space-y-2">{Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-16" />)}</div>
        ) : (
          <ul className="divide-y divide-border">
            {messages.map((m) => {
              const mine = m.author_id === me;
              return (
                <li key={m.id} className={`p-4 ${mine ? "bg-primary/[0.03]" : ""}`}>
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {mine ? "You" : "Support"} · {new Date(m.created_at).toLocaleString()}
                  </div>
                  <div className="mt-1 whitespace-pre-wrap text-sm">{m.body}</div>
                </li>
              );
            })}
          </ul>
        )}
      </Card>

      {ticket?.status !== "closed" && (
        <Card className="border-border bg-card p-4 shadow-card space-y-3">
          <Textarea value={reply} onChange={(e) => setReply(e.target.value)} placeholder="Write a reply…" className="min-h-[120px]" />
          <div className="flex justify-end">
            <Button onClick={send} disabled={busy || !reply.trim()} className="bg-gradient-brand text-[oklch(0.14_0.03_250)] font-semibold shadow-glow">
              <Send className="mr-2 h-4 w-4" /> {busy ? "Sending…" : "Send"}
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}
