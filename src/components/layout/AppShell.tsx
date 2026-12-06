import type { ReactNode } from "react";
import { SidebarProvider, SidebarTrigger, SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "./AppSidebar";
import { TopBar } from "./TopBar";
import type { User } from "@supabase/supabase-js";

export function AppShell({ children, user }: { children: ReactNode; user?: User }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="bg-transparent">
        <TopBar user={user}>
          <SidebarTrigger className="-ml-1" />
        </TopBar>
        <main id="main-content" className="flex-1 p-4 pb-24 sm:p-6 sm:pb-24 lg:p-8">
          <div className="mx-auto w-full max-w-[1400px]">{children}</div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
