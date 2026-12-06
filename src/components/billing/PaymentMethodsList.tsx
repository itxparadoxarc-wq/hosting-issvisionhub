import { useEffect, useMemo, useState } from "react";
import { Landmark, Copy, Check, Wallet, Smartphone, Send, CreditCard, Globe } from "lucide-react";
import {
  NayaPayIcon,
  SadaPayIcon,
  StandardCharteredIcon,
  WhatsAppIcon,
} from "@/components/brand/PaymentBrandIcons";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import { toast } from "sonner";
import { supportWaLink } from "@/lib/contact";

type Method = Tables<"payment_methods">;
type Field = { key: string; value: string };

/** Parse free-form details block into copyable key/value pairs. */
function parseDetails(raw: string): { fields: Field[]; extra: string | null } {
  const fields: Field[] = [];
  const extras: string[] = [];
  for (const rawLine of raw.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) continue;
    const m = line.match(/^([^:=]{1,40})[:=]\s*(.+)$/);
    if (m) {
      const key = m[1].trim();
      const value = m[2]
        .trim()
        .replace(/^\[\s*/, "")
        .replace(/\s*\]$/, "")
        .trim();
      if (value) {
        fields.push({ key, value });
        continue;
      }
    }
    extras.push(line);
  }
  return { fields, extra: extras.length ? extras.join("\n") : null };
}

function methodIcon(type: string) {
  const t = type.toLowerCase();
  if (t.includes("naya")) return NayaPayIcon;
  if (t.includes("sada")) return SadaPayIcon;
  if (t.includes("standard") || t.includes("chartered") || t === "sc") return StandardCharteredIcon;
  if (t.includes("bank")) return Landmark;
  if (t.includes("jazz")) return Smartphone;
  if (t.includes("easy") || t.includes("wallet")) return Wallet;
  if (t.includes("wise")) return Send;
  if (t.includes("paypal") || t.includes("stripe") || t.includes("card")) return CreditCard;
  return Globe;
}

function methodTone(type: string) {
  const t = type.toLowerCase();
  if (t.includes("naya"))
    return { ring: "ring-[#FF5018]/35", bg: "bg-[#FF5018]/10", fg: "text-[#FF5018]" };
  if (t.includes("sada"))
    return { ring: "ring-sky-400/35", bg: "bg-sky-500/10", fg: "text-sky-300" };
  if (t.includes("standard") || t.includes("chartered") || t === "sc")
    return { ring: "ring-emerald-400/35", bg: "bg-emerald-500/10", fg: "text-emerald-300" };
  if (t.includes("jazz"))
    return { ring: "ring-orange-400/30", bg: "bg-orange-500/10", fg: "text-orange-300" };
  if (t.includes("easy"))
    return { ring: "ring-emerald-400/30", bg: "bg-emerald-500/10", fg: "text-emerald-300" };
  if (t.includes("wise"))
    return { ring: "ring-sky-400/30", bg: "bg-sky-500/10", fg: "text-sky-300" };
  if (t.includes("paypal"))
    return { ring: "ring-blue-400/30", bg: "bg-blue-500/10", fg: "text-blue-300" };
  return { ring: "ring-primary/30", bg: "bg-primary/10", fg: "text-primary" };
}

export function PaymentMethodsList() {
  const [rows, setRows] = useState<Method[] | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const { data, error } = await supabase
        .from("payment_methods")
        .select("*")
        .eq("is_active", true)
        .order("sort_order", { ascending: true });
      if (error) toast.error(error.message);
      setRows(data ?? []);
    })();
  }, []);

  async function copyValue(id: string, value: string, label: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(id);
      toast.success(`${label} copied`);
      setTimeout(() => setCopiedKey((k) => (k === id ? null : k)), 1500);
    } catch {
      toast.error("Copy failed — select and copy manually");
    }
  }

  if (rows === null) return <Skeleton className="h-40" />;
  if (rows.length === 0) return null;

  return (
    <section aria-labelledby="how-to-pay-heading">
      <div className="mb-3 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <div className="flex items-center gap-2">
          <Landmark className="h-4 w-4 text-primary" aria-hidden="true" />
          <h2 id="how-to-pay-heading" className="font-display text-lg font-semibold">
            How to pay
          </h2>
        </div>
        <span className="text-xs text-muted-foreground">
          Select any field to copy. Send proof on WhatsApp for fastest confirmation.
        </span>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {rows.map((m) => (
          <PaymentMethodCard key={m.id} method={m} copiedKey={copiedKey} onCopy={copyValue} />
        ))}
      </div>
    </section>
  );
}

function PaymentMethodCard({
  method,
  copiedKey,
  onCopy,
}: {
  method: Method;
  copiedKey: string | null;
  onCopy: (id: string, value: string, label: string) => void;
}) {
  const parsed = useMemo(() => parseDetails(method.details ?? ""), [method.details]);
  const Icon = methodIcon(method.method_type);
  const tone = methodTone(method.method_type);
  const waMsg = `Hi ISS VisionHub, I'm paying via ${method.label}. Please confirm the details.`;

  return (
    <Card className="border-border bg-card p-5 shadow-card">
      <div className="flex items-start gap-3">
        <div
          className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${tone.bg} ring-1 ring-inset ${tone.ring}`}
        >
          <Icon className={`h-5 w-5 ${tone.fg}`} aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            {method.method_type}
          </div>
          <div className="mt-0.5 truncate font-display text-base font-semibold">{method.label}</div>
        </div>
      </div>

      {parsed.fields.length > 0 && (
        <div className="mt-4 divide-y divide-border overflow-hidden rounded-xl border border-border bg-background/45">
          {parsed.fields.map((f, i) => {
            const id = `${method.id}:${i}`;
            const copied = copiedKey === id;
            const isMono = /(iban|account|number|#|id|txn|swift|bic|routing|phone|upi|email)/i.test(
              f.key,
            );
            return (
              <button
                key={id}
                type="button"
                aria-label={`Copy ${f.key}: ${f.value}`}
                onClick={() => onCopy(id, f.value, f.key)}
                className="group flex w-full items-center gap-3 px-3.5 py-3 text-left transition-colors hover:bg-background/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring cursor-pointer"
              >
                <div className="min-w-0 flex-1">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {f.key}
                  </div>
                  <div
                    className={`mt-0.5 truncate text-sm tabular-nums ${
                      isMono ? "font-mono" : "font-medium"
                    }`}
                  >
                    {f.value}
                  </div>
                </div>
                <span
                  aria-hidden="true"
                  className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-card/70 transition-colors ${
                    copied ? "text-success" : "text-muted-foreground group-hover:text-foreground"
                  }`}
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {parsed.extra && (
        <pre className="mt-3 whitespace-pre-wrap rounded-lg border border-border bg-background/60 p-3 font-mono text-xs text-muted-foreground">
          {parsed.extra}
        </pre>
      )}

      {method.instructions && (
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{method.instructions}</p>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        <Button
          size="sm"
          variant="outline"
          onClick={() => onCopy(`${method.id}:all`, method.details, `${method.label} details`)}
          className="h-9 text-xs"
        >
          {copiedKey === `${method.id}:all` ? (
            <>
              <Check className="h-3.5 w-3.5" aria-hidden="true" /> Copied all
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" /> Copy all
            </>
          )}
        </Button>
        <a
          href={supportWaLink(waMsg)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-success/40 bg-success/10 px-3 text-xs font-semibold text-success transition-colors hover:bg-success/15"
        >
          <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" aria-hidden="true" /> Send proof
        </a>
      </div>
    </Card>
  );
}
