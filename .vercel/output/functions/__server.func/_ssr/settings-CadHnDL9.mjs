import { r as __toESM } from "../_runtime.mjs";
import { f as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { n as useServerFn } from "./createSsrRpc-CpdDZj6v.mjs";
import { B as KeyRound, E as Phone, I as LoaderCircle, J as EyeOff, M as Mail, Q as Earth, S as Save, dt as Building2, g as ShieldCheck, k as Palette, o as User, q as Eye, ut as Check } from "../_libs/lucide-react.mjs";
import { i as WhatsAppBadgeIcon } from "./PaymentBrandIcons-B1zLjzmZ.mjs";
import { t as PageHero } from "./PageHero-Cb0yXr_S.mjs";
import { t as Card } from "./card-CmoncDWS.mjs";
import { t as Button } from "./button-Dzepmjct.mjs";
import { t as Input } from "./input-HLOrcZvF.mjs";
import { t as Label } from "./label-9NS3jn5m.mjs";
import { t as Skeleton } from "./skeleton-B2_gFjVr.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-B_4huDVz.mjs";
import { t as Switch } from "./switch-DKxNy7GT.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-cwshh8xg.mjs";
import { a as AlertDialogFooter, i as AlertDialogDescription, n as AlertDialogCancel, o as AlertDialogHeader, r as AlertDialogContent, s as AlertDialogTitle, t as AlertDialog } from "./alert-dialog-B184w1MK.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-C4qdpxtw.mjs";
import { t as supabase } from "./client-kYOMGvk2.mjs";
import { a as deleteMyAccount } from "./admin.functions-BK63k09k.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { y as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/settings-CadHnDL9.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var TIMEZONES = [
	"UTC",
	"Asia/Karachi",
	"America/New_York",
	"America/Los_Angeles",
	"Europe/London",
	"Europe/Berlin",
	"Asia/Dubai",
	"Asia/Kolkata",
	"Asia/Singapore",
	"Australia/Sydney"
];
function SettingsPage() {
	const navigate = useNavigate();
	const deleteAccountFn = useServerFn(deleteMyAccount);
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
	const [themeMode, setThemeMode] = (0, import_react.useState)("dark");
	const [pwOpen, setPwOpen] = (0, import_react.useState)(false);
	const [newPassword, setNewPassword] = (0, import_react.useState)("");
	const [confirmPassword, setConfirmPassword] = (0, import_react.useState)("");
	const [showPw, setShowPw] = (0, import_react.useState)(false);
	const [pwError, setPwError] = (0, import_react.useState)(null);
	const [pwSaving, setPwSaving] = (0, import_react.useState)(false);
	const [deleteOpen, setDeleteOpen] = (0, import_react.useState)(false);
	const [deleteConfirmText, setDeleteConfirmText] = (0, import_react.useState)("");
	const [deleting, setDeleting] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		try {
			const saved = localStorage.getItem("iss-theme");
			setThemeMode(saved === "light" ? "light" : "dark");
		} catch {
			setThemeMode("dark");
		}
		(async () => {
			const { data } = await supabase.auth.getSession().then((r) => ({ data: { user: r.data.session?.user ?? null } }));
			if (!data.user) return;
			setEmail(data.user.email ?? "");
			const metaPrefs = data.user.user_metadata?.notification_prefs;
			if (metaPrefs) {
				if (typeof metaPrefs.deploy === "boolean") setNotifDeploy(metaPrefs.deploy);
				if (typeof metaPrefs.billing === "boolean") setNotifBilling(metaPrefs.billing);
				if (typeof metaPrefs.security === "boolean") setNotifSecurity(metaPrefs.security);
				if (typeof metaPrefs.marketing === "boolean") setMarketing(metaPrefs.marketing);
			}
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
	async function saveProfile(e) {
		e.preventDefault();
		setSaving(true);
		const { data } = await supabase.auth.getSession().then((r) => ({ data: { user: r.data.session?.user ?? null } }));
		if (!data.user) {
			setSaving(false);
			return;
		}
		const { error } = await supabase.from("profiles").update({
			full_name: fullName.trim(),
			company: company.trim(),
			phone: phone.trim(),
			whatsapp: whatsapp.trim(),
			timezone
		}).eq("id", data.user.id);
		setSaving(false);
		if (error) return toast.error(error.message);
		toast.success("Profile saved");
	}
	async function submitPasswordChange(e) {
		e.preventDefault();
		setPwError(null);
		if (newPassword.length < 8) {
			setPwError("Password must be at least 8 characters");
			return;
		}
		if (newPassword !== confirmPassword) {
			setPwError("Passwords do not match");
			return;
		}
		setPwSaving(true);
		const { error } = await supabase.auth.updateUser({ password: newPassword });
		setPwSaving(false);
		if (error) {
			setPwError(error.message);
			return;
		}
		toast.success("Password updated");
		setPwOpen(false);
		setNewPassword("");
		setConfirmPassword("");
	}
	async function updateNotificationPref(key, value) {
		const next = {
			deploy: key === "deploy" ? value : notifDeploy,
			billing: key === "billing" ? value : notifBilling,
			security: key === "security" ? value : notifSecurity,
			marketing: key === "marketing" ? value : marketing
		};
		if (key === "deploy") setNotifDeploy(value);
		if (key === "billing") setNotifBilling(value);
		if (key === "security") setNotifSecurity(value);
		if (key === "marketing") setMarketing(value);
		const { error } = await supabase.auth.updateUser({ data: { notification_prefs: next } });
		if (error) {
			toast.error("Could not save preference");
			return;
		}
		toast.success("Preference saved");
	}
	function applyTheme(mode) {
		setThemeMode(mode);
		try {
			localStorage.setItem("iss-theme", mode);
		} catch {}
		if (mode === "light") document.documentElement.classList.add("light");
		else document.documentElement.classList.remove("light");
		toast.success(mode === "light" ? "Light theme active" : "Deep Space theme active");
	}
	async function confirmDeleteAccount() {
		if (deleteConfirmText.trim().toUpperCase() !== "DELETE") return;
		setDeleting(true);
		try {
			await deleteAccountFn();
			await supabase.auth.signOut({ scope: "local" });
			toast.success("Account deactivated");
			navigate({
				to: "/auth",
				replace: true
			});
		} catch (e) {
			toast.error(e instanceof Error ? e.message : "Could not deactivate account");
		} finally {
			setDeleting(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6 animate-fade-in",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
				eyebrow: "Account",
				icon: User,
				title: "Profile &",
				accent: "settings",
				description: "Manage your contact profile, password security, notification preferences, and portal appearance."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
				defaultValue: "profile",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
						className: "h-auto w-full flex-wrap justify-start gap-1 border border-border bg-card p-1 sm:w-fit",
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
							className: "border-border bg-card p-5 sm:p-6 shadow-card",
							children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-3",
								children: Array.from({ length: 5 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-11" }, i))
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: saveProfile,
								className: "grid gap-5 sm:grid-cols-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										id: "set-fullname",
										icon: User,
										label: "Full name",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "set-fullname",
											autoComplete: "name",
											className: "h-11 bg-background/60",
											value: fullName,
											onChange: (e) => setFullName(e.target.value),
											placeholder: "Ali Khan"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										id: "set-email",
										icon: Mail,
										label: "Email",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "set-email",
											className: "h-11 bg-background/40",
											value: email,
											disabled: true
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										id: "set-company",
										icon: Building2,
										label: "Company / Brand",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "set-company",
											autoComplete: "organization",
											className: "h-11 bg-background/60",
											value: company,
											onChange: (e) => setCompany(e.target.value),
											placeholder: "Acme Inc."
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										id: "set-phone",
										icon: Phone,
										label: "Phone",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "set-phone",
											type: "tel",
											inputMode: "tel",
											autoComplete: "tel",
											className: "h-11 bg-background/60",
											value: phone,
											onChange: (e) => setPhone(e.target.value),
											placeholder: "+92 300 123 4567"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										id: "set-wa",
										icon: WhatsAppBadgeIcon,
										label: "WhatsApp (for ISS VisionHub team)",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "set-wa",
											type: "tel",
											inputMode: "tel",
											className: "h-11 bg-background/60",
											value: whatsapp,
											onChange: (e) => setWhatsapp(e.target.value),
											placeholder: "+92 300 123 4567"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										id: "set-tz",
										icon: Earth,
										label: "Timezone",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
											value: timezone,
											onValueChange: setTimezone,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
												id: "set-tz",
												className: "h-11 bg-background/60",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: TIMEZONES.map((tz) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
												value: tz,
												children: tz
											}, tz)) })]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex justify-end sm:col-span-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											type: "submit",
											disabled: saving,
											className: "h-11 bg-gradient-brand font-semibold text-primary-foreground shadow-glow",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, {
												className: "h-4 w-4",
												"aria-hidden": "true"
											}), saving ? "Saving…" : "Save changes"]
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
								className: "border-border bg-card p-5 sm:p-6 shadow-card",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, {
											className: "h-4 w-4 text-primary",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-display text-base font-semibold",
											children: "Password"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-sm text-muted-foreground",
										children: "Update the password you use to sign in to the portal."
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "outline",
										className: "h-10 shrink-0",
										onClick: () => setPwOpen(true),
										children: "Change password"
									})]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
								className: "border-border bg-card p-5 sm:p-6 shadow-card",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
											className: "h-4 w-4 text-primary",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-display text-base font-semibold",
											children: "Two-factor authentication"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-sm text-muted-foreground",
										children: "Authenticator app MFA protection is being rolled out to client accounts."
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "inline-flex h-9 shrink-0 items-center rounded-lg border border-border bg-background/50 px-3 text-xs font-medium text-muted-foreground",
										children: "Coming soon"
									})]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
								className: "border-destructive/40 bg-card p-5 sm:p-6 shadow-card",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-base font-semibold text-destructive",
										children: "Deactivate account"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-sm text-muted-foreground",
										children: "Disable portal access for this account immediately. Contact support if you need to restore access later."
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "outline",
										className: "h-10 shrink-0 border-destructive/40 text-destructive hover:bg-destructive/10 hover:text-destructive",
										onClick: () => {
											setDeleteConfirmText("");
											setDeleteOpen(true);
										},
										children: "Deactivate account"
									})]
								})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "notifications",
						className: "mt-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "divide-y divide-border border-border bg-card p-5 sm:p-6 shadow-card",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pref, {
									id: "pref-deploy",
									label: "Deployment updates",
									description: "Domain linking, SSL renewals, and live status notifications.",
									checked: notifDeploy,
									onChange: (v) => updateNotificationPref("deploy", v)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pref, {
									id: "pref-billing",
									label: "Billing & invoices",
									description: "New monthly invoices and payment confirmation receipts.",
									checked: notifBilling,
									onChange: (v) => updateNotificationPref("billing", v)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pref, {
									id: "pref-security",
									label: "Security alerts",
									description: "Password updates and critical account notifications.",
									checked: notifSecurity,
									onChange: (v) => updateNotificationPref("security", v)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pref, {
									id: "pref-marketing",
									label: "Product announcements",
									description: "Occasional updates about new ISS VisionHub hosting capabilities.",
									checked: marketing,
									onChange: (v) => updateNotificationPref("marketing", v)
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "appearance",
						className: "mt-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "border-border bg-card p-5 sm:p-6 shadow-card",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Palette, {
										className: "h-4 w-4 text-primary",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-base font-semibold",
										children: "Portal theme"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm text-muted-foreground",
									children: "Choose Deep Space (matching issvisionhub.online) or Light mode."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-5 grid gap-3 sm:grid-cols-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeSwatch, {
										name: "Deep Space (Default)",
										description: "Ocean navy surface with teal-emerald highlights",
										active: themeMode === "dark",
										previewClass: "bg-[#071221]",
										accentGradient: "var(--gradient-brand)",
										onClick: () => applyTheme("dark")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeSwatch, {
										name: "Light Crisp",
										description: "High-contrast daylight workspace",
										active: themeMode === "light",
										previewClass: "bg-[#f7fafc]",
										accentGradient: "linear-gradient(135deg, #009c82, #00b85c)",
										onClick: () => applyTheme("light")
									})]
								})
							]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: pwOpen,
				onOpenChange: (open) => {
					setPwOpen(open);
					if (!open) {
						setPwError(null);
						setNewPassword("");
						setConfirmPassword("");
					}
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "sm:max-w-md",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Change password" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Choose a password with at least 8 characters." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: submitPasswordChange,
						noValidate: true,
						className: "space-y-4",
						children: [
							pwError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								role: "alert",
								className: "rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs text-destructive",
								children: pwError
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "cp-new",
								className: "text-xs font-medium",
								children: "New password"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative mt-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "cp-new",
									type: showPw ? "text" : "password",
									autoComplete: "new-password",
									className: "h-11 bg-background/60 pr-10",
									value: newPassword,
									onChange: (e) => setNewPassword(e.target.value)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setShowPw((v) => !v),
									"aria-label": showPw ? "Hide password" : "Show password",
									className: "absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:text-foreground cursor-pointer",
									children: showPw ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-4 w-4" })
								})]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "cp-confirm",
								className: "text-xs font-medium",
								children: "Confirm new password"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "cp-confirm",
								type: showPw ? "text" : "password",
								autoComplete: "new-password",
								className: "mt-1.5 h-11 bg-background/60",
								value: confirmPassword,
								onChange: (e) => setConfirmPassword(e.target.value)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
								className: "gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "button",
									variant: "outline",
									onClick: () => setPwOpen(false),
									children: "Cancel"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "submit",
									disabled: pwSaving,
									className: "bg-gradient-brand font-semibold text-primary-foreground shadow-glow",
									children: pwSaving ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
										className: "h-4 w-4 animate-spin",
										"aria-hidden": "true"
									}), "Updating…"] }) : "Update password"
								})]
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
				open: deleteOpen,
				onOpenChange: setDeleteOpen,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: "Deactivate your portal account?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogDescription, { children: [
						"This disables portal sign-in for ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: email }),
						" immediately. Type",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "font-mono font-semibold text-foreground",
							children: "DELETE"
						}),
						" to confirm."
					] })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "delete-confirm-input",
						className: "text-xs font-medium",
						children: "Confirmation"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "delete-confirm-input",
						value: deleteConfirmText,
						onChange: (e) => setDeleteConfirmText(e.target.value),
						placeholder: "Type DELETE",
						className: "mt-1.5 h-11 bg-background/60 font-mono"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "destructive",
						disabled: deleteConfirmText.trim().toUpperCase() !== "DELETE" || deleting,
						onClick: confirmDeleteAccount,
						children: deleting ? "Deactivating…" : "Deactivate account"
					})] })
				] })
			})
		]
	});
}
function Field({ id, icon: Icon, label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
			htmlFor: id,
			className: "flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
					className: "h-3.5 w-3.5 text-primary",
					"aria-hidden": "true"
				}),
				" ",
				label
			]
		}), children]
	});
}
function Pref({ id, label, description, checked, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
			htmlFor: id,
			className: "cursor-pointer pr-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-sm font-medium text-foreground",
				children: label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-xs text-muted-foreground",
				children: description
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
			id,
			checked,
			onCheckedChange: onChange
		})]
	});
}
function ThemeSwatch({ name, description, active, previewClass, accentGradient, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		"aria-pressed": active,
		onClick,
		className: `group relative overflow-hidden rounded-xl border p-4 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${active ? "border-primary/70 ring-brand bg-background/60" : "border-border hover:border-primary/40"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: `relative h-16 overflow-hidden rounded-lg border border-border ${previewClass}`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-x-3 bottom-2.5 h-2 rounded-full",
				style: { backgroundImage: accentGradient }
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-3 flex items-center justify-between gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-sm font-semibold text-foreground",
				children: name
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-xs text-muted-foreground",
				children: description
			})] }), active && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "inline-flex items-center gap-1 rounded-full bg-primary/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
					className: "h-3 w-3",
					"aria-hidden": "true"
				}), " Active"]
			})]
		})]
	});
}
export { SettingsPage as component };
