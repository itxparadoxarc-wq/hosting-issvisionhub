import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as supabase } from "./client-kYOMGvk2.mjs";
// node_modules/.nitro/vite/services/ssr/assets/use-role-BtvPL63n.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var roleCache;
var rolePromise = null;
function clearRoleCache() {
	roleCache = void 0;
	rolePromise = null;
}
async function getRoleOnce() {
	if (roleCache !== void 0) return roleCache;
	if (rolePromise) return rolePromise;
	rolePromise = (async () => {
		const { data: u } = await supabase.auth.getSession().then((r) => ({ data: { user: r.data.session?.user ?? null } }));
		if (!u.user) return null;
		const { data } = await supabase.from("user_roles").select("role").eq("user_id", u.user.id).order("role", { ascending: true }).maybeSingle();
		return data?.role ?? "client";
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
function useRole() {
	const [role, setRole] = (0, import_react.useState)(roleCache ?? null);
	const [loading, setLoading] = (0, import_react.useState)(roleCache === void 0);
	(0, import_react.useEffect)(() => {
		let alive = true;
		const { data: sub } = supabase.auth.onAuthStateChange((event) => {
			if (event === "SIGNED_IN" || event === "SIGNED_OUT" || event === "USER_UPDATED") {
				clearRoleCache();
				if (alive) {
					setRole(null);
					setLoading(event !== "SIGNED_OUT");
				}
				if (event === "SIGNED_IN" || event === "USER_UPDATED") getRoleOnce().then((nextRole) => {
					if (alive) {
						setRole(nextRole);
						setLoading(false);
					}
				}).catch(() => {
					if (alive) setLoading(false);
				});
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
	return {
		role,
		loading,
		isAdmin: role === "admin"
	};
}
export { useRole as t };
