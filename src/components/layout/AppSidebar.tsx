import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import {
  LayoutDashboard, Server, FolderGit2, Globe, ShieldCheck, Rocket, BarChart3,
  Activity, HardDrive, Network, Archive, CreditCard, Receipt, LifeBuoy,
  Bell, User as UserIcon, Settings, LogOut,
} from "lucide-react";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel,
  SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";
import { Logo } from "@/components/brand/Logo";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

type Item = { title: string; url: string; icon: React.ComponentType<{ className?: string }> };

const groups: { label: string; items: Item[] }[] = [
  {
    label: "Overview",
    items: [
      { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
    ],
  },
  {
    label: "Infrastructure",
    items: [
      { title: "Hosting", url: "/dashboard", icon: Server },
      { title: "Projects", url: "/dashboard", icon: FolderGit2 },
      { title: "Domains", url: "/dashboard", icon: Globe },
      { title: "SSL", url: "/dashboard", icon: ShieldCheck },
      { title: "Deployments", url: "/dashboard", icon: Rocket },
      { title: "DNS", url: "/dashboard", icon: Network },
    ],
  },
  {
    label: "Insights",
    items: [
      { title: "Analytics", url: "/dashboard", icon: BarChart3 },
      { title: "Performance", url: "/dashboard", icon: Activity },
      { title: "Bandwidth", url: "/dashboard", icon: HardDrive },
      { title: "Backups", url: "/dashboard", icon: Archive },
    ],
  },
  {
    label: "Account",
    items: [
      { title: "Billing", url: "/dashboard", icon: CreditCard },
      { title: "Invoices", url: "/dashboard", icon: Receipt },
      { title: "Support", url: "/dashboard", icon: LifeBuoy },
      { title: "Notifications", url: "/dashboard", icon: Bell },
      { title: "Profile", url: "/dashboard", icon: UserIcon },
      { title: "Settings", url: "/dashboard", icon: Settings },
    ],
  },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const pathname = useRouterState({ select: (r) => r.location.pathname });
  const navigate = useNavigate();

  const isActive = (url: string) => pathname === url;

  async function handleSignOut() {
    await supabase.auth.signOut();
    toast.success("Signed out");
    navigate({ to: "/auth", replace: true });
  }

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
