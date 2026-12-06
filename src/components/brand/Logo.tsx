import { Link } from "@tanstack/react-router";

const logoUrl = "/logo.png";

export function Logo({
  collapsed = false,
  asLink = false,
  to = "/",
}: {
  collapsed?: boolean;
  asLink?: boolean;
  to?: "/" | "/dashboard" | "/admin";
}) {
  const inner = (
    <div className="flex items-center gap-2.5">
      <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border bg-card/80 p-1">
        <img
          src={logoUrl}
          alt="ISS VisionHub"
          width={36}
          height={36}
          className="h-full w-full object-contain"
        />
      </div>
      {!collapsed && (
        <div className="flex flex-col leading-none">
          <span className="font-display text-[15px] font-semibold tracking-tight text-foreground">
            ISS <span className="text-gradient-brand">VisionHub</span>
          </span>
          <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            Hosting Portal
          </span>
        </div>
      )}
    </div>
  );

  if (asLink) {
    return (
      <Link
        to={to}
        className="inline-flex items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        aria-label="ISS VisionHub Hosting Portal home"
      >
        {inner}
      </Link>
    );
  }

  return inner;
}
