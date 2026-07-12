// Canonical hosting plan catalog. Plans live in the `hosting_plans` DB table so
// admins can edit them from /admin/plans. This file provides typed helpers and
// a lightweight React hook that reads the DB with a static fallback so the
// landing page still renders if the query fails.
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export interface HostingPlan {
  id?: string;
  slug: string;
  name: string;
  priceLabel: string;
  priceMonthly: number;         // numeric price (0 for Custom)
  currency: string;             // e.g. "PKR"
  cadence: string;              // e.g. "/month" or "" for custom
  tagline: string;
  features: string[];
  highlight?: boolean;
  isActive?: boolean;
  sortOrder?: number;
}

/** Static fallback used before the DB responds or if it fails. */
export const HOSTING_PLANS: HostingPlan[] = [
  {
    slug: "starter", name: "Starter",
    priceLabel: "PKR 4,999", priceMonthly: 4999, currency: "PKR", cadence: "/month",
    tagline: "For a professional single-site presence.",
    features: ["1 website hosted","Automatic SSL","Custom domain","Monthly uptime report","Email support"],
  },
  {
    slug: "business", name: "Business",
    priceLabel: "PKR 9,999", priceMonthly: 9999, currency: "PKR", cadence: "/month",
    tagline: "For growing brands that need more.",
    features: ["Up to 3 websites","Priority deployments","Automatic SSL & backups","Uptime monitoring","Priority support (24h)"],
    highlight: true,
  },
  {
    slug: "enterprise", name: "Enterprise",
    priceLabel: "Custom", priceMonthly: 0, currency: "PKR", cadence: "",
    tagline: "For large sites & custom SLAs.",
    features: ["Unlimited websites","Dedicated success manager","Custom SLA & uptime guarantee","White-glove support","Priority incident response"],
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
  const priceLabel = r.price_label && r.price_label.trim()
    ? r.price_label
    : (price > 0 ? `${currency} ${price.toLocaleString()}` : "Custom");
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

/** React hook — returns the live plans or the static fallback while loading. */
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
    return () => { alive = false; };
  }, [activeOnly]);
  return { plans, loading };
}

export function findPlanByLabel(label: string | null | undefined, plans: HostingPlan[] = HOSTING_PLANS): HostingPlan | null {
  if (!label) return null;
  const l = label.trim().toLowerCase();
  return plans.find((p) => p.name.toLowerCase() === l || p.slug === l) ?? null;
}
