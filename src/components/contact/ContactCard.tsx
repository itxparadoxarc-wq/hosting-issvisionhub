import { Card } from "@/components/ui/card";
import { WhatsAppIcon } from "@/components/brand/PaymentBrandIcons";
import { Mail, Phone, Clock, Instagram, Facebook, ArrowUpRight, Headset } from "lucide-react";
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
    <Card className="border-border bg-card p-5 sm:p-6 shadow-card">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <Headset className="h-4 w-4 text-primary" aria-hidden="true" />
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            {title}
          </h3>
        </div>
        <span className="text-xs text-muted-foreground">Avg response {CONTACT.responseTime}</span>
      </div>
      <p className="mt-2 text-sm text-muted-foreground">
        Reach the ISS VisionHub team in minutes — WhatsApp is fastest for billing and domain help.
      </p>

      <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center justify-between gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-sm font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="inline-flex items-center gap-2">
            <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#25D366]" aria-hidden="true" />
            <span>WhatsApp</span>
          </span>
          <span className="truncate font-mono text-xs opacity-90">{CONTACT.whatsappNumber}</span>
        </a>
        <a
          href={mailHref}
          className="inline-flex min-h-11 items-center justify-between gap-2 rounded-xl border border-border bg-background/50 px-4 py-2.5 text-sm font-medium transition-colors hover:border-primary/40 hover:bg-background/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="inline-flex items-center gap-2 shrink-0">
            <Mail className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>Email</span>
          </span>
          <span className="truncate font-mono text-xs text-muted-foreground">{CONTACT.email}</span>
        </a>
        <a
          href={`tel:${CONTACT.phone}`}
          className="inline-flex min-h-11 items-center justify-between gap-2 rounded-xl border border-border bg-background/50 px-4 py-2.5 text-sm font-medium transition-colors hover:border-primary/40 hover:bg-background/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="inline-flex items-center gap-2 shrink-0">
            <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>Call</span>
          </span>
          <span className="truncate font-mono text-xs text-muted-foreground">{CONTACT.phone}</span>
        </a>
      </div>

      {!compact && (
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-4 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            {CONTACT.hours}
          </span>
          <div className="flex flex-wrap items-center gap-4 sm:ml-auto">
            <a
              href={CONTACT.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
            >
              issvisionhub.online <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
            <a
              href={CONTACT.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
            >
              <Instagram className="h-3.5 w-3.5" aria-hidden="true" /> Instagram
            </a>
            <a
              href={CONTACT.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
            >
              <Facebook className="h-3.5 w-3.5" aria-hidden="true" /> Facebook
            </a>
          </div>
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
      aria-label="Chat with ISS VisionHub on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-[max(1.25rem,env(safe-area-inset-right))] z-40 inline-flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_-6px_rgba(37,211,102,0.55)] ring-2 ring-[#25D366]/45 transition-transform duration-150 hover:scale-105 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <WhatsAppIcon className="h-6.5 w-6.5" />
    </a>
  );
}
