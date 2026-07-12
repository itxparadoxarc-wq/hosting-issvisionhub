import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";

let adminCheckCache: { userId: string; isAdmin: boolean } | null = null;

export const Route = createFileRoute("/_authenticated/admin")({
  ssr: false,
  beforeLoad: async () => {
    const { data: s } = await supabase.auth.getSession();
    const user = s.session?.user;
    if (!user) throw redirect({ to: "/auth" });

    if (adminCheckCache?.userId === user.id) {
      if (!adminCheckCache.isAdmin) throw redirect({ to: "/dashboard" });
      return;
    }

    const { data } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", user.id)
      .eq("role", "admin")
      .maybeSingle();
    adminCheckCache = { userId: user.id, isAdmin: !!data };
    if (!data) throw redirect({ to: "/dashboard" });
  },
  component: () => <Outlet />,
});

