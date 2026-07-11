import { type ReactNode, useEffect, useState } from "react";
import { Bell, Search, Command as CommandIcon, LogOut } from "lucide-react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { supabase } from "@/integrations/supabase/client";
import { useRole } from "@/hooks/use-role";
import type { Tables } from "@/integrations/supabase/types";
import { toast } from "sonner";
import type { User } from "@supabase/supabase-js";

type Notification = Tables<"notifications">;

export function TopBar({ children, onOpenCommand, user }: { children?: ReactNode; onOpenCommand: () => void; user?: User }) {
  const email = user?.email ?? "";
  const [notifs, setNotifs] = useState<Notification[]>([]);
  const [unread, setUnread] = useState(0);
  const [notifOpen, setNotifOpen] = useState(false);
  const { role } = useRole();
  const navigate = useNavigate();

  async function loadNotifs() {
    const { data } = await supabase.from("notifications").select("*").order("created_at", { ascending: false }).limit(20);
    setNotifs(data ?? []);
    setUnread((data ?? []).filter((n) => !n.read).length);
  }

  useEffect(() => {
    supabase
      .from("notifications")
      .select("id", { count: "exact", head: true })
      .eq("read", false)
      .then(({ count }) => setUnread(count ?? 0));
  }, []);

  useEffect(() => {
    if (notifOpen && notifs.length === 0) void loadNotifs();
  }, [notifOpen, notifs.length]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenCommand();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onOpenCommand]);

  const initials = (email || "?").slice(0, 2).toUpperCase();
  async function markAllRead() {
    const ids = notifs.filter((n) => !n.read).map((n) => n.id);
    if (!ids.length) return;
    await supabase.from("notifications").update({ read: true }).in("id", ids);
    setUnread(0);
    loadNotifs();
  }

  async function signOut() {
    await supabase.auth.signOut();
    toast.success("Signed out");
    navigate({ to: "/auth", replace: true });
  }

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border bg-background/70 px-4 backdrop-blur-xl">
      {children}
      <button
        onClick={onOpenCommand}
        className="group flex h-9 flex-1 max-w-md items-center gap-2.5 rounded-lg border border-border bg-card/60 px-3 text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:bg-card"
      >
        <Search className="h-4 w-4" />
        <span className="flex-1 text-left">Search projects, domains, deployments…</span>
        <kbd className="hidden sm:inline-flex items-center gap-1 rounded border border-border bg-background/60 px-1.5 py-0.5 text-[10px] font-medium">
          <CommandIcon className="h-3 w-3" /> K
        </kbd>
      </button>

      <div className="ml-auto flex items-center gap-2">
        <Popover open={notifOpen} onOpenChange={setNotifOpen}>
          <PopoverTrigger asChild>
            <button className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card/60 transition-colors hover:border-primary/40">
              <Bell className="h-4 w-4" />
              {unread > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-gradient-brand px-1 text-[9px] font-bold text-[oklch(0.14_0.03_250)]">
                  {unread > 9 ? "9+" : unread}
                </span>
              )}
            </button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-80 p-0">
            <div className="flex items-center justify-between border-b border-border p-3">
              <div className="text-sm font-semibold">Notifications</div>
              {unread > 0 && (
                <button onClick={markAllRead} className="text-[11px] text-muted-foreground hover:text-primary">Mark all read</button>
              )}
            </div>
            <div className="max-h-96 overflow-y-auto">
              {notifs.length === 0 ? (
                <div className="p-8 text-center text-xs text-muted-foreground">You're all caught up.</div>
              ) : (
                <ul className="divide-y divide-border">
                  {notifs.slice(0, 8).map((n) => (
                    <li key={n.id} className={`p-3 ${!n.read ? "bg-primary/[0.04]" : ""}`}>
                      <div className="text-sm font-medium">{n.title}</div>
                      {n.body && <div className="mt-0.5 text-xs text-muted-foreground line-clamp-2">{n.body}</div>}
                      <div className="mt-1 text-[10px] text-muted-foreground">{new Date(n.created_at).toLocaleString()}</div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="border-t border-border p-2">
              <Link to="/notifications" className="block rounded px-2 py-1.5 text-center text-xs text-muted-foreground hover:bg-background/40 hover:text-primary">
                View all notifications
              </Link>
            </div>
          </PopoverContent>
        </Popover>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="hidden md:flex items-center gap-2 rounded-lg border border-border bg-card/60 px-2 py-1 hover:border-primary/40">
              <Avatar className="h-7 w-7">
                <AvatarFallback className="bg-gradient-brand text-[oklch(0.14_0.03_250)] text-xs font-semibold">{initials}</AvatarFallback>
              </Avatar>
              <div className="flex flex-col leading-tight text-left">
                <span className="text-xs font-medium max-w-[160px] truncate">{email || "Signed in"}</span>
                <Badge variant="outline" className="h-4 px-1 text-[9px] uppercase tracking-wider border-primary/30 text-primary w-fit">
                  {role ?? "…"}
                </Badge>
              </div>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel className="text-xs">{email}</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild><Link to="/settings">Profile & settings</Link></DropdownMenuItem>
            <DropdownMenuItem asChild><Link to="/billing">Billing</Link></DropdownMenuItem>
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
