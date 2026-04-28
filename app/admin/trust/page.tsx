"use client";

import { useState } from "react";
import {
  ShieldCheck,
  ShieldAlert,
  AlertTriangle,
  Eye,
  Ban,
  CheckCircle2,
  XCircle,
  Flag,
  Lock,
  ScanSearch,
  FileWarning,
  Bot,
  UserX,
  Clock,
  Sparkles,
  ExternalLink,
} from "lucide-react";

const stats = [
  {
    label: "Trust score",
    value: "97.4",
    sub: "+0.6 vs last week",
    icon: ShieldCheck,
    accent: "from-[#1f9a4d] to-[#9bdc63]",
  },
  {
    label: "Open flags",
    value: "12",
    sub: "4 high priority",
    icon: Flag,
    accent: "from-[#ff4f7d] to-[#ff8b3d]",
  },
  {
    label: "Auto-blocked",
    value: "184",
    sub: "Last 30 days",
    icon: Bot,
    accent: "from-[#7B3FE4] to-[#607CE9]",
  },
  {
    label: "Suspended creators",
    value: "7",
    sub: "2 under appeal",
    icon: UserX,
    accent: "from-[#ffc15c] to-[#ff8b3d]",
  },
];

type Severity = "high" | "med" | "low";

const flags: {
  id: string;
  type: string;
  creator: string;
  avatar: string;
  brief: string;
  reason: string;
  severity: Severity;
  age: string;
  signals: string[];
}[] = [
  {
    id: "F-2841",
    type: "AI-generated",
    creator: "@neonpulse",
    avatar: "NP",
    brief: "Funny pet voiceover trend",
    reason: "Voice & frame analysis suggests synthetic content",
    severity: "high",
    age: "12m ago",
    signals: ["Voice clone 92%", "Frame entropy low", "No face anchor"],
  },
  {
    id: "F-2840",
    type: "Engagement fraud",
    creator: "@quickrecipes",
    avatar: "QR",
    brief: "Cooking dupe in 60 seconds",
    reason: "Like velocity 18× baseline within 10m",
    severity: "high",
    age: "34m ago",
    signals: ["Bot likes 78%", "Geo cluster: VN", "New accounts 4d"],
  },
  {
    id: "F-2839",
    type: "Brand safety",
    creator: "@morningritual",
    avatar: "MR",
    brief: "Aesthetic GRWM short",
    reason: "Background music flagged for copyright claim",
    severity: "med",
    age: "2h ago",
    signals: ["DMCA match", "Audio fingerprint"],
  },
  {
    id: "F-2838",
    type: "Duplicate post",
    creator: "@reactqueen",
    avatar: "RQ",
    brief: "POV reaction to viral clip",
    reason: "97% visual similarity to F-2792",
    severity: "med",
    age: "5h ago",
    signals: ["pHash match", "Same audio"],
  },
  {
    id: "F-2837",
    type: "Off-brief",
    creator: "@thedoglife",
    avatar: "LC",
    brief: "Funny pet voiceover trend",
    reason: "Tagged products not in brief allowlist",
    severity: "low",
    age: "1d ago",
    signals: ["Off-list product", "Disclosure missing"],
  },
];

const sevColor: Record<Severity, string> = {
  high: "bg-[#ff4f7d]/15 text-[#ff4f7d] ring-1 ring-[#ff4f7d]/30",
  med: "bg-[#ffc15c]/15 text-[#a36f00] ring-1 ring-[#ffc15c]/40",
  low: "bg-[#0070cc]/15 text-[#0070cc] ring-1 ring-[#0070cc]/30",
};
const sevLabel: Record<Severity, string> = {
  high: "High",
  med: "Medium",
  low: "Low",
};

const policies = [
  {
    name: "AI-generated content",
    desc: "Block uploads detected as synthetic voice or video.",
    on: true,
    threshold: "85%",
  },
  {
    name: "Engagement fraud",
    desc: "Hold payouts when bot-like likes exceed threshold.",
    on: true,
    threshold: "30%",
  },
  {
    name: "Copyright music",
    desc: "Auto-reject DMCA fingerprint matches.",
    on: true,
    threshold: "Strict",
  },
  {
    name: "Duplicate detection",
    desc: "Flag if visual similarity > threshold.",
    on: true,
    threshold: "95%",
  },
  {
    name: "Profanity & slurs",
    desc: "Reject submissions containing flagged terms.",
    on: true,
    threshold: "Strict",
  },
  {
    name: "Brand allowlist",
    desc: "Reject products not in the brief's allowlist.",
    on: false,
    threshold: "Off",
  },
];

