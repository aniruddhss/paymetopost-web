"use client";

import { motion } from "framer-motion";
import { TrendingUp, Heart, Eye, Award, Zap, Target, Flame } from "lucide-react";

const reachData = [
  { d: "Mon", v: 18 },
  { d: "Tue", v: 24 },
  { d: "Wed", v: 31 },
  { d: "Thu", v: 28 },
  { d: "Fri", v: 42 },
  { d: "Sat", v: 56 },
  { d: "Sun", v: 48 },
];

const topPosts = [
  {
    title: "Pet pause v2",
    cover: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&q=70&auto=format&fit=crop",
    likes: 61_500,
    views: 712_000,
    earn: 184.5,
  },
  {
    title: "Cat Video Challenge",
    cover: "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=400&q=70&auto=format&fit=crop",
    likes: 38_421,
    views: 412_900,
    earn: 420,
  },
  {
    title: "Plant care GRWM",
    cover: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=400&q=70&auto=format&fit=crop",
    likes: 25_000,
    views: 280_000,
    earn: 300,
  },
];

const audienceMix = [
  { label: "Pets", value: 38, color: "#ff7a2a" },
  { label: "Beauty", value: 24, color: "#ff4f7d" },
  { label: "Music", value: 18, color: "#7B3FE4" },
  { label: "Food", value: 12, color: "#1f9a4d" },
  { label: "Other", value: 8, color: "#41abff" },
];

function formatNum(n: number) {
  if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, "") + "k";
  return String(n);
}

