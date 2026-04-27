"use client";

import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Compass,
  ClipboardList,
  Wallet,
  TrendingUp,
  Settings,
  LifeBuoy,
  Search,
  Bell,
  Plus,
  ChevronDown,
  ArrowUpRight,
  Sparkles,
  Filter,
  Flame,
  Heart,
  Hourglass,
  Music2,
  Play,
  ChevronRight,
} from "lucide-react";

// ─────────────────────────────────────────────────────────────────────────────
// Mock data — mirrors /dashboard exactly (compressed for marketing canvas)
// ─────────────────────────────────────────────────────────────────────────────
const stats = [
  {
    label: "Total earned",
    value: "$2,986",
    delta: "+18.2%",
    trend: "up" as const,
    spark: [4, 9, 7, 14, 12, 18, 22, 26, 24, 30],
    bg: "from-[#0e0a1f] to-[#2c1d57]",
    fg: "text-white",
    sparkColor: "#ff7a2a",
  },
  {
    label: "Pending payout",
    value: "$642",
    delta: "Mon",
    trend: "neutral" as const,
    spark: [10, 12, 14, 13, 16, 18, 17, 19, 22, 24],
    bg: "from-[#fff1e8] to-[#ffe0cf]",
    fg: "text-[#0e0a1f]",
    sparkColor: "#0e0a1f",
  },
  {
    label: "Live briefs",
    value: "07",
    delta: "+2",
    trend: "up" as const,
    spark: [3, 5, 4, 6, 5, 8, 9, 10, 9, 11],
    bg: "from-[#e8f5d9] to-[#dbf0bf]",
    fg: "text-[#0e0a1f]",
    sparkColor: "#0e0a1f",
  },
  {
    label: "$ / 1k likes",
    value: "$2.40",
    delta: "−$0.18",
    trend: "down" as const,
    spark: [22, 21, 20, 18, 19, 17, 16, 15, 14, 13],
    bg: "from-[#ece6ff] to-[#dccfff]",
    fg: "text-[#0e0a1f]",
    sparkColor: "#0e0a1f",
  },
];

const navPrimary = [
  { label: "Overview", icon: LayoutDashboard, active: true },
  { label: "Browse Briefs", icon: Compass },
  { label: "My Submissions", icon: ClipboardList },
  { label: "Earnings", icon: Wallet },
  { label: "Performance", icon: TrendingUp },
];
const navSecondary = [
  { label: "Settings", icon: Settings },
  { label: "Help center", icon: LifeBuoy },
];

function MiniSparkline({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const w = 70;
  const h = 22;
  const step = w / (data.length - 1);
  const pts = data
    .map((v, i) => `${i * step},${h - ((v - min) / range) * h}`)
    .join(" ");
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="opacity-90">
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={pts}
      />
    </svg>
  );
}

