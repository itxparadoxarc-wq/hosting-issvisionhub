import { lazy, Suspense, type ReactNode, useCallback, useState } from "react";
import { SidebarProvider, SidebarTrigger, SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "./AppSidebar";
import { TopBar } from "./TopBar";
import type { User } from "@supabase/supabase-js";

const CommandPalette = lazy(() => import("./CommandPalette").then((mod) => ({ default: mod.CommandPalette })));

export function AppShell({ children, user }: { children: ReactNode; user?: User }) {
  const [cmdOpen, setCmdOpen] = useState(false);
  const openCommand = useCallback(() => setCmdOpen(true), []);

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="bg-transparent">
        <TopBar user={user} onOpenCommand={openCommand}>
          <SidebarTrigger className="-ml-1" />
        </TopBar>
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto w-full max-w-[1400px]">{children}</div>
        </main>
      </SidebarInset>
      {cmdOpen && (
        <Suspense fallback={null}>
          <CommandPalette open={cmdOpen} onOpenChange={setCmdOpen} />
        </Suspense>
      )}
    </SidebarProvider>
  );
}
