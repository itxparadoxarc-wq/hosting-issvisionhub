import { createFileRoute } from "@tanstack/react-router";
import { Archive, Plus, Download, RotateCcw, HardDrive } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageHero } from "@/components/dashboard/PageHero";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/backups")({
  head: () => ({ meta: [{ title: "Backups — ISS VisionHub Portal" }] }),
  component: BackupsPage,
});

const backups = [
  { id: "b_a1", project: "visionhub-portal", size: "1.4 GB", type: "automatic", createdAt: "2h ago", status: "ready" },
  { id: "b_a2", project: "visionhub-portal", size: "1.3 GB", type: "automatic", createdAt: "1d ago", status: "ready" },
  { id: "b_a3", project: "marketing-site", size: "420 MB", type: "manual", createdAt: "3d ago", status: "ready" },
  { id: "b_a4", project: "client-blog", size: "180 MB", type: "automatic", createdAt: "1w ago", status: "ready" },
];

function BackupsPage() {
  return (
    <div className="space-y-6">
      <PageHero
        eyebrow="Backups"
        icon={Archive}
        title="Restore"
        accent="points"
        description="Automatic daily backups with one-click restore. Retention up to 30 days."
        actions={
          <Button className="bg-gradient-brand text-[oklch(0.14_0.03_250)] font-semibold shadow-glow" onClick={() => toast.success("Backup scheduled")}>
            <Plus className="mr-2 h-4 w-4" /> Create backup
          </Button>
        }
      />

      <Card className="border-border bg-card shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-background/40 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="p-3 text-left">Project</th>
                <th className="p-3 text-left">Size</th>
                <th className="p-3 text-left">Type</th>
                <th className="p-3 text-left">Created</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {backups.map((b) => (
                <tr key={b.id} className="hover:bg-background/40">
                  <td className="p-3 font-medium">
                    <div className="flex items-center gap-2"><HardDrive className="h-4 w-4 text-primary" />{b.project}</div>
                  </td>
                  <td className="p-3 font-mono text-xs">{b.size}</td>
                  <td className="p-3">
                    <Badge variant="outline" className="text-xs">{b.type}</Badge>
                  </td>
                  <td className="p-3 text-xs text-muted-foreground">{b.createdAt}</td>
                  <td className="p-3"><Badge className="bg-success/15 text-success border-success/30">{b.status}</Badge></td>
                  <td className="p-3 text-right">
                    <Button variant="ghost" size="sm" onClick={() => toast.success("Backup downloaded")}><Download className="mr-1.5 h-3.5 w-3.5" /> Download</Button>
                    <Button variant="ghost" size="sm" onClick={() => toast.success("Restore scheduled")}><RotateCcw className="mr-1.5 h-3.5 w-3.5" /> Restore</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
