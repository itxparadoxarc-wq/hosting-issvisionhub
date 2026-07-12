// Canonical hosting plan catalog. Update here and every tab reflects it.
export type PlanId = "starter" | "business" | "enterprise";

export interface HostingPlan {
  id: PlanId;
  name: string;
  priceLabel: string;         // shown on landing/plan cards
  monthlyAmountCents: number | null; // used to seed billing for a client
  currency: "PKR";
  cadence: string;
  tagline: string;
  features: string[];
  highlight?: boolean;
}

export const HOSTING_PLANS: HostingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    priceLabel: "PKR 4,999",
    monthlyAmountCents: 499900,
    currency: "PKR",
    cadence: "/month",
    tagline: "For a professional single-site presence.",
    features: [
      "1 website hosted",
      "Automatic SSL",
      "Custom domain",
      "Monthly uptime report",
      "Email support",
    ],
  },
  {
    id: "business",
    name: "Business",
    priceLabel: "PKR 9,999",
    monthlyAmountCents: 999900,
    currency: "PKR",
    cadence: "/month",
    tagline: "For growing brands that need more.",
    features: [
      "Up to 3 websites",
      "Priority deployments",
      "Automatic SSL & backups",
      "Uptime monitoring",
      "Priority support (24h)",
    ],
    highlight: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    priceLabel: "Custom",
    monthlyAmountCents: null,
    currency: "PKR",
    cadence: "",
    tagline: "For large sites & custom SLAs.",
    features: [
      "Unlimited websites",
      "Dedicated success manager",
      "Custom SLA & uptime guarantee",
      "White-glove support",
      "Priority incident response",
    ],
  },
];

export function findPlanByLabel(label: string | null | undefined): HostingPlan | null {
  if (!label) return null;
  const l = label.trim().toLowerCase();
  return HOSTING_PLANS.find((p) => p.name.toLowerCase() === l || p.id === l) ?? null;
}
