import { useNavigate } from "@tanstack/react-router";
import {
  CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator,
} from "@/components/ui/command";
import {
  LayoutDashboard, Rocket, Globe, FolderGit2, CreditCard, LifeBuoy, LogOut, Settings, Server, ShieldCheck,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export function CommandPalette({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const navigate = useNavigate();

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
          <CommandItem onSelect={() => go("/domains")}><ShieldCheck className="mr-2 h-4 w-4" />SSL</CommandItem>
          <CommandItem onSelect={() => go("/dashboard")}><Server className="mr-2 h-4 w-4" />Hosting</CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Account">
          <CommandItem onSelect={() => go("/billing")}><CreditCard className="mr-2 h-4 w-4" />Billing</CommandItem>
          <CommandItem onSelect={() => go("/notifications")}><LifeBuoy className="mr-2 h-4 w-4" />Notifications</CommandItem>
          <CommandItem onSelect={() => go("/settings")}><Settings className="mr-2 h-4 w-4" />Settings</CommandItem>
          <CommandItem onSelect={signOut}><LogOut className="mr-2 h-4 w-4" />Sign out</CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
