// Server-only email + notification helpers for billing lifecycle events.
// Sends branded emails via ISS VisionHub mail infrastructure to clients and admins.

type SupabaseLike = {
  from: (t: string) => {
    select: (c: string) => {
      eq: (
        col: string,
        val: string,
      ) => {
        maybeSingle?: () => PromiseLike<{ data: unknown; error: unknown }>;
      } & PromiseLike<{ data: unknown; error: unknown }>;
    };
    insert: (rows: unknown) => PromiseLike<{ error: unknown }>;
  };
};

const LOGO_URL = "https://hosting.issvisionhub.online/logo.png";
const BRAND_HEAD = `<tr><td align="center" style="padding-bottom:20px;"><table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="padding-right:12px;vertical-align:middle;"><img src="${LOGO_URL}" alt="ISS VisionHub" width="44" height="44" style="display:block;border-radius:10px;" /></td><td style="vertical-align:middle;text-align:left;"><div style="font-family:'Space Grotesk',Segoe UI,Arial,sans-serif;font-size:20px;font-weight:700;color:#F8FAFC;letter-spacing:-0.01em;line-height:1;">ISS <span style="color:#34D399;">VisionHub</span></div><div style="margin-top:4px;font-family:Inter,Arial,sans-serif;font-size:10px;font-weight:600;letter-spacing:0.18em;text-transform:uppercase;color:#64748B;">Hosting Portal</div></td></tr></table></td></tr>`;
const BRAND_FOOT = `<tr><td align="center" style="padding-top:24px;font-family:Inter,Arial,sans-serif;font-size:12px;color:#64748B;line-height:1.7;"><div style="margin-bottom:6px;">© ${new Date().getFullYear()} ISS VisionHub — Turning Vision into Success</div><div><a href="https://issvisionhub.online" style="color:#38BDF8;text-decoration:none;">issvisionhub.online</a> &middot; <a href="mailto:support@issvisionhub.online" style="color:#38BDF8;text-decoration:none;">support@issvisionhub.online</a> &middot; <a href="https://wa.me/923719069998" style="color:#34D399;text-decoration:none;">WhatsApp</a></div></td></tr>`;
const SECURITY_FROM = "ISS VisionHub Security <security@issvisionhub.online>";

function fromAddress() {
  return SECURITY_FROM;
}

function shell(title: string, inner: string, ctaLabel?: string, ctaUrl?: string) {
  const cta =
    ctaLabel && ctaUrl
      ? `<div style="margin-top:24px;text-align:center;"><a href="${ctaUrl}" style="display:inline-block;background:linear-gradient(135deg,#38BDF8,#34D399);color:#050B1F;font-weight:600;padding:13px 24px;border-radius:10px;text-decoration:none;font-family:Inter,Arial,sans-serif;font-size:14px;">${ctaLabel}</a></div>`
      : "";
  return `<!doctype html><html><body style="margin:0;padding:0;background:#050B1F;font-family:Inter,Segoe UI,Arial,sans-serif;color:#E6EEF8;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#050B1F;"><tr><td align="center" style="padding:32px 16px;"><table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;">${BRAND_HEAD}<tr><td style="background:linear-gradient(180deg,#0B1530,#0A1128);border:1px solid #1E293B;border-radius:16px;padding:32px;box-shadow:0 20px 60px -20px rgba(56,189,248,0.25);"><h1 style="font-family:'Space Grotesk',Segoe UI,Arial,sans-serif;font-size:22px;font-weight:700;margin:0 0 14px;color:#F8FAFC;letter-spacing:-0.01em;">${title}</h1><div style="font-size:15px;line-height:1.65;color:#CBD5E1;">${inner}</div>${cta}</td></tr>${BRAND_FOOT}</table></td></tr></table></body></html>`;
}

function detailBlock(rows: Array<[string, string]>) {
  return `<div style="background:#050B1F;border:1px solid #1E293B;border-radius:10px;padding:16px;font-family:'JetBrains Mono',monospace;font-size:13px;color:#E6EEF8;margin-top:12px;">${rows
    .map(
      ([k, v], i) =>
        `<div${i ? ' style="margin-top:6px;"' : ""}><span style="color:#64748B;">${k}:</span> ${v}</div>`,
    )
    .join("")}</div>`;
}

export function brandedShell(title: string, inner: string, ctaLabel?: string, ctaUrl?: string) {
  return shell(title, inner, ctaLabel, ctaUrl);
}

