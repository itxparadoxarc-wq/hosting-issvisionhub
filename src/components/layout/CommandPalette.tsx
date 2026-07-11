import { useNavigate } from "@tanstack/react-router";
import {
  CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator,
} from "@/components/ui/command";
import {
  LayoutDashboard, Rocket, Globe, FolderGit2, CreditCard, LifeBuoy, LogOut, Settings, Server, ShieldCheck,
  BarChart3, Activity, HardDrive, Archive, Bell, Users, Layers, Megaphone, ScrollText, ShieldAlert,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useRole } from "@/hooks/use-role";

export function CommandPalette({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const navigate = useNavigate();
  const { isAdmin } = useRole();

  const go = (path: string) => {
    onOpenChange(false);
    navigate({ to: path as never });
  };

  const signOut = async () => {
    onOpenChange(false);
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Type a command or search…" />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Navigation">
          <CommandItem onSelect={() => go("/dashboard")}><LayoutDashboard className="mr-2 h-4 w-4" />Dashboard</CommandItem>
          <CommandItem onSelect={() => go("/projects")}><FolderGit2 className="mr-2 h-4 w-4" />Projects</CommandItem>
          <CommandItem onSelect={() => go("/deployments")}><Rocket className="mr-2 h-4 w-4" />Deployments</CommandItem>
          <CommandItem onSelect={() => go("/domains")}><Globe className="mr-2 h-4 w-4" />Domains</CommandItem>
          <CommandItem onSelect={() => go("/ssl")}><ShieldCheck className="mr-2 h-4 w-4" />SSL</CommandItem>
          <CommandItem onSelect={() => go("/hosting")}><Server className="mr-2 h-4 w-4" />Hosting</CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Insights">
          <CommandItem onSelect={() => go("/analytics")}><BarChart3 className="mr-2 h-4 w-4" />Analytics</CommandItem>
          <CommandItem onSelect={() => go("/performance")}><Activity className="mr-2 h-4 w-4" />Performance</CommandItem>
          <CommandItem onSelect={() => go("/bandwidth")}><HardDrive className="mr-2 h-4 w-4" />Bandwidth</CommandItem>
          <CommandItem onSelect={() => go("/backups")}><Archive className="mr-2 h-4 w-4" />Backups</CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Account">
          <CommandItem onSelect={() => go("/billing")}><CreditCard className="mr-2 h-4 w-4" />Billing</CommandItem>
          <CommandItem onSelect={() => go("/notifications")}><Bell className="mr-2 h-4 w-4" />Notifications</CommandItem>
          <CommandItem onSelect={() => go("/support")}><LifeBuoy className="mr-2 h-4 w-4" />Support</CommandItem>
          <CommandItem onSelect={() => go("/settings")}><Settings className="mr-2 h-4 w-4" />Settings</CommandItem>
        </CommandGroup>
        {isAdmin && (
          <>
            <CommandSeparator />
            <CommandGroup heading="Admin">
              <CommandItem onSelect={() => go("/admin")}><ShieldAlert className="mr-2 h-4 w-4" />Admin console</CommandItem>
              <CommandItem onSelect={() => go("/admin/users")}><Users className="mr-2 h-4 w-4" />Users</CommandItem>
              <CommandItem onSelect={() => go("/admin/projects")}><FolderGit2 className="mr-2 h-4 w-4" />All projects</CommandItem>
              <CommandItem onSelect={() => go("/admin/invoices")}><CreditCard className="mr-2 h-4 w-4" />Revenue</CommandItem>
              <CommandItem onSelect={() => go("/admin/plans")}><Layers className="mr-2 h-4 w-4" />Plans</CommandItem>
              <CommandItem onSelect={() => go("/admin/broadcasts")}><Megaphone className="mr-2 h-4 w-4" />Broadcasts</CommandItem>
              <CommandItem onSelect={() => go("/admin/logs")}><ScrollText className="mr-2 h-4 w-4" />Activity</CommandItem>
              <CommandItem onSelect={() => go("/admin/payment-methods")}><CreditCard className="mr-2 h-4 w-4" />Payment methods</CommandItem>
            </CommandGroup>
          </>
        )}
        <CommandSeparator />
        <CommandGroup>
          <CommandItem onSelect={signOut}><LogOut className="mr-2 h-4 w-4" />Sign out</CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
