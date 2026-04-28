"use client";

import { useState } from "react";
import {
  Settings as SettingsIcon,
  Building2,
  CreditCard,
  Users,
  Bell,
  Lock,
  Webhook,
  KeyRound,
  Globe,
  Mail,
  Save,
  Plus,
  Copy,
  Check,
  Trash2,
  Shield,
  Sparkles,
  ChevronRight,
} from "lucide-react";

type Tab =
  | "workspace"
  | "billing"
  | "team"
  | "notifications"
  | "security"
  | "integrations";

const tabs: { id: Tab; label: string; icon: typeof Building2; desc: string }[] = [
  {
    id: "workspace",
    label: "Workspace",
    icon: Building2,
    desc: "Brand, locale, defaults",
  },
  {
    id: "billing",
    label: "Billing",
    icon: CreditCard,
    desc: "Cards, invoices, limits",
  },
  { id: "team", label: "Team & roles", icon: Users, desc: "Seats and permissions" },
  {
    id: "notifications",
    label: "Notifications",
    icon: Bell,
    desc: "Email & in-app alerts",
  },
  {
    id: "security",
    label: "Security",
    icon: Lock,
    desc: "SSO, 2FA, sessions",
  },
  {
    id: "integrations",
    label: "Integrations",
    icon: Webhook,
    desc: "API keys & webhooks",
  },
];

const team = [
  {
    name: "Adam Dayan",
    email: "adam@bassline.studio",
    role: "Owner",
    avatar: "AD",
    last: "Active now",
  },
  {
    name: "Maya Reyes",
    email: "maya@bassline.studio",
    role: "Reviewer",
    avatar: "MR",
    last: "12m ago",
  },
  {
    name: "Jin Park",
    email: "jin@bassline.studio",
    role: "Reviewer",
    avatar: "JP",
    last: "1h ago",
  },
  {
    name: "Sara Kim",
    email: "sara@bassline.studio",
    role: "Finance",
    avatar: "SK",
    last: "Yesterday",
  },
];

const invoices = [
  { id: "INV-2026-04", date: "Apr 01", total: 4280, status: "Paid" },
  { id: "INV-2026-03", date: "Mar 01", total: 3920, status: "Paid" },
  { id: "INV-2026-02", date: "Feb 01", total: 3140, status: "Paid" },
];