const audit = [
  {
    who: "Maya Reyes",
    avatar: "MR",
    action: "Approved appeal",
    target: "@oceanbeats",
    time: "12m ago",
    color: "#1f9a4d",
    icon: CheckCircle2,
  },
  {
    who: "System",
    avatar: "AI",
    action: "Auto-suspended",
    target: "@growthmagicx (5 fraud flags)",
    time: "1h ago",
    color: "#ff4f7d",
    icon: Ban,
  },
  {
    who: "Adam Dayan",
    avatar: "AD",
    action: "Tightened AI threshold to 85%",
    target: "Policy: AI-generated",
    time: "3h ago",
    color: "#7B3FE4",
    icon: ShieldCheck,
  },
  {
    who: "Jin Park",
    avatar: "JP",
    action: "Rejected submission",
    target: "F-2792 · @copycat",
    time: "5h ago",
    color: "#ff4f7d",
    icon: XCircle,
  },
  {
    who: "System",
    avatar: "AI",
    action: "Held payout",
    target: "$540 · @quickrecipes",
    time: "Yesterday",
    color: "#ffc15c",
    icon: Lock,
  },
];

export default function AdminTrust() {
  const [filter, setFilter] = useState<"all" | Severity>("all");
  const filtered = flags.filter((f) => filter === "all" || f.severity === filter);

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1
            className="text-[clamp(1.6rem,2.6vw,2.2rem)] font-extrabold leading-[1.05]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Trust & safety
          </h1>
          <p className="mt-1 text-[13px] text-black/55">
            Detect fraud, enforce policy, and protect creators & brands.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-3 py-2 text-[12px] font-semibold text-black/70 transition hover:bg-black/[0.04]">
            <ScanSearch className="h-3.5 w-3.5" /> Run audit scan
          </button>
          <button className="inline-flex items-center gap-1.5 rounded-full bg-[#0e0a1f] px-5 py-2.5 text-[13px] font-extrabold text-white transition hover:bg-[#2c1d57]">
            <ShieldCheck className="h-4 w-4" /> Policy center
          </button>
        </div>
      </div>

      {/* Health banner */}
      <div className="relative overflow-hidden rounded-2xl border border-[#1f9a4d]/30 bg-gradient-to-r from-[#1f9a4d]/[0.08] via-white to-[#7B3FE4]/[0.05] p-5">
        <span className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#1f9a4d]/30 blur-3xl" />
        <div className="relative flex flex-wrap items-center gap-5">
          <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-[#1f9a4d] to-[#9bdc63] text-white">
            <ShieldCheck className="h-7 w-7" />
          </div>
          <div className="flex-1 min-w-[220px]">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#1f9a4d]">
              Platform health · Excellent
            </p>
            <p className="mt-1 text-[18px] font-extrabold text-ink">
              97.4% trusted submissions in the last 30 days
            </p>
            <p className="text-[12px] text-black/55">
              184 auto-blocked · 12 awaiting human review · 2.3% appeal rate
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#1f9a4d]/15 px-2 py-1 text-[10.5px] font-bold text-[#1f9a4d]">
              <Sparkles className="h-3 w-3" /> Auto-shield ON
            </span>
          </div>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.label}
              className="rounded-2xl border border-black/[0.07] bg-white p-5"
            >
              <div className="flex items-center gap-2">
                <span
                  className={`grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br ${s.accent} text-white`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <p className="text-[11px] font-bold uppercase tracking-wider text-black/45">
                  {s.label}
                </p>
              </div>
              <p className="mt-3 text-[28px] font-extrabold leading-none text-ink">
                {s.value}
              </p>
              <p className="mt-1 text-[11.5px] text-black/55">{s.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Flag queue */}
      <div className="rounded-2xl border border-black/[0.07] bg-white p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#ff4f7d]/15 text-[#ff4f7d]">
              <ShieldAlert className="h-4 w-4" />
            </span>
            <div>
              <h2 className="text-[15px] font-bold text-ink">Flag queue</h2>
              <p className="text-[11px] text-black/55">
                Items awaiting human review · sorted by severity
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-1 rounded-full border border-black/10 bg-[#f8f6f4] p-1">
            {(["all", "high", "med", "low"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={`rounded-full px-3 py-1.5 text-[11.5px] font-semibold capitalize transition ${
                  filter === t
                    ? "bg-[#0e0a1f] text-white"
                    : "text-black/55 hover:text-ink"
                }`}
              >
                {t === "med" ? "Medium" : t}
                <span
                  className={`ml-1.5 rounded-full px-1.5 text-[10px] ${
                    filter === t
                      ? "bg-white/20 text-white"
                      : "bg-black/[0.06] text-black/55"
                  }`}
                >
                  {t === "all"
                    ? flags.length
                    : flags.filter((f) => f.severity === t).length}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {filtered.map((f) => (
            <div
              key={f.id}
              className="grid grid-cols-1 gap-3 rounded-xl border border-black/[0.06] bg-[#fbf9f7] p-4 md:grid-cols-[1.4fr_1fr_220px] md:items-center"
            >
              <div className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#7B3FE4] to-[#ff4f7d] text-[11px] font-bold text-white">
                  {f.avatar}
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-[13px] font-bold">{f.creator}</p>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${sevColor[f.severity]}`}
                    >
                      {sevLabel[f.severity]}
                    </span>
                    <span className="rounded-full bg-black/[0.06] px-2 py-0.5 text-[10px] font-semibold text-black/65">
                      {f.type}
                    </span>
                  </div>
                  <p className="mt-1 truncate text-[11.5px] text-black/55">
                    {f.brief} · {f.id}
                  </p>
                  <p className="mt-2 text-[12px] text-black/70">{f.reason}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {f.signals.map((sig) => (
                  <span
                    key={sig}
                    className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-1 text-[10.5px] font-semibold text-black/70 ring-1 ring-black/[0.06]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#ff4f7d]" />
                    {sig}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2 md:justify-end">
                <span className="inline-flex items-center gap-1 text-[11px] text-black/45">
                  <Clock className="h-3 w-3" />
                  {f.age}
                </span>
                <button className="grid h-9 w-9 place-items-center rounded-lg border border-black/10 bg-white text-black/65 transition hover:bg-black/[0.04]">
                  <Eye className="h-3.5 w-3.5" />
                </button>
                <button className="inline-flex items-center gap-1 rounded-full bg-[#1f9a4d] px-3 py-1.5 text-[11.5px] font-bold text-white transition hover:opacity-90">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Clear
                </button>
                <button className="inline-flex items-center gap-1 rounded-full bg-[#ff4f7d] px-3 py-1.5 text-[11.5px] font-bold text-white transition hover:opacity-90">
                  <Ban className="h-3.5 w-3.5" /> Block
                </button>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <p className="py-8 text-center text-[12.5px] text-black/45">
              All clear in this severity bucket. Nice work.
            </p>
          )}
        </div>
      </div>

      {/* Policies + Audit log */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.2fr_1fr]">
        {/* Policies */}
        <div className="rounded-2xl border border-black/[0.07] bg-white p-5">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#7B3FE4]/15 text-[#7B3FE4]">
                <FileWarning className="h-4 w-4" />
              </span>
              <h2 className="text-[15px] font-bold text-ink">Active policies</h2>
            </div>
            <button className="text-[11.5px] font-semibold text-[#7B3FE4] hover:underline">
              Edit rules →
            </button>
          </div>
          <div className="flex flex-col gap-2">
            {policies.map((p) => (
              <div
                key={p.name}
                className="grid grid-cols-[1fr_90px_56px] items-center gap-3 rounded-xl border border-black/[0.06] bg-[#fbf9f7] p-3.5"
              >
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-semibold">{p.name}</p>
                  <p className="truncate text-[11.5px] text-black/55">
                    {p.desc}
                  </p>
                </div>
                <span
                  className={`rounded-full px-2 py-0.5 text-center text-[10.5px] font-bold ${
                    p.on
                      ? "bg-[#7B3FE4]/10 text-[#7B3FE4]"
                      : "bg-black/[0.06] text-black/45"
                  }`}
                >
                  {p.threshold}
                </span>
                <span
                  className={`grid place-items-center rounded-full py-1 text-[10px] font-bold ${
                    p.on
                      ? "bg-[#1f9a4d]/15 text-[#1f9a4d]"
                      : "bg-black/[0.06] text-black/45"
                  }`}
                >
                  {p.on ? "ON" : "OFF"}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Audit log */}
        <div className="rounded-2xl border border-black/[0.07] bg-white p-5">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#0070cc]/15 text-[#0070cc]">
                <ScanSearch className="h-4 w-4" />
              </span>
              <h2 className="text-[15px] font-bold text-ink">Audit log</h2>
            </div>
            <button className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#7B3FE4] hover:underline">
              Export <ExternalLink className="h-3 w-3" />
            </button>
          </div>
          <div className="relative">
            <span className="absolute left-[19px] top-1.5 bottom-1.5 w-px bg-black/[0.08]" />
            <div className="flex flex-col gap-4">
              {audit.map((a, i) => {
                const Icon = a.icon;
                return (
                  <div key={i} className="relative flex items-start gap-3">
                    <span
                      className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white ring-2"
                      style={{
                        boxShadow: `0 0 0 2px ${a.color}33`,
                        color: a.color,
                      }}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[12.5px]">
                        <span className="font-bold text-ink">{a.who}</span>{" "}
                        <span className="text-black/55">{a.action}</span>{" "}
                        <span className="font-semibold text-ink">
                          {a.target}
                        </span>
                      </p>
                      <p className="mt-0.5 text-[11px] text-black/45">{a.time}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Appeals */}
      <div className="rounded-2xl border border-[#ffc15c]/40 bg-gradient-to-r from-[#ffc15c]/[0.08] to-white p-5">
        <div className="flex flex-wrap items-center gap-4">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#ffc15c]/25 text-[#a36f00]">
            <AlertTriangle className="h-5 w-5" />
          </span>
          <div className="flex-1 min-w-[240px]">
            <p className="text-[13px] font-bold text-ink">
              2 creators have open appeals
            </p>
            <p className="text-[11.5px] text-black/55">
              Median response SLA · 18h · Goal &lt; 24h
            </p>
          </div>
          <button className="inline-flex items-center gap-1.5 rounded-full bg-[#0e0a1f] px-4 py-2 text-[12px] font-bold text-white transition hover:bg-[#2c1d57]">
            Review appeals
          </button>
        </div>
      </div>
    </div>
  );
}
