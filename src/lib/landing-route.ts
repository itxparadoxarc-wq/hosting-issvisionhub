import { supabase } from "@/integrations/supabase/client";

/**
 * Resolve the correct landing route for the currently signed-in user.
 * Admins → /admin, clients → /dashboard.
 */
export async function resolveLandingRoute(): Promise<"/admin" | "/dashboard"> {
  const { data: u } = await supabase.auth.getSession().then(r => ({ data: { user: r.data.session?.user ?? null } }));
  if (!u.user) return "/dashboard";
  const { data } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", u.user.id)
    .eq("role", "admin")
    .maybeSingle();
  return data ? "/admin" : "/dashboard";
}
