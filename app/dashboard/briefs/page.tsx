"use client";

import { motion } from "framer-motion";
import {
  Search,
  SlidersHorizontal,
  ArrowUpRight,
  Sparkles,
  Music2,
  Heart,
  Hourglass,
  Flame,
  Zap,
  RefreshCw,
  Star,
} from "lucide-react";
import { useState } from "react";

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const TABS = ["All", "Posting", "Account mgmt", "Recurring", "Saved"] as const;

const briefs = [
  {
    id: 1,
    title: "Funny pet voiceover trend",
    type: "Posting",
    platform: "TikTok",
    pay: "$0.04",
    payNote: "per like",
    cap: "$650 cap",
    match: 92,
    duration: "36h",
    cover: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=600&q=80&auto=format&fit=crop",
    accent: "from-[#ff7a9c] to-[#ff4f7d]",
    badge: { label: "Trending", color: "text-[#ff4f7d] bg-[#ff4f7d]/10" },
  },
  {
    id: 2,
    title: "EDM clip channel — fresh account",
    type: "Account mgmt",
    platform: "TikTok",
    pay: "$240",
    payNote: "per month",
    cap: "Recurring",
    match: 78,
    duration: "Ongoing",
    cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&q=80&auto=format&fit=crop",
    accent: "from-[#b07bff] to-[#7B3FE4]",
    badge: { label: "Recurring", color: "text-[#7B3FE4] bg-[#7B3FE4]/10" },
  },
  {
    id: 3,
    title: "Aesthetic GRWM short",
    type: "Posting",
    platform: "Instagram",
    pay: "$0.05",
    payNote: "per like",
    cap: "$1.2k cap",
    match: 95,
    duration: "48h",
    cover: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600&q=80&auto=format&fit=crop",
    accent: "from-[#ffc15c] to-[#ff7a2a]",
    badge: { label: "Best match", color: "text-[#1f9a4d] bg-[#1f9a4d]/10" },
  },
  {
    id: 4,
    title: "POV reaction to viral clip",
    type: "Posting",
    platform: "TikTok",
    pay: "$0.03",
    payNote: "per like",
    cap: "$420 cap",
    match: 70,
    duration: "24h",
    cover: "https://images.unsplash.com/photo-1496449903678-68ddcb189a24?w=600&q=80&auto=format&fit=crop",
    accent: "from-[#6cc6ff] to-[#41abff]",
    badge: { label: "New", color: "text-[#41abff] bg-[#41abff]/10" },
  },
  {
    id: 5,
    title: "Cooking dupe in 60 seconds",
    type: "Posting",
    platform: "Instagram",
    pay: "$0.06",
    payNote: "per like",
    cap: "$900 cap",
    match: 81,
    duration: "72h",
    cover: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&q=80&auto=format&fit=crop",
    accent: "from-[#9bdc63] to-[#1f9a4d]",
    badge: { label: "Hot", color: "text-[#ff7a2a] bg-[#ff7a2a]/10" },
  },
  {
    id: 6,
    title: "Skincare routine reel",
    type: "Posting",
    platform: "Instagram",
    pay: "$0.04",
    payNote: "per like",
    cap: "$560 cap",
    match: 88,
    duration: "36h",
    cover: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&q=80&auto=format&fit=crop",
    accent: "from-[#ff9bb3] to-[#ff4f7d]",
    badge: { label: "Trending", color: "text-[#ff4f7d] bg-[#ff4f7d]/10" },
  },
  {
    id: 7,
    title: "Indie music page — growth",
    type: "Account mgmt",
    platform: "TikTok",
    pay: "$320",
    payNote: "per month",
    cap: "Recurring",
    match: 65,
    duration: "Ongoing",
    cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&q=80&auto=format&fit=crop",
    accent: "from-[#7e8cff] to-[#3a4dff]",
    badge: { label: "Recurring", color: "text-[#7B3FE4] bg-[#7B3FE4]/10" },
  },
  {
    id: 8,
    title: "Reaction to indie game launch",
    type: "Posting",
    platform: "TikTok",
    pay: "$0.05",
    payNote: "per like",
    cap: "$800 cap",
    match: 74,
    duration: "48h",
    cover: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&q=80&auto=format&fit=crop",
    accent: "from-[#ffd166] to-[#ff7a2a]",
    badge: { label: "Best match", color: "text-[#1f9a4d] bg-[#1f9a4d]/10" },
  },
];

const categoryChips = [
  { label: "Pets", count: 12, color: "bg-[#ff7a2a]/10 text-[#ff7a2a]" },
  { label: "Beauty", count: 8, color: "bg-[#ff4f7d]/10 text-[#ff4f7d]" },
  { label: "Music", count: 6, color: "bg-[#7B3FE4]/10 text-[#7B3FE4]" },
  { label: "Food", count: 5, color: "bg-[#1f9a4d]/10 text-[#1f9a4d]" },
  { label: "Gaming", count: 4, color: "bg-[#41abff]/10 text-[#41abff]" },
  { label: "Travel", count: 3, color: "bg-[#0e0a1f]/10 text-[#0e0a1f]" },
];

