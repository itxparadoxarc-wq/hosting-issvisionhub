import { createFileRoute } from "@tanstack/react-router";
import { BarChart3, Users, Globe, Eye, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";
import { PageHero } from "@/components/dashboard/PageHero";
import { StatCard } from "@/components/dashboard/StatCard";
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar } from "recharts";

export const Route = createFileRoute("/_authenticated/analytics")({
  head: () => ({ meta: [{ title: "Analytics — ISS VisionHub Portal" }] }),
  component: AnalyticsPage,
});

const traffic = Array.from({ length: 30 }).map((_, i) => ({
  day: `${i + 1}`,
  visitors: 800 + Math.round(Math.sin(i / 3) * 200 + Math.random() * 300),
  pageviews: 1600 + Math.round(Math.cos(i / 4) * 400 + Math.random() * 600),
}));
const geo = [
  { country: "US", visitors: 4200 },
  { country: "IN", visitors: 3100 },
  { country: "UK", visitors: 2050 },
  { country: "DE", visitors: 1420 },
  { country: "CA", visitors: 890 },
  { country: "AU", visitors: 640 },
];

function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <PageHero eyebrow="Analytics" icon={BarChart3} title="Traffic &" accent="visitors" description="Understand how visitors reach and use your sites." />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Visitors (30d)" value="42.1K" hint="unique" icon={Users} delta="+12%" deltaTone="positive" accent />
        <StatCard label="Pageviews" value="86.4K" hint="30 days" icon={Eye} delta="+8%" deltaTone="positive" />
        <StatCard label="Bounce rate" value="34%" hint="p50" icon={TrendingUp} delta="-2.1%" deltaTone="positive" />
        <StatCard label="Countries" value="63" hint="reached" icon={Globe} delta="+4" deltaTone="neutral" />
      </div>

      <Card className="border-border bg-card p-5 shadow-card">
        <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">Visitors & pageviews</h3>
        <div className="mt-4 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={traffic}>
              <defs>
                <linearGradient id="visitors" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="oklch(0.82 0.14 195)" stopOpacity={0.5} />
                  <stop offset="95%" stopColor="oklch(0.82 0.14 195)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="pageviews" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="oklch(0.78 0.19 155)" stopOpacity={0.5} />
                  <stop offset="95%" stopColor="oklch(0.78 0.19 155)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 6%)" />
              <XAxis dataKey="day" stroke="oklch(0.68 0.02 230)" fontSize={11} />
              <YAxis stroke="oklch(0.68 0.02 230)" fontSize={11} />
              <Tooltip contentStyle={{ background: "oklch(0.19 0.035 250)", border: "1px solid oklch(1 0 0 / 8%)", borderRadius: 8 }} />
              <Area type="monotone" dataKey="visitors" stroke="oklch(0.82 0.14 195)" fill="url(#visitors)" />
              <Area type="monotone" dataKey="pageviews" stroke="oklch(0.78 0.19 155)" fill="url(#pageviews)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card className="border-border bg-card p-5 shadow-card">
        <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">Top countries</h3>
        <div className="mt-4 h-60">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={geo}>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 6%)" />
              <XAxis dataKey="country" stroke="oklch(0.68 0.02 230)" fontSize={11} />
              <YAxis stroke="oklch(0.68 0.02 230)" fontSize={11} />
              <Tooltip contentStyle={{ background: "oklch(0.19 0.035 250)", border: "1px solid oklch(1 0 0 / 8%)", borderRadius: 8 }} />
              <Bar dataKey="visitors" fill="oklch(0.82 0.14 195)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}
