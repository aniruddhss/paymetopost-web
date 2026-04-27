"use client";

import { motion } from "framer-motion";
import {
  TrendingUp,
  ArrowUpRight,
  Sparkles,
  Heart,
  Eye,
  CheckCircle2,
  CircleDot,
  Hourglass,
  PartyPopper,
  Music2,
  Play,
  ExternalLink,
  Filter,
  ChevronRight,
  Flame,
  Coins,
} from "lucide-react";

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

// ─────────────────────────────────────────────────────────────────────────────
// Mock data (would come from API in production)
// ─────────────────────────────────────────────────────────────────────────────
const stats = [
  {
    label: "Total earned",
    value: "$2,986.00",
    delta: "+18.2%",
    trend: "up",
    spark: [4, 9, 7, 14, 12, 18, 22, 26, 24, 30],
    bg: "from-[#0e0a1f] to-[#2c1d57]",
    fg: "text-white",
  },
  {
    label: "Pending payout",
    value: "$642.40",
    delta: "Releases Mon",
    trend: "neutral",
    spark: [10, 12, 14, 13, 16, 18, 17, 19, 22, 24],
    bg: "from-[#fff1e8] to-[#ffe0cf]",
    fg: "text-[#0e0a1f]",
  },
  {
    label: "Live briefs",
    value: "07",
    delta: "+2 today",
    trend: "up",
    spark: [3, 5, 4, 6, 5, 8, 9, 10, 9, 11],
    bg: "from-[#e8f5d9] to-[#dbf0bf]",
    fg: "text-[#0e0a1f]",
  },
  {
    label: "Avg cost / 1k likes",
    value: "$2.40",
    delta: "−$0.18",
    trend: "down",
    spark: [22, 21, 20, 18, 19, 17, 16, 15, 14, 13],
    bg: "from-[#ece6ff] to-[#dccfff]",
    fg: "text-[#0e0a1f]",
  },
];

const submissions = [
  {
    id: "S-2049",
    title: "Cat Video Challenge",
    platform: "TikTok",
    icon: Music2,
    iconColor: "bg-[#0e0a1f]",
    likesTarget: 50_000,
    likesCurrent: 38_421,
    payout: 420,
    status: "earning",
    eta: "2d left",
  },
  {
    id: "S-2048",
    title: "Plant care GRWM",
    platform: "Instagram",
    icon: InstagramIcon,
    iconColor: "bg-gradient-to-br from-[#fcb045] to-[#833ab4]",
    likesTarget: 25_000,
    likesCurrent: 25_000,
    payout: 300,
    status: "paid",
    eta: "Paid",
  },
  {
    id: "S-2047",
    title: "EDM screen recording",
    platform: "TikTok",
    icon: Music2,
    iconColor: "bg-[#0e0a1f]",
    likesTarget: 100_000,
    likesCurrent: 0,
    payout: 0,
    status: "review",
    eta: "Awaiting QA",
  },
];

