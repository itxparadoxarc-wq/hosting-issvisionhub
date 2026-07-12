import { Card } from "@/components/ui/card";
import { MessageCircle, Mail, Phone, Clock, Instagram, Facebook } from "lucide-react";
import { CONTACT, supportWaLink, mailtoLink } from "@/lib/contact";

/**
 * Client-facing support / contact card.
 * Renders WhatsApp, email and phone CTAs backed by the official
 * ISS Vision Hub channels.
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
        Reach ISS Vision Hub in minutes — WhatsApp is fastest.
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

/** Official WhatsApp glyph (Meta brand mark, simplified). */
function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className} fill="currentColor">
      <path d="M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 0 1-.315-.1c-.802-.402-1.504-.817-2.163-1.447-.545-.516-1.146-1.29-1.46-1.963a.426.426 0 0 1-.073-.215c0-.33.99-.945.99-1.49 0-.143-.73-2.09-.832-2.335-.143-.372-.214-.487-.6-.487-.187 0-.36-.043-.53-.043-.302 0-.53.115-.746.315-.688.645-1.032 1.318-1.06 2.264v.114c-.015.99.472 1.977 1.017 2.78 1.23 1.82 2.506 3.41 4.554 4.34.616.287 2.035.83 2.708.83.688 0 2.05-.315 2.335-.945.13-.302.114-.66.114-.973-.014-.4-.02-.487-.343-.6zM24.62 7.32C22.377 5.075 19.42 3.98 16.24 3.98a11.94 11.94 0 0 0-10.31 17.895L4.02 28l6.29-1.647a11.9 11.9 0 0 0 5.92 1.535h.01c6.61 0 12.01-5.4 12.01-12.01 0-3.18-1.24-6.16-3.63-8.558zm-8.38 18.5h-.005a9.95 9.95 0 0 1-5.06-1.386l-.36-.216-3.75.98 1-3.65-.235-.376a9.94 9.94 0 0 1-1.52-5.293c0-5.492 4.472-9.964 9.966-9.964 2.66 0 5.16 1.03 7.04 2.92a9.87 9.87 0 0 1 2.914 7.05c0 5.49-4.47 9.94-9.99 9.94z" />
    </svg>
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
      aria-label="Chat with ISS Vision Hub on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-8px_rgba(37,211,102,0.6)] ring-2 ring-[#25D366]/40 transition-transform hover:scale-105 active:scale-95"
    >
      <WhatsAppGlyph className="h-7 w-7" />
    </a>
  );
}