function VelocityRing() {
  const pct = 0.72;
  const C = 2 * Math.PI * 42;
  return (
    <div className="relative h-[110px] w-[110px] shrink-0">
      <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
        <circle
          cx="50"
          cy="50"
          r="42"
          stroke="#0e0a1f0d"
          strokeWidth="8"
          fill="none"
        />
        <motion.circle
          cx="50"
          cy="50"
          r="42"
          stroke="url(#mock-vel)"
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
          strokeDasharray={C}
          initial={{ strokeDashoffset: C }}
          whileInView={{ strokeDashoffset: C * (1 - pct) }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        />
        <defs>
          <linearGradient id="mock-vel" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#ff7a2a" />
            <stop offset="100%" stopColor="#ff4f7d" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <p className="text-[7px] font-bold uppercase tracking-wider text-[#8a8a92]">
          Of $1k
        </p>
        <p
          className="text-[22px] font-extrabold leading-none tracking-tight text-[#0e0a1f]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          72%
        </p>
        <p className="mt-0.5 text-[8px] text-[#5b5b62]">
          <b className="text-[#1f9a4d]">$720</b> banked
        </p>
      </div>
    </div>
  );
}

export function DashboardMock() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto mt-16 w-full max-w-[1180px] overflow-hidden rounded-[24px] bg-[#fbf9f7] shadow-[0_30px_80px_-24px_rgba(20,12,40,0.22)] ring-1 ring-black/[0.06] pb-[60px]"
    >
      <div className="flex">
        {/* ───── Sidebar ───── */}
        <aside className="hidden w-[210px] shrink-0 flex-col border-r border-black/[0.06] bg-white px-3 py-4 md:flex">
          <div className="flex items-center gap-2 px-2">
            <span className="grid h-7 w-7 place-items-center rounded-[8px] bg-gradient-to-br from-[#832BFF] to-[#607CE9]">
              <svg viewBox="0 0 20 20" fill="none" className="h-3 w-3" aria-hidden>
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M0 7.5V15.5H2.77778C3.06959 15.5 3.35856 15.5518 3.6282 15.6523C3.89777 15.7528 4.14279 15.9001 4.34909 16.0858C4.55546 16.2715 4.71917 16.492 4.83087 16.7346C4.94249 16.9773 5 17.2373 5 17.5V20H11.6667L20 12.5V4.5H17.2222C16.9304 4.5 16.6414 4.44827 16.3718 4.34776C16.1022 4.24725 15.8572 4.09993 15.6509 3.91422C15.4446 3.7285 15.2808 3.50801 15.1691 3.26536C15.0575 3.02272 15 2.76265 15 2.5V0H8.33333L0 7.5ZM9.44444 15H5.55556V9.5L10.5556 5H14.4444V10.5L9.44444 15Z"
                  fill="white"
                />
              </svg>
            </span>
            <span className="text-[13px] font-bold tracking-tight text-[#0e0a1f]">
              Paymetopost
            </span>
          </div>

          <div className="mt-3 flex items-center gap-2 rounded-xl border border-[#7B3FE4]/15 bg-[#7B3FE4]/[0.04] p-2">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#7B3FE4] opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#7B3FE4]" />
            </span>
            <span className="text-[8.5px] font-bold uppercase tracking-wider text-[#7B3FE4]">
              Beta access
            </span>
          </div>

          <p className="mt-4 px-2 pb-1 text-[7.5px] font-bold uppercase tracking-[0.16em] text-[#8a8a92]">
            Workspace
          </p>
          {navPrimary.map((l) => {
            const Icon = l.icon;
            return (
              <div
                key={l.label}
                className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-[11px] font-medium ${
                  l.active ? "bg-[#0e0a1f] text-white" : "text-[#3a3a40]"
                }`}
              >
                <Icon className="h-3 w-3" strokeWidth={2} />
                <span>{l.label}</span>
                {l.active && (
                  <span className="ml-auto h-1 w-1 rounded-full bg-[#ff7a2a]" />
                )}
              </div>
            );
          })}

          <p className="mt-4 px-2 pb-1 text-[7.5px] font-bold uppercase tracking-[0.16em] text-[#8a8a92]">
            Account
          </p>
          {navSecondary.map((l) => {
            const Icon = l.icon;
            return (
              <div
                key={l.label}
                className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-[11px] font-medium text-[#3a3a40]"
              >
                <Icon className="h-3 w-3" strokeWidth={2} />
                <span>{l.label}</span>
              </div>
            );
          })}

          <div className="mt-4 rounded-xl bg-gradient-to-br from-[#0e0a1f] to-[#2c1d57] p-3 text-white">
            <p className="text-[8px] font-bold uppercase tracking-wider text-[#b3a4ff]">
              Pro tip
            </p>
            <p className="mt-1 text-[9.5px] leading-snug">
              Submit within{" "}
              <span className="font-bold text-[#ffb076]">12h</span> for a 1.5x
              multiplier.
            </p>
          </div>
        </aside>

        {/* ───── Main column ───── */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Topbar */}
          <header className="flex items-center gap-2 border-b border-black/[0.06] bg-[#fbf9f7]/90 px-4 py-2.5 backdrop-blur-xl md:gap-3 md:px-5">
            <div className="hidden items-center gap-1.5 rounded-full border border-[#ff7a2a]/20 bg-[#ff7a2a]/[0.06] px-2.5 py-1 lg:inline-flex">
              <span className="grid h-3.5 w-3.5 place-items-center rounded-full bg-[#ff7a2a] text-[7px] font-black text-white">
                β
              </span>
              <span className="text-[9.5px] font-semibold text-[#0e0a1f]">
                Paymetopost Beta v0.4
              </span>
            </div>

            <div className="relative ml-auto w-full max-w-[240px]">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3 w-3 -translate-y-1/2 text-[#8a8a92]" />
              <div className="flex h-7 w-full items-center rounded-full border border-black/[0.06] bg-white pl-7 pr-2 text-[10px] text-[#8a8a92]">
                Search briefs, hashtags…
              </div>
            </div>

            <button className="hidden items-center gap-1 rounded-full bg-[#0e0a1f] px-2.5 py-1.5 text-[9.5px] font-semibold text-white sm:inline-flex">
              <Plus className="h-2.5 w-2.5" />
              New submission
            </button>

            <div className="relative grid h-7 w-7 shrink-0 place-items-center rounded-full border border-black/[0.06] bg-white">
              <Bell className="h-3 w-3 text-[#3a3a40]" />
              <span className="absolute right-1 top-1 grid h-2.5 w-2.5 place-items-center rounded-full bg-[#ff4f7d] text-[6px] font-bold text-white">
                3
              </span>
            </div>

            <div className="flex items-center gap-1.5 rounded-full border border-black/[0.06] bg-white py-0.5 pl-0.5 pr-2">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-gradient-to-br from-[#ff7a2a] to-[#ff4f7d] text-[9px] font-bold text-white">
                LC
              </span>
              <span className="hidden text-[10px] font-semibold text-[#0e0a1f] md:block">
                Lassy
              </span>
              <ChevronDown className="hidden h-2.5 w-2.5 text-[#8a8a92] md:block" />
            </div>
          </header>

          {/* Body */}
          <div className="flex flex-col gap-4 px-4 py-4 md:px-5 md:py-5">
            {/* Greeting + filters */}
            <div className="flex flex-col items-start justify-between gap-3 md:flex-row md:items-end">
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#8a8a92]">
                  Saturday · 27 Apr
                </p>
                <h1
                  className="mt-1 text-[22px] font-extrabold leading-[1] tracking-tight text-[#0e0a1f] md:text-[26px]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Welcome back, Lassy 👋
                </h1>
                <p className="mt-1 text-[11px] text-[#5b5b62]">
                  You have <b className="text-[#0e0a1f]">3 active briefs</b>{" "}
                  earning engagement right now.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <button className="inline-flex items-center gap-1 rounded-full border border-black/[0.06] bg-white px-2.5 py-1 text-[10px] font-semibold text-[#0e0a1f]">
                  <Filter className="h-2.5 w-2.5" /> Last 30 days
                </button>
                <button className="inline-flex items-center gap-1 rounded-full bg-[#ff7a2a] px-2.5 py-1 text-[10px] font-semibold text-white">
                  <Sparkles className="h-2.5 w-2.5" /> Find new briefs
                </button>
              </div>
            </div>

            {/* Stat cards */}
            <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.4 }}
                  className={`relative overflow-hidden rounded-[14px] bg-gradient-to-br ${s.bg} p-3`}
                >
                  <div className={`flex items-center justify-between ${s.fg}`}>
                    <p className="text-[9px] font-medium opacity-80">
                      {s.label}
                    </p>
                    <span
                      className={`inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[8px] font-bold ${
                        s.trend === "up"
                          ? "bg-[#1f9a4d]/15 text-[#1f9a4d]"
                          : s.trend === "down"
                            ? "bg-[#ff4f7d]/15 text-[#ff4f7d]"
                            : "bg-black/10 text-black/60"
                      }`}
                    >
                      {s.trend === "up" && (
                        <ArrowUpRight className="h-2 w-2" />
                      )}
                      {s.delta}
                    </span>
                  </div>
                  <p
                    className={`mt-1.5 text-[20px] font-extrabold tracking-tight ${s.fg}`}
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {s.value}
                  </p>
                  <div className="mt-1">
                    <MiniSparkline data={s.spark} color={s.sparkColor} />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Featured brief + velocity */}
            <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
              {/* Featured brief */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="relative overflow-hidden rounded-[16px] bg-[#0e0a1f] p-4 text-white lg:col-span-2"
              >
                <div className="pointer-events-none absolute -right-16 -top-16 h-[160px] w-[160px] rounded-full bg-[#ff7a2a]/30 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-16 -left-8 h-[160px] w-[160px] rounded-full bg-[#7B3FE4]/30 blur-3xl" />

                <div className="relative grid grid-cols-[1.2fr_1fr] gap-3">
                  <div className="flex flex-col">
                    <span className="inline-flex w-fit items-center gap-1 rounded-full bg-[#ff7a2a]/15 px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.14em] text-[#ffb076]">
                      <Flame className="h-2 w-2" /> Brief of the day
                    </span>
                    <h2
                      className="mt-2 text-[15px] font-extrabold leading-[1.1] md:text-[17px]"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      Recreate the &quot;3-second pet pause&quot; trend.
                    </h2>
                    <p className="mt-1.5 text-[10px] leading-snug text-white/70">
                      Top performers earn{" "}
                      <b className="text-[#ffb076]">$0.05/like</b> with a cap of{" "}
                      <b className="text-[#ffb076]">$1,400</b>.
                    </p>

                    <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[9px] font-semibold">
                        <Music2 className="h-2 w-2" /> TikTok
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[9px] font-semibold">
                        <Heart className="h-2 w-2 text-[#ff7a9c]" /> Pay per
                        like
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[9px] font-semibold">
                        <Hourglass className="h-2 w-2 text-[#ffb076]" /> 36h
                      </span>
                    </div>

                    <div className="mt-3 flex items-center gap-2">
                      <button className="inline-flex items-center gap-1 rounded-full bg-[#ff7a2a] px-3 py-1.5 text-[10px] font-bold text-white">
                        Accept & start <ChevronRight className="h-2.5 w-2.5" />
                      </button>
                      <button className="inline-flex items-center gap-1 rounded-full border border-white/20 px-3 py-1.5 text-[10px] font-semibold text-white">
                        <Play className="h-2.5 w-2.5" /> Examples
                      </button>
                    </div>
                  </div>

                  {/* Brief preview deck */}
                  <div className="relative hidden h-[180px] sm:block">
                    <div className="absolute right-1 top-3 h-[130px] w-[98px] rotate-[8deg] rounded-xl bg-gradient-to-br from-[#ffc15c] to-[#ff7a2a] shadow-[0_18px_40px_-12px_rgba(255,122,42,0.5)]" />
                    <div className="absolute right-9 top-6 h-[145px] w-[102px] -rotate-[6deg] overflow-hidden rounded-xl border border-white/10 bg-[#1d1334] shadow-2xl">
                      <img
                        src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&q=80&auto=format&fit=crop"
                        alt=""
                        className="h-full w-full object-cover opacity-90"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                      <div className="absolute bottom-1.5 left-1.5 right-1.5 text-white">
                        <p className="text-[7px] uppercase tracking-widest text-white/60">
                          Reference
                        </p>
                        <p className="text-[8.5px] font-semibold leading-tight">
                          @petpause · 4.1M
                        </p>
                      </div>
                    </div>
                    <div className="absolute right-[85px] top-1 h-[120px] w-[86px] -rotate-[14deg] rounded-xl bg-gradient-to-br from-[#b07bff] to-[#7B3FE4] shadow-[0_18px_40px_-12px_rgba(123,63,228,0.5)]" />
                  </div>
                </div>
              </motion.div>

              {/* Velocity card */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="relative overflow-hidden rounded-[16px] border border-black/[0.06] bg-white p-4"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[8.5px] font-bold uppercase tracking-[0.14em] text-[#8a8a92]">
                      Weekly velocity
                    </p>
                    <h3
                      className="mt-0.5 text-[13px] font-extrabold tracking-tight text-[#0e0a1f]"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      Earnings on auto-pilot
                    </h3>
                  </div>
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-[#ff7a2a]/10 text-[#ff7a2a]">
                    <TrendingUp className="h-3 w-3" />
                  </span>
                </div>

                <div className="mt-2 flex items-center gap-3">
                  <VelocityRing />
                  <div className="min-w-0 flex-1">
                    <p className="text-[8px] font-bold uppercase tracking-wider text-[#8a8a92]">
                      Live last hour
                    </p>
                    <p
                      className="mt-0.5 text-[18px] font-extrabold tracking-tight text-[#0e0a1f]"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      +1,284
                    </p>
                    <p className="text-[8.5px] text-[#5b5b62]">
                      likes across briefs
                    </p>

                    <div className="mt-2 space-y-1">
                      {[
                        { t: "Cat Video", v: "+612" },
                        { t: "Plant GRWM", v: "+418" },
                        { t: "POV reaction", v: "+254" },
                      ].map((r) => (
                        <div key={r.t} className="flex items-center gap-1.5">
                          <span className="h-1 w-1 rounded-full bg-[#ff7a2a]" />
                          <span className="flex-1 truncate text-[9px] text-[#3a3a40]">
                            {r.t}
                          </span>
                          <span className="text-[9px] font-semibold text-[#1f9a4d]">
                            {r.v}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
