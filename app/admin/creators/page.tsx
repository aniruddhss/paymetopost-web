"use client";

import { useState } from "react";
import {
  Search,
  Music2,
  ShieldCheck,
  ShieldAlert,
  Star,
  Heart,
  Crown,
  ArrowUpRight,
  Filter,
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

const TIER_TABS = ["All", "Tier 1", "Tier 2", "Tier 3", "Flagged"] as const;

const creators = [
  {
    name: "Lassy Chester",
    handle: "@thedoglife",
    avatar: "LC",
    platform: "TikTok" as const,
    followers: "240k",
    completed: 32,
    avgLikes: "84k",
    earned: "$2,840",
    tier: 2,
    flagged: false,
    accent: "from-[#ff7a9c] to-[#ff4f7d]",
  },
  {
    name: "Maya R.",
    handle: "@morningritual",
    avatar: "MR",
    platform: "Instagram" as const,
    followers: "98k",
    completed: 21,
    avgLikes: "52k",
    earned: "$1,920",
    tier: 2,
    flagged: false,
    accent: "from-[#ffc15c] to-[#7B3FE4]",
  },
  {
    name: "Quick Bites",
    handle: "@quickrecipes",
    avatar: "QR",
    platform: "Instagram" as const,
    followers: "412k",
    completed: 48,
    avgLikes: "120k",
    earned: "$5,210",
    tier: 1,
    flagged: false,
    accent: "from-[#9bdc63] to-[#1f9a4d]",
  },
  {
    name: "React Queen",
    handle: "@reactqueen",
    avatar: "RQ",
    platform: "TikTok" as const,
    followers: "76k",
    completed: 14,
    avgLikes: "38k",
    earned: "$1,120",
    tier: 3,
    flagged: false,
    accent: "from-[#6cc6ff] to-[#41abff]",
  },
  {
    name: "Cat Dad",
    handle: "@bigcatenergy",
    avatar: "CD",
    platform: "TikTok" as const,
    followers: "180k",
    completed: 7,
    avgLikes: "210k",
    earned: "$840",
    tier: 1,
    flagged: true,
    accent: "from-[#b07bff] to-[#7B3FE4]",
  },
  {
    name: "Sound Wave",
    handle: "@basslineplays",
    avatar: "SW",
    platform: "TikTok" as const,
    followers: "12k (mgd)",
    completed: 90,
    avgLikes: "9k",
    earned: "$960",
    tier: 3,
    flagged: false,
    accent: "from-[#7e8cff] to-[#3a4dff]",
  },
];

const tierStyles: Record<number, string> = {
  1: "bg-gradient-to-r from-[#ffd166] to-[#7B3FE4] text-[#0a0716]",
  2: "bg-[#7B3FE4]/20 text-[#b07bff] ring-1 ring-[#7B3FE4]/30",
  3: "bg-black/[0.06] text-black/65 ring-1 ring-black/10",
};

export default function AdminCreators() {
  const [tab, setTab] = useState<(typeof TIER_TABS)[number]>("All");

  const filtered = creators.filter((c) => {
    if (tab === "All") return true;
    if (tab === "Flagged") return c.flagged;
    return `Tier ${c.tier}` === tab;
  });

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1
          className="text-[clamp(1.6rem,2.6vw,2.2rem)] font-extrabold leading-[1.05]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Creators
        </h1>
        <p className="mt-1 text-[13px] text-black/55">
          Manage who&apos;s on your roster, promote top performers, and flag
          rule-breakers.
        </p>
      </div>

      {/* Stats strip */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          { label: "Total creators", value: "186", icon: Heart },
          { label: "Active this week", value: "94", icon: Star },
          { label: "Tier 1 (top)", value: "12", icon: Crown },
          { label: "Flagged", value: "3", icon: ShieldAlert },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.label}
              className="rounded-2xl border border-black/[0.07] bg-white p-4"
            >
              <div className="flex items-center gap-2">
                <span className="grid h-7 w-7 place-items-center rounded-md bg-black/[0.06]">
                  <Icon className="h-3.5 w-3.5 text-[#7B3FE4]" />
                </span>
                <p className="text-[10.5px] font-bold uppercase tracking-wider text-black/45">
                  {s.label}
                </p>
              </div>
              <p className="mt-2 text-[22px] font-extrabold leading-none text-ink">
                {s.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[260px] max-w-[420px]">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-black/45" />
          <input
            placeholder="Search by handle, name, or platform…"
            className="h-11 w-full rounded-full border border-black/10 bg-[#f8f6f4] pl-11 pr-4 text-[13px] text-ink placeholder-black/35 outline-none focus:border-[#7B3FE4]/40 focus:ring-2 focus:ring-[#7B3FE4]/20"
          />
        </div>
        <div className="flex items-center gap-1 rounded-full border border-black/10 bg-[#f8f6f4] p-1">
          {TIER_TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`rounded-full px-3 py-1.5 text-[11.5px] font-semibold transition ${
                tab === t
                  ? "bg-[#0e0a1f] text-white"
                  : "text-black/55 hover:text-ink"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <button className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-[#f8f6f4] px-4 py-2 text-[12px] font-semibold text-black/65 transition hover:bg-black/[0.06] hover:text-ink">
          <Filter className="h-3.5 w-3.5" /> Sort
        </button>
      </div>

      {/* Cards grid */}
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((c) => {
          const Icon = c.platform === "TikTok" ? Music2 : InstagramIcon;
          return (
            <div
              key={c.handle}
              className="relative overflow-hidden rounded-2xl border border-black/[0.07] bg-white p-5"
            >
              {/* Glow */}
              <div
                className={`pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gradient-to-br ${c.accent} opacity-20 blur-2xl`}
              />

              <div className="relative flex items-start gap-3">
                <span
                  className={`grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br ${c.accent} text-[14px] font-extrabold`}
                >
                  {c.avatar}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <p className="truncate text-[14px] font-bold">{c.name}</p>
                    {c.flagged ? (
                      <ShieldAlert className="h-3.5 w-3.5 text-[#ff4f7d]" />
                    ) : (
                      <ShieldCheck className="h-3.5 w-3.5 text-[#1f9a4d]" />
                    )}
                  </div>
                  <p className="inline-flex items-center gap-1 text-[11.5px] text-black/55">
                    <Icon className="h-3 w-3" /> {c.handle} · {c.followers}
                  </p>
                </div>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${tierStyles[c.tier]}`}
                >
                  Tier {c.tier}
                </span>
              </div>

              {/* Stats */}
              <div className="relative mt-4 grid grid-cols-3 gap-2">
                {[
                  { label: "Done", value: c.completed },
                  { label: "Avg likes", value: c.avgLikes },
                  { label: "Earned", value: c.earned },
                ].map((m) => (
                  <div
                    key={m.label}
                    className="rounded-lg bg-black/[0.04] px-2.5 py-2"
                  >
                    <p className="text-[9.5px] uppercase tracking-wider text-black/40">
                      {m.label}
                    </p>
                    <p className="mt-0.5 text-[13px] font-extrabold text-ink">
                      {m.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="relative mt-4 flex items-center gap-2">
                <button className="flex-1 rounded-full bg-black/[0.06] py-2 text-[11.5px] font-semibold text-ink transition hover:bg-black/[0.1]">
                  Message
                </button>
                <button className="flex-1 rounded-full bg-[#7B3FE4] py-2 text-[11.5px] font-bold text-white transition hover:bg-[#5e2bbd]">
                  Invite to brief
                </button>
                <button
                  className="grid h-9 w-9 place-items-center rounded-full border border-black/10 bg-[#f8f6f4] text-black/65 transition hover:text-ink"
                  aria-label="Open profile"
                >
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
