import { createFileRoute } from "@tanstack/react-router";
import { Activity, Gauge, Zap, Timer } from "lucide-react";
import { Card } from "@/components/ui/card";
import { PageHero } from "@/components/dashboard/PageHero";
import { StatCard } from "@/components/dashboard/StatCard";
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

export const Route = createFileRoute("/_authenticated/performance")({
  head: () => ({ meta: [{ title: "Performance — ISS VisionHub Portal" }] }),
  component: PerformancePage,
});

const rt = Array.from({ length: 24 }).map((_, i) => ({
  hour: `${i}h`,
  p50: 120 + Math.round(Math.sin(i / 2) * 30 + Math.random() * 20),
  p95: 240 + Math.round(Math.cos(i / 3) * 50 + Math.random() * 40),
}));

const vitals = [
  { label: "LCP", value: "1.8s", tone: "success", desc: "Largest contentful paint" },
  { label: "CLS", value: "0.02", tone: "success", desc: "Cumulative layout shift" },
  { label: "INP", value: "148ms", tone: "warning", desc: "Interaction to next paint" },
  { label: "TTFB", value: "84ms", tone: "success", desc: "Time to first byte" },
];

function PerformancePage() {
  return (
    <div className="space-y-6">
      <PageHero eyebrow="Performance" icon={Activity} title="Speed &" accent="vitals" description="Track Core Web Vitals and response times across your projects." />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Avg. response" value="184ms" hint="p75 global" icon={Timer} delta="-9%" deltaTone="positive" accent />
        <StatCard label="Uptime" value="99.98%" hint="30d rolling" icon={Zap} delta="+0.02%" deltaTone="positive" />
        <StatCard label="Cache hit rate" value="92%" hint="edge" icon={Gauge} delta="+3%" deltaTone="positive" />
        <StatCard label="Requests" value="1.4M" hint="24h" icon={Activity} delta="+18%" deltaTone="neutral" />
      </div>

      <Card className="border-border bg-card p-5 shadow-card">
        <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">Response time (24h)</h3>
        <div className="mt-4 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={rt}>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 6%)" />
              <XAxis dataKey="hour" stroke="oklch(0.68 0.02 230)" fontSize={11} />
              <YAxis stroke="oklch(0.68 0.02 230)" fontSize={11} unit="ms" />
              <Tooltip contentStyle={{ background: "oklch(0.19 0.035 250)", border: "1px solid oklch(1 0 0 / 8%)", borderRadius: 8 }} />
              <Line type="monotone" dataKey="p50" stroke="oklch(0.82 0.14 195)" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="p95" stroke="oklch(0.78 0.19 155)" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {vitals.map((v) => (
          <Card key={v.label} className="border-border bg-card p-5 shadow-card">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{v.label}</div>
            <div className={`mt-2 font-display text-3xl font-semibold ${v.tone === "success" ? "text-success" : "text-warning"}`}>{v.value}</div>
            <div className="mt-1 text-xs text-muted-foreground">{v.desc}</div>
          </Card>
        ))}
      </div>
    </div>
  );
}
