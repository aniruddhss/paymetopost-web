"use client";

import { Fragment, useState } from "react";
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Eye,
  Heart,
  Users,
  Wallet,
  ArrowUpRight,
  ArrowDownRight,
  Download,
  Sparkles,
  Flame,
  Target,
  Clock,
  Megaphone,
} from "lucide-react";

type Range = "7d" | "30d" | "90d" | "ytd";

const kpis = [
  {
    label: "Total spend",
    value: "$24,180",
    delta: "+18.2%",
    up: true,
    sub: "vs prev. 30d",
    icon: Wallet,
    accent: "from-[#7B3FE4] to-[#ff4f7d]",
  },
  {
    label: "Approved posts",
    value: "1,284",
    delta: "+11.4%",
    up: true,
    sub: "892 paid out",
    icon: Megaphone,
    accent: "from-[#0070cc] to-[#7B3FE4]",
  },
  {
    label: "Total reach",
    value: "12.4M",
    delta: "+24.8%",
    up: true,
    sub: "Views across TT/IG/YT",
    icon: Eye,
    accent: "from-[#1f9a4d] to-[#9bdc63]",
  },
  {
    label: "Cost / 1k views",
    value: "$1.94",
    delta: "-7.1%",
    up: false,
    sub: "Lower is better",
    icon: Target,
    accent: "from-[#ffc15c] to-[#ff8b3d]",
  },
];

const series = [
  { d: "Mon", spend: 320, posts: 24, reach: 0.42 },
  { d: "Tue", spend: 410, posts: 31, reach: 0.58 },
  { d: "Wed", spend: 380, posts: 28, reach: 0.51 },
  { d: "Thu", spend: 540, posts: 42, reach: 0.78 },
  { d: "Fri", spend: 612, posts: 48, reach: 0.94 },
  { d: "Sat", spend: 488, posts: 36, reach: 0.71 },
  { d: "Sun", spend: 360, posts: 26, reach: 0.55 },
];

const platforms = [
  { name: "TikTok", value: 58, color: "#ff4f7d", posts: 742 },
  { name: "Instagram", value: 28, color: "#7B3FE4", posts: 358 },
  { name: "YouTube Shorts", value: 14, color: "#0070cc", posts: 184 },
];

const topBriefs = [
  {
    title: "Funny pet voiceover trend",
    posts: 142,
    reach: "2.4M",
    cpm: 1.42,
    delta: 22,
  },
  {
    title: "Aesthetic GRWM short",
    posts: 98,
    reach: "1.6M",
    cpm: 1.78,
    delta: 14,
  },
  {
    title: "POV reaction to viral clip",
    posts: 76,
    reach: "1.2M",
    cpm: 2.05,
    delta: -4,
  },
  {
    title: "Cooking dupe in 60 seconds",
    posts: 64,
    reach: "980k",
    cpm: 1.94,
    delta: 9,
  },
];

const cohorts = [
  { tier: "Rising creators", count: 412, share: 64, color: "#7B3FE4" },
  { tier: "Mid (10k–100k)", count: 184, share: 28, color: "#0070cc" },
  { tier: "Established (100k+)", count: 52, share: 8, color: "#1f9a4d" },
];

const maxSpend = Math.max(...series.map((s) => s.spend));

