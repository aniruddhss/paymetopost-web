"use client";

import {
  Search,
  Mail,
  Bell,
  LayoutDashboard,
  Sparkles,
  BarChart3,
  Wallet,
  Rocket,
  CalendarDays,
  Settings,
  HelpCircle,
  MessageSquareHeart,
  Upload,
  Share2,
  TrendingUp,
  Heart,
  Eye,
  Zap,
  ArrowUpRight,
} from "lucide-react";
import { Logo } from "./Logo";

const sidebar = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Brief Studio", icon: Sparkles },
  { label: "Analytics", icon: BarChart3, active: true },
  { label: "Earnings", icon: Wallet },
  { label: "Autopilot", icon: Rocket },
  { label: "Calendar", icon: CalendarDays },
];

const general = [
  { label: "Settings", icon: Settings },
  { label: "Help", icon: HelpCircle },
  { label: "Feedback", icon: MessageSquareHeart },
];

const kpis = [
  {
    label: "Total Creators",
    value: "12,540",
    delta: "+8%",
    icon: Heart,
    grad: "from-[#ff8fb1] to-[#ff5d8b]",
  },
  {
    label: "Total Engagement",
    value: "48,920",
    delta: "+12%",
    icon: Zap,
    grad: "from-[#b07bff] to-[#7b4dff]",
  },
  {
    label: "Total Reach",
    value: "1.8M",
    delta: "+10%",
    icon: Eye,
    grad: "from-[#ffc15c] to-[#ff7a2a]",
  },
  {
    label: "Total Impressions",
    value: "3.2M",
    delta: "+6%",
    icon: TrendingUp,
    grad: "from-[#ff8fb1] to-[#ec2f63]",
  },
];

const growthBars = [
  { m: "Jan", v: 0.32 },
  { m: "Feb", v: 0.55 },
  { m: "Mar", v: 0.92, hi: true },
  { m: "Apr", v: 0.42 },
  { m: "May", v: 0.18 },
  { m: "Jun", v: 0.28 },
];

const insightBars = [
  { label: "18-25", v: 0.6, color: "bg-gradient-to-t from-[#b07bff] to-[#ff7a9c]", pct: "35%" },
  { label: "25-34", v: 0.85, color: "bg-gradient-to-t from-[#ff5d8b] to-[#ff7a2a]", pct: "50%" },
  { label: "35-44", v: 0.32, color: "bg-gradient-to-t from-[#6fe3b6] to-[#6cc6ff]", pct: "16%" },
  { label: "45+", v: 0.18, color: "bg-gradient-to-t from-[#ffc15c] to-[#ff7a2a]", pct: "7%" },
];

