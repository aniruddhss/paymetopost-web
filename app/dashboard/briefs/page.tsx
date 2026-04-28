"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Search,
  SlidersHorizontal,
  Sparkles,
  Music2,
  Hourglass,
  Zap,
  RefreshCw,
  Star,
  Eye,
  Heart,
  Lock,
} from "lucide-react";
import { useState } from "react";
import { briefs } from "./data";
import { useUser } from "../components/UserTypeContext";
import { canAccess, getRank } from "../../lib/ranks";

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

// Platform tabs replace the old task-type filters — task-based browsing only.
const PLATFORM_TABS = [
  { id: "Instagram", label: "Instagram", icon: InstagramIcon },
  { id: "TikTok", label: "TikTok", icon: Music2 },
] as const;

const categoryChips = [
  { label: "Pets", count: 12, color: "bg-[#ff7a2a]/10 text-[#ff7a2a]" },
  { label: "Beauty", count: 8, color: "bg-[#ff4f7d]/10 text-[#ff4f7d]" },
  { label: "Music", count: 6, color: "bg-[#7B3FE4]/10 text-[#7B3FE4]" },
  { label: "Food", count: 5, color: "bg-[#1f9a4d]/10 text-[#1f9a4d]" },
  { label: "Gaming", count: 4, color: "bg-[#41abff]/10 text-[#41abff]" },
  { label: "Travel", count: 3, color: "bg-[#0e0a1f]/10 text-[#0e0a1f]" },
];

