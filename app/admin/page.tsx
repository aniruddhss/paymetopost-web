"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Plus,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  Megaphone,
  ClipboardCheck,
  Wallet,
  Users,
  Heart,
  Eye,
  Flame,
  AlertTriangle,
  CheckCircle2,
  Hourglass,
  Sparkles,
  Music2,
} from "lucide-react";

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const stats = [
  {
    label: "Spend this week",
    value: "$4,820",
    delta: "+12.3%",
    trend: "up",
    sub: "vs. last week",
    color: "from-[#7B3FE4] to-[#ff4f7d]",
  },
  {
    label: "Likes generated",
    value: "1.84M",
    delta: "+22%",
    trend: "up",
    sub: "across 412 posts",
    color: "from-[#b07bff] to-[#7B3FE4]",
  },
  {
    label: "Avg cost / 1k likes",
    value: "$2.62",
    delta: "−$0.18",
    trend: "down",
    sub: "target: $2.50",
    color: "from-[#6cc6ff] to-[#41abff]",
  },
  {
    label: "Active creators",
    value: "186",
    delta: "+24 new",
    trend: "up",
    sub: "this month",
    color: "from-[#9bdc63] to-[#1f9a4d]",
  },
];

const queue = [
  {
    id: "S-2049",
    creator: "@thedoglife",
    avatar: "TD",
    brief: "Funny pet voiceover trend",
    platform: "TikTok",
    submittedAt: "2m ago",
    status: "pending",
    flag: null,
  },
  {
    id: "S-2048",
    creator: "@morningritual",
    avatar: "MR",
    brief: "Aesthetic GRWM short",
    platform: "Instagram",
    submittedAt: "14m ago",
    status: "pending",
    flag: "Possible reposted clip",
  },
  {
    id: "S-2047",
    creator: "@quickrecipes",
    avatar: "QR",
    brief: "Cooking dupe in 60 seconds",
    platform: "Instagram",
    submittedAt: "32m ago",
    status: "pending",
    flag: null,
  },
  {
    id: "S-2046",
    creator: "@reactqueen",
    avatar: "RQ",
    brief: "POV reaction to viral clip",
    platform: "TikTok",
    submittedAt: "1h ago",
    status: "approved",
    flag: null,
  },
];

const liveBriefs = [
  {
    id: 1,
    title: "Funny pet voiceover trend",
    fill: 9,
    total: 24,
    spent: 247,
    budget: 650,
    likes: "412k",
    cpl: "$0.59 / 1k",
    badge: "Trending",
    badgeColor: "bg-[#ff4f7d]/15 text-[#ff4f7d]",
  },
  {
    id: 3,
    title: "Aesthetic GRWM short",
    fill: 4,
    total: 18,
    spent: 218,
    budget: 1200,
    likes: "210k",
    cpl: "$1.04 / 1k",
    badge: "Best match",
    badgeColor: "bg-[#1f9a4d]/15 text-[#1f9a4d]",
  },
  {
    id: 5,
    title: "Cooking dupe in 60 seconds",
    fill: 3,
    total: 15,
    spent: 145,
    budget: 900,
    likes: "98k",
    cpl: "$1.48 / 1k",
    badge: "Hot",
    badgeColor: "bg-[#7B3FE4]/15 text-[#7B3FE4]",
  },
];

