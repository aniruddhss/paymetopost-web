"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { DashboardMock } from "./DashboardMock";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      delay: i * 0.08,
    },
  }),
};

export function Hero() {
  return (
    <section id="home" className="relative noise bg-hero-bloom pb-12 pt-12 md:pb-20">
      {/* Floating ambient blobs */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-[680px] overflow-hidden">
        <div className="pmp-float absolute left-[-10%] top-32 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(255,143,177,0.55),transparent_60%)] blur-2xl" />
        <div
          className="pmp-float absolute right-[-8%] top-10 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(255,167,100,0.55),transparent_60%)] blur-2xl"
          style={{ animationDelay: "1.5s" }}
        />
      </div>

      <div className="container-page relative">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          custom={0}
          className="mx-auto flex max-w-3xl flex-col items-center text-center"
        >
          <span className="chip">
            <span className="h-1.5 w-1.5 rounded-full bg-ink" />
            Get Paid To Post Viral Content
          </span>

          <motion.h1
            variants={fadeUp}
            custom={1}
            className="text-display mt-6 text-[clamp(2.5rem,7vw,5rem)] text-ink"
          >
            Earn From Every <span className="text-italic-serif">Like, View
            <br /> & Trend</span> You Create
          </motion.h1>

          <motion.p
            variants={fadeUp}
            custom={2}
            className="mt-6 max-w-xl text-base text-[var(--color-ink-mute)] md:text-lg"
          >
            Paymetopost connects creators with brands running real briefs on TikTok and
            Instagram. Submit your post, get verified engagement — get paid per like.
          </motion.p>

          <motion.form
            variants={fadeUp}
            custom={3}
            onSubmit={(e) => e.preventDefault()}
            className="mt-9 flex w-full max-w-[440px] items-center gap-1 rounded-full bg-ink p-1.5 shadow-[0_24px_50px_-20px_rgba(20,12,8,0.55)]"
          >
            <input
              type="email"
              required
              placeholder="Enter your email"
              className="min-w-0 flex-1 bg-transparent px-5 py-2.5 text-sm text-white placeholder:text-white/50 focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-br from-[#ffb7c8] via-[#ff8fb1] to-[#ff5d8b] px-5 py-2.5 text-sm font-semibold text-[#2a0f1a] shadow-[0_10px_24px_-8px_rgba(255,93,139,0.7)] transition hover:scale-[1.02]"
            >
              Start Free Trial
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.form>

          <motion.p
            variants={fadeUp}
            custom={4}
            className="mt-3 text-xs text-[var(--color-ink-faint)]"
          >
            We&apos;re in beta — every test brief still pays.
          </motion.p>
        </motion.div>

        {/* Dashboard preview */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.45 }}
          className="relative mx-auto mt-16 max-w-[1120px]"
        >
          <div className="absolute -inset-x-10 -bottom-10 -top-6 -z-10 rounded-[40px] bg-[radial-gradient(60%_60%_at_50%_30%,rgba(255,150,80,0.35),transparent_70%)] blur-2xl" />
          <DashboardMock />
        </motion.div>
      </div>
    </section>
  );
}
