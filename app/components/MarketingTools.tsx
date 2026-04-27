"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  Sparkles,
  Clock,
  HeartHandshake,
  Layers,
  type LucideIcon,
} from "lucide-react";

type Tool = {
  icon: LucideIcon;
  title: string;
  body: string;
  visual: "chart" | "donut" | "heatmap" | "sentiment" | "platforms" | "bars";
};

const tools: Tool[] = [
  {
    icon: BarChart3,
    title: "Advanced Analytics",
    body: "Live like, view, and engagement counts pulled directly from TikTok and Instagram so payouts are always provable.",
    visual: "chart",
  },
  {
    icon: Sparkles,
    title: "Audience Growth Insights",
    body: "Understand which audience segments respond to each brief and double down on the demographics that go viral.",
    visual: "bars",
  },
  {
    icon: Clock,
    title: "Optimal Posting Time",
    body: "A heatmap of peak hours per niche so creators post when their followers are most likely to engage.",
    visual: "heatmap",
  },
  {
    icon: HeartHandshake,
    title: "Audience Reaction Analysis",
    body: "Sentiment scoring on every comment thread, so brands see how each post is actually landing.",
    visual: "sentiment",
  },
  {
    icon: Layers,
    title: "Platform Performance Overview",
    body: "Side-by-side comparison of TikTok, Instagram, and YouTube Shorts performance for the same brief.",
    visual: "platforms",
  },
];

function Visual({ kind }: { kind: Tool["visual"] }) {
  if (kind === "chart") {
    return (
      <svg viewBox="0 0 220 90" className="h-24 w-full">
        <defs>
          <linearGradient id="ln" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#ff8a3d" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#ff8a3d" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 70 C 30 60, 50 30, 80 35 S 130 80, 160 50 S 200 20, 220 30 L 220 90 L 0 90 Z"
          fill="url(#ln)"
        />
        <path
          d="M0 70 C 30 60, 50 30, 80 35 S 130 80, 160 50 S 200 20, 220 30"
          fill="none"
          stroke="#ff5b00"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (kind === "bars") {
    return (
      <div className="flex h-24 items-end justify-around gap-3 px-2">
        {[0.4, 0.7, 0.55, 0.85, 0.3].map((v, i) => (
          <div key={i} className="flex flex-1 flex-col items-center">
            <div
              className="w-full rounded-md bg-gradient-to-t from-[#ff5d8b] to-[#ffb7c8]"
              style={{ height: `${v * 100}%` }}
            />
          </div>
        ))}
      </div>
    );
  }
  if (kind === "heatmap") {
    return (
      <div className="grid grid-cols-7 gap-1 px-1">
        {Array.from({ length: 28 }).map((_, i) => {
          const intensity = ((i * 47) % 100) / 100;
          return (
            <div
              key={i}
              className="aspect-square rounded-[4px]"
              style={{
                background: `rgba(255, 122, 42, ${0.12 + intensity * 0.7})`,
              }}
            />
          );
        })}
      </div>
    );
  }
  if (kind === "sentiment") {
    return (
      <div className="flex items-center gap-3 px-2">
        <div className="relative h-20 w-20">
          <svg viewBox="0 0 64 64" className="h-full w-full -rotate-90">
            <circle cx="32" cy="32" r="26" fill="none" stroke="#f1ece6" strokeWidth="8" />
            <circle
              cx="32"
              cy="32"
              r="26"
              fill="none"
              stroke="url(#ssg)"
              strokeWidth="8"
              strokeDasharray={`${0.72 * 2 * Math.PI * 26} ${2 * Math.PI * 26}`}
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="ssg" x1="0" x2="1">
                <stop offset="0%" stopColor="#ff7a2a" />
                <stop offset="100%" stopColor="#ff5d8b" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 grid place-items-center text-xs font-semibold">
            72%
          </div>
        </div>
        <div className="flex-1 space-y-1.5 text-[11px]">
          <div className="flex items-center justify-between">
            <span className="text-[var(--color-ink-mute)]">Positive</span>
            <span className="font-semibold">72%</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[var(--color-ink-mute)]">Neutral</span>
            <span className="font-semibold">20%</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[var(--color-ink-mute)]">Negative</span>
            <span className="font-semibold">8%</span>
          </div>
        </div>
      </div>
    );
  }
  if (kind === "donut") {
    return (
      <svg viewBox="0 0 120 60" className="h-24 w-full">
        <circle cx="60" cy="60" r="46" fill="none" stroke="#f1ece6" strokeWidth="10" />
        <circle
          cx="60"
          cy="60"
          r="46"
          fill="none"
          stroke="#ff7a2a"
          strokeWidth="10"
          strokeDasharray={`${0.5 * Math.PI * 92} ${Math.PI * 92}`}
          transform="rotate(180 60 60)"
        />
      </svg>
    );
  }
  // platforms
  return (
    <div className="space-y-1.5 px-1 text-[11px]">
      {[
        { l: "TikTok", v: 0.92, c: "from-[#ff5d8b] to-[#ff7a2a]" },
        { l: "Instagram", v: 0.78, c: "from-[#b07bff] to-[#ff5d8b]" },
        { l: "YouTube", v: 0.55, c: "from-[#ffc15c] to-[#ff7a2a]" },
      ].map((p) => (
        <div key={p.l}>
          <div className="mb-1 flex items-center justify-between">
            <span className="text-[var(--color-ink-mute)]">{p.l}</span>
            <span className="font-semibold">{Math.round(p.v * 100)}%</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-[#f1ece6]">
            <div
              className={`h-full rounded-full bg-gradient-to-r ${p.c}`}
              style={{ width: `${p.v * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export function MarketingTools() {
  return (
    <section id="features" className="bg-soft-bloom py-24">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <span className="chip">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-peach-500)]" />
            Tools Designed For Real Performance
          </span>
          <h2 className="text-display mt-6 text-[clamp(2rem,5vw,3.5rem)] text-ink">
            Marketing Tools Designed
            <br />
            for <span className="text-italic-serif">Modern Teams</span>
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {tools.map((t, i) => {
            const Icon = t.icon;
            return (
              <motion.article
                key={t.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.7,
                  ease: [0.22, 1, 0.36, 1],
                  delay: i * 0.06,
                }}
                className="group relative flex flex-col gap-5 rounded-[24px] border border-black/[0.04] bg-white p-6 md:p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_32px_60px_-16px_rgba(0,40,255,0.06)] overflow-hidden"
              >
                <div className="relative z-10 flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-[14px] bg-[#fff5ec] text-[#ff7a2a]">
                    <Icon className="h-[22px] w-[22px] stroke-[2.5]" />
                  </span>
                  <h3 className="text-[17px] font-semibold text-ink tracking-tight">{t.title}</h3>
                </div>

                <div className="relative z-10 flex-1 rounded-[16px] bg-gradient-to-b from-[#fff7f0] to-[#fffbfc] p-6 shadow-[inset_0_2px_6px_rgba(255,255,255,0.8),inset_0_-2px_4px_rgba(255,230,210,0.3)]">
                  <Visual kind={t.visual} />
                </div>

                <p className="relative z-10 text-[14px] leading-relaxed text-[#666]">
                  {t.body}
                </p>
                <div className="absolute inset-0 bg-gradient-to-b from-[rgba(240,245,255,0)] to-[rgba(235,245,255,0.6)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
