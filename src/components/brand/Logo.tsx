import { Eye } from "lucide-react";

export function Logo({ collapsed = false }: { collapsed?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <div className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-brand shadow-glow">
        <Eye className="h-5 w-5 text-[oklch(0.14_0.03_250)]" strokeWidth={2.5} />
        <div className="pointer-events-none absolute inset-0 rounded-lg ring-1 ring-inset ring-white/20" />
      </div>
      {!collapsed && (
        <div className="flex flex-col leading-none">
          <span className="font-display text-[15px] font-semibold tracking-tight">
            ISS <span className="text-gradient-brand">VisionHub</span>
          </span>
          <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            Hosting Portal
          </span>
        </div>
      )}
    </div>
  );
}
