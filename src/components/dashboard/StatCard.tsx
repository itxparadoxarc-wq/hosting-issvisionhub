import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function StatCard({
  label, value, delta, deltaTone = "positive", icon: Icon, hint, accent = false,
}: {
  label: string;
  value: string;
  delta?: string;
  deltaTone?: "positive" | "negative" | "neutral";
  icon: LucideIcon;
  hint?: string;
  accent?: boolean;
}) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-card transition-all hover:-translate-y-0.5 hover:border-primary/40",
        accent && "ring-brand"
      )}
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
           style={{ backgroundImage: "var(--gradient-glow)" }} />
      <div className="relative flex items-start justify-between">
        <div>
          <div className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">{label}</div>
          <div className="mt-2 font-display text-2xl font-semibold tracking-tight">{value}</div>
          {hint && <div className="mt-1 text-xs text-muted-foreground">{hint}</div>}
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-brand-soft ring-1 ring-inset ring-white/10">
          <Icon className="h-5 w-5 text-primary" />
        </div>
      </div>
      {delta && (
        <div className="relative mt-3 flex items-center gap-2 text-xs">
          <span
            className={cn(
              "inline-flex items-center rounded-full px-1.5 py-0.5 font-medium",
              deltaTone === "positive" && "bg-success/15 text-success",
              deltaTone === "negative" && "bg-destructive/15 text-destructive",
              deltaTone === "neutral" && "bg-muted text-muted-foreground",
            )}
          >
            {delta}
          </span>
          <span className="text-muted-foreground">vs last 30d</span>
        </div>
      )}
    </div>
  );
}