export function DashboardMock() {
  return (
    <div className="surface-card overflow-hidden">
      <div className="flex">
        {/* ---- Sidebar ---- */}
        <aside className="hidden w-[210px] shrink-0 border-r border-[var(--color-line)] bg-[#fffaf4] p-4 md:flex md:flex-col">
          <div className="px-1 pb-4">
            <Logo />
          </div>

          <p className="px-2 pb-2 pt-3 text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--color-ink-faint)]">
            Main Menu
          </p>
          <ul className="space-y-0.5">
            {sidebar.map((s) => {
              const Icon = s.icon;
              return (
                <li key={s.label}>
                  <button
                    className={`relative flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] transition ${
                      s.active
                        ? "text-ink"
                        : "text-[var(--color-ink-mute)] hover:bg-white"
                    }`}
                  >
                    {s.active && (
                      <>
                        <span className="absolute -left-4 top-1/2 h-6 w-[3px] -translate-y-1/2 rounded-full bg-[var(--color-peach-500)]" />
                        <span className="absolute inset-0 -z-10 rounded-lg bg-gradient-to-r from-[#ffe6d3] via-[#ffd0d8] to-transparent" />
                      </>
                    )}
                    <Icon className="h-4 w-4" />
                    {s.label}
                  </button>
                </li>
              );
            })}
          </ul>

          <p className="px-2 pb-2 pt-5 text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--color-ink-faint)]">
            General
          </p>
          <ul className="space-y-0.5">
            {general.map((s) => {
              const Icon = s.icon;
              return (
                <li key={s.label}>
                  <button className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] text-[var(--color-ink-mute)] transition hover:bg-white">
                    <Icon className="h-4 w-4" />
                    {s.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        {/* ---- Main ---- */}
        <div className="min-w-0 flex-1">
          {/* Top bar */}
          <div className="flex items-center justify-between gap-3 border-b border-[var(--color-line)] px-4 py-3 md:px-6">
            <div className="flex max-w-md flex-1 items-center gap-2 rounded-xl bg-[#f6f4f1] px-3 py-2 text-[13px] text-[var(--color-ink-faint)]">
              <Search className="h-4 w-4" />
              <span>Search briefs, creators, payouts…</span>
              <span className="ml-auto rounded-md border border-[var(--color-line)] bg-white px-1.5 py-0.5 text-[10px] text-[var(--color-ink-mute)]">
                ⌘ F
              </span>
            </div>
            <div className="flex items-center gap-3">
              <button className="grid h-9 w-9 place-items-center rounded-full bg-[#f6f4f1] text-[var(--color-ink-mute)]">
                <Mail className="h-4 w-4" />
              </button>
              <button className="grid h-9 w-9 place-items-center rounded-full bg-[#f6f4f1] text-[var(--color-ink-mute)]">
                <Bell className="h-4 w-4" />
              </button>
              <div className="hidden items-center gap-1.5 rounded-full bg-[#f6f4f1] px-2 py-1.5 text-[12px] sm:flex">
                <span className="grid h-5 w-5 place-items-center overflow-hidden rounded-full bg-[#3c5cb4] text-[8px] font-bold text-white">
                  US
                </span>
                EN
              </div>
              <div className="hidden items-center gap-2 sm:flex">
                <div className="h-9 w-9 overflow-hidden rounded-full bg-gradient-to-br from-[#ffd0a8] to-[#b07bff] ring-2 ring-white">
                  <svg viewBox="0 0 36 36" className="h-full w-full">
                    <circle cx="18" cy="13" r="6" fill="#3a2515" />
                    <ellipse cx="18" cy="32" rx="13" ry="9" fill="#3a2515" />
                  </svg>
                </div>
                <div className="leading-tight">
                  <p className="text-[13px] font-semibold text-ink">Dwayne Tatum</p>
                  <p className="text-[11px] text-[var(--color-ink-faint)]">Brand Lead</p>
                </div>
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="p-4 md:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="text-display text-2xl text-ink">Campaign Analytics</h3>
                <p className="text-[13px] text-[var(--color-ink-mute)]">
                  Track creator performance, payouts, and viral lift across every brief.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button className="btn-ghost px-3 py-2 text-xs">
                  <Upload className="h-3.5 w-3.5" />
                  Export CSV
                </button>
                <button className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-br from-[#ff8a3d] to-[#ff5b00] px-4 py-2 text-xs font-semibold text-white shadow-[0_8px_20px_-6px_rgba(255,91,0,0.6)]">
                  <Share2 className="h-3.5 w-3.5" />
                  Share
                </button>
              </div>
            </div>

            {/* KPI cards */}
            <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {kpis.map((k) => {
                const Icon = k.icon;
                return (
                  <div
                    key={k.label}
                    className="rounded-2xl border border-[var(--color-line)] bg-white p-4"
                  >
                    <div className="flex items-start justify-between">
                      <p className="text-[12px] text-[var(--color-ink-mute)]">{k.label}</p>
                      <span
                        className={`grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br ${k.grad} text-white shadow-[0_6px_14px_-6px_rgba(0,0,0,0.4)]`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                    </div>
                    <div className="mt-3 flex items-baseline gap-2">
                      <span className="text-display text-[22px] text-ink">{k.value}</span>
                      <span className="inline-flex items-center gap-0.5 rounded-md bg-[#e9f8ee] px-1.5 py-0.5 text-[10px] font-semibold text-[#1f9a4d]">
                        <ArrowUpRight className="h-2.5 w-2.5" />
                        {k.delta}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-[var(--color-ink-faint)]">
                      from last month
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Charts row */}
            <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-3">
              {/* Audience Growth Trend */}
              <div className="rounded-2xl border border-[var(--color-line)] bg-white p-4">
                <div className="flex items-center justify-between">
                  <p className="text-[13px] font-semibold text-ink">Creator Growth Trend</p>
                  <button className="inline-flex items-center gap-1 rounded-md border border-[var(--color-line)] px-2 py-1 text-[11px] text-[var(--color-ink-mute)]">
                    6 Month
                  </button>
                </div>
                <div className="relative mt-4 h-[150px]">
                  <div className="absolute inset-0 flex flex-col justify-between text-[10px] text-[var(--color-ink-faint)]">
                    <span>6000</span>
                    <span>3000</span>
                    <span>1500</span>
                    <span>0</span>
                  </div>
                  <div className="absolute inset-0 ml-7 flex items-end justify-between gap-2 pb-5">
                    {growthBars.map((b, i) => (
                      <div key={b.m} className="flex flex-1 flex-col items-center gap-1.5">
                        <div className="relative flex h-full w-full items-end justify-center">
                          {b.hi && (
                            <div className="absolute -top-2 right-0 z-10 translate-x-1/2 rounded-md border border-[var(--color-line)] bg-white px-2 py-1 text-[9px] shadow-md">
                              <p className="font-semibold text-ink">March</p>
                              <p className="text-[var(--color-ink-mute)]">
                                <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#ff7a2a]" />{" "}
                                Earned 5,100
                              </p>
                              <p className="text-[var(--color-ink-mute)]">
                                <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#ffd0a8]" />{" "}
                                Pending 920
                              </p>
                            </div>
                          )}
                          <div
                            className="pmp-bar w-3.5 rounded-full bg-gradient-to-t from-[#ff5b00] to-[#ffc59a]"
                            style={{
                              height: `${b.v * 100}%`,
                              animationDelay: `${i * 80}ms`,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="absolute bottom-0 left-7 right-0 flex justify-between text-[10px] text-[var(--color-ink-faint)]">
                    {growthBars.map((b) => (
                      <span key={b.m} className="flex-1 text-center">
                        {b.m}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Audience Insights */}
              <div className="rounded-2xl border border-[var(--color-line)] bg-white p-4">
                <div className="flex items-center justify-between">
                  <p className="text-[13px] font-semibold text-ink">Audience Insights</p>
                  <button className="inline-flex items-center gap-1 rounded-md border border-[var(--color-line)] px-2 py-1 text-[11px] text-[var(--color-ink-mute)]">
                    Week
                  </button>
                </div>
                <div className="relative mt-4 h-[150px]">
                  <div className="absolute inset-0 flex flex-col justify-between text-[10px] text-[var(--color-ink-faint)]">
                    <span>60</span>
                    <span>45</span>
                    <span>30</span>
                    <span>15</span>
                    <span>0</span>
                  </div>
                  <div className="absolute inset-0 ml-6 flex items-end justify-around gap-3 pb-5">
                    {insightBars.map((b, i) => (
                      <div key={b.label} className="flex flex-1 flex-col items-center gap-1.5">
                        <div className="relative flex h-full w-full items-end justify-center">
                          <span className="absolute -top-1 z-10 -translate-y-full rounded-md bg-white px-1.5 py-0.5 text-[9px] font-semibold text-ink shadow">
                            {b.pct}
                          </span>
                          <div
                            className={`pmp-bar w-7 rounded-md ${b.color}`}
                            style={{
                              height: `${b.v * 100}%`,
                              animationDelay: `${i * 90 + 200}ms`,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="absolute bottom-0 left-6 right-0 flex justify-around text-[10px] text-[var(--color-ink-faint)]">
                    {insightBars.map((b) => (
                      <span key={b.label} className="flex-1 text-center">
                        {b.label}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sentiment donut */}
              <div className="rounded-2xl border border-[var(--color-line)] bg-white p-4">
                <div className="flex items-center justify-between">
                  <p className="text-[13px] font-semibold text-ink">Audience Sentiment</p>
                  <button className="rounded-md border border-[var(--color-line)] px-1.5 py-1 text-[11px] text-[var(--color-ink-mute)]">
                    •••
                  </button>
                </div>
                <div className="mt-3 grid grid-cols-[1fr_1.1fr] items-center gap-3">
                  <div className="relative mx-auto aspect-square w-[120px]">
                    <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
                      <defs>
                        <linearGradient id="seg-pos" x1="0" x2="1">
                          <stop offset="0%" stopColor="#ff7a2a" />
                          <stop offset="100%" stopColor="#ff5d8b" />
                        </linearGradient>
                        <linearGradient id="seg-neu" x1="0" x2="1">
                          <stop offset="0%" stopColor="#ffc15c" />
                          <stop offset="100%" stopColor="#ff8a3d" />
                        </linearGradient>
                        <linearGradient id="seg-neg" x1="0" x2="1">
                          <stop offset="0%" stopColor="#6cc6ff" />
                          <stop offset="100%" stopColor="#b07bff" />
                        </linearGradient>
                      </defs>
                      <circle cx="60" cy="60" r="48" fill="none" stroke="#f1ece6" strokeWidth="14" />
                      <circle
                        cx="60"
                        cy="60"
                        r="48"
                        fill="none"
                        stroke="url(#seg-pos)"
                        strokeWidth="14"
                        strokeDasharray={`${0.72 * 2 * Math.PI * 48} ${2 * Math.PI * 48}`}
                        strokeLinecap="round"
                      />
                      <circle
                        cx="60"
                        cy="60"
                        r="48"
                        fill="none"
                        stroke="url(#seg-neu)"
                        strokeWidth="14"
                        strokeDasharray={`${0.2 * 2 * Math.PI * 48} ${2 * Math.PI * 48}`}
                        strokeDashoffset={`${-0.72 * 2 * Math.PI * 48}`}
                        strokeLinecap="round"
                      />
                      <circle
                        cx="60"
                        cy="60"
                        r="48"
                        fill="none"
                        stroke="url(#seg-neg)"
                        strokeWidth="14"
                        strokeDasharray={`${0.08 * 2 * Math.PI * 48} ${2 * Math.PI * 48}`}
                        strokeDashoffset={`${-0.92 * 2 * Math.PI * 48}`}
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute inset-0 grid place-items-center text-center">
                      <div>
                        <p className="text-display text-[22px] text-ink">100%</p>
                        <p className="text-[10px] text-[var(--color-ink-faint)]">Total</p>
                      </div>
                    </div>
                  </div>
                  <ul className="space-y-2 text-[12px]">
                    <li>
                      <p className="text-[var(--color-ink-mute)]">Positive Comments</p>
                      <p className="text-display text-[16px] text-ink">72%</p>
                    </li>
                    <li>
                      <p className="text-[var(--color-ink-mute)]">Neutral Comments</p>
                      <p className="text-display text-[16px] text-ink">20%</p>
                    </li>
                    <li>
                      <p className="text-[var(--color-ink-mute)]">Negative Comments</p>
                      <p className="text-display text-[16px] text-ink">8%</p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