const briefs = [
  {
    id: 1,
    type: "Posting",
    title: "Funny pet voiceover",
    platform: "TikTok",
    pay: "$0.04",
    payNote: "per like",
    cap: "$650 max",
    quantity: 24,
    tag: "Trending",
    tagColor: "bg-[#ff4f7d]/10 text-[#ff4f7d]",
    cover:
      "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=600&q=80&auto=format&fit=crop",
    accent: "from-[#ff7a9c] to-[#ff4f7d]",
  },
  {
    id: 2,
    type: "Account mgmt",
    title: "EDM clip channel — fresh account",
    platform: "TikTok",
    pay: "$240",
    payNote: "per month",
    cap: "Recurring",
    quantity: 4,
    tag: "Recurring",
    tagColor: "bg-[#7B3FE4]/10 text-[#7B3FE4]",
    cover:
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&q=80&auto=format&fit=crop",
    accent: "from-[#b07bff] to-[#7B3FE4]",
  },
  {
    id: 3,
    type: "Posting",
    title: "Aesthetic GRWM short",
    platform: "Instagram",
    pay: "$0.05",
    payNote: "per like",
    cap: "$1.2k max",
    quantity: 12,
    tag: "Best match",
    tagColor: "bg-[#1f9a4d]/10 text-[#1f9a4d]",
    cover:
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600&q=80&auto=format&fit=crop",
    accent: "from-[#ffc15c] to-[#ff7a2a]",
  },
  {
    id: 4,
    type: "Posting",
    title: "POV reaction to viral clip",
    platform: "TikTok",
    pay: "$0.03",
    payNote: "per like",
    cap: "$420 max",
    quantity: 18,
    tag: "New",
    tagColor: "bg-[#41abff]/10 text-[#41abff]",
    cover:
      "https://images.unsplash.com/photo-1496449903678-68ddcb189a24?w=600&q=80&auto=format&fit=crop",
    accent: "from-[#6cc6ff] to-[#41abff]",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────
function formatNum(n: number) {
  if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, "") + "k";
  return String(n);
}

function Sparkline({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const w = 80;
  const h = 28;
  const step = w / (data.length - 1);
  const points = data
    .map((v, i) => {
      const x = i * step;
      const y = h - ((v - min) / range) * h;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="opacity-90">
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────────────────────────────────────
export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      {/* Greeting + filters */}
      <section className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8a8a92]">
            Saturday · 27 Apr
          </p>
          <h1
            className="mt-2 text-[clamp(2rem,3.5vw,2.75rem)] font-extrabold leading-[1] tracking-tight text-[#0e0a1f]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Welcome back, Lassy 👋
          </h1>
          <p className="mt-1.5 text-[14px] text-[#5b5b62]">
            You have <b className="text-[#0e0a1f]">3 active briefs</b> earning
            engagement right now. Keep the streak going.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button className="inline-flex items-center gap-2 rounded-full border border-black/[0.06] bg-white px-4 py-2 text-[12.5px] font-semibold text-[#0e0a1f] transition hover:bg-black/[0.03]">
            <Filter className="h-3.5 w-3.5" /> Last 30 days
          </button>
          <button className="inline-flex items-center gap-2 rounded-full bg-[#ff7a2a] px-4 py-2 text-[12.5px] font-semibold text-white transition hover:bg-[#ff5b00]">
            <Sparkles className="h-3.5 w-3.5" /> Find new briefs
          </button>
        </div>
      </section>

      {/* Stat cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.5 }}
            className={`relative overflow-hidden rounded-[20px] bg-gradient-to-br ${s.bg} p-5 shadow-sm`}
          >
            <div className={`flex items-center justify-between ${s.fg}`}>
              <p className="text-[12px] font-medium opacity-80">{s.label}</p>
              <span
                className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                  s.trend === "up"
                    ? "bg-[#1f9a4d]/15 text-[#1f9a4d]"
                    : s.trend === "down"
                      ? "bg-[#ff4f7d]/15 text-[#ff4f7d]"
                      : "bg-black/10 text-black/60"
                }`}
              >
                {s.trend === "up" && <ArrowUpRight className="h-3 w-3" />}
                {s.delta}
              </span>
            </div>
            <p
              className={`mt-3 text-[28px] font-extrabold tracking-tight ${s.fg}`}
              style={{ fontFamily: "var(--font-display)" }}
            >
              {s.value}
            </p>
            <div className="mt-2">
              <Sparkline
                data={s.spark}
                color={s.fg === "text-white" ? "#ff7a2a" : "#0e0a1f"}
              />
            </div>
          </motion.div>
        ))}
      </section>

      {/* Featured brief + Submission Pulse Lane */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Featured brief */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-[24px] bg-[#0e0a1f] p-6 text-white xl:col-span-2"
        >
          <div className="pointer-events-none absolute -right-24 -top-24 h-[260px] w-[260px] rounded-full bg-[#ff7a2a]/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-12 h-[260px] w-[260px] rounded-full bg-[#7B3FE4]/30 blur-3xl" />

          <div className="relative grid grid-cols-1 gap-6 md:grid-cols-[1.1fr_1fr]">
            <div className="flex flex-col">
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#ff7a2a]/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#ffb076]">
                <Flame className="h-3 w-3" /> Brief of the day
              </span>
              <h2
                className="mt-4 text-[clamp(1.6rem,2.4vw,2rem)] font-extrabold leading-[1.05]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Recreate the &quot;3-second pet pause&quot; trend with your own twist.
              </h2>
              <p className="mt-2 text-[13.5px] leading-relaxed text-white/70">
                Make it instant, loopable, and weird. Top performers earn{" "}
                <b className="text-[#ffb076]">$0.05/like</b> with a budget cap of
                <b className="text-[#ffb076]"> $1,400</b>.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-semibold">
                  <Music2 className="h-3 w-3" /> TikTok
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-semibold">
                  <Heart className="h-3 w-3 text-[#ff7a9c]" /> Pay per like
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-semibold">
                  <Hourglass className="h-3 w-3 text-[#ffb076]" /> 36h window
                </span>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <button className="inline-flex items-center gap-2 rounded-full bg-[#ff7a2a] px-5 py-3 text-[13px] font-bold text-white transition hover:bg-[#ff5b00]">
                  Accept & start <ChevronRight className="h-4 w-4" />
                </button>
                <button className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-[13px] font-semibold text-white transition hover:bg-white/10">
                  <Play className="h-3.5 w-3.5" /> Watch examples
                </button>
              </div>
            </div>

            {/* Brief preview deck */}
            <div className="relative hidden h-[260px] md:block">
              <div className="absolute right-2 top-4 h-[200px] w-[140px] rotate-[8deg] rounded-2xl bg-gradient-to-br from-[#ffc15c] to-[#ff7a2a] shadow-[0_30px_60px_-20px_rgba(255,122,42,0.5)]" />
              <div className="absolute right-16 top-10 h-[210px] w-[150px] -rotate-[6deg] overflow-hidden rounded-2xl border border-white/10 bg-[#1d1334] shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=600&q=80&auto=format&fit=crop"
                  alt="brief"
                  className="h-full w-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <p className="text-[10px] uppercase tracking-widest text-white/60">
                    Reference
                  </p>
                  <p className="text-[12px] font-semibold leading-tight">
                    @petpause · 4.1M views
                  </p>
                </div>
              </div>
              <div className="absolute right-32 top-2 h-[180px] w-[130px] -rotate-[14deg] rounded-2xl bg-gradient-to-br from-[#b07bff] to-[#7B3FE4] shadow-[0_30px_60px_-20px_rgba(123,63,228,0.5)]" />
            </div>
          </div>
        </motion.div>

        {/* Earnings velocity dial — custom component */}
        <EarningsVelocity />
      </section>

      {/* Submission Pulse Lane — unique component */}
      <SubmissionPulseLane />

      {/* Briefs grid */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3
              className="text-[20px] font-extrabold tracking-tight text-[#0e0a1f]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Available briefs
            </h3>
            <p className="text-[12.5px] text-[#5b5b62]">
              Match score is calculated from your past viral content.
            </p>
          </div>
          <div className="flex items-center gap-1 rounded-full border border-black/[0.06] bg-white p-1 text-[12px]">
            {["All", "Posting", "Account mgmt", "Recurring"].map((t, i) => (
              <button
                key={t}
                className={`rounded-full px-3 py-1.5 font-semibold transition ${
                  i === 0
                    ? "bg-[#0e0a1f] text-white"
                    : "text-[#5b5b62] hover:text-[#0e0a1f]"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {briefs.map((b, i) => (
            <motion.div
              key={b.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.45 }}
              className="group relative overflow-hidden rounded-[20px] border border-black/[0.06] bg-white p-3 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative h-[140px] overflow-hidden rounded-[14px]">
                <img
                  src={b.cover}
                  alt={b.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                <span
                  className={`absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2 py-1 text-[10px] font-bold ${b.tagColor}`}
                >
                  <Sparkles className="h-3 w-3" /> {b.tag}
                </span>
                <span className="absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full bg-black/40 text-white backdrop-blur">
                  {b.platform === "TikTok" ? (
                    <Music2 className="h-3.5 w-3.5" />
                  ) : (
                    <InstagramIcon className="h-3.5 w-3.5" />
                  )}
                </span>
              </div>

              <div className="px-1 pt-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#8a8a92]">
                  {b.type}
                </p>
                <h4 className="mt-0.5 line-clamp-2 text-[14.5px] font-bold leading-tight text-[#0e0a1f]">
                  {b.title}
                </h4>

                <div className="mt-3 flex items-end justify-between">
                  <div>
                    <p
                      className={`bg-gradient-to-r ${b.accent} bg-clip-text text-[20px] font-extrabold leading-none tracking-tight text-transparent`}
                    >
                      {b.pay}
                    </p>
                    <p className="text-[10px] font-medium text-[#8a8a92]">
                      {b.payNote} · {b.cap}
                    </p>
                  </div>
                  <span className="rounded-full bg-[#fbf9f7] px-2 py-1 text-[10.5px] font-semibold text-[#3a3a40]">
                    {b.quantity} slots
                  </span>
                </div>

                <button className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#0e0a1f] py-2 text-[12px] font-semibold text-white transition hover:bg-[#2c1d57]">
                  Accept brief <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Earnings + Match Heatmap */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <EarningsBreakdown />
        <BriefMatchHeatmap />
      </section>

      {/* Recent payouts + tips */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-[20px] border border-black/[0.06] bg-white p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h3
              className="text-[16px] font-extrabold tracking-tight text-[#0e0a1f]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Recent payouts
            </h3>
            <a
              href="#"
              className="text-[11.5px] font-semibold text-[#7B3FE4] hover:underline"
            >
              View all
            </a>
          </div>

          <ul className="divide-y divide-black/[0.05]">
            {[
              {
                t: "Plant care GRWM",
                p: "Instagram",
                amt: "+$300.00",
                date: "Apr 25",
                likes: "25.0k likes",
              },
              {
                t: "Pet pause v2",
                p: "TikTok",
                amt: "+$184.50",
                date: "Apr 22",
                likes: "61.5k likes",
              },
              {
                t: "EDM screen recording",
                p: "TikTok",
                amt: "+$240.00",
                date: "Apr 18",
                likes: "Account mgmt",
              },
            ].map((r) => (
              <li key={r.t} className="flex items-center gap-4 py-3">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#1f9a4d]/10 text-[#1f9a4d]">
                  <Coins className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13.5px] font-semibold text-[#0e0a1f]">
                    {r.t}
                  </p>
                  <p className="text-[11.5px] text-[#8a8a92]">
                    {r.p} · {r.likes}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[13.5px] font-bold text-[#1f9a4d]">
                    {r.amt}
                  </p>
                  <p className="text-[10.5px] text-[#8a8a92]">{r.date}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-[20px] bg-gradient-to-br from-[#fff1e8] to-[#ffd9b8] p-5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/70 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#ff5b00]">
            <PartyPopper className="h-3 w-3" /> Beta perk
          </span>
          <h4
            className="mt-3 text-[20px] font-extrabold leading-tight text-[#0e0a1f]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Get a 1.5x payout multiplier on your next 5 briefs.
          </h4>
          <p className="mt-2 text-[12.5px] text-[#5b5b62]">
            Submit feedback on the new brief composer and we&apos;ll boost your
            engagement payouts automatically.
          </p>
          <button className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#0e0a1f] px-4 py-2 text-[12px] font-semibold text-white">
            Send feedback <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </section>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// CUSTOM COMPONENT 1 — Earnings Velocity Dial
// Shows live $/like rate w/ pulsing ring + recent likes ticker
// ─────────────────────────────────────────────────────────────────────────────
function EarningsVelocity() {
  const pct = 0.72; // 72% of weekly target hit
  const C = 2 * Math.PI * 70;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="relative overflow-hidden rounded-[24px] border border-black/[0.06] bg-white p-6"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8a8a92]">
            Weekly velocity
          </p>
          <h3
            className="mt-1 text-[18px] font-extrabold tracking-tight text-[#0e0a1f]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Earnings on auto-pilot
          </h3>
        </div>
        <span className="grid h-9 w-9 place-items-center rounded-full bg-[#ff7a2a]/10 text-[#ff7a2a]">
          <TrendingUp className="h-4 w-4" />
        </span>
      </div>

      <div className="mt-4 flex items-center gap-5">
        {/* Ring */}
        <div className="relative h-[170px] w-[170px] shrink-0">
          <svg viewBox="0 0 160 160" className="h-full w-full -rotate-90">
            <circle
              cx="80"
              cy="80"
              r="70"
              stroke="#0e0a1f0d"
              strokeWidth="12"
              fill="none"
            />
            <motion.circle
              cx="80"
              cy="80"
              r="70"
              stroke="url(#vel-grad)"
              strokeWidth="12"
              strokeLinecap="round"
              fill="none"
              strokeDasharray={C}
              initial={{ strokeDashoffset: C }}
              animate={{ strokeDashoffset: C * (1 - pct) }}
              transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
            />
            <defs>
              <linearGradient id="vel-grad" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0%" stopColor="#ff7a2a" />
                <stop offset="100%" stopColor="#ff4f7d" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#8a8a92]">
              Of $1k goal
            </p>
            <p
              className="text-[34px] font-extrabold leading-none tracking-tight text-[#0e0a1f]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {Math.round(pct * 100)}%
            </p>
            <p className="mt-1 text-[10.5px] text-[#5b5b62]">
              <b className="text-[#1f9a4d]">$720</b> banked
            </p>
          </div>

          {/* Pulsing dot at progress tip */}
          <span className="absolute right-3 top-1/2 grid h-3 w-3 -translate-y-1/2 place-items-center">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ff4f7d] opacity-70" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#ff4f7d]" />
          </span>
        </div>

        {/* Live likes ticker */}
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#8a8a92]">
            Live in last hour
          </p>
          <p
            className="mt-1 text-[28px] font-extrabold tracking-tight text-[#0e0a1f]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            +1,284
          </p>
          <p className="text-[11px] text-[#5b5b62]">likes across active briefs</p>

          <div className="mt-3 space-y-1.5">
            {[
              { t: "Cat Video", v: "+612" },
              { t: "Plant GRWM", v: "+418" },
              { t: "POV reaction", v: "+254" },
            ].map((r) => (
              <div key={r.t} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ff7a2a]" />
                <span className="flex-1 truncate text-[11.5px] text-[#3a3a40]">
                  {r.t}
                </span>
                <span className="text-[11px] font-semibold text-[#1f9a4d]">
                  {r.v}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// CUSTOM COMPONENT 2 — Submission Pulse Lane
// A horizontal stacked progress lane showing each submission's
// position in the pay-per-like funnel.
// ─────────────────────────────────────────────────────────────────────────────
function SubmissionPulseLane() {
  const stages = [
    { key: "draft", label: "Draft", icon: CircleDot },
    { key: "review", label: "QA review", icon: Hourglass },
    { key: "earning", label: "Earning likes", icon: Heart },
    { key: "paid", label: "Paid out", icon: CheckCircle2 },
  ];

  // Each submission gets a stage index 0..3
  const stageOf = (s: (typeof submissions)[number]) =>
    s.status === "review" ? 1 : s.status === "earning" ? 2 : 3;

  return (
    <section>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3
            className="text-[20px] font-extrabold tracking-tight text-[#0e0a1f]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Submission pulse
          </h3>
          <p className="text-[12.5px] text-[#5b5b62]">
            Track each post from review to payout in one glance.
          </p>
        </div>
        <a
          href="#"
          className="text-[11.5px] font-semibold text-[#7B3FE4] hover:underline"
        >
          View all submissions
        </a>
      </div>

      <div className="overflow-hidden rounded-[24px] border border-black/[0.06] bg-white">
        {/* Stage header */}
        <div className="grid grid-cols-[260px_1fr_120px] border-b border-black/[0.06] bg-[#fbf9f7] px-5 py-3 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#8a8a92]">
          <span>Submission</span>
          <div className="grid grid-cols-4 gap-2">
            {stages.map((s) => {
              const Icon = s.icon;
              return (
                <span key={s.key} className="flex items-center gap-1.5">
                  <Icon className="h-3 w-3" /> {s.label}
                </span>
              );
            })}
          </div>
          <span className="text-right">Status</span>
        </div>

        {submissions.map((s) => {
          const stage = stageOf(s);
          const pct = Math.round((s.likesCurrent / s.likesTarget) * 100) || 0;
          const Icon = s.icon;
          return (
            <div
              key={s.id}
              className="grid grid-cols-[260px_1fr_120px] items-center gap-2 border-b border-black/[0.04] px-5 py-4 last:border-b-0 transition hover:bg-[#fbf9f7]/60"
            >
              {/* Submission */}
              <div className="flex items-center gap-3">
                <span
                  className={`grid h-10 w-10 place-items-center rounded-xl text-white ${s.iconColor}`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-bold text-[#0e0a1f]">
                    {s.title}
                  </p>
                  <p className="text-[11px] text-[#8a8a92]">
                    {s.id} · {s.platform}
                  </p>
                </div>
              </div>

              {/* Lane */}
              <div className="grid grid-cols-4 items-center gap-2">
                {stages.map((st, i) => {
                  const reached = i <= stage;
                  const isCurrent = i === stage;
                  const fill = isCurrent ? `${pct}%` : reached ? "100%" : "0%";

                  return (
                    <div
                      key={st.key}
                      className="relative h-2 overflow-hidden rounded-full bg-black/[0.04]"
                    >
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: fill }}
                        transition={{
                          duration: 1,
                          delay: i * 0.1,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className={`h-full rounded-full ${
                          isCurrent
                            ? "bg-gradient-to-r from-[#ff7a2a] to-[#ff4f7d]"
                            : reached
                              ? "bg-[#1f9a4d]"
                              : "bg-transparent"
                        }`}
                      />
                      {isCurrent && (
                        <span
                          className="absolute -right-0.5 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-[#ff4f7d]"
                          style={{ left: `calc(${pct}% - 4px)` }}
                        />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Status */}
              <div className="text-right">
                <p
                  className={`text-[13px] font-bold ${
                    s.status === "paid"
                      ? "text-[#1f9a4d]"
                      : s.status === "earning"
                        ? "text-[#ff7a2a]"
                        : "text-[#7B3FE4]"
                  }`}
                >
                  {s.status === "paid"
                    ? `+$${s.payout}`
                    : `${formatNum(s.likesCurrent)}/${formatNum(s.likesTarget)}`}
                </p>
                <p className="text-[10.5px] text-[#8a8a92]">{s.eta}</p>
              </div>
            </div>
          );
        })}

        <div className="flex items-center justify-between border-t border-black/[0.06] bg-[#fbf9f7] px-5 py-3 text-[11.5px] text-[#5b5b62]">
          <span className="inline-flex items-center gap-1.5">
            <Eye className="h-3.5 w-3.5" /> Pulse refreshes every 60 seconds
          </span>
          <button className="inline-flex items-center gap-1 font-semibold text-[#0e0a1f] hover:underline">
            Compose new submission <ExternalLink className="h-3 w-3" />
          </button>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// CUSTOM COMPONENT 3 — Brief Match Heatmap
// 7-day x 4-platform/topic grid showing your viral-fit score
// ─────────────────────────────────────────────────────────────────────────────
function BriefMatchHeatmap() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const rows = ["TikTok", "Reels", "Pets", "GRWM"];

  // Rough match scores 0..1
  const scores: Record<string, number[]> = {
    TikTok: [0.4, 0.6, 0.85, 0.92, 0.78, 0.95, 0.7],
    Reels: [0.3, 0.5, 0.6, 0.55, 0.7, 0.82, 0.9],
    Pets: [0.7, 0.8, 0.65, 0.88, 0.95, 0.92, 0.84],
    GRWM: [0.2, 0.35, 0.5, 0.42, 0.6, 0.74, 0.66],
  };

  const colorFor = (v: number) => {
    if (v < 0.3) return "bg-[#fbf9f7]";
    if (v < 0.5) return "bg-[#ffe0cf]";
    if (v < 0.7) return "bg-[#ffb076]";
    if (v < 0.85) return "bg-[#ff7a2a]";
    return "bg-[#ff4f7d]";
  };

  return (
    <div className="rounded-[24px] border border-black/[0.06] bg-white p-5">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8a8a92]">
            Audience match
          </p>
          <h3
            className="mt-1 text-[18px] font-extrabold tracking-tight text-[#0e0a1f]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Your viral-fit map
          </h3>
        </div>
        <span className="rounded-full bg-[#7B3FE4]/10 px-2 py-1 text-[10px] font-bold text-[#7B3FE4]">
          Last 7d
        </span>
      </div>

      <div className="space-y-2">
        <div className="grid grid-cols-[60px_repeat(7,1fr)] gap-1.5 pb-1 text-[10px] font-medium text-[#8a8a92]">
          <span />
          {days.map((d) => (
            <span key={d} className="text-center">
              {d}
            </span>
          ))}
        </div>
        {rows.map((r) => (
          <div
            key={r}
            className="grid grid-cols-[60px_repeat(7,1fr)] gap-1.5"
          >
            <span className="flex items-center text-[11px] font-bold text-[#0e0a1f]">
              {r}
            </span>
            {scores[r].map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.05 * i, duration: 0.4 }}
                className={`group relative aspect-square rounded-md ${colorFor(v)} cursor-pointer`}
                title={`${r} · ${days[i]} · ${Math.round(v * 100)}% match`}
              >
                <span
                  className={`pointer-events-none absolute inset-0 grid place-items-center text-[10px] font-bold ${
                    v >= 0.7 ? "text-white" : "text-[#0e0a1f]/60"
                  } opacity-0 transition group-hover:opacity-100`}
                >
                  {Math.round(v * 100)}
                </span>
              </motion.div>
            ))}
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-black/[0.05] pt-3 text-[10.5px] text-[#8a8a92]">
        <span>Lower</span>
        <div className="flex items-center gap-1">
          {["#fbf9f7", "#ffe0cf", "#ffb076", "#ff7a2a", "#ff4f7d"].map((c) => (
            <span
              key={c}
              className="h-3 w-6 rounded-sm"
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
        <span>Higher</span>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Earnings breakdown (chart)
// ─────────────────────────────────────────────────────────────────────────────
function EarningsBreakdown() {
  const months = [
    { m: "Nov", v: 380 },
    { m: "Dec", v: 520 },
    { m: "Jan", v: 480 },
    { m: "Feb", v: 720 },
    { m: "Mar", v: 940 },
    { m: "Apr", v: 1180 },
  ];
  const max = Math.max(...months.map((d) => d.v));

  return (
    <div className="rounded-[24px] border border-black/[0.06] bg-white p-5 xl:col-span-2">
      <div className="mb-4 flex items-end justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8a8a92]">
            Earnings breakdown
          </p>
          <h3
            className="mt-1 text-[18px] font-extrabold tracking-tight text-[#0e0a1f]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Last 6 months · $4,220
          </h3>
        </div>
        <div className="flex items-center gap-3 text-[11px]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#0e0a1f]" /> Posting
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#ff7a2a]" /> Account mgmt
          </span>
        </div>
      </div>

      <div className="grid grid-cols-6 items-end gap-3 pt-4 h-[180px]">
        {months.map((m, i) => {
          const hPosting = (m.v * 0.65) / max * 160;
          const hMgmt = (m.v * 0.35) / max * 160;
          return (
            <div key={m.m} className="flex flex-col items-center gap-2">
              <div className="flex w-full flex-col items-center justify-end h-[160px]">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: hMgmt }}
                  transition={{ duration: 0.7, delay: i * 0.06 }}
                  className="w-full max-w-[34px] rounded-t-md bg-[#ff7a2a]"
                />
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: hPosting }}
                  transition={{ duration: 0.7, delay: i * 0.06 + 0.05 }}
                  className="w-full max-w-[34px] rounded-b-md bg-[#0e0a1f]"
                />
              </div>
              <span className="text-[10.5px] font-medium text-[#8a8a92]">
                {m.m}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
