import { r as __toESM } from "../_runtime.mjs";
import { t as __exportAll } from "./rolldown-runtime-D3KUYPsf.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { t as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { Gt as redirect, c as lazyRouteComponent, d as Link, l as createFileRoute, m as useRouter, n as Scripts, o as createRouter, r as HeadContent, s as Outlet, u as createRootRouteWithContext } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { a as stringType, i as objectType } from "../_libs/zod.mjs";
import { t as Toaster$1 } from "../_libs/sonner.mjs";
import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
import { t as supabase } from "./client-kYOMGvk2.mjs";
// node_modules/.nitro/vite/services/ssr/assets/router-hMk9wv4p.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-18AIqE5W.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
}
var Toaster = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-8xl font-bold text-gradient-brand",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-lg bg-gradient-brand px-5 py-2.5 text-sm font-semibold text-[oklch(0.14_0.03_250)] shadow-glow transition-transform hover:scale-[1.02]",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-lg bg-gradient-brand px-5 py-2.5 text-sm font-semibold text-[oklch(0.14_0.03_250)] shadow-glow",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-lg border border-border bg-card px-5 py-2.5 text-sm font-medium",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$16 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "ISS VisionHub — Managed Hosting Portal" },
			{
				name: "description",
				content: "Premium white-label managed hosting by ISS VisionHub. Deploy, scale and monitor with enterprise-grade infrastructure."
			},
			{
				name: "author",
				content: "ISS VisionHub"
			},
			{
				property: "og:title",
				content: "ISS VisionHub — Managed Hosting Portal"
			},
			{
				property: "og:description",
				content: "Premium white-label managed hosting by ISS VisionHub. Deploy, scale and monitor with enterprise-grade infrastructure."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "theme-color",
				content: "#050B1F"
			},
			{
				name: "twitter:title",
				content: "ISS VisionHub — Managed Hosting Portal"
			},
			{
				name: "twitter:description",
				content: "Premium white-label managed hosting by ISS VisionHub. Deploy, scale and monitor with enterprise-grade infrastructure."
			},
			{
				property: "og:image",
				content: "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/c2e6497a-5b35-4f5b-b0e2-bc3c4fc4fd61"
			},
			{
				name: "twitter:image",
				content: "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/c2e6497a-5b35-4f5b-b0e2-bc3c4fc4fd61"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/favicon.ico",
				type: "image/x-icon"
			},
			{
				rel: "shortcut icon",
				href: "/favicon.ico",
				type: "image/x-icon"
			},
			{
				rel: "apple-touch-icon",
				href: "/logo.png"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$16.useRouteContext();
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		const { data: sub } = supabase.auth.onAuthStateChange((event) => {
			if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
			router.invalidate();
			if (event !== "SIGNED_OUT") queryClient.invalidateQueries();
		});
		return () => sub.subscription.unsubscribe();
	}, [router, queryClient]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(QueryClientProvider, {
		client: queryClient,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
			richColors: true,
			position: "top-right",
			theme: "dark"
		})]
	});
}
var $$splitComponentImporter$15 = () => import("./routes-DzGSp7Bd.mjs");
var Route$15 = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: "ISS VisionHub — Managed Hosting Portal" },
		{
			name: "description",
			content: "Premium white-label managed hosting by ISS VisionHub. Deploy, scale and monitor with enterprise-grade infrastructure."
		},
		{
			property: "og:title",
			content: "ISS VisionHub — Managed Hosting Portal"
		},
		{
			property: "og:description",
			content: "Premium white-label managed hosting by ISS VisionHub. Deploy, scale and monitor with enterprise-grade infrastructure."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$15, "component")
});
var $$splitComponentImporter$14 = () => import("./route-0VbY2k_3.mjs");
var Route$14 = createFileRoute("/_authenticated")({
	ssr: false,
	beforeLoad: async () => {
		const { data, error } = await supabase.auth.getSession();
		if (error || !data.session?.user) throw redirect({ to: "/auth" });
		const { data: profile } = await supabase.from("profiles").select("is_active").eq("id", data.session.user.id).maybeSingle();
		if (!profile?.is_active) {
			await supabase.auth.signOut({ scope: "local" });
			throw redirect({ to: "/auth" });
		}
		return { user: data.session.user };
	},
	component: lazyRouteComponent($$splitComponentImporter$14, "component")
});
var $$splitComponentImporter$13 = () => import("./auth-Cnc12RmJ.mjs");
var Route$13 = createFileRoute("/auth")({
	head: () => ({ meta: [{ title: "Sign in — ISS VisionHub Portal" }, {
		name: "description",
		content: "Sign in or activate your ISS VisionHub managed hosting portal account."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$13, "component")
});
var $$splitComponentImporter$12 = () => import("./checkout-LInQXzrR.mjs");
var Route$12 = createFileRoute("/checkout")({
	validateSearch: (s) => ({ plan: typeof s.plan === "string" ? s.plan : "business" }),
	head: () => ({ meta: [{ title: "Checkout — ISS VisionHub" }] }),
	component: lazyRouteComponent($$splitComponentImporter$12, "component")
});
var $$splitComponentImporter$11 = () => import("./reset-password-42PWEViS.mjs");
var searchSchema = objectType({
	token: stringType().optional(),
	code: stringType().optional()
});
var Route$11 = createFileRoute("/reset-password")({
	head: () => ({ meta: [{ title: "Reset password — ISS VisionHub" }] }),
	validateSearch: searchSchema,
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
var $$splitComponentImporter$10 = () => import("./route-DiECzKWZ.mjs");
var adminCheckCache = null;
var Route$10 = createFileRoute("/_authenticated/admin")({
	ssr: false,
	beforeLoad: async () => {
		const { data: s } = await supabase.auth.getSession();
		const user = s.session?.user;
		if (!user) throw redirect({ to: "/auth" });
		if (adminCheckCache?.userId === user.id) {
			if (!adminCheckCache.isAdmin) throw redirect({ to: "/dashboard" });
			return;
		}
		const { data } = await supabase.from("user_roles").select("role").eq("user_id", user.id).eq("role", "admin").maybeSingle();
		adminCheckCache = {
			userId: user.id,
			isAdmin: !!data
		};
		if (!data) throw redirect({ to: "/dashboard" });
	},
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
var $$splitComponentImporter$9 = () => import("./billing-lmaB6gPQ.mjs");
var Route$9 = createFileRoute("/_authenticated/billing")({
	head: () => ({ meta: [{ title: "Billing — ISS VisionHub Portal" }, {
		name: "description",
		content: "View your hosting subscription, payment method on file, and monthly invoices."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var $$splitComponentImporter$8 = () => import("./dashboard-DSu9Prx6.mjs");
var Route$8 = createFileRoute("/_authenticated/dashboard")({
	head: () => ({ meta: [{ title: "Dashboard — ISS VisionHub Portal" }] }),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./settings-BtVN_A1S.mjs");
var Route$7 = createFileRoute("/_authenticated/settings")({
	head: () => ({ meta: [{ title: "Settings — ISS VisionHub Portal" }] }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./admin-aogAYmGm.mjs");
var Route$6 = createFileRoute("/_authenticated/admin/")({
	head: () => ({ meta: [{ title: "Admin — ISS VisionHub Portal" }] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./access-codes-IHmtQZmD.mjs");
var Route$5 = createFileRoute("/_authenticated/admin/access-codes")({
	head: () => ({ meta: [{ title: "Access codes — Admin — ISS VisionHub" }] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./invoices-jDjk9SGN.mjs");
var Route$4 = createFileRoute("/_authenticated/admin/invoices")({
	head: () => ({ meta: [{ title: "Revenue — Admin — ISS VisionHub" }] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./payment-methods-DKBm3F9F.mjs");
var Route$3 = createFileRoute("/_authenticated/admin/payment-methods")({
	head: () => ({ meta: [{ title: "Payment methods — Admin" }] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./plan-requests-DRtr-CPo.mjs");
var Route$2 = createFileRoute("/_authenticated/admin/plan-requests")({
	head: () => ({ meta: [{ title: "Plan requests — Admin — ISS VisionHub" }] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./plans-DRIdECBL.mjs");
var Route$1 = createFileRoute("/_authenticated/admin/plans")({
	head: () => ({ meta: [{ title: "Plans — Admin — ISS VisionHub" }] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./users-2RTkdZ_m.mjs");
var Route = createFileRoute("/_authenticated/admin/users")({
	head: () => ({ meta: [{ title: "Users — Admin — ISS VisionHub" }] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var IndexRoute = Route$15.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$16
});
var AuthenticatedRouteRoute = Route$14.update({
	id: "/_authenticated",
	getParentRoute: () => Route$16
});
var AuthRoute = Route$13.update({
	id: "/auth",
	path: "/auth",
	getParentRoute: () => Route$16
});
var CheckoutRoute = Route$12.update({
	id: "/checkout",
	path: "/checkout",
	getParentRoute: () => Route$16
});
var ResetPasswordRoute = Route$11.update({
	id: "/reset-password",
	path: "/reset-password",
	getParentRoute: () => Route$16
});
var AuthenticatedAdminRouteRoute = Route$10.update({
	id: "/admin",
	path: "/admin",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedBillingRoute = Route$9.update({
	id: "/billing",
	path: "/billing",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedDashboardRoute = Route$8.update({
	id: "/dashboard",
	path: "/dashboard",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedSettingsRoute = Route$7.update({
	id: "/settings",
	path: "/settings",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedAdminIndexRoute = Route$6.update({
	id: "/",
	path: "/",
	getParentRoute: () => AuthenticatedAdminRouteRoute
});
var AuthenticatedAdminRouteRouteChildren = {
	AuthenticatedAdminAccessCodesRoute: Route$5.update({
		id: "/access-codes",
		path: "/access-codes",
		getParentRoute: () => AuthenticatedAdminRouteRoute
	}),
	AuthenticatedAdminInvoicesRoute: Route$4.update({
		id: "/invoices",
		path: "/invoices",
		getParentRoute: () => AuthenticatedAdminRouteRoute
	}),
	AuthenticatedAdminPaymentMethodsRoute: Route$3.update({
		id: "/payment-methods",
		path: "/payment-methods",
		getParentRoute: () => AuthenticatedAdminRouteRoute
	}),
	AuthenticatedAdminPlanRequestsRoute: Route$2.update({
		id: "/plan-requests",
		path: "/plan-requests",
		getParentRoute: () => AuthenticatedAdminRouteRoute
	}),
	AuthenticatedAdminPlansRoute: Route$1.update({
		id: "/plans",
		path: "/plans",
		getParentRoute: () => AuthenticatedAdminRouteRoute
	}),
	AuthenticatedAdminUsersRoute: Route.update({
		id: "/users",
		path: "/users",
		getParentRoute: () => AuthenticatedAdminRouteRoute
	}),
	AuthenticatedAdminIndexRoute
};
var AuthenticatedRouteRouteChildren = {
	AuthenticatedAdminRouteRoute: AuthenticatedAdminRouteRoute._addFileChildren(AuthenticatedAdminRouteRouteChildren),
	AuthenticatedBillingRoute,
	AuthenticatedDashboardRoute,
	AuthenticatedSettingsRoute
};
var rootRouteChildren = {
	IndexRoute,
	AuthenticatedRouteRoute: AuthenticatedRouteRoute._addFileChildren(AuthenticatedRouteRouteChildren),
	AuthRoute,
	CheckoutRoute,
	ResetPasswordRoute
};
var routeTree = Route$16._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
var getRouter = () => {
	const queryClient = new QueryClient({ defaultOptions: { queries: {
		staleTime: 6e4,
		gcTime: 3e5,
		refetchOnWindowFocus: false,
		retry: 1
	} } });
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreload: "intent",
		defaultPreloadStaleTime: 0,
		defaultPendingMs: 200,
		defaultPendingMinMs: 100
	});
};
export { Route$14 as i, Route$8 as n, Route$12 as r, router_exports as t };
