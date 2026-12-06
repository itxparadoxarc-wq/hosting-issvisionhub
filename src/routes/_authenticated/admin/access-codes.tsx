import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { PageHero } from "@/components/dashboard/PageHero";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { KeyRound, Plus, Copy, Trash2, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { listAccessCodes, createAccessCode, deleteAccessCode } from "@/lib/access-codes.functions";

export const Route = createFileRoute("/_authenticated/admin/access-codes")({
  head: () => ({ meta: [{ title: "Access codes — Admin — ISS VisionHub" }] }),
  component: AccessCodesPage,
});

type Code = Awaited<ReturnType<typeof listAccessCodes>>["codes"][number];

function AccessCodesPage() {
  const list = useServerFn(listAccessCodes);
  const del = useServerFn(deleteAccessCode);
  const [rows, setRows] = useState<Code[] | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Code | null>(null);

  const load = useCallback(async () => {
    try {
      const res = await list();
      setRows(res.codes);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to load codes");
    }
  }, [list]);

  useEffect(() => {
    load();
  }, [load]);

  async function confirmRemove() {
    if (!deleteTarget) return;
    try {
      await del({ data: { id: deleteTarget.id } });
      toast.success("Access code deleted");
      setDeleteTarget(null);
      load();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to delete code");
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHero
        eyebrow="One-time codes"
        icon={KeyRound}
        title="Access"
        accent="codes"
        description="Generate unique single-use activation codes for new admins or clients to set their email and password."
        actions={<NewCodeDialog onDone={load} />}
      />

      <Card className="overflow-hidden border-border bg-card shadow-card">
        {rows === null ? (
          <div className="space-y-2 p-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-14" />
            ))}
          </div>
        ) : rows.length === 0 ? (
          <div className="p-12 text-center text-sm text-muted-foreground">
            No access codes yet. Generate one to invite a new admin or client.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-background/45 text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="p-3 text-left">Code</th>
                  <th className="p-3 text-left">Role</th>
                  <th className="p-3 text-left">Status</th>
                  <th className="p-3 text-left">Expires</th>
                  <th className="p-3 text-left">Notes</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {rows.map((r) => {
                  const used = !!r.used_at;
                  const expired =
                    !!r.expires_at && new Date(r.expires_at as string).getTime() < Date.now();
                  return (
                    <tr key={r.id} className="hover:bg-background/40">
                      <td className="p-3">
                        <div className="flex items-center gap-2">
                          <code className="font-mono text-sm font-semibold">{r.code}</code>
                          <Button
                            size="icon"
                            variant="ghost"
                            className="h-8 w-8"
                            aria-label={`Copy access code ${r.code}`}
                            onClick={() => {
                              navigator.clipboard.writeText(r.code);
                              toast.success("Code copied");
                            }}
                          >
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          </Button>
                        </div>
                      </td>
                      <td className="p-3">
                        {r.role === "admin" ? (
                          <Badge className="border-primary/30 bg-primary/15 text-primary">
                            Admin
                          </Badge>
                        ) : (
                          <Badge variant="outline">Client</Badge>
                        )}
                      </td>
                      <td className="p-3">
                        {used ? (
                          <Badge variant="outline" className="text-muted-foreground">
                            Used
                          </Badge>
                        ) : expired ? (
                          <Badge
                            variant="outline"
                            className="border-destructive/40 text-destructive"
                          >
                            Expired
                          </Badge>
                        ) : (
                          <Badge className="border-success/30 bg-success/15 text-success">
                            Active
                          </Badge>
                        )}
                      </td>
                      <td className="p-3 text-xs text-muted-foreground tabular-nums">
                        {r.expires_at ? new Date(r.expires_at as string).toLocaleString() : "Never"}
                      </td>
                      <td className="p-3 text-xs text-muted-foreground">{r.notes ?? "—"}</td>
                      <td className="p-3 text-right">
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label={`Delete access code ${r.code}`}
                          onClick={() => setDeleteTarget(r)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete access code {deleteTarget?.code}?</AlertDialogTitle>
            <AlertDialogDescription>
              This code will stop working immediately and cannot be recovered.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <Button variant="destructive" onClick={confirmRemove}>
              Delete code
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

function NewCodeDialog({ onDone }: { onDone: () => void }) {
  const [open, setOpen] = useState(false);
  const [role, setRole] = useState<"admin" | "client">("client");
  const [notes, setNotes] = useState("");
  const [expiresHours, setExpiresHours] = useState("168");
  const [busy, setBusy] = useState(false);
  const [created, setCreated] = useState<string | null>(null);
  const create = useServerFn(createAccessCode);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await create({
        data: {
          role,
          notes: notes || undefined,
          expires_in_hours: expiresHours ? Number(expiresHours) : undefined,
        },
      });
      setCreated(res.code);
      onDone();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed");
    } finally {
      setBusy(false);
    }
  }

  function reset() {
    setRole("client");
    setNotes("");
    setExpiresHours("168");
    setCreated(null);
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        setOpen(o);
        if (!o) reset();
      }}
    >
      <DialogTrigger asChild>
        <Button className="bg-gradient-brand font-semibold text-primary-foreground shadow-glow">
          <Plus className="h-4 w-4" aria-hidden="true" /> Generate code
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Generate access code</DialogTitle>
        </DialogHeader>
        {created ? (
          <div className="space-y-4">
            <div className="rounded-xl border border-success/40 bg-success/5 p-4">
              <div className="flex items-center gap-2 text-success">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span className="text-sm font-semibold">Code ready</span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                Share this with the person you are inviting. They enter it on Activate Account along
                with their email and password.
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-border bg-background/40 p-3">
              <code className="flex-1 font-mono text-lg font-semibold tracking-wider">
                {created}
              </code>
              <Button
                size="icon"
                variant="ghost"
                aria-label="Copy generated access code"
                onClick={() => {
                  navigator.clipboard.writeText(created);
                  toast.success("Copied");
                }}
              >
                <Copy className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
            <DialogFooter className="gap-2">
              <Button variant="outline" onClick={reset}>
                Create another
              </Button>
              <Button
                onClick={() => setOpen(false)}
                className="bg-gradient-brand text-primary-foreground"
              >
                Done
              </Button>
            </DialogFooter>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-4">
            <div>
              <Label htmlFor="ac-role" className="text-xs font-medium">
                Role granted
              </Label>
              <Select value={role} onValueChange={(v) => setRole(v as "admin" | "client")}>
                <SelectTrigger id="ac-role" className="mt-1.5 h-11 bg-background/60">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="client">Client</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="ac-exp" className="text-xs font-medium">
                Expires in (hours)
              </Label>
              <Input
                id="ac-exp"
                type="number"
                min={1}
                max={2160}
                className="mt-1.5 h-11 bg-background/60 tabular-nums"
                value={expiresHours}
                onChange={(e) => setExpiresHours(e.target.value)}
                placeholder="168 = 7 days"
              />
              <p className="mt-1 text-[11px] text-muted-foreground">Leave blank for no expiry.</p>
            </div>
            <div>
              <Label htmlFor="ac-notes" className="text-xs font-medium">
                Notes (optional)
              </Label>
              <Input
                id="ac-notes"
                className="mt-1.5 h-11 bg-background/60"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="For Ali @ acme.com"
              />
            </div>
            <DialogFooter className="gap-2">
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={busy}
                className="bg-gradient-brand font-semibold text-primary-foreground shadow-glow"
              >
                {busy ? "Generating…" : "Generate"}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
