import logoAsset from "@/assets/iss-visionhub-logo.png.asset.json";

export function Logo({ collapsed = false }: { collapsed?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <div className="relative flex h-10 w-10 items-center justify-center rounded-lg">
        <img
          src={logoAsset.url}
          alt="ISS VisionHub"
          className="h-10 w-10 object-contain drop-shadow-[0_0_12px_rgba(56,189,248,0.35)]"
        />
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
