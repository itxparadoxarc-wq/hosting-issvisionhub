import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export type AppRole = "admin" | "client" | null;

let roleCache: AppRole | undefined;
let rolePromise: Promise<AppRole> | null = null;

export function clearRoleCache() {
  roleCache = undefined;
  rolePromise = null;
}

async function getRoleOnce() {
  if (roleCache !== undefined) return roleCache;
  if (rolePromise) return rolePromise;

  rolePromise = (async () => {
    const { data: u } = await supabase.auth.getSession().then(r => ({ data: { user: r.data.session?.user ?? null } }));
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
    const { data: sub } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_IN" || event === "SIGNED_OUT" || event === "USER_UPDATED") {
        clearRoleCache();
        if (alive) {
          setRole(null);
          setLoading(event !== "SIGNED_OUT");
        }
        if (event === "SIGNED_IN" || event === "USER_UPDATED") {
          void getRoleOnce().then((nextRole) => {
            if (alive) {
              setRole(nextRole);
              setLoading(false);
            }
          }).catch(() => {
            if (alive) setLoading(false);
          });
        }
      }
    });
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
      sub.subscription.unsubscribe();
    };
  }, []);

  return { role, loading, isAdmin: role === "admin" };
}
