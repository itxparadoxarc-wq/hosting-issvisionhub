import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import {
  LayoutDashboard,
  CreditCard,
  Settings,
  LogOut,
  ShieldAlert,
  Users,
  Receipt,
  Inbox,
  KeyRound,
  Wallet,
  Package,
  ExternalLink,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";
import { Logo } from "@/components/brand/Logo";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useRole } from "@/hooks/use-role";
import { useQueryClient } from "@tanstack/react-query";
import { CONTACT } from "@/lib/contact";

type Item = { title: string; url: string; icon: React.ComponentType<{ className?: string }> };

const clientGroups: { label: string; items: Item[] }[] = [
  {
    label: "Hosting",
    items: [
      { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
      { title: "Billing", url: "/billing", icon: CreditCard },
      { title: "Settings", url: "/settings", icon: Settings },
    ],
  },
];

const adminGroups: { label: string; items: Item[] }[] = [
  {
    label: "Admin",
    items: [
      { title: "Console", url: "/admin", icon: ShieldAlert },
      { title: "Clients", url: "/admin/users", icon: Users },
      { title: "Access codes", url: "/admin/access-codes", icon: KeyRound },
      { title: "Plan requests", url: "/admin/plan-requests", icon: Inbox },
      { title: "Plans", url: "/admin/plans", icon: Package },
      { title: "Invoices", url: "/admin/invoices", icon: Receipt },
      { title: "Payment methods", url: "/admin/payment-methods", icon: Wallet },
    ],
  },
  {
    label: "Account",
    items: [{ title: "Settings", url: "/settings", icon: Settings }],
  },
];

export function AppSidebar() {
  const { state, isMobile, setOpenMobile } = useSidebar();
  const collapsed = state === "collapsed";
  const pathname = useRouterState({ select: (r) => r.location.pathname });
  const navigate = useNavigate();
  const { isAdmin, loading } = useRole();
  const queryClient = useQueryClient();

  // Auto-close the mobile drawer whenever the route changes.
  useEffect(() => {
    if (isMobile) setOpenMobile(false);
  }, [pathname, isMobile, setOpenMobile]);

  const isActive = (url: string) => pathname === url;

  async function handleSignOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    toast.success("Signed out");
    navigate({ to: "/auth", replace: true });
  }

  // Panels are strictly separate — admins see only admin nav, clients see only client nav.
  const groups = loading ? [] : isAdmin ? adminGroups : clientGroups;

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border">
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex h-14 items-center px-1.5">
          <Logo collapsed={collapsed} asLink to={isAdmin ? "/admin" : "/dashboard"} />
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
                {g.items.map((item) => {
                  const active = isActive(item.url);
                  return (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        asChild
                        isActive={active}
                        tooltip={item.title}
                        className="data-[active=true]:bg-primary/12 data-[active=true]:text-primary"
                      >
                        <Link
                          to={item.url}
                          aria-current={active ? "page" : undefined}
                          className="group relative flex items-center gap-2.5"
                        >
                          <item.icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>{item.title}</span>
                          {active && (
                            <span
                              aria-hidden="true"
                              className="absolute inset-y-1 left-0 w-0.5 rounded-r bg-gradient-brand"
                            />
                          )}
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="issvisionhub.online">
              <a
                href={CONTACT.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-muted-foreground hover:text-foreground"
              >
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Main website</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton onClick={handleSignOut} tooltip="Sign out">
              <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Sign out</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
