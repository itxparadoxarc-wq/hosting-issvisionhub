import "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
require_react();
var HOSTING_PLANS = [
	{
		slug: "starter",
		name: "Starter",
		priceLabel: "PKR 4,999",
		priceMonthly: 4999,
		currency: "PKR",
		cadence: "/month",
		tagline: "For a professional single-site presence.",
		features: [
			"1 website hosted",
			"Automatic SSL",
			"Custom domain",
			"Monthly uptime report",
			"Email support"
		],
		sortOrder: 1
	},
	{
		slug: "business",
		name: "Business",
		priceLabel: "PKR 9,999",
		priceMonthly: 9999,
		currency: "PKR",
		cadence: "/month",
		tagline: "For growing brands that need more.",
		features: [
			"Up to 3 websites",
			"Priority deployments",
			"Automatic SSL & backups",
			"Uptime monitoring",
			"Priority support (24h)"
		],
		sortOrder: 2
	},
	{
		slug: "email-notifications",
		name: "Email Notifications",
		priceLabel: "PKR 2,250",
		priceMonthly: 2250,
		currency: "PKR",
		cadence: "/month",
		tagline: "Transactional email API for your product — powered by ISS VisionHub.",
		features: [
			"Up to 100 emails / day",
			"3,000 emails / month",
			"3 custom sending domains",
			"Open & click tracking",
			"1 webhook endpoint",
			"3 inboxes",
			"API keys & SDK access",
			"Managed setup & support",
			"NayaPay / manual: PKR 2,250 — 0% tax",
			"Card: PKR 2,550 total — includes PKR 300 processing fee"
		],
		highlight: true,
		badge: "Best plan",
		sortOrder: 3
	},
	{
		slug: "enterprise",
		name: "Enterprise",
		priceLabel: "Custom",
		priceMonthly: 0,
		currency: "PKR",
		cadence: "",
		tagline: "For large sites & custom SLAs.",
		features: [
			"Unlimited websites",
			"Dedicated success manager",
			"Custom SLA & uptime guarantee",
			"White-glove support",
			"Priority incident response"
		],
		sortOrder: 4
	}
];
function findPlanBySlug(slug, plans = HOSTING_PLANS) {
	if (!slug) return null;
	return plans.find((p) => p.slug === slug) ?? null;
}
export { findPlanBySlug as n, HOSTING_PLANS as t };
