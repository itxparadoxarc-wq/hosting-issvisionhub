import type { LucideIcon } from "lucide-react";

export function PageHero({
  eyebrow,
  icon: Icon,
  title,
  accent,
  description,
  actions,
  meta,
  liveDot,
}: {
  eyebrow: string;
  icon: LucideIcon;
  title: string;
  accent: string;
  description?: string;
  actions?: React.ReactNode;
  meta?: React.ReactNode;
  liveDot?: "active" | "pending";
}) {
  return (
    <section className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-border bg-gradient-surface p-5 sm:p-8 shadow-elevated">
      <div
        className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-40"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: "var(--gradient-glow)" }}
        aria-hidden="true"
      />
      <div className="relative flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            {liveDot ? (
              <span className="relative flex h-2 w-2" aria-hidden="true">
                {liveDot === "active" && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
                )}
                <span
                  className={`relative inline-flex h-2 w-2 rounded-full ${
                    liveDot === "active" ? "bg-success" : "bg-warning"
                  }`}
                />
              </span>
            ) : (
              <Icon className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            )}
            <span>{eyebrow}</span>
          </div>
          <h1 className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-4xl">
            {title} <span className="text-gradient-brand">{accent}</span>
          </h1>
          {description && (
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {description}
            </p>
          )}
          {meta && <div className="mt-2.5">{meta}</div>}
        </div>
        {actions && <div className="flex shrink-0 flex-wrap items-center gap-2.5">{actions}</div>}
      </div>
    </section>
  );
}
