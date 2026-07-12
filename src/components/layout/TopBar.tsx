import type { ReactNode } from "react";
import { LogOut } from "lucide-react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { supabase } from "@/integrations/supabase/client";
import { useRole } from "@/hooks/use-role";
import { toast } from "sonner";
import type { User } from "@supabase/supabase-js";
import { useQueryClient } from "@tanstack/react-query";

export function TopBar({ children, user }: { children?: ReactNode; user?: User }) {
  const email = user?.email ?? "";
  const { role, loading } = useRole();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const initials = (email || "?").slice(0, 2).toUpperCase();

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
      <div className="flex-1" />
      <div className="ml-auto flex items-center gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="hidden md:flex items-center gap-2 rounded-lg border border-border bg-card/80 px-2 py-1 hover:border-primary/40">
              <Avatar className="h-7 w-7">
                <AvatarFallback className="bg-gradient-brand text-[oklch(0.14_0.03_250)] text-xs font-semibold">{initials}</AvatarFallback>
              </Avatar>
              <div className="flex flex-col leading-tight text-left">
                <span className="text-xs font-medium max-w-[160px] truncate">{email || "Signed in"}</span>
                <Badge variant="outline" className="h-4 px-1 text-[9px] uppercase tracking-wider border-primary/30 text-primary w-fit">
                  {loading ? "…" : role ?? "client"}
                </Badge>
              </div>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel className="text-xs">{email}</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild><Link to="/settings">Profile & settings</Link></DropdownMenuItem>
            {role === "client" && <DropdownMenuItem asChild><Link to="/billing">Billing</Link></DropdownMenuItem>}
            {role === "admin" && (
              <DropdownMenuItem asChild><Link to="/admin">Admin console</Link></DropdownMenuItem>
            )}
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={signOut} className="text-destructive focus:text-destructive">
              <LogOut className="mr-2 h-4 w-4" /> Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Button variant="ghost" size="icon" onClick={signOut} className="md:hidden">
          <LogOut className="h-4 w-4" />
        </Button>
      </div>
    </header>
  );
}
