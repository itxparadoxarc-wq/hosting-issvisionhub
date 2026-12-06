import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { B as KeyRound, E as Phone, M as Mail, S as Save, X as Earth, g as ShieldCheck, j as MessageCircle, k as Palette, lt as Building2, o as User } from "../_libs/lucide-react.mjs";
import { t as Card } from "./card-BAP2D7UF.mjs";
import { t as Button } from "./button-DtdmR49x.mjs";
import { t as Input } from "./input-DMU-mJ9K.mjs";
import { t as Label } from "./label-DXJFWmyC.mjs";
import { t as Skeleton } from "./skeleton-CrKfahKY.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-OEM11qMU.mjs";
import { t as Switch } from "./switch-CaP-30UK.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-CUUuVetu.mjs";
import { t as supabase } from "./client-kYOMGvk2.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/settings-BtVN_A1S.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var TIMEZONES = [
	"UTC",
	"America/New_York",
	"America/Los_Angeles",
	"Europe/London",
	"Europe/Berlin",
	"Asia/Kolkata",
	"Asia/Singapore",
	"Australia/Sydney"
];
function SettingsPage() {
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [email, setEmail] = (0, import_react.useState)("");
	const [fullName, setFullName] = (0, import_react.useState)("");
	const [company, setCompany] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [whatsapp, setWhatsapp] = (0, import_react.useState)("");
	const [timezone, setTimezone] = (0, import_react.useState)("UTC");
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [notifDeploy, setNotifDeploy] = (0, import_react.useState)(true);
	const [notifBilling, setNotifBilling] = (0, import_react.useState)(true);
	const [notifSecurity, setNotifSecurity] = (0, import_react.useState)(true);
	const [marketing, setMarketing] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		(async () => {
			const { data } = await supabase.auth.getSession().then((r) => ({ data: { user: r.data.session?.user ?? null } }));
			if (!data.user) return;
			setEmail(data.user.email ?? "");
			const { data: p } = await supabase.from("profiles").select("*").eq("id", data.user.id).maybeSingle();
			if (p) {
				setFullName(p.full_name ?? "");
				setCompany(p.company ?? "");
				setPhone(p.phone ?? "");
				setWhatsapp(p.whatsapp ?? "");
				setTimezone(p.timezone ?? "UTC");
			}
			setLoading(false);
		})();
	}, []);
	async function saveProfile() {
		setSaving(true);
		const { data } = await supabase.auth.getSession().then((r) => ({ data: { user: r.data.session?.user ?? null } }));
		if (!data.user) {
			setSaving(false);
			return;
		}
		const { error } = await supabase.from("profiles").update({
			full_name: fullName,
			company,
			phone,
			whatsapp,
			timezone
		}).eq("id", data.user.id);
		setSaving(false);
		if (error) return toast.error(error.message);
		toast.success("Profile saved");
	}
	async function changePassword() {
		const pw = prompt("Enter a new password (min. 8 characters):");
		if (!pw) return;
		if (pw.length < 8) return toast.error("Password must be at least 8 characters");
		const { error } = await supabase.auth.updateUser({ password: pw });
		if (error) return toast.error(error.message);
		toast.success("Password updated");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative overflow-hidden rounded-3xl border border-border bg-gradient-surface p-6 sm:p-8 shadow-elevated",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-none absolute inset-0",
				style: { backgroundImage: "var(--gradient-glow)" }
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground backdrop-blur",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "h-3 w-3" }), " Account"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl",
						children: ["Profile & ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gradient-brand",
							children: "settings"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1.5 text-sm text-muted-foreground",
						children: "Manage your account, security and notifications."
					})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
			defaultValue: "profile",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
					className: "bg-card/60 border border-border",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "profile",
							children: "Profile"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "security",
							children: "Security"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "notifications",
							children: "Notifications"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "appearance",
							children: "Appearance"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "profile",
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
						className: "border-border bg-card p-6 shadow-card",
						children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-3",
							children: Array.from({ length: 5 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-10" }, i))
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-5 sm:grid-cols-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									icon: User,
									label: "Full name",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: fullName,
										onChange: (e) => setFullName(e.target.value),
										placeholder: "Ada Lovelace"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									icon: Mail,
									label: "Email",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: email,
										disabled: true
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									icon: Building2,
									label: "Company",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: company,
										onChange: (e) => setCompany(e.target.value),
										placeholder: "Acme Inc."
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									icon: Phone,
									label: "Phone",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: phone,
										onChange: (e) => setPhone(e.target.value),
										placeholder: "+92 300 123 4567"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									icon: MessageCircle,
									label: "WhatsApp (for ISS VisionHub team)",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: whatsapp,
										onChange: (e) => setWhatsapp(e.target.value),
										placeholder: "+92 300 123 4567"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									icon: Earth,
									label: "Timezone",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
										value: timezone,
										onValueChange: setTimezone,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: TIMEZONES.map((tz) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: tz,
											children: tz
										}, tz)) })]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "sm:col-span-2 flex justify-end",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										onClick: saveProfile,
										disabled: saving,
										className: "bg-gradient-brand text-[oklch(0.14_0.03_250)] font-semibold shadow-glow",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "mr-2 h-4 w-4" }),
											" ",
											saving ? "Saving…" : "Save changes"
										]
									})
								})
							]
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
					value: "security",
					className: "mt-6 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							className: "border-border bg-card p-6 shadow-card",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "h-4 w-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-base font-semibold",
										children: "Password"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm text-muted-foreground",
									children: "Update the password you use to sign in."
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									onClick: changePassword,
									children: "Change password"
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							className: "border-border bg-card p-6 shadow-card",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-base font-semibold",
										children: "Two-factor authentication"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm text-muted-foreground",
									children: "Add an extra layer of security with an authenticator app."
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									disabled: true,
									children: "Coming soon"
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							className: "border-destructive/40 bg-card p-6 shadow-card",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-base font-semibold text-destructive",
									children: "Delete account"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm text-muted-foreground",
									children: "Permanently remove your account and all data."
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									className: "border-destructive/40 text-destructive hover:bg-destructive/10",
									children: "Delete"
								})]
							})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "notifications",
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "border-border bg-card p-6 shadow-card divide-y divide-border",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pref, {
								label: "Deployment updates",
								description: "Success, failure and rollback events.",
								checked: notifDeploy,
								onChange: setNotifDeploy
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pref, {
								label: "Billing & invoices",
								description: "Payment receipts and plan changes.",
								checked: notifBilling,
								onChange: setNotifBilling
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pref, {
								label: "Security alerts",
								description: "New sign-ins, SSL renewals, permission changes.",
								checked: notifSecurity,
								onChange: setNotifSecurity
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pref, {
								label: "Product news",
								description: "Occasional updates about new features.",
								checked: marketing,
								onChange: setMarketing
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "appearance",
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "border-border bg-card p-6 shadow-card",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Palette, { className: "h-4 w-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-base font-semibold",
									children: "Theme"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-muted-foreground",
								children: "This portal is tuned for a premium dark aesthetic."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 grid gap-3 sm:grid-cols-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeSwatch, {
										name: "Deep Space",
										active: true,
										gradient: "var(--gradient-brand)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeSwatch, {
										name: "Aurora",
										gradient: "linear-gradient(135deg,oklch(0.72_0.16_150),oklch(0.68_0.16_230))"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeSwatch, {
										name: "Sunset",
										gradient: "linear-gradient(135deg,oklch(0.72_0.18_35),oklch(0.62_0.22_10))"
									})
								]
							})
						]
					})
				})
			]
		})]
	});
}
function Field({ icon: Icon, label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
			className: "flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-3 w-3" }),
				" ",
				label
			]
		}), children]
	});
}
function Pref({ label, description, checked, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "text-sm font-medium",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "text-xs text-muted-foreground",
			children: description
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
			checked,
			onCheckedChange: onChange
		})]
	});
}
function ThemeSwatch({ name, active, gradient }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		className: `group relative overflow-hidden rounded-xl border p-3 text-left transition-all ${active ? "border-primary/60 shadow-glow" : "border-border hover:border-primary/40"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "h-16 rounded-lg",
			style: { backgroundImage: gradient }
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-3 flex items-center justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-sm font-medium",
				children: name
			}), active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-[10px] font-semibold uppercase tracking-wider text-primary",
				children: "Active"
			})]
		})]
	});
}
export { SettingsPage as component };
