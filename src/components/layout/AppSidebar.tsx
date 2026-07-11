import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import {
  LayoutDashboard, Server, FolderGit2, Globe, ShieldCheck, Rocket, BarChart3,
  Activity, HardDrive, Archive, CreditCard, Receipt, LifeBuoy,
  Bell, User as UserIcon, Settings, LogOut, ShieldAlert, Users, Layers, ScrollText, Megaphone,
} from "lucide-react";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel,
  SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";
import { Logo } from "@/components/brand/Logo";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useRole } from "@/hooks/use-role";

type Item = { title: string; url: string; icon: React.ComponentType<{ className?: string }> };

const clientGroups: { label: string; items: Item[] }[] = [
  { label: "Overview", items: [{ title: "Dashboard", url: "/dashboard", icon: LayoutDashboard }] },
  {
    label: "Infrastructure",
    items: [
      { title: "Projects", url: "/projects", icon: FolderGit2 },
      { title: "Deployments", url: "/deployments", icon: Rocket },
      { title: "Domains", url: "/domains", icon: Globe },
      { title: "SSL", url: "/ssl", icon: ShieldCheck },
      { title: "Hosting", url: "/hosting", icon: Server },
    ],
  },
  {
    label: "Insights",
    items: [
      { title: "Analytics", url: "/analytics", icon: BarChart3 },
      { title: "Performance", url: "/performance", icon: Activity },
      { title: "Bandwidth", url: "/bandwidth", icon: HardDrive },
      { title: "Backups", url: "/backups", icon: Archive },
    ],
  },
  {
    label: "Account",
    items: [
      { title: "Billing", url: "/billing", icon: CreditCard },
      { title: "Invoices", url: "/billing", icon: Receipt },
      { title: "Notifications", url: "/notifications", icon: Bell },
      { title: "Support", url: "/support", icon: LifeBuoy },
      { title: "Profile", url: "/settings", icon: UserIcon },
      { title: "Settings", url: "/settings", icon: Settings },
    ],
  },
];

const adminGroup: { label: string; items: Item[] } = {
  label: "Admin",
  items: [
    { title: "Console", url: "/admin", icon: ShieldAlert },
    { title: "Users", url: "/admin/users", icon: Users },
    { title: "All projects", url: "/admin/projects", icon: FolderGit2 },
    { title: "Revenue", url: "/admin/invoices", icon: Receipt },
    { title: "Plans", url: "/admin/plans", icon: Layers },
    { title: "Broadcasts", url: "/admin/broadcasts", icon: Megaphone },
    { title: "Activity", url: "/admin/logs", icon: ScrollText },
    { title: "Payment methods", url: "/admin/payment-methods", icon: CreditCard },
  ],
};

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const pathname = useRouterState({ select: (r) => r.location.pathname });
  const navigate = useNavigate();
  const { isAdmin } = useRole();

  const isActive = (url: string) => pathname === url;

  async function handleSignOut() {
    await supabase.auth.signOut();
    toast.success("Signed out");
    navigate({ to: "/auth", replace: true });
  }

  const groups = isAdmin ? [...clientGroups, adminGroup] : clientGroups;

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border">
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex h-14 items-center px-2">
          <Logo collapsed={collapsed} />
        </div>
      </SidebarHeader>
      <SidebarContent className="gap-0">
        {groups.map((g) => (
          <SidebarGroup key={g.label}>
            {!collapsed && (
              <SidebarGroupLabel className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                {g.label}
              </SidebarGroupLabel>
            )}
            <SidebarGroupContent>
              <SidebarMenu>
                {g.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild isActive={isActive(item.url)} tooltip={item.title}>
                      <Link to={item.url} className="group relative flex items-center gap-2.5">
                        <item.icon className="h-4 w-4 shrink-0" />
                        <span>{item.title}</span>
                        {isActive(item.url) && (
                          <span className="absolute inset-y-1 left-0 w-0.5 rounded-r bg-gradient-brand" />
                        )}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton onClick={handleSignOut} tooltip="Sign out">
              <LogOut className="h-4 w-4" />
              <span>Sign out</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
