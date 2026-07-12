/**
 * ISS Vision Hub official contact channels.
 * Sourced from https://issvisionhub.online/contact.
 */
export const CONTACT = {
  whatsappNumber: "+923719069998",
  whatsappDigits: "923719069998",
  phone: "+923719069998",
  email: "issvisionhub@gmail.com",
  website: "https://issvisionhub.online",
  instagram: "https://www.instagram.com/iss.visionhub",
  facebook: "https://www.facebook.com/share/1DeHr9J5F1/",
  hours: "Mon — Sat, 9 AM — 9 PM (PKT)",
  responseTime: "Under 5 minutes",
} as const;

/** Normalize any WhatsApp phone entry to the pure digits `wa.me` expects. */
export function waDigits(raw?: string | null): string | null {
  if (!raw) return null;
  const d = raw.replace(/\D/g, "");
  return d.length >= 8 ? d : null;
}

/** Build a wa.me deep link with an optional pre-filled message. */
export function waLink(raw: string | null | undefined, message?: string): string | null {
  const d = waDigits(raw);
  if (!d) return null;
  const base = `https://wa.me/${d}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Default WhatsApp link to ISS Vision Hub support. */
export function supportWaLink(message?: string): string {
  return waLink(CONTACT.whatsappDigits, message ?? "Hi ISS Vision Hub! I need help with my hosting.")!;
}

export function mailtoLink(subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const q = params.toString();
  return `mailto:${CONTACT.email}${q ? `?${q}` : ""}`;
}