export default function AdminAnalytics() {
  const [range, setRange] = useState<Range>("30d");

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1
            className="text-[clamp(1.6rem,2.6vw,2.2rem)] font-extrabold leading-[1.05]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Analytics
          </h1>
          <p className="mt-1 text-[13px] text-black/55">
            Spend, reach, and creator performance across all live briefs.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 rounded-full border border-black/10 bg-[#f8f6f4] p-1">
            {(["7d", "30d", "90d", "ytd"] as Range[]).map((r) => (
              <button
                key={r}
                onClick={() => setRange(r)}
                className={`rounded-full px-3 py-1.5 text-[11.5px] font-semibold uppercase transition ${
                  range === r
                    ? "bg-[#0e0a1f] text-white"
                    : "text-black/55 hover:text-ink"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
          <button className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-3 py-2 text-[12px] font-semibold text-black/70 transition hover:bg-black/[0.04]">
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </button>
        </div>
      </div>

      {/* KPI grid */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((k) => {
          const Icon = k.icon;
          return (
            <div
              key={k.label}
              className="relative overflow-hidden rounded-2xl border border-black/[0.07] bg-white p-5"
            >
              <div className="flex items-center gap-2">
                <span
                  className={`grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br ${k.accent} text-white`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <p className="text-[11px] font-bold uppercase tracking-wider text-black/45">
                  {k.label}
                </p>
              </div>
              <p className="mt-3 text-[28px] font-extrabold leading-none text-ink">
                {k.value}
              </p>
              <div className="mt-2 flex items-center gap-2">
                <span
                  className={`inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[10.5px] font-bold ${
                    k.up
                      ? "bg-[#1f9a4d]/15 text-[#1f9a4d]"
                      : "bg-[#1f9a4d]/15 text-[#1f9a4d]"
                  }`}
                >
                  {k.up ? (
                    <ArrowUpRight className="h-3 w-3" />
                  ) : (
                    <ArrowDownRight className="h-3 w-3" />
                  )}
                  {k.delta}
                </span>
                <p className="text-[11px] text-black/55">{k.sub}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Spend chart + Platform mix */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-black/[0.07] bg-white p-5 lg:col-span-2">
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#7B3FE4]/15 text-[#7B3FE4]">
                <BarChart3 className="h-4 w-4" />
              </span>
              <div>
                <h2 className="text-[15px] font-bold text-ink">Spend & posts</h2>
                <p className="text-[11px] text-black/55">
                  Last 7 days · auto-paused if budget tipped
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-[11px]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#7B3FE4]" /> Spend
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#ff4f7d]" /> Posts
              </span>
            </div>
          </div>
          <div className="flex h-56 items-end gap-3">
            {series.map((s) => {
              const h = (s.spend / maxSpend) * 100;
              const ph = (s.posts / 50) * 100;
              return (
                <div key={s.d} className="flex flex-1 flex-col items-center gap-1.5">
                  <div className="relative flex h-full w-full items-end gap-1">
                    <div
                      className="flex-1 rounded-t-md bg-gradient-to-t from-[#7B3FE4] to-[#a37bff] transition-all hover:opacity-90"
                      style={{ height: `${h}%` }}
                      title={`$${s.spend}`}
                    />
                    <div
                      className="flex-1 rounded-t-md bg-gradient-to-t from-[#ff4f7d] to-[#ff8fb1] opacity-90 transition-all hover:opacity-100"
                      style={{ height: `${ph}%` }}
                      title={`${s.posts} posts`}
                    />
                  </div>
                  <span className="text-[10px] font-semibold text-black/55">
                    {s.d}
                  </span>
                </div>
              );
            })}
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3 border-t border-black/[0.05] pt-4">
            <div>
              <p className="text-[10.5px] font-bold uppercase tracking-wider text-black/45">
                Avg / day
              </p>
              <p className="mt-1 text-[18px] font-extrabold text-ink">$444</p>
            </div>
            <div>
              <p className="text-[10.5px] font-bold uppercase tracking-wider text-black/45">
                Peak day
              </p>
              <p className="mt-1 text-[18px] font-extrabold text-ink">Fri · $612</p>
            </div>
            <div>
              <p className="text-[10.5px] font-bold uppercase tracking-wider text-black/45">
                Forecast 30d
              </p>
              <p className="mt-1 text-[18px] font-extrabold text-ink">$26.8k</p>
            </div>
          </div>
        </div>

        {/* Platform mix donut */}
        <div className="rounded-2xl border border-black/[0.07] bg-white p-5">
          <div className="mb-5 flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#ff4f7d]/15 text-[#ff4f7d]">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <h2 className="text-[15px] font-bold text-ink">Platform mix</h2>
              <p className="text-[11px] text-black/55">By approved posts</p>
            </div>
          </div>

          <div className="relative mx-auto grid h-44 w-44 place-items-center">
            <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90">
              {(() => {
                let acc = 0;
                return platforms.map((p) => {
                  const dash = p.value;
                  const gap = 100 - dash;
                  const offset = 100 - acc;
                  acc += dash;
                  return (
                    <circle
                      key={p.name}
                      cx="18"
                      cy="18"
                      r="15.9155"
                      fill="transparent"
                      stroke={p.color}
                      strokeWidth="3.6"
                      strokeDasharray={`${dash} ${gap}`}
                      strokeDashoffset={offset}
                    />
                  );
                });
              })()}
            </svg>
            <div className="text-center">
              <p className="text-[10.5px] font-bold uppercase tracking-wider text-black/45">
                Total posts
              </p>
              <p className="text-[24px] font-extrabold text-ink">1,284</p>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-2">
            {platforms.map((p) => (
              <div
                key={p.name}
                className="flex items-center justify-between rounded-xl bg-[#f8f6f4] px-3 py-2"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: p.color }}
                  />
                  <span className="text-[12.5px] font-semibold">{p.name}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[11px] text-black/55">{p.posts}</span>
                  <span className="text-[12.5px] font-bold">{p.value}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top briefs + Funnel */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-black/[0.07] bg-white p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#ffc15c]/20 text-[#a36f00]">
                <Flame className="h-4 w-4" />
              </span>
              <h2 className="text-[15px] font-bold text-ink">Top performing briefs</h2>
            </div>
            <button className="text-[11.5px] font-semibold text-[#7B3FE4] hover:underline">
              View all →
            </button>
          </div>
          <div className="overflow-x-auto">
            <div className="min-w-[640px]">
              <div className="grid grid-cols-[1.6fr_90px_110px_110px_90px] border-b border-black/[0.07] pb-2 text-[10.5px] font-bold uppercase tracking-[0.14em] text-black/45">
                <span>Brief</span>
                <span>Posts</span>
                <span>Reach</span>
                <span>CPM</span>
                <span>Δ vs avg</span>
              </div>
              {topBriefs.map((b) => (
                <div
                  key={b.title}
                  className="grid grid-cols-[1.6fr_90px_110px_110px_90px] items-center gap-2 border-b border-black/[0.04] py-3.5 last:border-b-0"
                >
                  <p className="truncate text-[13px] font-semibold text-ink">
                    {b.title}
                  </p>
                  <p className="text-[12.5px] font-bold">{b.posts}</p>
                  <p className="text-[12.5px] font-bold">{b.reach}</p>
                  <p className="text-[12.5px] font-bold">${b.cpm.toFixed(2)}</p>
                  <span
                    className={`inline-flex w-fit items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[10.5px] font-bold ${
                      b.delta >= 0
                        ? "bg-[#1f9a4d]/15 text-[#1f9a4d]"
                        : "bg-[#ff4f7d]/15 text-[#ff4f7d]"
                    }`}
                  >
                    {b.delta >= 0 ? (
                      <TrendingUp className="h-3 w-3" />
                    ) : (
                      <TrendingDown className="h-3 w-3" />
                    )}
                    {b.delta >= 0 ? "+" : ""}
                    {b.delta}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Funnel */}
        <div className="rounded-2xl border border-black/[0.07] bg-white p-5">
          <div className="mb-5 flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#0070cc]/15 text-[#0070cc]">
              <Target className="h-4 w-4" />
            </span>
            <h2 className="text-[15px] font-bold text-ink">Submission funnel</h2>
          </div>
          {[
            { label: "Submitted", value: 1842, color: "#7B3FE4", w: 100 },
            { label: "Auto-checked", value: 1604, color: "#0070cc", w: 87 },
            { label: "Human review", value: 1410, color: "#ff4f7d", w: 76 },
            { label: "Approved", value: 1284, color: "#1f9a4d", w: 70 },
            { label: "Paid out", value: 892, color: "#ffc15c", w: 48 },
          ].map((row) => (
            <div key={row.label} className="mb-3 last:mb-0">
              <div className="mb-1 flex items-center justify-between text-[12px]">
                <span className="font-semibold text-ink">{row.label}</span>
                <span className="font-bold tabular-nums">
                  {row.value.toLocaleString()}
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-black/[0.06]">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${row.w}%`,
                    backgroundColor: row.color,
                  }}
                />
              </div>
            </div>
          ))}
          <div className="mt-4 rounded-xl bg-[#7B3FE4]/[0.06] p-3">
            <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#7B3FE4]">
              Approval rate
            </p>
            <p className="mt-1 text-[20px] font-extrabold text-ink">69.7%</p>
            <p className="text-[11px] text-black/55">
              +3.2pts vs prior period
            </p>
          </div>
        </div>
      </div>

      {/* Creator cohorts + Activity heatmap */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-black/[0.07] bg-white p-5">
          <div className="mb-5 flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#1f9a4d]/15 text-[#1f9a4d]">
              <Users className="h-4 w-4" />
            </span>
            <h2 className="text-[15px] font-bold text-ink">Creator cohorts</h2>
          </div>
          <div className="flex h-3 w-full overflow-hidden rounded-full">
            {cohorts.map((c) => (
              <div
                key={c.tier}
                style={{ width: `${c.share}%`, backgroundColor: c.color }}
                title={`${c.tier} · ${c.share}%`}
              />
            ))}
          </div>
          <div className="mt-5 grid grid-cols-3 gap-3">
            {cohorts.map((c) => (
              <div
                key={c.tier}
                className="rounded-xl border border-black/[0.05] bg-[#f8f6f4] p-3"
              >
                <span
                  className="mb-2 inline-block h-2 w-2 rounded-full"
                  style={{ backgroundColor: c.color }}
                />
                <p className="text-[11px] font-semibold text-black/65">
                  {c.tier}
                </p>
                <p className="mt-1 text-[20px] font-extrabold text-ink">
                  {c.count}
                </p>
                <p className="text-[10.5px] text-black/45">{c.share}% of mix</p>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#7B3FE4]/20 bg-[#7B3FE4]/[0.06] p-3">
            <Heart className="h-4 w-4 text-[#7B3FE4]" />
            <p className="text-[12px] text-black/70">
              <span className="font-bold text-ink">142 creators</span> joined this
              week — highest WoW since launch.
            </p>
          </div>
        </div>

        {/* Activity heatmap */}
        <div className="rounded-2xl border border-black/[0.07] bg-white p-5">
          <div className="mb-5 flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#ff4f7d]/15 text-[#ff4f7d]">
              <Clock className="h-4 w-4" />
            </span>
            <div>
              <h2 className="text-[15px] font-bold text-ink">
                Submission heatmap
              </h2>
              <p className="text-[11px] text-black/55">
                When creators upload (local time)
              </p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <div className="min-w-[420px]">
              <div className="grid grid-cols-[40px_repeat(7,1fr)] gap-1.5 text-[10px] text-black/45">
                <span />
                {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
                  <span key={i} className="text-center font-bold">
                    {d}
                  </span>
                ))}
                {["6a", "10a", "2p", "6p", "10p"].map((hour, hi) => (
                  <Fragment key={hour}>
                    <span className="self-center">{hour}</span>
                    {Array.from({ length: 7 }).map((_, di) => {
                      const seed = (hi * 7 + di) % 6;
                      const intensities = [
                        0.08, 0.18, 0.32, 0.5, 0.72, 0.92,
                      ];
                      const peak = (hi === 2 || hi === 3) && di < 5;
                      const v = peak
                        ? intensities[5]
                        : intensities[seed];
                      return (
                        <span
                          key={`c-${hi}-${di}`}
                          className="aspect-square rounded-md"
                          style={{
                            backgroundColor: `rgba(123, 63, 228, ${v})`,
                          }}
                          title={`${hour} · ${
                            ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][di]
                          }`}
                        />
                      );
                    })}
                  </Fragment>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <p className="text-[11px] text-black/55">
              Peak window:{" "}
              <span className="font-bold text-ink">Thu–Fri 2–6pm</span>
            </p>
            <div className="flex items-center gap-1.5 text-[10px] text-black/45">
              Less
              {[0.1, 0.3, 0.5, 0.75, 0.95].map((v) => (
                <span
                  key={v}
                  className="h-3 w-3 rounded-sm"
                  style={{ backgroundColor: `rgba(123, 63, 228, ${v})` }}
                />
              ))}
              More
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