export default function AdminOverview() {
  return (
    <div className="flex flex-col gap-6">
      {/* Hero greeting */}
      <section className="admin-hero-card relative overflow-hidden rounded-[24px] border border-black/[0.07] bg-gradient-to-br from-[#fff4ee] via-[#fdf1fa] to-[#f0ecff] p-5 sm:rounded-[28px] sm:p-7 md:p-9">
        <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#7B3FE4]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-12 h-72 w-72 rounded-full bg-[#b07bff]/20 blur-3xl" />

        <div className="relative flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#7B3FE4]/25 bg-[#7B3FE4]/10 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#7B3FE4]">
              <Sparkles className="h-3 w-3" /> Admin console
            </span>
            <h1
              className="mt-3 text-[clamp(2rem,3.4vw,2.8rem)] font-extrabold leading-[1.05] text-ink"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Good morning, Adam.
              <br />
              <span className="text-[#7B3FE4]">12 submissions</span> are waiting
              for review.
            </h1>
            <p className="mt-3 max-w-xl text-[13.5px] leading-relaxed text-black/60">
              Keep your creators flowing — drop fresh briefs, approve good
              content, and watch your cost-per-like trend down.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <Link
                href="/admin/briefs/new"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0e0a1f] px-5 py-2.5 text-[13px] font-bold text-white transition hover:bg-[#2c1d57]"
              >
                <Plus className="h-3.5 w-3.5" /> Post a new brief
              </Link>
              <Link
                href="/admin/submissions"
                className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-5 py-2.5 text-[13px] font-semibold text-ink transition hover:bg-black/[0.03]"
              >
                <ClipboardCheck className="h-3.5 w-3.5" /> Review queue
              </Link>
            </div>
          </div>

          {/* Heartbeat clock — custom UI */}
          <div className="relative mx-auto hidden h-36 w-36 place-items-center rounded-full border border-black/10 bg-black/[0.03] sm:grid sm:h-44 sm:w-44">
            <div className="absolute inset-3 rounded-full border border-dashed border-black/10" />
            {[...Array(12)].map((_, i) => (
              <span
                key={i}
                className="absolute h-1.5 w-[2px] rounded-full bg-black/15"
                style={{
                  transform: `rotate(${i * 30}deg) translateY(-78px)`,
                  transformOrigin: "center",
                }}
              />
            ))}
            <div className="text-center">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-black/45">
                Live
              </p>
              <p className="mt-1 text-[36px] font-extrabold leading-none text-ink">7</p>
              <p className="mt-1 text-[11px] text-black/55">briefs running</p>
              <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#1f9a4d]/15 px-2 py-0.5 text-[10px] font-bold text-[#1f9a4d] ring-1 ring-[#1f9a4d]/20">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#1f9a4d]" />
                healthy
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Stat cards */}
      <section className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {stats.map((s) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative overflow-hidden rounded-2xl border border-black/[0.07] bg-white p-5"
          >
            <div
              className={`pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br ${s.color} opacity-20 blur-2xl`}
            />
            <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-black/40">
              {s.label}
            </p>
            <p className="mt-2 text-[26px] font-extrabold leading-none text-ink">
              {s.value}
            </p>
            <div className="mt-3 flex items-center gap-2">
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-bold ${
                  s.trend === "up"
                    ? "bg-[#1f9a4d]/15 text-[#1f9a4d]"
                    : "bg-[#0070cc]/15 text-[#0070cc]"
                }`}
              >
                {s.trend === "up" ? (
                  <TrendingUp className="h-3 w-3" />
                ) : (
                  <TrendingDown className="h-3 w-3" />
                )}
                {s.delta}
              </span>
              <span className="text-[11px] text-black/45">{s.sub}</span>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Body grid */}
      <section className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        {/* Live briefs */}
        <div className="min-w-0 rounded-2xl border border-black/[0.07] bg-white p-4 sm:p-5">
          <div className="mb-4 flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#7B3FE4]/10 text-[#7B3FE4]">
              <Megaphone className="h-4 w-4" />
            </span>
            <h2 className="text-[16px] font-bold text-ink">Live briefs</h2>
            <Link
              href="/admin/briefs"
              className="ml-auto inline-flex items-center gap-1 text-[11.5px] font-semibold text-black/55 hover:text-ink"
            >
              View all <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>

          {/* Mobile: stacked cards */}
          <div className="flex flex-col gap-3 md:hidden">
            {liveBriefs.map((b) => {
              const pct = Math.round((b.fill / b.total) * 100);
              const spentPct = Math.round((b.spent / b.budget) * 100);
              return (
                <Link
                  key={b.id}
                  href={`/admin/briefs/${b.id}`}
                  className="block rounded-xl border border-black/[0.06] bg-[#fbf9f7] p-3 transition hover:bg-[#f3eef0]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold">{b.title}</p>
                      <span
                        className={`mt-1 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${b.badgeColor}`}
                      >
                        <Flame className="h-2.5 w-2.5" /> {b.badge}
                      </span>
                    </div>
                    <span className="shrink-0 text-[11.5px] font-semibold text-[#0070cc]">
                      {b.cpl}
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-black/45">
                        Slots
                      </p>
                      <p className="mt-0.5 text-[12px] font-semibold">
                        {b.fill}/{b.total}
                      </p>
                      <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-black/[0.08]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#ffb076] to-[#7B3FE4]"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-black/45">
                        Spent
                      </p>
                      <p className="mt-0.5 text-[12px] font-semibold text-ink">
                        ${b.spent}{" "}
                        <span className="text-black/45">/ ${b.budget}</span>
                      </p>
                      <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-black/[0.08]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#9bdc63] to-[#1f9a4d]"
                          style={{ width: `${spentPct}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* md+: table layout */}
          <div className="hidden md:block">
            <div className="flex flex-col">
              <div className="grid grid-cols-[1.4fr_110px_130px_90px_44px] gap-2 border-b border-black/[0.07] pb-2 text-[10.5px] font-bold uppercase tracking-[0.14em] text-black/40">
                <span>Brief</span>
                <span>Slots</span>
                <span>Spent</span>
                <span>CPL</span>
                <span></span>
              </div>
              {liveBriefs.map((b) => {
                const pct = Math.round((b.fill / b.total) * 100);
                const spentPct = Math.round((b.spent / b.budget) * 100);
                return (
                  <div
                    key={b.id}
                    className="grid grid-cols-[1.4fr_110px_130px_90px_44px] items-center gap-2 border-b border-black/[0.06] py-3 last:border-b-0"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-semibold">{b.title}</p>
                      <span
                        className={`mt-1 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${b.badgeColor}`}
                      >
                        <Flame className="h-2.5 w-2.5" /> {b.badge}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <p className="text-[12px] font-semibold">
                        {b.fill}/{b.total}
                      </p>
                      <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-black/[0.08]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#ffb076] to-[#7B3FE4]"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-[12px] font-semibold text-ink">
                        ${b.spent}{" "}
                        <span className="text-black/45">/ ${b.budget}</span>
                      </p>
                      <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-black/[0.08]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#9bdc63] to-[#1f9a4d]"
                          style={{ width: `${spentPct}%` }}
                        />
                      </div>
                    </div>
                    <span className="truncate text-[12px] font-semibold text-[#0070cc]">
                      {b.cpl}
                    </span>
                    <Link
                      href={`/admin/briefs/${b.id}`}
                      className="grid h-8 w-8 place-items-center rounded-full border border-black/10 bg-black/[0.04] text-black/70 transition hover:text-ink"
                      aria-label="Open brief"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Review queue mini */}
        <div className="min-w-0 rounded-2xl border border-black/[0.07] bg-white p-4 sm:p-5">
          <div className="mb-4 flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#7B3FE4]/15 text-[#7B3FE4]">
              <ClipboardCheck className="h-4 w-4" />
            </span>
            <h2 className="text-[16px] font-bold text-ink">Review queue</h2>
            <span className="ml-auto rounded-full bg-[#ff4f7d]/15 px-2 py-0.5 text-[10.5px] font-bold text-[#ff7a9c]">
              {queue.filter((q) => q.status === "pending").length} pending
            </span>
          </div>

          <div className="flex flex-col gap-2">
            {queue.map((q) => {
              const Icon = q.platform === "TikTok" ? Music2 : InstagramIcon;
              return (
                <div
                  key={q.id}
                  className="flex items-center gap-3 rounded-xl border border-black/[0.07] bg-[#f8f6f4] p-3"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#7B3FE4] to-[#ff4f7d] text-[11px] font-bold">
                    {q.avatar}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <p className="truncate text-[12.5px] font-semibold">
                        {q.creator}
                      </p>
                      <Icon className="h-3 w-3 text-black/45" />
                    </div>
                    <p className="truncate text-[11px] text-black/55">
                      {q.brief}
                    </p>
                    {q.flag && (
                      <p className="mt-1 inline-flex items-center gap-1 rounded-full bg-[#ff4f7d]/15 px-1.5 py-0.5 text-[9.5px] font-bold text-[#ff9bb3]">
                        <AlertTriangle className="h-2.5 w-2.5" /> {q.flag}
                      </p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="text-[10.5px] text-black/45">{q.submittedAt}</p>
                    {q.status === "pending" ? (
                      <div className="mt-1.5 flex gap-1">
                        <button
                          className="grid h-7 w-7 place-items-center rounded-full bg-[#1f9a4d]/20 text-[#9bf2bf] transition hover:bg-[#1f9a4d]/35"
                          aria-label="Approve"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          className="grid h-7 w-7 place-items-center rounded-full bg-black/[0.06] text-black/65 transition hover:bg-black/[0.1]"
                          aria-label="Open"
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : (
                      <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-[#1f9a4d]/15 px-2 py-0.5 text-[10px] font-bold text-[#9bf2bf]">
                        <CheckCircle2 className="h-2.5 w-2.5" /> Approved
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <Link
            href="/admin/submissions"
            className="mt-4 inline-flex w-full items-center justify-center gap-1 rounded-full border border-black/10 bg-black/[0.04] py-2 text-[12px] font-semibold text-ink transition hover:bg-black/[0.08]"
          >
            Open full review queue <ArrowUpRight className="h-3 w-3" />
          </Link>
        </div>
      </section>

      {/* Bottom row */}
      <section className="grid gap-5 md:grid-cols-3">
        <Link
          href="/admin/creators"
          className="group rounded-2xl border border-black/[0.07] bg-white p-5 transition hover:bg-[#f8f6f4]"
        >
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#0070cc]/15 text-[#0070cc]">
            <Users className="h-5 w-5" />
          </span>
          <p className="mt-3 text-[14.5px] font-bold text-ink">Creators</p>
          <p className="mt-1 text-[12.5px] leading-snug text-black/55">
            Browse who&apos;s active, who&apos;s flagged, and tier eligibility.
          </p>
          <span className="mt-3 inline-flex items-center gap-1 text-[11.5px] font-semibold text-black/65 group-hover:text-ink">
            Manage roster <ArrowUpRight className="h-3 w-3" />
          </span>
        </Link>
        <Link
          href="/admin/payouts"
          className="group rounded-2xl border border-black/[0.07] bg-white p-5 transition hover:bg-[#f8f6f4]"
        >
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#1f9a4d]/15 text-[#1f9a4d]">
            <Wallet className="h-5 w-5" />
          </span>
          <p className="mt-3 text-[14.5px] font-bold text-ink">Payouts</p>
          <p className="mt-1 text-[12.5px] leading-snug text-black/55">
            $1,240 ready to release across 38 creators this batch.
          </p>
          <span className="mt-3 inline-flex items-center gap-1 text-[11.5px] font-semibold text-black/65 group-hover:text-ink">
            Run payout batch <ArrowUpRight className="h-3 w-3" />
          </span>
        </Link>
        <div className="rounded-2xl border border-[#7B3FE4]/20 bg-[#7B3FE4]/[0.06] p-5">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#7B3FE4] text-white">
            <Hourglass className="h-5 w-5" />
          </span>
          <p className="mt-3 text-[14.5px] font-bold text-[#ffb076]">
            QA threshold alert
          </p>
          <p className="mt-1 text-[12.5px] leading-snug text-black/65">
            <span className="font-bold text-ink">3 briefs</span> have been in review for &gt;48h. Auto-release scheduled in 6h.
          </p>
          <button className="mt-3 inline-flex items-center gap-1 rounded-full bg-black/[0.08] px-3 py-1.5 text-[11.5px] font-semibold text-ink transition hover:bg-black/[0.14]">
            Investigate
          </button>
        </div>
      </section>

      {/* Hero "Ways to earn" — match landing — quick links to sample briefs */}
      <section className="rounded-2xl border border-black/[0.07] bg-white p-5">
        <div className="mb-3 flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#ff4f7d]/15 text-[#ff4f7d]">
            <Heart className="h-4 w-4" />
          </span>
          <h2 className="text-[16px] font-bold text-ink">Recently posted briefs</h2>
        </div>
        <p className="text-[12.5px] text-black/55">
          Quick recap of the last few briefs you&apos;ve published.
        </p>
      </section>
    </div>
  );
}
