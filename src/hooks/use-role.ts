import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export type AppRole = "admin" | "client" | null;

let roleCache: AppRole | undefined;
let rolePromise: Promise<AppRole> | null = null;

async function getRoleOnce() {
  if (roleCache !== undefined) return roleCache;
  if (rolePromise) return rolePromise;

  rolePromise = (async () => {
    const { data: u } = await supabase.auth.getUser();
    if (!u.user) return null;
    const { data } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", u.user.id)
      .order("role", { ascending: true })
      .maybeSingle();

    return ((data?.role as AppRole) ?? "client") satisfies AppRole;
  })().then((role) => {
    roleCache = role;
    rolePromise = null;
    return role;
  }).catch((error) => {
    rolePromise = null;
    throw error;
  });

  return rolePromise;
}

/** Client-side role fetcher. Returns null while loading. */
export function useRole(): { role: AppRole; loading: boolean; isAdmin: boolean } {
  const [role, setRole] = useState<AppRole>(roleCache ?? null);
  const [loading, setLoading] = useState(roleCache === undefined);

  useEffect(() => {
    let alive = true;
    getRoleOnce().then((nextRole) => {
      if (alive) {
        setRole(nextRole);
        setLoading(false);
      }
    }).catch(() => {
      if (alive) setLoading(false);
    });
    return () => {
      alive = false;
    };
  }, []);

  return { role, loading, isAdmin: role === "admin" };
}