export async function sendEmail(
  to: string | string[],
  subject: string,
  html: string,
): Promise<{ sent: number; id?: string; recipients: string[] }> {
  const endpoint = process.env.EMAIL_API_URL || process.env.MAIL_API_URL;
  const key = process.env.EMAIL_API_KEY || process.env.MAIL_API_KEY;
  if (!endpoint || !key) {
    throw new Error(
      "ISS VisionHub email service (EMAIL_API_URL / EMAIL_API_KEY) is not configured",
    );
  }
  const recipients = Array.isArray(to) ? to : [to];
  const clean = recipients.filter((e): e is string => typeof e === "string" && e.includes("@"));
  if (!clean.length) throw new Error("No valid email recipient was found");
  const from = fromAddress();
  try {
    console.info(`[notify] sending email to ${clean.length} recipient(s): ${subject}`);
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Accept: "application/json",
        "User-Agent": "ISSVisionHub/1.0 (+https://issvisionhub.online)",
      },
      body: JSON.stringify({
        from,
        to: clean,
        subject,
        html,
        reply_to: "support@issvisionhub.online",
      }),
    });
    const body = await res.text();
    if (!res.ok) throw new Error(`Email service ${res.status}: ${body.slice(0, 500)}`);
    const parsed = body ? (JSON.parse(body) as { id?: string }) : {};
    console.info(`[notify] email accepted by mail service${parsed.id ? ` (${parsed.id})` : ""}`);
    return { sent: clean.length, id: parsed.id, recipients: clean };
  } catch (e) {
    console.error("[notify] Email service threw", (e as Error).message);
    throw e;
  }
}

type InvoiceLike = {
  invoice_number: string | null;
  amount: number | string | null;
  currency: string | null;
  description?: string | null;
  due_date?: string | null;
  payment_method?: string | null;
  payment_reference?: string | null;
};
type ClientLike = {
  email?: string | null;
  full_name?: string | null;
  client_domain?: string | null;
};

function money(inv: InvoiceLike) {
  return `${inv.currency ?? "PKR"} ${Number(inv.amount ?? 0).toLocaleString()}`;
}
function origin() {
  return process.env.PUBLIC_APP_URL || "https://hosting.issvisionhub.online";
}

export async function adminEmails(supabase: SupabaseLike): Promise<string[]> {
  const rolesRes = await supabase.from("user_roles").select("user_id").eq("role", "admin");
  const roles = (rolesRes as { data?: Array<{ user_id: string }> }).data ?? [];
  if (!roles.length) return [];
  const emails: string[] = [];
  for (const r of roles) {
    const pRes = await supabase.from("profiles").select("email").eq("id", r.user_id);
    const p = ((pRes as { data?: Array<{ email?: string | null }> }).data ?? [])[0];
    if (p?.email) emails.push(p.email);
  }
  const fallback = process.env.DEFAULT_ADMIN_EMAIL;
  if (!emails.length && fallback) emails.push(fallback);
  return Array.from(new Set(emails));
}

/* ---------- Templates ---------- */

export function emailInvoiceCreated(inv: InvoiceLike, client: ClientLike) {
  const rows: Array<[string, string]> = [
    ["Invoice", inv.invoice_number ?? "—"],
    ["Amount", money(inv)],
  ];
  if (inv.due_date) rows.push(["Due", new Date(inv.due_date).toLocaleDateString()]);
  if (inv.description) rows.push(["For", inv.description]);
  const inner = `<p style="margin:0 0 8px;">Hi ${client.full_name ?? "there"}, your latest hosting invoice is ready.</p>${detailBlock(rows)}<p style="margin-top:16px;font-size:13px;color:#94A3B8;">NayaPay (Ibtsam Anser · 0349 9876739), Bank, and JazzCash details are shown inside your portal. After payment, submit the transaction reference so we can confirm it quickly.</p>`;
  return {
    subject: `New invoice ${inv.invoice_number} — ${money(inv)}`,
    html: shell("New invoice ready", inner, "View & pay invoice", `${origin()}/billing`),
  };
}

export function emailInvoicePaid(inv: InvoiceLike, client: ClientLike) {
  const inner = `<p style="margin:0 0 8px;">Thanks ${client.full_name ?? "there"} — we've marked your invoice as <strong style="color:#34D399;">paid</strong>.</p>${detailBlock(
    [
      ["Invoice", inv.invoice_number ?? "—"],
      ["Amount", money(inv)],
    ],
  )}<p style="margin-top:16px;font-size:13px;color:#94A3B8;">Your hosting continues without interruption. A copy of this receipt lives in your portal.</p>`;
  return {
    subject: `Payment received — ${inv.invoice_number}`,
    html: shell("Payment received ✓", inner, "Open portal", `${origin()}/billing`),
  };
}

