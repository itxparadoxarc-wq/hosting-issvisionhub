// Canonical hosting plan catalog.
// MAIN PRICING (2026-12-07, single source of truth — change the price here and it updates everywhere):
// Email Notifications: PKR 2,250 via NayaPay / manual (0% tax), PKR 2,550 via card (incl. PKR 300 processing fee).
export const EMAIL_NAYAPAY_PRICE = 2250; // NayaPay / manual total, 0% tax
export const EMAIL_CARD_FEE = 300; // card processing fee added on top of the plan price
export const EMAIL_CARD_PRICE = 2550; // card total (2250 + 300)
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export interface HostingPlan {
  id?: string;
  slug: string;
  name: string;
  priceLabel: string;
  priceMonthly: number;
  currency: string;
  cadence: string;
  tagline: string;
  features: string[];
  highlight?: boolean;
  badge?: string;
  isActive?: boolean;
  sortOrder?: number;
}

export const HOSTING_PLANS: HostingPlan[] = [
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
      "Email support",
    ],
    sortOrder: 1,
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
      "Priority support (24h)",
    ],
    sortOrder: 2,
  },
  {
    slug: "email-notifications",
    name: "Email Notifications",
    priceLabel: "PKR 2,250",
    priceMonthly: EMAIL_NAYAPAY_PRICE,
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
      "Card: PKR 2,550 total — includes PKR 300 processing fee",
    ],
    highlight: true,
    badge: "Best plan",
    sortOrder: 3,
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
      "Priority incident response",
    ],
    sortOrder: 4,
  },
];

type DbRow = {
  id: string;
  slug: string;
  name: string;
  price_monthly: number | string;
  currency: string | null;
  cadence: string | null;
  price_label: string | null;
  tagline: string | null;
  description: string | null;
  features: unknown;
  highlight: boolean | null;
  is_active: boolean | null;
  sort_order: number | null;
};

function rowToPlan(r: DbRow): HostingPlan {
  const featureArr = Array.isArray(r.features) ? (r.features as string[]) : [];
  const price = typeof r.price_monthly === "string" ? Number(r.price_monthly) : r.price_monthly;
  const currency = r.currency ?? "PKR";
  const priceLabel =
    r.price_label && r.price_label.trim()
      ? r.price_label
      : price > 0
        ? `${currency} ${price.toLocaleString()}`
        : "Custom";
  return {
    id: r.id,
    slug: r.slug,
    name: r.name,
    priceMonthly: price || 0,
    currency,
    cadence: r.cadence ?? (price > 0 ? "/month" : ""),
    priceLabel,
    tagline: r.tagline ?? r.description ?? "",
    features: featureArr,
    highlight: !!r.highlight,
    isActive: r.is_active ?? true,
    sortOrder: r.sort_order ?? 0,
  };
}

export async function fetchHostingPlans(activeOnly = true): Promise<HostingPlan[]> {
  let q = supabase.from("hosting_plans").select("*").order("sort_order");
  if (activeOnly) q = q.eq("is_active", true);
  const { data, error } = await q;
  if (error || !data) return [];
  return (data as unknown as DbRow[]).map(rowToPlan);
}

export function useHostingPlans(activeOnly = true) {
  const [plans, setPlans] = useState<HostingPlan[]>(HOSTING_PLANS);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let alive = true;
    fetchHostingPlans(activeOnly).then((rows) => {
      if (!alive) return;
      if (rows.length) setPlans(rows);
      setLoading(false);
    });
    return () => {
      alive = false;
    };
  }, [activeOnly]);
  return { plans, loading };
}

export function findPlanByLabel(
  label: string | null | undefined,
  plans: HostingPlan[] = HOSTING_PLANS,
): HostingPlan | null {
  if (!label) return null;
  const l = label.trim().toLowerCase();
  return plans.find((p) => p.name.toLowerCase() === l || p.slug === l) ?? null;
}

export function findPlanBySlug(
  slug: string | null | undefined,
  plans: HostingPlan[] = HOSTING_PLANS,
): HostingPlan | null {
  if (!slug) return null;
  return plans.find((p) => p.slug === slug) ?? null;
}