export default function BriefsPage() {
  const { user } = useUser();
  const [platform, setPlatform] = useState<"Instagram" | "TikTok">("Instagram");
  const [view, setView] = useState<"grid" | "list">("grid");

  // Invited creators don't browse — they only do the tasks the admin assigned.
  if (user.userType === "invited") {
    return <BrowseLocked />;
  }

  const filtered = briefs.filter((b) => b.platform === platform);

  return (
    <div className="flex flex-col gap-8">
      {/* Hero strip */}
      <section className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#0e0a1f] to-[#2c1d57] p-7 text-white">
        <div className="pointer-events-none absolute -right-12 -top-16 h-72 w-72 rounded-full bg-[#ff7a2a]/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-12 h-72 w-72 rounded-full bg-[#7B3FE4]/30 blur-3xl" />
        <div className="relative flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1
              className="text-[clamp(1.8rem,3vw,2.4rem)] font-extrabold leading-none"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Tasks
            </h1>
            <p className="mt-2 max-w-lg text-[13.5px] leading-relaxed text-white/70">
              Open tasks you can take. The match score shows how well a task fits videos that worked for you before.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-2xl bg-white/[0.06] p-3 ring-1 ring-white/10">
            <Zap className="h-4 w-4 text-[#ffb076]" />
            <div>
              <p className="text-[10.5px] uppercase tracking-wider text-white/50">
                Open tasks now
              </p>
              <p className="text-[18px] font-extrabold leading-tight">{filtered.length}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Platform tabs — the only top-level switcher now */}
      <section>
        <div className="inline-flex items-center gap-1 rounded-full border border-black/[0.06] bg-white p-1">
          {PLATFORM_TABS.map((t) => {
            const Icon = t.icon;
            const active = platform === t.id;
            const count = briefs.filter((b) => b.platform === t.id).length;
            return (
              <button
                key={t.id}
                onClick={() => setPlatform(t.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold transition ${
                  active
                    ? "bg-[#0e0a1f] text-white"
                    : "text-[#5b5b62] hover:text-[#0e0a1f]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {t.label}
                <span
                  className={`rounded-full px-1.5 text-[10px] font-bold ${
                    active ? "bg-white/15 text-white" : "bg-black/[0.06] text-[#0e0a1f]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Search + filter row */}
      <section className="flex flex-col gap-4 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8a8a92]" />
          <input
            type="text"
            placeholder="Search by topic, platform, or task name…"
            className="h-12 w-full rounded-full border border-black/[0.06] bg-white pl-11 pr-4 text-[14px] outline-none transition focus:border-[#7B3FE4]/30 focus:ring-2 focus:ring-[#7B3FE4]/10"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button className="inline-flex items-center gap-2 rounded-full border border-black/[0.06] bg-white px-4 py-2.5 text-[12.5px] font-semibold text-[#0e0a1f] transition hover:bg-black/[0.03]">
            <SlidersHorizontal className="h-3.5 w-3.5" /> Filters
            <span className="rounded-full bg-[#ff7a2a] px-1.5 text-[10px] text-white">3</span>
          </button>
          <div className="flex items-center gap-1 rounded-full border border-black/[0.06] bg-white p-1">
            {(["grid", "list"] as const).map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`rounded-full px-3 py-1.5 text-[11.5px] font-semibold capitalize transition ${
                  view === v ? "bg-[#0e0a1f] text-white" : "text-[#5b5b62]"
                }`}
              >
                {v}
              </button>
            ))}
          </div>
          <button className="grid h-10 w-10 place-items-center rounded-full border border-black/[0.06] bg-white text-[#5b5b62] transition hover:rotate-180 hover:text-[#0e0a1f]">
            <RefreshCw className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* Category chips */}
      <section>
        <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#8a8a92]">
          Popular categories
        </p>
        <div className="flex flex-wrap gap-2">
          {categoryChips.map((c) => (
            <button
              key={c.label}
              className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[12.5px] font-semibold ${c.color} transition hover:scale-[1.03]`}
            >
              <Sparkles className="h-3 w-3" /> {c.label}
              <span className="rounded-full bg-white px-1.5 text-[10px] font-bold">
                {c.count}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Tabs + count */}
      <section className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.06] pb-3">
        <p className="text-[12px] text-[#5b5b62]">
          Showing <b className="text-[#0e0a1f]">{filtered.length}</b>{" "}
          {platform} task{filtered.length === 1 ? "" : "s"}
        </p>
      </section>

      {/* Grid */}
      {view === "grid" ? (
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {filtered.map((b, i) => {
            const Icon = b.platform === "TikTok" ? Music2 : InstagramIcon;
            const minRank = getRank(b.minRank ?? "bronze");
            const unlocked = canAccess(user.rank, b.minRank ?? "bronze");
            return (
              <motion.div
                key={b.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04, duration: 0.45 }}
                className={`group relative overflow-hidden rounded-[20px] border bg-white p-3 transition hover:-translate-y-1 hover:shadow-lg ${
                  unlocked ? "border-black/[0.06]" : "border-dashed border-black/[0.12]"
                }`}
              >
                <div className="relative h-[160px] overflow-hidden rounded-[14px]">
                  <img
                    src={b.cover}
                    alt={b.title}
                    className={`h-full w-full object-cover transition duration-500 group-hover:scale-105 ${
                      unlocked ? "" : "grayscale-[0.4]"
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <span
                    className={`absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2 py-1 text-[10px] font-bold ${b.badge.color}`}
                  >
                    <Sparkles className="h-3 w-3" /> {b.badge.label}
                  </span>
                  {/* Min-rank pill */}
                  <span
                    className={`absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-1.5 py-1 text-[10px] font-bold ${minRank.chip}`}
                    title={`Requires ${minRank.label} rank or higher`}
                  >
                    <span className={`grid h-4 w-4 place-items-center rounded-full text-[8px] font-extrabold ${minRank.swatch}`}>
                      {minRank.level}
                    </span>
                    {minRank.label}+
                  </span>
                  <span className="absolute left-3 bottom-3 grid h-7 w-7 place-items-center rounded-full bg-black/40 text-white backdrop-blur">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/55 px-2 py-1 text-[10px] font-semibold text-white backdrop-blur">
                    <Hourglass className="h-3 w-3" /> {b.duration}
                  </span>
                </div>

                <div className="px-1 pt-3">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#8a8a92]">
                    {b.type}
                  </p>
                  <h4 className="mt-0.5 line-clamp-2 text-[14.5px] font-bold leading-tight text-[#0e0a1f]">
                    {b.title}
                  </h4>

                  {/* Match bar */}
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-[10px] text-[#5b5b62]">
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3 w-3 text-[#ff7a2a]" /> Match score
                      </span>
                      <span className="font-bold text-[#0e0a1f]">{b.match}%</span>
                    </div>
                    <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-black/[0.05]">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${b.accent}`}
                        style={{ width: `${b.match}%` }}
                      />
                    </div>
                  </div>

                  <div className="mt-3 flex items-end justify-between">
                    <div>
                      <p className={`bg-gradient-to-r ${b.accent} bg-clip-text text-[20px] font-extrabold leading-none tracking-tight text-transparent`}>
                        {b.pay}
                      </p>
                      <p className="text-[10px] font-medium text-[#8a8a92]">
                        {b.payNote} · {b.cap}
                      </p>
                    </div>
                  </div>

                  <Link
                    href={`/dashboard/briefs/${b.id}`}
                    className={`mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full py-2 text-[12px] font-semibold transition ${
                      unlocked
                        ? "bg-[#0e0a1f] text-white hover:bg-[#2c1d57]"
                        : "bg-black/[0.06] text-black/55 hover:bg-black/[0.1]"
                    }`}
                    aria-disabled={!unlocked}
                  >
                    {unlocked ? (
                      <>
                        <Eye className="h-3.5 w-3.5" /> View task
                      </>
                    ) : (
                      <>
                        <Lock className="h-3.5 w-3.5" /> Reach {minRank.label} to unlock
                      </>
                    )}
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </section>
      ) : (
        <section className="overflow-hidden rounded-[20px] border border-black/[0.06] bg-white">
        <div className="overflow-x-auto">
        <div className="min-w-[720px]">
          <div className="grid grid-cols-[1.4fr_120px_140px_140px_140px] border-b border-black/[0.06] bg-[#fbf9f7] px-5 py-3 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#8a8a92]">
            <span>Task</span>
            <span>Type</span>
            <span>Pay</span>
            <span>Match</span>
            <span className="text-right">Action</span>
          </div>
          {filtered.map((b) => {
            const Icon = b.platform === "TikTok" ? Music2 : InstagramIcon;
            const minRank = getRank(b.minRank ?? "bronze");
            const unlocked = canAccess(user.rank, b.minRank ?? "bronze");
            return (
              <div
                key={b.id}
                className="grid grid-cols-[1.4fr_120px_140px_140px_140px] items-center gap-3 border-b border-black/[0.04] px-5 py-3.5 last:border-b-0 hover:bg-[#fbf9f7]/60"
              >
                <div className="flex items-center gap-3">
                  <div className="relative h-12 w-12 overflow-hidden rounded-xl">
                    <img src={b.cover} alt="" className={`h-full w-full object-cover ${unlocked ? "" : "grayscale-[0.4]"}`} />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className="truncate text-[13px] font-bold text-[#0e0a1f]">{b.title}</p>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[9.5px] font-bold ${minRank.chip}`}
                        title={`Requires ${minRank.label}+`}
                      >
                        <span className={`grid h-3.5 w-3.5 place-items-center rounded-full text-[8px] font-extrabold ${minRank.swatch}`}>
                          {minRank.level}
                        </span>
                        {minRank.label}+
                      </span>
                    </div>
                    <p className="inline-flex items-center gap-1.5 text-[11px] text-[#8a8a92]">
                      <Icon className="h-3 w-3" /> {b.platform} · {b.duration}
                    </p>
                  </div>
                </div>
                <span className="text-[11.5px] font-medium text-[#5b5b62]">{b.type}</span>
                <span className={`bg-gradient-to-r ${b.accent} bg-clip-text text-[15px] font-extrabold text-transparent`}>
                  {b.pay} <span className="text-[10px] text-[#8a8a92]">{b.payNote}</span>
                </span>
                <div>
                  <span className="text-[11.5px] font-bold text-[#0e0a1f]">{b.match}%</span>
                  <div className="mt-1 h-1 w-20 overflow-hidden rounded-full bg-black/[0.05]">
                    <div className={`h-full bg-gradient-to-r ${b.accent}`} style={{ width: `${b.match}%` }} />
                  </div>
                </div>
                <div className="flex justify-end">
                  <Link
                    href={`/dashboard/briefs/${b.id}`}
                    className={`inline-flex items-center gap-1 rounded-full px-4 py-1.5 text-[11.5px] font-semibold transition ${
                      unlocked
                        ? "bg-[#0e0a1f] text-white hover:bg-[#2c1d57]"
                        : "bg-black/[0.06] text-black/55 hover:bg-black/[0.1]"
                    }`}
                  >
                    {unlocked ? <><Eye className="h-3 w-3" /> View</> : <><Lock className="h-3 w-3" /> Locked</>}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
        </div>
        </section>
      )}

      {/* Pay-per-like primer card */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {[
          { icon: Heart, color: "from-[#ff7a9c] to-[#ff4f7d]", title: "Pay per like", body: "Every like on your posted video earns you a set rate, up to a max amount per task." },
          { icon: Eye, color: "from-[#b07bff] to-[#7B3FE4]", title: "Pay per view", body: "On top of likes, some tasks add extra pay for every view. Both stack on the same post." },
          { icon: Sparkles, color: "from-[#ffc15c] to-[#ff7a2a]", title: "Speed bonuses", body: "Hit a likes or views target fast (e.g. 50k likes in 10h) and you earn an extra cash bonus." },
        ].map((c) => {
          const Icon = c.icon;
          return (
            <div key={c.title} className="rounded-[20px] border border-black/[0.06] bg-white p-5">
              <span className={`mb-3 inline-grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br ${c.color} text-white`}>
                <Icon className="h-4 w-4" />
              </span>
              <p className="text-[14.5px] font-bold text-[#0e0a1f]">{c.title}</p>
              <p className="mt-1 text-[12.5px] leading-relaxed text-[#5b5b62]">{c.body}</p>
            </div>
          );
        })}
      </section>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Locked browse view shown to invited creators.
// Their tasks come from admin and appear directly in My Tasks.
// ─────────────────────────────────────────────────────────────────────────────
function BrowseLocked() {
  return (
    <div className="flex flex-col gap-6">
      <section className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#0e0a1f] to-[#2c1d57] p-10 text-white">
        <div className="pointer-events-none absolute -right-12 -top-16 h-72 w-72 rounded-full bg-[#ff7a2a]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-12 h-72 w-72 rounded-full bg-[#7B3FE4]/30 blur-3xl" />
        <div className="relative max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white/80 ring-1 ring-white/15">
            <Lock className="h-3 w-3" /> Browse locked
          </span>
          <h1
            className="mt-4 text-[clamp(1.8rem,3vw,2.4rem)] font-extrabold leading-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            You&apos;re on an invite-only flow.
          </h1>
          <p className="mt-3 text-[14px] leading-relaxed text-white/70">
            Your account was set up by the admin team for specific tasks.
            Browsing the open task pool isn&apos;t needed — your assigned
            tasks show up in <b className="text-white">My Tasks</b>.
          </p>
          <Link
            href="/dashboard/submissions"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[13px] font-bold text-[#0e0a1f] transition hover:scale-[1.02]"
          >
            Go to My Tasks →
          </Link>
        </div>
      </section>

      <section className="rounded-[20px] border border-black/[0.06] bg-white p-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8a8a92]">
          Why am I seeing this?
        </p>
        <ul className="mt-3 grid gap-2 text-[13px] text-[#3a3a40]">
          <li>· Invited creators only do tasks the admin assigned to them.</li>
          <li>· This keeps brand-new accounts focused and on-brief.</li>
          <li>· If you want to browse open tasks, ask admin to switch your account to a standard creator.</li>
        </ul>
      </section>
    </div>
  );
}
