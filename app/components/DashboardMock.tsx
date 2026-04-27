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
    <div className="bg-[#fdfaf8]">
      <div className="flex">
        {/* ---- Sidebar ---- */}
        <aside className="hidden w-[220px] shrink-0 border-r border-[#f1ece6] p-5 md:flex md:flex-col !pt-8">
          <div className="px-1 pb-6">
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
                    className={`relative flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-[13px] font-medium transition ${
                      s.active
                        ? "text-ink"
                        : "text-[#777] hover:bg-white"
                    }`}
                  >
                    {s.active && (
                      <>
                        <span className="absolute -left-5 top-1/2 h-6 w-[3px] -translate-y-1/2 rounded-r-full bg-[var(--color-peach-500)]" />
                        <span className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-white via-white to-transparent shadow-[0_2px_8px_-2px_rgba(20,12,8,0.03)] border-l-[1px] border-white" />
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
                  <button className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-[13px] font-medium text-[#777] transition hover:bg-white hover:text-ink">
                    <Icon className="h-4 w-4" />
                    {s.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        {/* ---- Main ---- */}
        <div className="min-w-0 flex-1 bg-[#fffcfb]">
          {/* Top bar */}
          <div className="flex items-center justify-between gap-3 border-b border-[#f1ece6] px-6 py-4 lg:px-10">
            <div className="flex max-w-md flex-1 items-center gap-2.5 rounded-[12px] bg-[#f4f2f0] px-3.5 py-2.5 text-[14px] text-[#888] ring-1 ring-black/5 hover:ring-black/10 transition-shadow">
              <Search className="h-4 w-4 text-[#888]" />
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
          <div className="p-6 pb-20 lg:px-10 lg:py-8 lg:pb-32 bg-[#fffcfb]">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="text-display text-[26px] text-ink font-semibold">Campaign Analytics</h3>
                <p className="text-[14px] text-[#777] mt-1">
                  Track creator performance, payouts, and viral lift across every brief.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button className="btn-ghost px-4 py-2.5 text-sm font-medium text-[#555]">
                  <Upload className="h-4 w-4" />
                  Export CSV
                </button>
                <button className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-br from-[#ff8a3d] to-[#ff5b00] px-[18px] py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(255,91,0,0.6)]">
                  <Share2 className="h-4 w-4" />
                  Share
                </button>
              </div>
            </div>

            {/* KPI cards */}
            <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {kpis.map((k) => {
                const Icon = k.icon;
                return (
                  <div
                    key={k.label}
                    className="rounded-[20px] bg-white p-5 shadow-[0_8px_30px_-12px_rgba(20,12,8,0.06)] ring-1 ring-black/[0.04]"
                  >
                    <div className="flex items-start justify-between">
                      <p className="text-[13px] font-medium text-[#777]">{k.label}</p>
                      <span
                        className={`grid h-[34px] w-[34px] place-items-center rounded-full bg-gradient-to-br ${k.grad} text-white shadow-[0_6px_16px_-6px_rgba(0,0,0,0.3)]`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                    </div>
                    <div className="mt-4 flex items-baseline gap-2.5">
                      <span className="text-display text-[26px] tracking-tight font-semibold text-ink">{k.value}</span>
                      <span className="inline-flex items-center gap-0.5 rounded-md bg-[#e9f8ee] px-1.5 py-0.5 text-[11px] font-semibold text-[#1f9a4d]">
                        <ArrowUpRight className="h-3 w-3" />
                        {k.delta}
                      </span>
                    </div>
                    <p className="mt-1 text-[12px] text-[#999]">
                      from last month
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Charts row */}
            <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
              {/* Audience Growth Trend */}
              <div className="rounded-[20px] bg-white p-5 shadow-[0_8px_30px_-12px_rgba(20,12,8,0.06)] ring-1 ring-black/[0.04]">
                <div className="flex items-center justify-between">
                  <p className="text-[14px] font-semibold text-ink">Creator Growth Trend</p>
                  <button className="inline-flex items-center gap-1 rounded-md border border-[var(--color-line)] px-2.5 py-1.5 text-[12px] font-medium text-[#777]">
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
                            <div className="absolute -top-2 right-0 z-10 translate-x-1/2 rounded-lg border border-[#f1ece6] bg-white px-3 py-2 text-[10px] shadow-lg">
                              <p className="font-semibold text-ink">March</p>
                              <p className="text-[#888] flex items-center gap-1">
                                <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#ff7a9c]" />{" "}
                                Earned 5,100
                              </p>
                              <p className="text-[#888] flex items-center gap-1">
                                <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#ffc15c]" />{" "}
                                Pending 920
                              </p>
                            </div>
                          )}
                          <div
                            className="pmp-bar w-4 rounded-md bg-gradient-to-t from-[#ff8fb1] to-[#ffb7c8]"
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
              <div className="rounded-[20px] bg-white p-5 shadow-[0_8px_30px_-12px_rgba(20,12,8,0.06)] ring-1 ring-black/[0.04]">
                <div className="flex items-center justify-between">
                  <p className="text-[14px] font-semibold text-ink">Audience Insights</p>
                  <button className="inline-flex items-center gap-1 rounded-md border border-[var(--color-line)] px-2.5 py-1.5 text-[12px] font-medium text-[#777]">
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
              <div className="rounded-[20px] bg-white p-5 shadow-[0_8px_30px_-12px_rgba(20,12,8,0.06)] ring-1 ring-black/[0.04]">
                <div className="flex items-center justify-between">
                  <p className="text-[14px] font-semibold text-ink">Audience Sentiment</p>
                  <button className="rounded-md border border-[var(--color-line)] px-2.5 py-1.5 text-[12px] font-medium text-[#777]">
                    •••
                  </button>
                </div>
                <div className="mt-3 grid grid-cols-[1fr_1.1fr] items-center gap-3">
                  <div className="relative mx-auto aspect-square w-[120px]">
                    <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
                      <defs>
                        <linearGradient id="seg-pos" x1="0" x2="1">
                          <stop offset="0%" stopColor="#ffb7c8" />
                          <stop offset="100%" stopColor="#b07bff" />
                        </linearGradient>
                        <linearGradient id="seg-neu" x1="0" x2="1">
                          <stop offset="0%" stopColor="#ffc15c" />
                          <stop offset="100%" stopColor="#ff8a3d" />
                        </linearGradient>
                        <linearGradient id="seg-neg" x1="0" x2="1">
                          <stop offset="0%" stopColor="#6fe3b6" />
                          <stop offset="100%" stopColor="#6cc6ff" />
                        </linearGradient>
                      </defs>
                      <circle cx="60" cy="60" r="48" fill="none" stroke="#f4f4f4" strokeWidth="14" />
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
                        <p className="text-display text-[26px] text-ink font-semibold">100%</p>
                        <p className="text-[12px] text-[#777]">Total</p>
                      </div>
                    </div>
                  </div>
                  <ul className="space-y-3 text-[13px]">
                    <li>
                      <p className="text-[#888] flex items-center gap-1.5"><span className="inline-block w-2.5 h-2.5 rounded bg-gradient-to-r from-[#ffb7c8] to-[#b07bff]"></span> Positive Comments</p>
                      <p className="text-display text-[18px] text-ink mt-0.5">72%</p>
                    </li>
                    <li>
                      <p className="text-[#888] flex items-center gap-1.5"><span className="inline-block w-2.5 h-2.5 rounded bg-gradient-to-r from-[#ffc15c] to-[#ff8a3d]"></span> Neutral Comments</p>
                      <p className="text-display text-[18px] text-ink mt-0.5">20%</p>
                    </li>
                    <li>
                      <p className="text-[#888] flex items-center gap-1.5"><span className="inline-block w-2.5 h-2.5 rounded bg-gradient-to-r from-[#6fe3b6] to-[#6cc6ff]"></span> Negative Comments</p>
                      <p className="text-display text-[18px] text-ink mt-0.5">8%</p>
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
