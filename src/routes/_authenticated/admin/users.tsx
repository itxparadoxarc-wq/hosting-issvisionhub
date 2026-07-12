import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";
import {
  Users, UserPlus, ShieldCheck, ShieldOff, MoreHorizontal, Search, Copy, Sparkles, MessageCircle, Mail, Link2, Package,
} from "lucide-react";
import { waLink, mailtoLink } from "@/lib/contact";
import {
  listAllUsers, createClientAccount, createAdminAccount, setUserActive, setUserRole,
  deleteUserAccount, updateClientBilling,
} from "@/lib/admin.functions";
import { HOSTING_PLANS } from "@/lib/plans";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";

export const Route = createFileRoute("/_authenticated/admin/users")({
  head: () => ({ meta: [{ title: "Users — Admin — ISS VisionHub" }] }),
  component: AdminUsersPage,
});

type Row = Awaited<ReturnType<typeof listAllUsers>>["users"][number];

function AdminUsersPage() {
  const listFn = useServerFn(listAllUsers);
  const [rows, setRows] = useState<Row[] | null>(null);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<"clients" | "admins" | "all">("clients");

  const load = useCallback(async () => {
    try {
      const res = await listFn();
      setRows(res.users);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to load users");
    }
  }, [listFn]);

  useEffect(() => { load(); }, [load]);

  const filtered = rows?.filter((r) => {
    if (roleFilter === "clients" && r.role !== "client") return false;
    if (roleFilter === "admins" && r.role !== "admin") return false;
    const q = search.toLowerCase();
    return (
      !q ||
      (r.email ?? "").toLowerCase().includes(q) ||
      (r.full_name ?? "").toLowerCase().includes(q) ||
      (r.client_domain ?? "").toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-surface p-6 sm:p-8 shadow-elevated">
        <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: "var(--gradient-glow)" }} />
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground backdrop-blur">
              <Users className="h-3 w-3" /> Users
            </div>
            <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Account <span className="text-gradient-brand">management</span>
            </h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Prepare client and admin activation codes, manage roles, and link hosted websites.
            </p>
          </div>
          <CreateAccountDialog onDone={load} />
        </div>
      </div>

      <Card className="border-border bg-card p-4 shadow-card flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Tabs value={roleFilter} onValueChange={(v) => setRoleFilter(v as typeof roleFilter)}>
          <TabsList>
            <TabsTrigger value="clients">Clients</TabsTrigger>
            <TabsTrigger value="admins">Admins</TabsTrigger>
            <TabsTrigger value="all">All</TabsTrigger>
          </TabsList>
        </Tabs>
        <div className="flex items-center gap-2 flex-1 sm:max-w-md">
          <Search className="h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by email, name or domain…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-9 border-none bg-transparent focus-visible:ring-0"
          />
        </div>
      </Card>

      <Card className="border-border bg-card shadow-card overflow-hidden">
        {rows === null ? (
          <div className="p-4 space-y-2">
            {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-14" />)}
          </div>
        ) : filtered && filtered.length === 0 ? (
          <div className="p-12 text-center text-sm text-muted-foreground">No users match your search.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-background/40 text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="p-3 text-left">User</th>
                  <th className="p-3 text-left">Role</th>
                  <th className="p-3 text-left">Domain</th>
                  <th className="p-3 text-left">Status</th>
                  <th className="p-3 text-left">Last sign-in</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered!.map((r) => (
                  <UserRow key={r.id} row={r} onChange={load} />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}

function UserRow({ row, onChange }: { row: Row; onChange: () => void }) {
  const setActive = useServerFn(setUserActive);
  const setRole = useServerFn(setUserRole);
  const del = useServerFn(deleteUserAccount);
  const update = useServerFn(updateClientBilling);
  const [planOpen, setPlanOpen] = useState(false);
  const [domainOpen, setDomainOpen] = useState(false);

  async function toggleActive() {
    try {
      await setActive({ data: { user_id: row.id, is_active: !row.is_active } });
      toast.success(row.is_active ? "Account disabled" : "Account enabled");
      onChange();
    } catch (e) { toast.error(e instanceof Error ? e.message : "Failed"); }
  }
  async function toggleRole() {
    const next = row.role === "admin" ? "client" : "admin";
    try {
      await setRole({ data: { user_id: row.id, role: next } });
      toast.success(`Role set to ${next}`);
      onChange();
    } catch (e) { toast.error(e instanceof Error ? e.message : "Failed"); }
  }
  async function doDelete() {
    if (!confirm(`Remove ${row.email} from the portal? They will no longer be able to access the dashboard.`)) return;
    try {
      await del({ data: { user_id: row.id } });
      toast.success("User removed from portal");
      onChange();
    } catch (e) { toast.error(e instanceof Error ? e.message : "Failed"); }
  }

  return (
    <tr className="hover:bg-background/40">
      <td className="p-3">
        <div className="font-medium">{row.full_name || "—"}</div>
        <div className="text-xs text-muted-foreground">{row.email}</div>
      </td>
      <td className="p-3">
        {row.role === "admin" ? (
          <Badge className="bg-primary/15 text-primary border-primary/30">Admin</Badge>
        ) : (
          <Badge variant="outline" className="text-muted-foreground">Client</Badge>
        )}
      </td>
      <td className="p-3 font-mono text-xs">
        <div>{row.client_domain ?? "—"}</div>
        {row.role !== "admin" && row.plan_label && (
          <div className="mt-0.5 inline-flex items-center gap-1 text-[10px] font-semibold text-primary">
            <Package className="h-3 w-3" /> {row.plan_label}
          </div>
        )}
      </td>
      <td className="p-3">
        {row.is_active ? (
          <Badge className="bg-success/15 text-success border-success/30">Active</Badge>
        ) : (
          <Badge variant="outline" className="border-destructive/40 text-destructive">Disabled</Badge>
        )}
      </td>
      <td className="p-3 text-xs text-muted-foreground">
        {row.last_sign_in_at ? new Date(row.last_sign_in_at).toLocaleString() : "Never"}
      </td>
      <td className="p-3 text-right">
        <div className="flex items-center justify-end gap-1">
          {(row as { whatsapp?: string | null }).whatsapp && (
            <a
              href={waLink((row as { whatsapp?: string | null }).whatsapp!, `Hi ${row.full_name ?? ""}, from ISS VisionHub 👋`) ?? "#"}
              target="_blank" rel="noopener noreferrer"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-emerald-400 hover:bg-emerald-500/10"
              title="Message on WhatsApp"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
          )}
          {row.email && (
            <a
              href={mailtoLink("ISS VisionHub — Hosting update")}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-background/60 hover:text-foreground"
              title="Email"
            >
              <Mail className="h-4 w-4" />
            </a>
          )}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {row.role !== "admin" && (
                <>
                  <DropdownMenuItem onClick={() => setDomainOpen(true)}>
                    <Link2 className="mr-2 h-4 w-4" /> {row.client_domain ? "Change site domain" : "Set site domain"}
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setPlanOpen(true)}>
                    <Package className="mr-2 h-4 w-4" /> Change plan
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                </>
              )}
              <DropdownMenuItem onClick={toggleRole}>
                <ShieldCheck className="mr-2 h-4 w-4" /> Make {row.role === "admin" ? "client" : "admin"}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={toggleActive}>
                <ShieldOff className="mr-2 h-4 w-4" /> {row.is_active ? "Disable" : "Enable"}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={doDelete} className="text-destructive focus:text-destructive">
                <ShieldOff className="mr-2 h-4 w-4" /> Remove access
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <ChangePlanDialog
            open={planOpen} onOpenChange={setPlanOpen}
            row={row} onSaved={onChange} update={update}
          />
          <ChangeDomainDialog
            open={domainOpen} onOpenChange={setDomainOpen}
            row={row} onSaved={onChange} update={update}
          />
        </div>
      </td>
    </tr>

  );
}

function CreateAccountDialog({ onDone }: { onDone: () => void }) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<"client" | "admin">("client");
  const [busy, setBusy] = useState(false);
  const [domain, setDomain] = useState("");
  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [email, setEmail] = useState("");
  const [planLabel, setPlanLabel] = useState("");
  const [monthlyAmount, setMonthlyAmount] = useState("");
  const [currency, setCurrency] = useState("PKR");
  const [billingStart, setBillingStart] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [phone, setPhone] = useState("");
  const [createdInfo, setCreatedInfo] = useState<{ email: string; code: string } | null>(null);
  const createClient = useServerFn(createClientAccount);
  const createAdmin = useServerFn(createAdminAccount);

  function applyPlanId(id: string) {
    const p = HOSTING_PLANS.find((x) => x.slug === id);
    if (!p) return;
    setPlanLabel(p.name);
    if (p.priceMonthly > 0) setMonthlyAmount(String(p.priceMonthly));
    setCurrency(p.currency);
  }

  function resetForm() {
    setDomain(""); setFullName(""); setCompany(""); setClientEmail(""); setEmail("");
    setCreatedInfo(null);
    setPlanLabel(""); setMonthlyAmount(""); setCurrency("PKR"); setBillingStart("");
    setWhatsapp(""); setPhone("");
  }


  async function submit() {
    setBusy(true);
    try {
      if (tab === "client") {
        if (!domain || !fullName || !clientEmail) return toast.error("Domain, contact name, and client email are required");
        const amountCents = monthlyAmount ? Math.round(parseFloat(monthlyAmount) * 100) : undefined;
        const res = await createClient({ data: {
          domain, email: clientEmail, full_name: fullName,
          company: company || undefined,
          phone: phone || undefined,
          whatsapp: whatsapp || undefined,
          plan_label: planLabel || undefined,
          monthly_amount_cents: amountCents,
          currency: currency || "PKR",
          billing_start_date: billingStart || null,
        } });
        setCreatedInfo({ email: res.email, code: res.code });
        toast.success("Client activation code created");
      } else {
        if (!email || !fullName) return toast.error("Email and full name are required");
        const res = await createAdmin({ data: { email, full_name: fullName } });
        setCreatedInfo({ email, code: res.code });
        toast.success("Admin activation code created");
      }
      onDone();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed");
    } finally {
      setBusy(false);
    }
  }


  return (
    <Dialog open={open} onOpenChange={(o) => { setOpen(o); if (!o) resetForm(); }}>
      <DialogTrigger asChild>
        <Button className="bg-gradient-brand text-[oklch(0.14_0.03_250)] font-semibold shadow-glow">
          <UserPlus className="mr-2 h-4 w-4" /> New account
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Create a new account</DialogTitle>
        </DialogHeader>

        {createdInfo ? (
          <div className="space-y-4">
            <div className="rounded-xl border border-success/40 bg-success/5 p-4">
              <div className="flex items-center gap-2 text-success">
                <Sparkles className="h-4 w-4" /><span className="font-semibold text-sm">Account ready</span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">Share these activation details. The owner will choose their own password on the sign-in page.</p>
            </div>
            <CredLine label="Login email" value={createdInfo.email} />
            <CredLine label="One-time access code" value={createdInfo.code} mono />
            <DialogFooter>
              <Button variant="outline" onClick={() => { resetForm(); }}>Create another</Button>
              <Button onClick={() => setOpen(false)} className="bg-gradient-brand text-[oklch(0.14_0.03_250)]">Done</Button>
            </DialogFooter>
          </div>
        ) : (
          <div className="space-y-4">
            <Tabs value={tab} onValueChange={(v) => setTab(v as "client" | "admin")}>
              <TabsList className="grid grid-cols-2">
                <TabsTrigger value="client">Client</TabsTrigger>
                <TabsTrigger value="admin">Admin</TabsTrigger>
              </TabsList>
              <TabsContent value="client" className="space-y-3 mt-4">
                <Fld label="Client website domain" placeholder="acme.com" value={domain} onChange={setDomain} />
                <div className="grid grid-cols-2 gap-3">
                  <Fld label="Contact name" placeholder="Ada Lovelace" value={fullName} onChange={setFullName} />
                  <Fld label="Client email" placeholder="owner@acme.com" value={clientEmail} onChange={setClientEmail} type="email" />
                </div>
                <Fld label="Website / brand name (optional)" placeholder="Acme Inc." value={company} onChange={setCompany} />
                <div className="grid grid-cols-2 gap-3">
                  <Fld label="WhatsApp (with country code)" placeholder="+92 300 1234567" value={whatsapp} onChange={setWhatsapp} />
                  <Fld label="Phone (optional)" placeholder="+92 …" value={phone} onChange={setPhone} />
                </div>
                <div>
                  <Label className="text-xs font-medium">Hosting plan</Label>
                  <Select value={HOSTING_PLANS.find((p) => p.name === planLabel)?.slug ?? ""} onValueChange={applyPlanId}>
                    <SelectTrigger className="mt-1"><SelectValue placeholder="Choose a plan…" /></SelectTrigger>
                    <SelectContent>
                      {HOSTING_PLANS.map((p) => (
                        <SelectItem key={p.slug} value={p.slug}>{p.name} — {p.priceLabel}{p.cadence}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Fld label="Monthly amount (PKR)" placeholder="4999" type="number" value={monthlyAmount} onChange={setMonthlyAmount} />
                  <Fld label="Currency" placeholder="PKR" value={currency} onChange={setCurrency} />
                </div>
                <Fld label="Billing start date (optional)" type="date" value={billingStart} onChange={setBillingStart} />
                <p className="text-xs text-muted-foreground">
                  The client will activate and receive invoice emails at{" "}
                  <span className="font-mono">{clientEmail || "their real email address"}</span>.
                </p>
              </TabsContent>
              <TabsContent value="admin" className="space-y-3 mt-4">
                <Fld label="Admin email" placeholder="admin@issvisionhub.online" value={email} onChange={setEmail} type="email" />
                <Fld label="Full name" placeholder="Portal Administrator" value={fullName} onChange={setFullName} />
              </TabsContent>
            </Tabs>
            <DialogFooter>
              <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button onClick={submit} disabled={busy} className="bg-gradient-brand text-[oklch(0.14_0.03_250)] font-semibold shadow-glow">
                {busy ? "Creating…" : "Create activation code"}
              </Button>
            </DialogFooter>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

function Fld({ label, value, onChange, ...rest }: { label: string; value: string; onChange: (v: string) => void } & Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "onChange">) {
  return (
    <div>
      <Label className="text-xs font-medium">{label}</Label>
      <Input className="mt-1" value={value} onChange={(e) => onChange(e.target.value)} {...rest} />
    </div>
  );
}

function CredLine({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  async function copy() {
    await navigator.clipboard.writeText(value);
    toast.success(`${label} copied`);
  }
  return (
    <div className="rounded-lg border border-border bg-background/50 p-3">
      <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="mt-1 flex items-center justify-between gap-2">
        <span className={mono ? "font-mono text-sm break-all" : "text-sm break-all"}>{value}</span>
        <Button variant="ghost" size="icon" onClick={copy}><Copy className="h-4 w-4" /></Button>
      </div>
    </div>
  );
}

type UpdateFn = ReturnType<typeof useServerFn<typeof updateClientBilling>>;

function ChangePlanDialog({
  open, onOpenChange, row, onSaved, update,
}: { open: boolean; onOpenChange: (o: boolean) => void; row: Row; onSaved: () => void; update: UpdateFn }) {
  const current = HOSTING_PLANS.find((p) => p.name === row.plan_label)?.id ?? "";
  const [planId, setPlanId] = useState<string>(current);
  const [amount, setAmount] = useState<string>(
    row.monthly_amount_cents != null ? String(row.monthly_amount_cents / 100) : "",
  );
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (open) {
      setPlanId(current);
      setAmount(row.monthly_amount_cents != null ? String(row.monthly_amount_cents / 100) : "");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  function pickPlan(id: string) {
    setPlanId(id);
    const p = HOSTING_PLANS.find((x) => x.slug === id);
    if (p && p.priceMonthly > 0) setAmount(String(p.priceMonthly));
  }

  async function save() {
    const p = HOSTING_PLANS.find((x) => x.slug === planId);
    if (!p) return toast.error("Choose a plan");
    setBusy(true);
    try {
      const cents = amount ? Math.round(parseFloat(amount) * 100) : Math.round(p.priceMonthly * 100);
      await update({ data: {
        user_id: row.id,
        plan_label: p.name,
        monthly_amount_cents: cents,
        currency: p.currency,
        billing_status: "active",
      } });
      toast.success(`Plan updated to ${p.name}`);
      onSaved();
      onOpenChange(false);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed");
    } finally { setBusy(false); }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader><DialogTitle>Change plan</DialogTitle></DialogHeader>
        <div className="space-y-3">
          <div>
            <Label className="text-xs font-medium">Plan</Label>
            <Select value={planId} onValueChange={pickPlan}>
              <SelectTrigger className="mt-1"><SelectValue placeholder="Choose plan…" /></SelectTrigger>
              <SelectContent>
                {HOSTING_PLANS.map((p) => (
                  <SelectItem key={p.slug} value={p.slug}>{p.name} — {p.priceLabel}{p.cadence}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-xs font-medium">Monthly amount (PKR)</Label>
            <Input type="number" className="mt-1" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="4999" />
            <p className="mt-1 text-[11px] text-muted-foreground">Auto-filled from plan. Override for custom pricing.</p>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button onClick={save} disabled={busy} className="bg-gradient-brand text-[oklch(0.14_0.03_250)] font-semibold">
            {busy ? "Saving…" : "Save plan"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function ChangeDomainDialog({
  open, onOpenChange, row, onSaved, update,
}: { open: boolean; onOpenChange: (o: boolean) => void; row: Row; onSaved: () => void; update: UpdateFn }) {
  const [domain, setDomain] = useState<string>(row.client_domain ?? "");
  const [siteName, setSiteName] = useState<string>(row.company ?? "");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (open) {
      setDomain(row.client_domain ?? "");
      setSiteName(row.company ?? "");
    }
  }, [open, row.client_domain, row.company]);

  async function save() {
    setBusy(true);
    try {
      await update({ data: {
        user_id: row.id,
        client_domain: domain.trim() || null,
        company: siteName.trim() || null,
      } });
      toast.success("Client website updated");
      onSaved();
      onOpenChange(false);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed");
    } finally { setBusy(false); }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader><DialogTitle>Client website</DialogTitle></DialogHeader>
        <div className="space-y-3">
          <div>
            <Label className="text-xs font-medium">Website / brand name</Label>
            <Input className="mt-1" value={siteName} onChange={(e) => setSiteName(e.target.value)} placeholder="Acme Store" />
            <p className="mt-1 text-[11px] text-muted-foreground">Shown as the site title on the client's dashboard.</p>
          </div>
          <div>
            <Label className="text-xs font-medium">Live website domain</Label>
            <Input className="mt-1 font-mono" value={domain} onChange={(e) => setDomain(e.target.value)} placeholder="acme.com" />
            <p className="mt-1 text-[11px] text-muted-foreground">Client sees this domain as their live site. Leave blank to clear.</p>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button onClick={save} disabled={busy} className="bg-gradient-brand text-[oklch(0.14_0.03_250)] font-semibold">
            {busy ? "Saving…" : "Save"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}


