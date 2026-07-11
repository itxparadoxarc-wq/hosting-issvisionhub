import type { LucideIcon } from "lucide-react";

export function PageHero({
  eyebrow,
  icon: Icon,
  title,
  accent,
  description,
  actions,
}: {
  eyebrow: string;
  icon: LucideIcon;
  title: string;
  accent: string;
  description?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-surface p-6 sm:p-8 shadow-elevated">
      <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: "var(--gradient-glow)" }} />
      <div className="relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground backdrop-blur">
            <Icon className="h-3 w-3" /> {eyebrow}
          </div>
          <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            {title} <span className="text-gradient-brand">{accent}</span>
          </h1>
          {description && <p className="mt-1.5 text-sm text-muted-foreground max-w-2xl">{description}</p>}
        </div>
        {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
      </div>
    </div>
  );
}