export default function AdminSettings() {
  const [tab, setTab] = useState<Tab>("workspace");
  const [copied, setCopied] = useState(false);
  const apiKey = "pk_live_8f2d93••••••••••••f4a1";

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1
            className="text-[clamp(1.6rem,2.6vw,2.2rem)] font-extrabold leading-[1.05]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Settings
          </h1>
          <p className="mt-1 text-[13px] text-black/55">
            Manage your workspace, billing, team, and integrations.
          </p>
        </div>
        <button className="inline-flex items-center gap-1.5 rounded-full bg-[#0e0a1f] px-5 py-2.5 text-[13px] font-extrabold text-white transition hover:bg-[#2c1d57]">
          <Save className="h-4 w-4" /> Save changes
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[260px_1fr]">
        {/* Tabs */}
        <aside className="flex flex-col gap-1 rounded-2xl border border-black/[0.07] bg-white p-2">
          {tabs.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                  active
                    ? "bg-[#0e0a1f] text-white"
                    : "text-black/70 hover:bg-black/[0.04] hover:text-black"
                }`}
              >
                <span
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${
                    active
                      ? "bg-white/10 text-white"
                      : "bg-[#7B3FE4]/10 text-[#7B3FE4]"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-semibold leading-tight">
                    {t.label}
                  </p>
                  <p
                    className={`mt-0.5 truncate text-[10.5px] ${
                      active ? "text-white/55" : "text-black/45"
                    }`}
                  >
                    {t.desc}
                  </p>
                </div>
                {active && <ChevronRight className="h-3.5 w-3.5 text-white/70" />}
              </button>
            );
          })}
        </aside>

        {/* Content */}
        <section className="flex flex-col gap-5">
          {tab === "workspace" && <WorkspacePanel />}
          {tab === "billing" && <BillingPanel invoices={invoices} />}
          {tab === "team" && <TeamPanel team={team} />}
          {tab === "notifications" && <NotificationsPanel />}
          {tab === "security" && <SecurityPanel />}
          {tab === "integrations" && (
            <IntegrationsPanel
              apiKey={apiKey}
              copied={copied}
              onCopy={() => {
                navigator.clipboard?.writeText(apiKey);
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              }}
            />
          )}
        </section>
      </div>
    </div>
  );
}

function Card({
  title,
  desc,
  children,
  icon: Icon,
}: {
  title: string;
  desc?: string;
  children: React.ReactNode;
  icon?: typeof Building2;
}) {
  return (
    <div className="rounded-2xl border border-black/[0.07] bg-white p-5">
      <div className="mb-4 flex items-start gap-3">
        {Icon && (
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#7B3FE4]/10 text-[#7B3FE4]">
            <Icon className="h-4 w-4" />
          </span>
        )}
        <div>
          <h2 className="text-[15px] font-bold text-ink">{title}</h2>
          {desc && <p className="text-[12px] text-black/55">{desc}</p>}
        </div>
      </div>
      {children}
    </div>
  );
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[11.5px] font-bold uppercase tracking-wider text-black/55">
        {label}
      </span>
      {children}
      {hint && <span className="text-[11px] text-black/45">{hint}</span>}
    </label>
  );
}

const inputCls =
  "h-10 w-full rounded-xl border border-black/10 bg-[#fbf9f7] px-3.5 text-[13px] text-ink outline-none transition focus:border-[#7B3FE4]/30 focus:bg-white focus:ring-2 focus:ring-[#7B3FE4]/15";

function Toggle({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 shrink-0 rounded-full transition ${
        checked ? "bg-[#7B3FE4]" : "bg-black/15"
      }`}
      aria-pressed={checked}
    >
      <span
        className={`absolute top-0.5 grid h-5 w-5 place-items-center rounded-full bg-white shadow transition-all ${
          checked ? "left-[22px]" : "left-0.5"
        }`}
      />
    </button>
  );
}