export function emailInvoiceFailed(inv: InvoiceLike, client: ClientLike) {
  const inner = `<p>Hi ${client.full_name ?? "there"}, we could not confirm payment for invoice <strong>${inv.invoice_number}</strong> (${money(inv)}). Please re-submit your payment reference from the billing page, or message us on WhatsApp so we can help.</p>`;
  return {
    subject: `Action needed — invoice ${inv.invoice_number}`,
    html: shell("Payment could not be confirmed", inner, "Resubmit payment", `${origin()}/billing`),
  };
}

export function emailInvoiceCancelled(inv: InvoiceLike, client: ClientLike) {
  const inner = `<p>Hi ${client.full_name ?? "there"}, invoice <strong>${inv.invoice_number}</strong> (${money(inv)}) has been cancelled by our team. You don't need to do anything.</p>`;
  return {
    subject: `Invoice cancelled — ${inv.invoice_number}`,
    html: shell("Invoice cancelled", inner),
  };
}

export function emailPaymentSubmittedToClient(inv: InvoiceLike, client: ClientLike) {
  const inner = `<p>Thanks ${client.full_name ?? "there"} — we received your payment details for invoice <strong>${inv.invoice_number}</strong>. Our team will verify and mark it paid shortly.</p>${detailBlock(
    [
      ["Method", inv.payment_method ?? "—"],
      ["Reference", inv.payment_reference ?? "—"],
      ["Amount", money(inv)],
    ],
  )}`;
  return {
    subject: `Payment details received — ${inv.invoice_number}`,
    html: shell("We've got it — verifying now", inner, "Open portal", `${origin()}/billing`),
  };
}

export function emailPaymentSubmittedToAdmin(inv: InvoiceLike, client: ClientLike) {
  const inner = `<p>${client.full_name ?? client.email ?? "A client"} (${client.client_domain ?? "—"}) submitted payment details for review.</p>${detailBlock(
    [
      ["Invoice", inv.invoice_number ?? "—"],
      ["Amount", money(inv)],
      ["Method", inv.payment_method ?? "—"],
      ["Reference", inv.payment_reference ?? "—"],
    ],
  )}`;
  return {
    subject: `Payment submitted — ${inv.invoice_number}`,
    html: shell(
      "Payment awaiting verification",
      inner,
      "Review in admin",
      `${origin()}/admin/invoices`,
    ),
  };
}

export function emailNewInvoiceToAdmin(inv: InvoiceLike, client: ClientLike) {
  const inner = `<p>An invoice was issued to ${client.full_name ?? client.email ?? "a client"} (${client.client_domain ?? "—"}).</p>${detailBlock(
    [
      ["Invoice", inv.invoice_number ?? "—"],
      ["Amount", money(inv)],
      ["For", inv.description ?? "Monthly hosting"],
    ],
  )}`;
  return {
    subject: `Invoice issued — ${inv.invoice_number} (${money(inv)})`,
    html: shell("Invoice issued", inner, "Open admin", `${origin()}/admin/invoices`),
  };
}

export function emailInvoiceStatusToAdmin(
  inv: InvoiceLike,
  client: ClientLike,
  status: "paid" | "failed" | "cancelled",
) {
  const label =
    status === "paid" ? "marked paid" : status === "failed" ? "marked failed" : "cancelled";
  const inner = `<p>Invoice <strong>${inv.invoice_number}</strong> for ${client.full_name ?? client.email ?? "a client"} (${client.client_domain ?? "—"}) was ${label}.</p>${detailBlock(
    [
      ["Invoice", inv.invoice_number ?? "—"],
      ["Amount", money(inv)],
      ["Status", status],
    ],
  )}`;
  return {
    subject: `Invoice ${label} — ${inv.invoice_number}`,
    html: shell("Invoice status updated", inner, "Open admin", `${origin()}/admin/invoices`),
  };
}

export function emailActivationCode(input: {
  role: "admin" | "client";
  email: string;
  code: string;
  full_name?: string | null;
  domain?: string | null;
}) {
  const portal = `${origin()}/auth`;
  const roleLabel = input.role === "admin" ? "administrator" : "client";
  const rows: Array<[string, string]> = [
    ["Login email", input.email],
    ["One-time code", input.code],
  ];
  if (input.domain) rows.push(["Website", input.domain]);
  const inner = `<p style="margin:0 0 8px;">Hi ${input.full_name ?? "there"}, your ISS VisionHub ${roleLabel} access has been prepared.</p><p style="margin:0 0 8px;">Open the portal, choose <strong>Activate account</strong>, enter this one-time code, then set your own password.</p>${detailBlock(rows)}<p style="margin-top:16px;font-size:13px;color:#94A3B8;">This code can only be used once. If you did not expect this email, please contact ISS VisionHub support.</p>`;
  return {
    subject: `Your ISS VisionHub access code`,
    html: shell("Activate your portal access", inner, "Activate account", portal),
  };
}
