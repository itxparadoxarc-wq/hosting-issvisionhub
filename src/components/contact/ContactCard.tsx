import { Card } from "@/components/ui/card";
import { MessageCircle, Mail, Phone, Clock, Instagram, Facebook } from "lucide-react";
import { CONTACT, supportWaLink, mailtoLink } from "@/lib/contact";

/**
 * Client-facing support / contact card.
 * Renders WhatsApp, email and phone CTAs backed by the official
 * ISS VisionHub channels.
 */
export function ContactCard({
  title = "Talk to your account team",
  subject = "Hosting support",
  prefill,
  compact = false,
}: {
  title?: string;
  subject?: string;
  prefill?: string;
  compact?: boolean;
}) {
  const waHref = supportWaLink(prefill);
  const mailHref = mailtoLink(subject, prefill);

  return (
    <Card className="border-border bg-card p-5 shadow-card">
      <div className="flex items-center gap-2">
        <MessageCircle className="h-4 w-4 text-primary" />
        <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          {title}
        </h3>
      </div>
      <p className="mt-2 text-sm text-muted-foreground">
        Reach ISS VisionHub in minutes — WhatsApp is fastest.
      </p>

      <div className="mt-4 grid gap-2">
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-between gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-sm font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/20"
        >
          <span className="inline-flex items-center gap-2">
            <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
          </span>
          <span className="font-mono text-xs opacity-80">{CONTACT.whatsappNumber}</span>
        </a>
        <a
          href={mailHref}
          className="inline-flex items-center justify-between gap-2 rounded-xl border border-border bg-background/40 px-4 py-2.5 text-sm font-medium hover:border-primary/40"
        >
          <span className="inline-flex items-center gap-2"><Mail className="h-4 w-4 text-primary" /> Email us</span>
          <span className="font-mono text-xs text-muted-foreground">{CONTACT.email}</span>
        </a>
        <a
          href={`tel:${CONTACT.phone}`}
          className="inline-flex items-center justify-between gap-2 rounded-xl border border-border bg-background/40 px-4 py-2.5 text-sm font-medium hover:border-primary/40"
        >
          <span className="inline-flex items-center gap-2"><Phone className="h-4 w-4 text-primary" /> Call us</span>
          <span className="font-mono text-xs text-muted-foreground">{CONTACT.phone}</span>
        </a>
      </div>

      {!compact && (
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {CONTACT.hours}</span>
          <span>·</span>
          <span>Avg response {CONTACT.responseTime}</span>
          <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="ml-auto inline-flex items-center gap-1 hover:text-foreground">
            <Instagram className="h-3 w-3" /> Instagram
          </a>
          <a href={CONTACT.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-foreground">
            <Facebook className="h-3 w-3" /> Facebook
          </a>
        </div>
      )}
    </Card>
  );
}

/**
 * Floating WhatsApp launcher — appears on landing + client portal.
 */
export function WhatsAppFab({ prefill }: { prefill?: string }) {
  return (
    <a
      href={supportWaLink(prefill)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with ISS VisionHub on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-[0_10px_30px_-8px_rgba(16,185,129,0.6)] ring-2 ring-emerald-400/40 transition-transform hover:scale-105 active:scale-95"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}
