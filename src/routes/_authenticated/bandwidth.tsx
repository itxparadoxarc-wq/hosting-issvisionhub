import { createFileRoute } from "@tanstack/react-router";
import { HardDrive, ArrowDown, ArrowUp, Globe } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { PageHero } from "@/components/dashboard/PageHero";
import { StatCard } from "@/components/dashboard/StatCard";
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

export const Route = createFileRoute("/_authenticated/bandwidth")({
  head: () => ({ meta: [{ title: "Bandwidth — ISS VisionHub Portal" }] }),
  component: BandwidthPage,
});

const usage = Array.from({ length: 30 }).map((_, i) => ({ day: `${i + 1}`, gb: 5 + Math.round(Math.sin(i / 4) * 3 + Math.random() * 4) }));
const perProject = [
  { name: "visionhub-portal", used: 210, total: 500 },
  { name: "marketing-site", used: 68, total: 200 },
  { name: "client-blog", used: 42, total: 100 },
  { name: "docs", used: 22, total: 100 },
];

function BandwidthPage() {
  return (
    <div className="space-y-6">
      <PageHero eyebrow="Bandwidth" icon={HardDrive} title="Traffic" accent="usage" description="Monitor bandwidth across every project." />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Used this month" value="342 GB" hint="of 1,000 GB" icon={HardDrive} delta="+12%" deltaTone="neutral" accent />
        <StatCard label="Ingress" value="121 GB" hint="incoming" icon={ArrowDown} delta="+6%" deltaTone="neutral" />
        <StatCard label="Egress" value="221 GB" hint="outgoing" icon={ArrowUp} delta="+18%" deltaTone="neutral" />
        <StatCard label="Peak region" value="US-EAST" hint="42% of traffic" icon={Globe} delta="stable" deltaTone="positive" />
      </div>

      <Card className="border-border bg-card p-5 shadow-card">
        <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">Daily bandwidth (30d)</h3>
        <div className="mt-4 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={usage}>
              <defs>
                <linearGradient id="bw" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="oklch(0.82 0.14 195)" stopOpacity={0.5} />
                  <stop offset="95%" stopColor="oklch(0.82 0.14 195)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 6%)" />
              <XAxis dataKey="day" stroke="oklch(0.68 0.02 230)" fontSize={11} />
              <YAxis stroke="oklch(0.68 0.02 230)" fontSize={11} unit="GB" />
              <Tooltip contentStyle={{ background: "oklch(0.19 0.035 250)", border: "1px solid oklch(1 0 0 / 8%)", borderRadius: 8 }} />
              <Area type="monotone" dataKey="gb" stroke="oklch(0.82 0.14 195)" fill="url(#bw)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card className="border-border bg-card p-5 shadow-card space-y-4">
        <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">Per-project usage</h3>
        {perProject.map((p) => {
          const pct = Math.round((p.used / p.total) * 100);
          return (
            <div key={p.name}>
              <div className="mb-1.5 flex items-center justify-between text-sm">
                <span className="font-medium">{p.name}</span>
                <span className="font-mono tabular-nums text-xs text-muted-foreground">{p.used} / {p.total} GB · {pct}%</span>
              </div>
              <Progress value={pct} className="h-2 bg-muted [&>div]:bg-gradient-brand" />
            </div>
          );
        })}
      </Card>
    </div>
  );
}
