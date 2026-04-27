"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { useState } from "react";

const reviews = [
  {
    name: "Clarissa",
    role: "TikTok Creator · 480K followers",
    body:
      "I used to chase brand deals for weeks. Now I just open a brief, post, and the payout drops the moment my likes hit the threshold. It feels broken in the best way.",
    accent: "from-[#ffd0a8] to-[#ff7a2a]",
  },
  {
    name: "Rodger Strack",
    role: "DTC Brand · Founder",
    body:
      "We ran 200 creator posts in two weeks without negotiating a single contract. Pay-per-like means our cost-per-view is finally lower than paid ads.",
    accent: "from-[#ffb7c8] to-[#ec2f63]",
  },
  {
    name: "Lassy Chester",
    role: "Instagram Creator · 1.2M followers",
    body:
      "The brief studio tells me exactly what to film. I shoot it the way I would for my own page, post it, and get paid for performance. Way more honest than fixed fees.",
    accent: "from-[#ece4ff] to-[#b07bff]",
  },
];

export function Testimonials() {
  const [active, setActive] = useState(0);

  return (
    <section id="analytics" className="bg-soft-bloom py-24">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <span className="chip">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-peach-500)]" />
              Loved By Creators &amp; Brands
            </span>
            <h2 className="text-display mt-5 text-[clamp(2rem,4.5vw,3rem)] text-ink">
              What Our <span className="text-italic-serif">Customers</span> Say
            </h2>
            <p className="mt-3 max-w-md text-sm text-[var(--color-ink-mute)]">
              Honest pricing leads to honest results. Here&apos;s what people building on
              paymetopost are seeing in week one.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setActive((a) => (a - 1 + reviews.length) % reviews.length)}
              className="grid h-10 w-10 place-items-center rounded-full border border-[var(--color-line)] bg-white text-ink transition hover:bg-cream-2"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => setActive((a) => (a + 1) % reviews.length)}
              className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-[#ff8fb1] to-[#ff5d8b] text-white shadow-[0_8px_20px_-8px_rgba(255,93,139,0.6)] transition hover:scale-105"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {reviews.map((r, i) => {
            const isActive = i === active;
            return (
              <motion.div
                key={r.name}
                animate={{
                  scale: isActive ? 1.02 : 1,
                  rotate: isActive ? 0 : i % 2 === 0 ? -1.5 : 1.5,
                }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className={`surface-card relative flex flex-col gap-5 p-6 ${
                  isActive ? "ring-2 ring-[var(--color-peach-300)]" : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`h-12 w-12 overflow-hidden rounded-full bg-gradient-to-br ${r.accent} ring-2 ring-white`}
                  >
                    <svg viewBox="0 0 48 48" className="h-full w-full">
                      <circle cx="24" cy="18" r="9" fill="rgba(0,0,0,0.55)" />
                      <ellipse cx="24" cy="42" rx="18" ry="12" fill="rgba(0,0,0,0.55)" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-display text-base text-ink">{r.name}</p>
                    <p className="text-[12px] text-[var(--color-ink-mute)]">{r.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-0.5 text-[var(--color-peach-500)]">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-[var(--color-ink-soft)]">
                  &ldquo;{r.body}&rdquo;
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