export default function PerformancePage() {
  const max = Math.max(...reachData.map((d) => d.v));

  // Donut math
  const total = audienceMix.reduce((a, x) => a + x.value, 0);
  let acc = 0;
  const C = 2 * Math.PI * 56;

  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <section className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8a8a92]">
            Performance
          </p>
          <h1
            className="mt-2 text-[clamp(1.8rem,3vw,2.4rem)] font-extrabold leading-[1] tracking-tight text-[#0e0a1f]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Your numbers, no fluff.
          </h1>
        </div>
        <div className="flex items-center gap-1 rounded-full border border-black/[0.06] bg-white p-1 text-[12px]">
          {["7d", "30d", "90d", "All"].map((t, i) => (
            <button
              key={t}
              className={`rounded-full px-3 py-1.5 font-semibold transition ${
                i === 1 ? "bg-[#0e0a1f] text-white" : "text-[#5b5b62] hover:text-[#0e0a1f]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </section>

      {/* KPIs */}
      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { label: "Total likes", value: "184.6k", trend: "+22%", icon: Heart, fg: "text-[#ff4f7d]", bg: "bg-[#fce6ec]" },
          { label: "Total views", value: "1.4M", trend: "+18%", icon: Eye, fg: "text-[#41abff]", bg: "bg-[#e6f3ff]" },
          { label: "Engagement rate", value: "8.4%", trend: "+1.2pp", icon: Zap, fg: "text-[#ff7a2a]", bg: "bg-[#fff1e8]" },
          { label: "Approval rate", value: "94%", trend: "+3pp", icon: Award, fg: "text-[#1f9a4d]", bg: "bg-[#e8f5d9]" },
        ].map((k, i) => {
          const Icon = k.icon;
          return (
            <motion.div
              key={k.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.45 }}
              className="rounded-[18px] border border-black/[0.06] bg-white p-4"
            >
              <div className="flex items-center justify-between">
                <span className={`grid h-8 w-8 place-items-center rounded-lg ${k.bg} ${k.fg}`}>
                  <Icon className="h-4 w-4" />
                </span>
                <span className="rounded-full bg-[#1f9a4d]/10 px-2 py-0.5 text-[10px] font-bold text-[#1f9a4d]">
                  {k.trend}
                </span>
              </div>
              <p
                className="mt-3 text-[24px] font-extrabold leading-none tracking-tight text-[#0e0a1f]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {k.value}
              </p>
              <p className="mt-1 text-[11px] text-[#8a8a92]">{k.label}</p>
            </motion.div>
          );
        })}
      </section>

      {/* Reach + audience */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Reach chart */}
        <div className="rounded-[24px] border border-black/[0.06] bg-white p-6 xl:col-span-2">
          <div className="mb-5 flex items-end justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8a8a92]">
                Reach this week
              </p>
              <h3
                className="mt-1 text-[20px] font-extrabold tracking-tight text-[#0e0a1f]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                228k impressions
              </h3>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#1f9a4d]/10 px-2.5 py-1 text-[11px] font-bold text-[#1f9a4d]">
              <TrendingUp className="h-3 w-3" /> +28% vs last week
            </span>
          </div>

          {/* Area chart */}
          <div className="relative h-[220px]">
            <svg viewBox="0 0 700 220" className="h-full w-full" preserveAspectRatio="none">
              <defs>
                <linearGradient id="reach-grad" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#ff7a2a" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#ff7a2a" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[0, 1, 2, 3].map((i) => (
                <line
                  key={i}
                  x1="0"
                  x2="700"
                  y1={i * 55 + 10}
                  y2={i * 55 + 10}
                  stroke="#0e0a1f"
                  strokeOpacity="0.05"
                  strokeDasharray="4 6"
                />
              ))}
              {(() => {
                const w = 700;
                const h = 200;
                const step = w / (reachData.length - 1);
                const pts = reachData.map((d, i) => {
                  const x = i * step;
                  const y = h - (d.v / max) * h + 10;
                  return [x, y] as const;
                });
                const linePath = pts
                  .map((p, i) => (i === 0 ? `M${p[0]} ${p[1]}` : `L${p[0]} ${p[1]}`))
                  .join(" ");
                const areaPath = `${linePath} L${pts[pts.length - 1][0]} ${h + 10} L0 ${h + 10} Z`;
                return (
                  <>
                    <path d={areaPath} fill="url(#reach-grad)" />
                    <path
                      d={linePath}
                      fill="none"
                      stroke="#ff7a2a"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    {pts.map((p, i) => (
                      <circle key={i} cx={p[0]} cy={p[1]} r="4" fill="#fff" stroke="#ff7a2a" strokeWidth="2.5" />
                    ))}
                  </>
                );
              })()}
            </svg>
          </div>
          <div className="mt-3 flex justify-between text-[10.5px] font-medium text-[#8a8a92]">
            {reachData.map((d) => (
              <span key={d.d}>{d.d}</span>
            ))}
          </div>
        </div>

        {/* Audience donut */}
        <div className="rounded-[24px] border border-black/[0.06] bg-white p-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8a8a92]">
            Topic affinity
          </p>
          <h3
            className="mt-1 text-[18px] font-extrabold tracking-tight text-[#0e0a1f]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            What your audience loves
          </h3>

          <div className="mt-4 flex items-center gap-5">
            <div className="relative h-[140px] w-[140px] shrink-0">
              <svg viewBox="0 0 140 140" className="h-full w-full -rotate-90">
                {audienceMix.map((seg) => {
                  const len = (seg.value / total) * C;
                  const offset = -acc;
                  acc += len;
                  return (
                    <motion.circle
                      key={seg.label}
                      cx="70"
                      cy="70"
                      r="56"
                      fill="none"
                      stroke={seg.color}
                      strokeWidth="14"
                      strokeDasharray={`${len} ${C - len}`}
                      initial={{ strokeDashoffset: offset + 50 }}
                      animate={{ strokeDashoffset: offset }}
                      transition={{ duration: 1, ease: "easeOut" }}
                    />
                  );
                })}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <p className="text-[10px] uppercase tracking-wider text-[#8a8a92]">Top</p>
                <p
                  className="text-[20px] font-extrabold leading-none text-[#0e0a1f]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Pets
                </p>
                <p className="text-[10px] text-[#5b5b62]">38% mix</p>
              </div>
            </div>
            <ul className="flex-1 space-y-1.5">
              {audienceMix.map((s) => (
                <li key={s.label} className="flex items-center gap-2 text-[11.5px]">
                  <span className="h-2.5 w-2.5 rounded-sm" style={{ background: s.color }} />
                  <span className="flex-1 text-[#3a3a40]">{s.label}</span>
                  <span className="font-bold text-[#0e0a1f]">{s.value}%</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Top posts */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h3
            className="text-[20px] font-extrabold tracking-tight text-[#0e0a1f]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Top performing posts
          </h3>
          <a href="#" className="text-[11.5px] font-semibold text-[#7B3FE4] hover:underline">
            View all
          </a>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {topPosts.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.45 }}
              className="overflow-hidden rounded-[20px] border border-black/[0.06] bg-white"
            >
              <div className="relative h-[180px]">
                <img src={p.cover} alt={p.title} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2 py-1 text-[10px] font-bold text-[#ff7a2a]">
                  <Flame className="h-3 w-3" /> #{i + 1}
                </span>
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <p className="text-[14px] font-bold leading-tight">{p.title}</p>
                </div>
              </div>
              <div className="grid grid-cols-3 divide-x divide-black/[0.05] px-1 py-3 text-center">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[#8a8a92]">Likes</p>
                  <p className="mt-0.5 text-[14px] font-bold text-[#0e0a1f]">{formatNum(p.likes)}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[#8a8a92]">Views</p>
                  <p className="mt-0.5 text-[14px] font-bold text-[#0e0a1f]">{formatNum(p.views)}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[#8a8a92]">Earn</p>
                  <p className="mt-0.5 text-[14px] font-bold text-[#1f9a4d]">${p.earn}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Goal tracker */}
      <section className="overflow-hidden rounded-[24px] bg-gradient-to-br from-[#0e0a1f] to-[#2c1d57] p-6 text-white">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ff7a2a]/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#ffb076]">
              <Target className="h-3 w-3" /> Monthly goal
            </span>
            <p
              className="mt-3 text-[26px] font-extrabold tracking-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              $1,180 of $1,500 earned
            </p>
            <p className="text-[12.5px] text-white/60">
              You&apos;re <b className="text-[#ffb076]">$320</b> away from your stretch goal.
            </p>
          </div>
          <div className="w-full max-w-[420px]">
            <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "78%" }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-[#ff7a2a] to-[#ff4f7d]"
              />
            </div>
            <div className="mt-1.5 flex justify-between text-[10.5px] text-white/50">
              <span>$0</span>
              <span>78%</span>
              <span>$1,500</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