function WorkspacePanel() {
  return (
    <>
      <Card
        title="Brand & identity"
        desc="How your workspace appears to creators in briefs."
        icon={Building2}
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Field label="Workspace name">
            <input className={inputCls} defaultValue="Bassline Studio" />
          </Field>
          <Field label="Display handle" hint="Visible to creators on briefs">
            <input className={inputCls} defaultValue="@basslinestudio" />
          </Field>
          <Field label="Website">
            <input
              className={inputCls}
              defaultValue="https://bassline.studio"
            />
          </Field>
          <Field label="Support email">
            <input
              className={inputCls}
              defaultValue="ops@bassline.studio"
            />
          </Field>
        </div>
        <div className="mt-5 flex items-center gap-3 rounded-xl border border-dashed border-black/15 bg-[#f8f6f4] p-3.5">
          <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-[#7B3FE4] to-[#ff4f7d] text-[14px] font-extrabold text-white">
            BS
          </span>
          <div className="flex-1">
            <p className="text-[12.5px] font-semibold">Workspace logo</p>
            <p className="text-[11px] text-black/55">PNG or SVG · 512×512 min</p>
          </div>
          <button className="rounded-full border border-black/10 bg-white px-3 py-1.5 text-[11.5px] font-semibold hover:bg-black/[0.04]">
            Upload
          </button>
        </div>
      </Card>

      <Card
        title="Defaults"
        desc="Applied to every new brief unless overridden."
        icon={SettingsIcon}
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Field label="Default currency">
            <select className={inputCls} defaultValue="USD">
              <option>USD</option>
              <option>EUR</option>
              <option>GBP</option>
              <option>AUD</option>
            </select>
          </Field>
          <Field label="Default like-window">
            <select className={inputCls} defaultValue="48h">
              <option>24h</option>
              <option>48h</option>
              <option>72h</option>
            </select>
          </Field>
          <Field label="Time zone">
            <select className={inputCls} defaultValue="Sydney">
              <option>Sydney (UTC+10)</option>
              <option>New York (UTC-4)</option>
              <option>London (UTC+1)</option>
            </select>
          </Field>
          <Field label="Auto-pause when budget hits">
            <select className={inputCls} defaultValue="100">
              <option>80%</option>
              <option>90%</option>
              <option>100%</option>
            </select>
          </Field>
        </div>
      </Card>
    </>
  );
}

function BillingPanel({
  invoices,
}: {
  invoices: { id: string; date: string; total: number; status: string }[];
}) {
  return (
    <>
      <Card
        title="Plan"
        desc="You're on the Studio plan. Renews May 1."
        icon={Sparkles}
      >
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="rounded-xl border-2 border-[#7B3FE4]/30 bg-[#7B3FE4]/[0.06] p-4">
            <span className="rounded-full bg-[#7B3FE4] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
              Current
            </span>
            <p className="mt-3 text-[18px] font-extrabold text-ink">Studio</p>
            <p className="text-[24px] font-extrabold text-ink">
              $499<span className="text-[12px] text-black/55">/mo</span>
            </p>
            <p className="mt-1 text-[11px] text-black/55">
              Up to 10 reviewers · 250 briefs/mo
            </p>
          </div>
          <div className="rounded-xl border border-black/10 bg-white p-4">
            <p className="text-[18px] font-extrabold text-ink">Starter</p>
            <p className="text-[24px] font-extrabold text-ink">
              $99<span className="text-[12px] text-black/55">/mo</span>
            </p>
            <p className="mt-1 text-[11px] text-black/55">
              2 reviewers · 25 briefs/mo
            </p>
          </div>
          <div className="rounded-xl border border-black/10 bg-white p-4">
            <p className="text-[18px] font-extrabold text-ink">Scale</p>
            <p className="text-[24px] font-extrabold text-ink">
              Custom
            </p>
            <p className="mt-1 text-[11px] text-black/55">
              Unlimited · SSO · SLA
            </p>
            <button className="mt-3 w-full rounded-full bg-[#0e0a1f] py-1.5 text-[11.5px] font-bold text-white">
              Talk to sales
            </button>
          </div>
        </div>
      </Card>

      <Card title="Payment method" icon={CreditCard}>
        <div className="flex items-center gap-3 rounded-xl border border-black/[0.07] bg-[#f8f6f4] p-4">
          <span className="grid h-10 w-14 place-items-center rounded-lg bg-gradient-to-br from-[#0e0a1f] to-[#2c1d57] text-[10px] font-bold text-white">
            VISA
          </span>
          <div className="flex-1">
            <p className="text-[13px] font-bold">•••• •••• •••• 4242</p>
            <p className="text-[11px] text-black/55">
              Adam Dayan · Expires 09/27
            </p>
          </div>
          <button className="rounded-full border border-black/10 bg-white px-3 py-1.5 text-[11.5px] font-semibold hover:bg-black/[0.04]">
            Replace
          </button>
        </div>
        <button className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#7B3FE4] hover:underline">
          <Plus className="h-3.5 w-3.5" /> Add another card
        </button>
      </Card>

      <Card title="Spending limits" icon={Lock}>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Field label="Monthly budget cap">
            <input className={inputCls} defaultValue="$25,000" />
          </Field>
          <Field label="Daily ceiling">
            <input className={inputCls} defaultValue="$1,500" />
          </Field>
        </div>
      </Card>

      <Card title="Invoices" desc="Last 12 months">
        <div className="overflow-x-auto rounded-xl border border-black/[0.06]">
          <div className="min-w-[440px]">
          {invoices.map((inv, i) => (
            <div
              key={inv.id}
              className={`grid grid-cols-[1fr_100px_100px_80px] items-center gap-2 px-4 py-3 text-[12.5px] ${
                i !== invoices.length - 1 ? "border-b border-black/[0.05]" : ""
              }`}
            >
              <p className="font-semibold">{inv.id}</p>
              <p className="text-black/55">{inv.date}</p>
              <p className="font-bold">${inv.total.toLocaleString()}</p>
              <button className="text-[11.5px] font-semibold text-[#7B3FE4] hover:underline">
                Download
              </button>
            </div>
          ))}
          </div>
        </div>
      </Card>
    </>
  );
}

function TeamPanel({
  team,
}: {
  team: { name: string; email: string; role: string; avatar: string; last: string }[];
}) {
  const roleColor: Record<string, string> = {
    Owner: "bg-[#7B3FE4]/15 text-[#7B3FE4] ring-1 ring-[#7B3FE4]/30",
    Reviewer: "bg-[#0070cc]/15 text-[#0070cc] ring-1 ring-[#0070cc]/30",
    Finance: "bg-[#1f9a4d]/15 text-[#1f9a4d] ring-1 ring-[#1f9a4d]/30",
  };
  return (
    <>
      <Card
        title="Members"
        desc="4 of 10 seats used on the Studio plan."
        icon={Users}
      >
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <div className="relative w-full min-w-[200px] flex-1 sm:w-auto">
            <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-black/40" />
            <input
              className={`${inputCls} pl-9`}
              placeholder="teammate@company.com"
            />
          </div>
          <select className={`${inputCls} max-w-[140px]`} defaultValue="Reviewer">
            <option>Reviewer</option>
            <option>Finance</option>
            <option>Admin</option>
          </select>
          <button className="inline-flex items-center gap-1.5 rounded-xl bg-[#0e0a1f] px-4 py-2.5 text-[12.5px] font-bold text-white">
            <Plus className="h-3.5 w-3.5" /> Invite
          </button>
        </div>

        <div className="overflow-x-auto rounded-xl border border-black/[0.06]">
          <div className="min-w-[560px]">
          {team.map((m, i) => (
            <div
              key={m.email}
              className={`grid grid-cols-[1fr_120px_100px_40px] items-center gap-2 px-4 py-3 ${
                i !== team.length - 1 ? "border-b border-black/[0.05]" : ""
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-[#7B3FE4] to-[#ff4f7d] text-[11px] font-bold text-white">
                  {m.avatar}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-semibold">{m.name}</p>
                  <p className="truncate text-[11px] text-black/55">{m.email}</p>
                </div>
              </div>
              <span
                className={`w-fit rounded-full px-2 py-0.5 text-[10.5px] font-bold ${roleColor[m.role]}`}
              >
                {m.role}
              </span>
              <p className="text-[11px] text-black/55">{m.last}</p>
              <button
                className="grid h-8 w-8 place-items-center rounded-lg text-black/45 transition hover:bg-[#ff4f7d]/10 hover:text-[#ff4f7d]"
                aria-label="Remove member"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
          </div>
        </div>
      </Card>
    </>
  );
}

function NotificationsPanel() {
  const [prefs, setPrefs] = useState({
    submissionEmail: true,
    submissionApp: true,
    payoutEmail: true,
    payoutApp: false,
    digest: true,
    flagged: true,
    creatorJoin: false,
  });
  const set = (k: keyof typeof prefs) => (v: boolean) =>
    setPrefs({ ...prefs, [k]: v });

  const rows: {
    title: string;
    desc: string;
    e: keyof typeof prefs;
    a?: keyof typeof prefs;
  }[] = [
    {
      title: "New submissions",
      desc: "Ping every time a creator uploads.",
      e: "submissionEmail",
      a: "submissionApp",
    },
    {
      title: "Payout events",
      desc: "Batch released, holds, KYC issues.",
      e: "payoutEmail",
      a: "payoutApp",
    },
    {
      title: "Daily digest",
      desc: "9:00 AM summary of yesterday's stats.",
      e: "digest",
    },
    {
      title: "Flagged content",
      desc: "Trust & safety auto-flags.",
      e: "flagged",
    },
    {
      title: "Creator joins",
      desc: "When a new creator signs up to your briefs.",
      e: "creatorJoin",
    },
  ];

  return (
    <Card
      title="Notification preferences"
      desc="Choose how you'd like to be notified."
      icon={Bell}
    >
      <div className="grid grid-cols-[1fr_80px_80px] border-b border-black/[0.06] pb-2 text-[10.5px] font-bold uppercase tracking-wider text-black/45">
        <span>Event</span>
        <span className="text-center">Email</span>
        <span className="text-center">In-app</span>
      </div>
      {rows.map((r) => (
        <div
          key={r.e}
          className="grid grid-cols-[1fr_80px_80px] items-center gap-2 border-b border-black/[0.04] py-3.5 last:border-b-0"
        >
          <div>
            <p className="text-[13px] font-semibold">{r.title}</p>
            <p className="text-[11.5px] text-black/55">{r.desc}</p>
          </div>
          <div className="grid place-items-center">
            <Toggle checked={prefs[r.e]} onChange={set(r.e)} />
          </div>
          <div className="grid place-items-center">
            {r.a ? (
              <Toggle checked={prefs[r.a]} onChange={set(r.a)} />
            ) : (
              <span className="text-[11px] text-black/30">—</span>
            )}
          </div>
        </div>
      ))}
    </Card>
  );
}

function SecurityPanel() {
  const [tfa, setTfa] = useState(true);
  const [sso, setSso] = useState(false);
  return (
    <>
      <Card title="Authentication" icon={Shield}>
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3 rounded-xl border border-black/[0.06] bg-[#f8f6f4] p-3.5">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#1f9a4d]/15 text-[#1f9a4d]">
              <Lock className="h-4 w-4" />
            </span>
            <div className="flex-1">
              <p className="text-[13px] font-semibold">
                Two-factor authentication
              </p>
              <p className="text-[11.5px] text-black/55">
                Required for all admin sessions.
              </p>
            </div>
            <Toggle checked={tfa} onChange={setTfa} />
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-black/[0.06] bg-[#f8f6f4] p-3.5">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#7B3FE4]/15 text-[#7B3FE4]">
              <Globe className="h-4 w-4" />
            </span>
            <div className="flex-1">
              <p className="text-[13px] font-semibold">SAML SSO</p>
              <p className="text-[11.5px] text-black/55">
                Available on the Scale plan.
              </p>
            </div>
            <Toggle checked={sso} onChange={setSso} />
          </div>
          <Field label="Force re-login window">
            <select className={inputCls} defaultValue="14d">
              <option>1d</option>
              <option>7d</option>
              <option>14d</option>
              <option>30d</option>
            </select>
          </Field>
        </div>
      </Card>

      <Card title="Active sessions" desc="3 active in the last 24h">
        <div className="overflow-hidden rounded-xl border border-black/[0.06]">
          {[
            {
              dev: "MacBook Pro · Safari",
              loc: "Sydney, AU",
              ip: "203.0.113.45",
              last: "Active now",
              cur: true,
            },
            {
              dev: "iPhone 15 · Chrome",
              loc: "Sydney, AU",
              ip: "203.0.113.45",
              last: "12m ago",
            },
            {
              dev: "Windows · Edge",
              loc: "Melbourne, AU",
              ip: "198.51.100.22",
              last: "Yesterday",
            },
          ].map((s, i, arr) => (
            <div
              key={s.ip + i}
              className={`flex items-center gap-3 px-4 py-3 ${
                i !== arr.length - 1 ? "border-b border-black/[0.05]" : ""
              }`}
            >
              <div className="flex-1">
                <p className="text-[12.5px] font-semibold">
                  {s.dev}
                  {s.cur && (
                    <span className="ml-2 rounded-full bg-[#1f9a4d]/15 px-1.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wider text-[#1f9a4d]">
                      This device
                    </span>
                  )}
                </p>
                <p className="text-[11px] text-black/55">
                  {s.loc} · {s.ip} · {s.last}
                </p>
              </div>
              {!s.cur && (
                <button className="text-[11.5px] font-semibold text-[#ff4f7d] hover:underline">
                  Revoke
                </button>
              )}
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}

function IntegrationsPanel({
  apiKey,
  copied,
  onCopy,
}: {
  apiKey: string;
  copied: boolean;
  onCopy: () => void;
}) {
  return (
    <>
      <Card
        title="API keys"
        desc="Use these to integrate Paymetopost with your stack."
        icon={KeyRound}
      >
        <div className="flex items-center gap-2 rounded-xl border border-black/[0.06] bg-[#f8f6f4] px-3.5 py-3">
          <span className="rounded-md bg-white px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1f9a4d] ring-1 ring-[#1f9a4d]/30">
            Live
          </span>
          <code className="flex-1 truncate font-mono text-[12.5px] text-ink">
            {apiKey}
          </code>
          <button
            onClick={onCopy}
            className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-3 py-1.5 text-[11.5px] font-semibold transition hover:bg-black/[0.04]"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-[#1f9a4d]" /> Copied
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" /> Copy
              </>
            )}
          </button>
        </div>
        <button className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#7B3FE4] hover:underline">
          <Plus className="h-3.5 w-3.5" /> Generate new key
        </button>
      </Card>

      <Card title="Webhooks" desc="POST events to your endpoints." icon={Webhook}>
        <div className="overflow-x-auto rounded-xl border border-black/[0.06]">
          <div className="min-w-[560px]">
          {[
            {
              url: "https://api.bassline.studio/hooks/submissions",
              event: "submission.approved",
              status: "Healthy",
            },
            {
              url: "https://api.bassline.studio/hooks/payouts",
              event: "payout.released",
              status: "Healthy",
            },
            {
              url: "https://hooks.zapier.com/abc123",
              event: "brief.published",
              status: "Failing",
            },
          ].map((w, i, arr) => (
            <div
              key={w.url}
              className={`grid grid-cols-[1.6fr_1fr_90px] items-center gap-2 px-4 py-3 ${
                i !== arr.length - 1 ? "border-b border-black/[0.05]" : ""
              }`}
            >
              <code className="truncate font-mono text-[11.5px] text-black/70">
                {w.url}
              </code>
              <span className="text-[11.5px] font-semibold">{w.event}</span>
              <span
                className={`w-fit rounded-full px-2 py-0.5 text-[10.5px] font-bold ${
                  w.status === "Healthy"
                    ? "bg-[#1f9a4d]/15 text-[#1f9a4d] ring-1 ring-[#1f9a4d]/30"
                    : "bg-[#ff4f7d]/15 text-[#ff4f7d] ring-1 ring-[#ff4f7d]/30"
                }`}
              >
                {w.status}
              </span>
            </div>
          ))}
          </div>
        </div>
        <button className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#7B3FE4] hover:underline">
          <Plus className="h-3.5 w-3.5" /> Add endpoint
        </button>
      </Card>

      <Card title="Connected apps">
        <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
          {[
            { name: "Slack", desc: "Submissions to #content-ops", on: true },
            { name: "Notion", desc: "Sync briefs to a database", on: true },
            { name: "Zapier", desc: "5,000+ automations", on: false },
            { name: "Stripe", desc: "Payment infrastructure", on: true },
          ].map((c) => (
            <div
              key={c.name}
              className="flex items-center gap-3 rounded-xl border border-black/[0.06] bg-white p-3.5"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#f8f6f4] text-[12px] font-bold text-ink">
                {c.name[0]}
              </span>
              <div className="flex-1">
                <p className="text-[13px] font-bold">{c.name}</p>
                <p className="text-[11px] text-black/55">{c.desc}</p>
              </div>
              <button
                className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                  c.on
                    ? "bg-[#1f9a4d]/15 text-[#1f9a4d]"
                    : "bg-black/[0.06] text-black/55"
                }`}
              >
                {c.on ? "Connected" : "Connect"}
              </button>
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}