export default function BriefsPage() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("All");
  const [view, setView] = useState<"grid" | "list">("grid");

  const filtered = briefs.filter((b) => {
    if (tab === "All") return true;
    if (tab === "Saved") return b.match >= 85;
    if (tab === "Recurring") return b.cap === "Recurring";
    return b.type === tab;
  });

  return (
    <div className="flex flex-col gap-8">
      {/* Hero strip */}
      <section className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#0e0a1f] to-[#2c1d57] p-7 text-white">
        <div className="pointer-events-none absolute -right-12 -top-16 h-72 w-72 rounded-full bg-[#ff7a2a]/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-12 h-72 w-72 rounded-full bg-[#7B3FE4]/30 blur-3xl" />
        <div className="relative flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ff7a2a]/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#ffb076]">
              <Flame className="h-3 w-3" /> Marketplace
            </span>
            <h1
              className="mt-3 text-[clamp(1.8rem,3vw,2.4rem)] font-extrabold leading-[1.05]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Briefs that actually pay <span className="text-[#ffb076]">per like.</span>
            </h1>
            <p className="mt-2 max-w-lg text-[13.5px] leading-relaxed text-white/70">
              Filter by what fits your audience. Match score is calculated from
              your past viral content during the beta window.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-2xl bg-white/[0.06] p-3 ring-1 ring-white/10">
            <Zap className="h-4 w-4 text-[#ffb076]" />
            <div>
              <p className="text-[10.5px] uppercase tracking-wider text-white/50">
                Live briefs now
              </p>
              <p className="text-[18px] font-extrabold leading-tight">{briefs.length}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Search + filter row */}
      <section className="flex flex-col gap-4 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8a8a92]" />
          <input
            type="text"
            placeholder="Search by topic, platform, or creator…"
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
          Trending categories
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
        <div className="flex items-center gap-1 overflow-x-auto rounded-full border border-black/[0.06] bg-white p-1">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`rounded-full px-4 py-1.5 text-[12.5px] font-semibold transition ${
                tab === t ? "bg-[#0e0a1f] text-white" : "text-[#5b5b62] hover:text-[#0e0a1f]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <p className="text-[12px] text-[#5b5b62]">
          Showing <b className="text-[#0e0a1f]">{filtered.length}</b> of {briefs.length} briefs
        </p>
      </section>

      {/* Grid */}
      {view === "grid" ? (
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {filtered.map((b, i) => {
            const Icon = b.platform === "TikTok" ? Music2 : InstagramIcon;
            return (
              <motion.div
                key={b.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04, duration: 0.45 }}
                className="group relative overflow-hidden rounded-[20px] border border-black/[0.06] bg-white p-3 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative h-[160px] overflow-hidden rounded-[14px]">
                  <img
                    src={b.cover}
                    alt={b.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <span
                    className={`absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2 py-1 text-[10px] font-bold ${b.badge.color}`}
                  >
                    <Sparkles className="h-3 w-3" /> {b.badge.label}
                  </span>
                  <span className="absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full bg-black/40 text-white backdrop-blur">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-black/55 px-2 py-1 text-[10px] font-semibold text-white backdrop-blur">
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

                  <button className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#0e0a1f] py-2 text-[12px] font-semibold text-white transition hover:bg-[#2c1d57]">
                    Accept brief <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </section>
      ) : (
        <section className="overflow-hidden rounded-[20px] border border-black/[0.06] bg-white">
          <div className="grid grid-cols-[1.4fr_120px_140px_140px_140px] border-b border-black/[0.06] bg-[#fbf9f7] px-5 py-3 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#8a8a92]">
            <span>Brief</span>
            <span>Type</span>
            <span>Pay</span>
            <span>Match</span>
            <span className="text-right">Action</span>
          </div>
          {filtered.map((b) => {
            const Icon = b.platform === "TikTok" ? Music2 : InstagramIcon;
            return (
              <div
                key={b.id}
                className="grid grid-cols-[1.4fr_120px_140px_140px_140px] items-center gap-3 border-b border-black/[0.04] px-5 py-3.5 last:border-b-0 hover:bg-[#fbf9f7]/60"
              >
                <div className="flex items-center gap-3">
                  <div className="relative h-12 w-12 overflow-hidden rounded-xl">
                    <img src={b.cover} alt="" className="h-full w-full object-cover" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-bold text-[#0e0a1f]">{b.title}</p>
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
                  <button className="inline-flex items-center gap-1 rounded-full bg-[#0e0a1f] px-4 py-1.5 text-[11.5px] font-semibold text-white hover:bg-[#2c1d57]">
                    Accept <ArrowUpRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </section>
      )}

      {/* Pay-per-like primer card */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {[
          { icon: Heart, color: "from-[#ff7a9c] to-[#ff4f7d]", title: "Posting briefs", body: "You post original content for a brand. Earn a fixed price per like, capped per brief." },
          { icon: RefreshCw, color: "from-[#b07bff] to-[#7B3FE4]", title: "Account mgmt", body: "Run a brand's social account end-to-end. Monthly retainer with engagement bonuses." },
          { icon: Sparkles, color: "from-[#ffc15c] to-[#ff7a2a]", title: "Beta perks", body: "Top 10 testers each week unlock a 1.5x payout multiplier on their next 5 briefs." },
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
