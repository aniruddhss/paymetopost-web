"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  Users,
  CalendarRange,
  Layers,
  Camera,
  Megaphone,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    icon: BarChart3,
    title: "Pay-Per-Like Engine",
    body: "Creators are only paid for the engagement they actually generate — verified directly from the platform API.",
  },
  {
    icon: Users,
    title: "Creator Marketplace",
    body: "Real influencers with proven content, plus account-management briefs that anyone can complete.",
  },
  {
    icon: CalendarRange,
    title: "Smart Brief Scheduling",
    body: "Automatically push briefs to creators in the right timezone and category for maximum lift.",
  },
  {
    icon: Layers,
    title: "Multi-Platform Briefs",
    body: "Run the same campaign across TikTok, Instagram Reels, and Shorts with one workflow.",
  },
];

export function SmartPlatform() {
  return (
    <section id="solutions" className="bg-cream py-24">
      <div className="container-page grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        {/* Creator card */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="relative overflow-hidden rounded-[28px] shadow-[var(--shadow-card)]">
            {/* generated portrait substitute */}
            <div className="aspect-[3/4] w-full bg-[radial-gradient(120%_80%_at_30%_20%,#ffd2e3,transparent_55%),radial-gradient(120%_80%_at_70%_70%,#ffb084,transparent_55%),linear-gradient(160deg,#3a1a18,#7a2a2a)]">
              <svg viewBox="0 0 300 400" className="h-full w-full">
                <defs>
                  <radialGradient id="hair" cx="50%" cy="40%">
                    <stop offset="0%" stopColor="#ff8a3d" />
                    <stop offset="100%" stopColor="#a02a18" />
                  </radialGradient>
                  <linearGradient id="skin" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#ffe2cf" />
                    <stop offset="100%" stopColor="#ffc89e" />
                  </linearGradient>
                </defs>
                <ellipse cx="150" cy="170" rx="95" ry="110" fill="url(#hair)" />
                <ellipse cx="150" cy="190" rx="65" ry="80" fill="url(#skin)" />
                <circle cx="128" cy="190" r="4" fill="#3a1a18" />
                <circle cx="172" cy="190" r="4" fill="#3a1a18" />
                <path
                  d="M130 225 Q150 240 170 225"
                  stroke="#a14a4a"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                />
                <ellipse cx="150" cy="380" rx="160" ry="70" fill="#1a0a0a" />
              </svg>
            </div>

            {/* Right rail icons */}
            <div className="absolute right-3 top-1/2 flex -translate-y-1/2 flex-col gap-2">
              {["♥", "✦", "↗"].map((g, i) => (
                <button
                  key={i}
                  className="grid h-9 w-9 place-items-center rounded-full bg-white/15 text-white backdrop-blur-md"
                >
                  {g}
                </button>
              ))}
            </div>

            {/* Bottom info card */}
            <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-white/95 p-3 backdrop-blur">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-display text-base text-ink">Lassy Chester</p>
                  <p className="text-[11px] text-[var(--color-ink-mute)]">
                    Washington, DC · 1.2M followers
                  </p>
                </div>
                <ShieldCheck className="h-5 w-5 text-[#1f9a4d]" />
              </div>
              <div className="mt-2 grid grid-cols-3 gap-1.5 text-center text-[10px]">
                <span className="rounded-md bg-[#fff0e3] px-2 py-1 font-semibold text-[var(--color-peach-500)]">
                  <Camera className="mx-auto mb-0.5 h-3 w-3" />
                  Content
                </span>
                <span className="rounded-md bg-[#ffe5ec] px-2 py-1 font-semibold text-[#ec2f63]">
                  <Megaphone className="mx-auto mb-0.5 h-3 w-3" />
                  Campaign
                </span>
                <span className="rounded-md bg-[#ece4ff] px-2 py-1 font-semibold text-[#7b4dff]">
                  <BarChart3 className="mx-auto mb-0.5 h-3 w-3" />
                  Analytics
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right copy */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="chip">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-peach-500)]" />
            Smart Platform For Creators &amp; Brands
          </span>
          <h2 className="text-display mt-5 text-[clamp(2rem,4.5vw,3rem)] text-ink">
            A Smart Platform for
            <br />
            <span className="text-italic-serif">Pay-Per-Engagement</span> Briefs
          </h2>
          <p className="mt-4 max-w-lg text-base text-[var(--color-ink-mute)]">
            Track performance, analyze audience reaction, and only release budget when
            real engagement comes in. Built for brands that hate wasting ad spend.
          </p>

          <ul className="mt-8 space-y-5 border-l-2 border-[var(--color-peach-200)] pl-5">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <li key={f.title} className="flex gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-[#fff1e3] to-[#ffd9c0] text-[var(--color-peach-500)]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-display text-base text-ink">{f.title}</p>
                    <p className="text-sm text-[var(--color-ink-mute)]">{f.body}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
