import { useEffect, useState } from "react";
import { Landmark, Copy, Check } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import { toast } from "sonner";

type Method = Tables<"payment_methods">;

export function PaymentMethodsList() {
  const [rows, setRows] = useState<Method[] | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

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

  async function copy(m: Method) {
    await navigator.clipboard.writeText(m.details);
    setCopiedId(m.id);
    toast.success("Copied");
    setTimeout(() => setCopiedId((id) => (id === m.id ? null : id)), 1500);
  }

  if (rows === null) return <Skeleton className="h-40" />;
  if (rows.length === 0) return null;

  return (
    <section>
      <div className="mb-3 flex items-center gap-2">
        <Landmark className="h-4 w-4 text-primary" />
        <h2 className="font-display text-lg font-semibold">How to pay</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {rows.map((m) => (
          <Card key={m.id} className="border-border bg-card p-5 shadow-card">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">{m.method_type}</div>
                <div className="mt-1 font-display text-base font-semibold">{m.label}</div>
              </div>
              <Button size="sm" variant="outline" onClick={() => copy(m)}>
                {copiedId === m.id ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              </Button>
            </div>
            <pre className="mt-3 whitespace-pre-wrap rounded-lg border border-border bg-background/60 p-3 font-mono text-xs">{m.details}</pre>
            {m.instructions && <p className="mt-2 text-xs text-muted-foreground">{m.instructions}</p>}
          </Card>
        ))}
      </div>
    </section>
  );
}
