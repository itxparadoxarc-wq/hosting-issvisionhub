import type { ReactNode } from "react";
import { LogOut, Settings, CreditCard, ShieldAlert } from "lucide-react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { supabase } from "@/integrations/supabase/client";
import { useRole } from "@/hooks/use-role";
import { toast } from "sonner";
import type { User } from "@supabase/supabase-js";
import { useQueryClient } from "@tanstack/react-query";

const PAGE_LABELS: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/billing": "Billing",
  "/settings": "Settings",
  "/admin": "Admin console",
  "/admin/users": "Clients & users",
  "/admin/access-codes": "Access codes",
  "/admin/plan-requests": "Plan requests",
  "/admin/plans": "Hosting plans",
  "/admin/invoices": "Invoices",
  "/admin/payment-methods": "Payment methods",
};

export function TopBar({ children, user }: { children?: ReactNode; user?: User }) {
  const email = user?.email ?? "";
  const { role, loading } = useRole();
  const pathname = useRouterState({ select: (r) => r.location.pathname });
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const initials = (email || "?").slice(0, 2).toUpperCase();
  const pageTitle = PAGE_LABELS[pathname] ?? "Portal";

  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    toast.success("Signed out");
    navigate({ to: "/auth", replace: true });
  }

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border bg-background/95 px-4">
      {children}
      <div className="min-w-0">
        <span className="truncate font-display text-sm font-medium text-foreground">
          {pageTitle}
        </span>
      </div>
      <div className="ml-auto flex items-center gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              aria-label="Account menu"
              className="flex items-center gap-2.5 rounded-xl border border-border bg-card/80 p-1 md:px-2.5 md:py-1 text-left transition-colors hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
            >
              <Avatar className="h-7 w-7">
                <AvatarFallback className="bg-gradient-brand text-xs font-semibold text-primary-foreground">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div className="hidden flex-col leading-tight md:flex">
                <span className="max-w-[160px] truncate text-xs font-medium text-foreground">
                  {email || "Signed in"}
                </span>
                <Badge
                  variant="outline"
                  className="mt-0.5 h-4 w-fit border-primary/30 px-1 text-[9px] uppercase tracking-wider text-primary"
                >
                  {loading ? "…" : (role ?? "client")}
                </Badge>
              </div>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel className="space-y-0.5">
              <div className="truncate text-xs font-medium text-foreground">
                {email || "Signed in"}
              </div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-primary">
                {loading ? "…" : (role ?? "client")}
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link to="/settings">
                <Settings className="mr-2 h-4 w-4" aria-hidden="true" />
                Profile & settings
              </Link>
            </DropdownMenuItem>
            {role === "client" && (
              <DropdownMenuItem asChild>
                <Link to="/billing">
                  <CreditCard className="mr-2 h-4 w-4" aria-hidden="true" />
                  Billing
                </Link>
              </DropdownMenuItem>
            )}
            {role === "admin" && (
              <DropdownMenuItem asChild>
                <Link to="/admin">
                  <ShieldAlert className="mr-2 h-4 w-4" aria-hidden="true" />
                  Admin console
                </Link>
              </DropdownMenuItem>
            )}
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={signOut} className="text-destructive focus:text-destructive">
              <LogOut className="mr-2 h-4 w-4" aria-hidden="true" />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
