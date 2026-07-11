import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Server, Cpu, HardDrive, Zap, Globe, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { PageHero } from "@/components/dashboard/PageHero";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";

export const Route = createFileRoute("/_authenticated/hosting")({
  head: () => ({ meta: [{ title: "Hosting — ISS VisionHub Portal" }] }),
  component: HostingPage,
});

type Plan = Tables<"hosting_plans">;

function HostingPage() {
  const [plan, setPlan] = useState<Plan | null | undefined>(undefined);

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from("hosting_plans").select("*").eq("is_active", true).order("price_monthly", { ascending: true }).limit(1).maybeSingle();
      setPlan(data ?? null);
    })();
  }, []);

  return (
    <div className="space-y-6">
      <PageHero
        eyebrow="Hosting"
        icon={Server}
        title="Your"
        accent="infrastructure"
        description="Live snapshot of your hosting environment."
        actions={
          <Link to="/billing"><Button className="bg-gradient-brand text-[oklch(0.14_0.03_250)] font-semibold shadow-glow">Manage plan <ArrowRight className="ml-2 h-4 w-4" /></Button></Link>
        }
      />

      {plan === undefined ? (
        <Skeleton className="h-40 rounded-2xl" />
      ) : (
        <Card className="border-border bg-card p-6 shadow-card">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Current plan</div>
              <div className="mt-1 font-display text-2xl font-semibold">{plan?.name ?? "No active plan"}</div>
              {plan && <div className="mt-0.5 text-sm text-muted-foreground">${Number(plan.price_monthly).toFixed(0)} / month</div>}
            </div>
            <Link to="/billing"><Button variant="outline">Upgrade</Button></Link>
          </div>
        </Card>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <ResourceCard icon={Cpu} label="CPU" used={38} unit="%" />
        <ResourceCard icon={HardDrive} label="Storage" used={18.4} total={50} unit="GB" />
        <ResourceCard icon={Zap} label="Memory" used={2.1} total={8} unit="GB" />
        <ResourceCard icon={Globe} label="Bandwidth" used={342} total={1000} unit="GB" />
      </div>
    </div>
  );
}

function ResourceCard({ icon: Icon, label, used, total, unit }: { icon: React.ComponentType<{ className?: string }>; label: string; used: number; total?: number; unit: string }) {
  const pct = total ? Math.round((used / total) * 100) : used;
  return (
    <Card className="border-border bg-card p-5 shadow-card">
      <div className="flex items-center justify-between">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{label}</div>
        <Icon className="h-4 w-4 text-primary" />
      </div>
      <div className="mt-2 font-display text-2xl font-semibold">
        {used}{total ? ` / ${total}` : ""} <span className="text-sm text-muted-foreground font-sans">{unit}</span>
      </div>
      <Progress value={pct} className="mt-3 h-2 bg-muted [&>div]:bg-gradient-brand" />
    </Card>
  );
}
