import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export type AppRole = "admin" | "client" | null;

/** Client-side role fetcher. Returns null while loading. */
export function useRole(): { role: AppRole; loading: boolean; isAdmin: boolean } {
  const [role, setRole] = useState<AppRole>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    (async () => {
      const { data: u } = await supabase.auth.getUser();
      if (!u.user) {
        if (alive) {
          setRole(null);
          setLoading(false);
        }
        return;
      }
      const { data } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", u.user.id)
        .order("role", { ascending: true })
        .maybeSingle();
      if (alive) {
        setRole((data?.role as AppRole) ?? "client");
        setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  return { role, loading, isAdmin: role === "admin" };
}
