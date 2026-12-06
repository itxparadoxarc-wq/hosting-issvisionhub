import type { AuthCtx } from "./admin.server";

type InvoiceEmailRow = {
  id?: string;
  user_id: string;
  invoice_number: string | null;
  amount: number | string | null;
  currency: string | null;
  description?: string | null;
  due_date?: string | null;
  payment_method?: string | null;
  payment_reference?: string | null;
};

type ClientEmailRow = {
  email?: string | null;
  full_name?: string | null;
  client_domain?: string | null;
};

export type EmailReceipt = {
  kind: "client" | "admin";
  id?: string;
  recipients: string[];
};

function cleanEmail(email?: string | null) {
  const value = email?.trim().toLowerCase();
  return value && value.includes("@") ? value : null;
}

async function getClient(ctx: AuthCtx, userId: string): Promise<ClientEmailRow> {
  const { data, error } = await ctx.supabase
    .from("profiles")
    .select("email,full_name,client_domain")
    .eq("id", userId)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return (data ?? {}) as ClientEmailRow;
}

async function logEmailActivity(
  ctx: AuthCtx,
  action: string,
  invoiceId: string | undefined,
  receipts: EmailReceipt[],
) {
  const { error } = await ctx.supabase.from("activity_logs").insert({
    user_id: ctx.userId,
    action,
    entity: "invoice_email",
    entity_id: invoiceId ?? null,
    metadata: { receipts },
  });
  if (error) console.error("[billing-email] activity log failed", error.message);
}

export async function sendInvoiceCreatedEmails(
  ctx: AuthCtx,
  invoice: InvoiceEmailRow,
): Promise<EmailReceipt[]> {
  const notify = await import("./notify.server");
  const client = await getClient(ctx, invoice.user_id);
  const receipts: EmailReceipt[] = [];

  const clientEmail = cleanEmail(client.email);
  if (!clientEmail) {
    throw new Error(
      "Client profile has no valid email address, so the invoice email cannot be delivered.",
    );
  }

  const clientTemplate = notify.emailInvoiceCreated(invoice, client);
  const clientSent = await notify.sendEmail(
    clientEmail,
    clientTemplate.subject,
    clientTemplate.html,
  );
  receipts.push({ kind: "client", id: clientSent.id, recipients: clientSent.recipients });

  const admins = await notify.adminEmails(
    ctx.supabase as unknown as Parameters<typeof notify.adminEmails>[0],
  );
  if (!admins.length) {
    throw new Error("No administrator email address is available for invoice notifications.");
  }

  const adminTemplate = notify.emailNewInvoiceToAdmin(invoice, client);
  const adminSent = await notify.sendEmail(admins, adminTemplate.subject, adminTemplate.html);
  receipts.push({ kind: "admin", id: adminSent.id, recipients: adminSent.recipients });

  await logEmailActivity(ctx, "invoice_email_sent", invoice.id, receipts);
  return receipts;
}

export async function sendInvoiceStatusEmails(
  ctx: AuthCtx,
  invoice: InvoiceEmailRow,
  status: "paid" | "failed" | "cancelled",
): Promise<EmailReceipt[]> {
  const notify = await import("./notify.server");
  const client = await getClient(ctx, invoice.user_id);
  const receipts: EmailReceipt[] = [];

  const clientEmail = cleanEmail(client.email);
  if (!clientEmail) {
    throw new Error(
      "Client profile has no valid email address, so the invoice status email cannot be delivered.",
    );
  }

  const clientTemplate =
    status === "paid"
      ? notify.emailInvoicePaid(invoice, client)
      : status === "failed"
        ? notify.emailInvoiceFailed(invoice, client)
        : notify.emailInvoiceCancelled(invoice, client);
  const clientSent = await notify.sendEmail(
    clientEmail,
    clientTemplate.subject,
    clientTemplate.html,
  );
  receipts.push({ kind: "client", id: clientSent.id, recipients: clientSent.recipients });

  const admins = await notify.adminEmails(
    ctx.supabase as unknown as Parameters<typeof notify.adminEmails>[0],
  );
  if (!admins.length) {
    throw new Error("No administrator email address is available for invoice notifications.");
  }

  const adminTemplate = notify.emailInvoiceStatusToAdmin(invoice, client, status);
  const adminSent = await notify.sendEmail(admins, adminTemplate.subject, adminTemplate.html);
  receipts.push({ kind: "admin", id: adminSent.id, recipients: adminSent.recipients });

  await logEmailActivity(ctx, `invoice_${status}_email_sent`, invoice.id, receipts);
  return receipts;
}

export async function sendPaymentSubmittedEmails(
  ctx: AuthCtx,
  invoice: InvoiceEmailRow,
): Promise<EmailReceipt[]> {
  const notify = await import("./notify.server");
  const client = await getClient(ctx, invoice.user_id);
  const receipts: EmailReceipt[] = [];

  const clientEmail = cleanEmail(client.email);
  if (!clientEmail) {
    throw new Error(
      "Client profile has no valid email address, so the payment confirmation email cannot be delivered.",
    );
  }

  const clientTemplate = notify.emailPaymentSubmittedToClient(invoice, client);
  const clientSent = await notify.sendEmail(
    clientEmail,
    clientTemplate.subject,
    clientTemplate.html,
  );
  receipts.push({ kind: "client", id: clientSent.id, recipients: clientSent.recipients });

  const admins = await notify.adminEmails(
    ctx.supabase as unknown as Parameters<typeof notify.adminEmails>[0],
  );
  if (!admins.length) {
    throw new Error("No administrator email address is available for payment notifications.");
  }

  const adminTemplate = notify.emailPaymentSubmittedToAdmin(invoice, client);
  const adminSent = await notify.sendEmail(admins, adminTemplate.subject, adminTemplate.html);
  receipts.push({ kind: "admin", id: adminSent.id, recipients: adminSent.recipients });

  await logEmailActivity(ctx, "payment_submission_email_sent", invoice.id, receipts);
  return receipts;
}
