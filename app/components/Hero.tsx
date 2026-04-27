"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { DashboardMock } from "./DashboardMock";

const fadeUp = {
  hidden: { opacity: 0, y: 24, scale: 0.95 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 1.2,
      ease: [0.16, 1, 0.3, 1],
      delay: i * 0.1,
    },
  }),
};

const clipReveal = {
  hidden: { y: "100%", opacity: 0 },
  visible: (i: number = 0) => ({
    y: "0%",
    opacity: 1,
    transition: {
      duration: 1.2,
      ease: [0.16, 1, 0.3, 1],
      delay: i * 0.05 + 0.3,
    },
  }),
};

export function Hero() {
  return (
    <section id="home" className="relative pb-16 pt-[180px] md:pb-24">
      {/* Floating ambient blobs */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-[950px] overflow-hidden opacity-80">
        <div className="absolute inset-0 bg-[#fffcfb]" />
        
        <div className="pmp-float absolute left-[-5%] top-[10%] h-[700px] w-[700px] rounded-full bg-[radial-gradient(circle,rgba(255,183,212,0.45),transparent_65%)] blur-[80px]" />
        
        <div
          className="pmp-float absolute right-[-5%] top-[2%] h-[800px] w-[800px] rounded-full bg-[radial-gradient(circle,rgba(255,220,185,0.4),transparent_65%)] blur-[80px]"
          style={{ animationDelay: "1.5s" }}
        />

        <div className="absolute left-[30%] top-[40%] h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,1),transparent_60%)] blur-[60px]" />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[var(--color-cream)] to-transparent" />
      </div>

      <div className="container-page relative z-10">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          custom={0}
          className="mx-auto flex max-w-3xl flex-col items-center text-center"
        >
          <span className="chip py-1.5 px-4 font-medium text-ink bg-white/70 backdrop-blur border-line shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-ink" />
            Get Paid To Post Viral Content
          </span>

          <h1 className="mt-8 flex flex-col items-center">
            <span className="flex overflow-hidden pb-2">
              <motion.span variants={clipReveal} initial="hidden" animate="visible" custom={1} className="text-display text-[clamp(2.8rem,7vw,5.5rem)] text-ink leading-[1.08] tracking-tight whitespace-nowrap">
                Earn From Every <span className="text-italic-serif text-[clamp(3.2rem,8vw,6.5rem)] leading-none italic font-normal tracking-normal pr-1">Like,</span>
              </motion.span>
            </span>
            <span className="flex overflow-hidden pb-2">
              <motion.span variants={clipReveal} initial="hidden" animate="visible" custom={3} className="text-display text-[clamp(2.8rem,7vw,5.5rem)] text-ink leading-[1.08] tracking-tight whitespace-nowrap">
                <span className="text-italic-serif text-[clamp(3.2rem,8vw,6.5rem)] leading-none italic font-normal tracking-normal pr-1">View</span>
                 & Trend <span className="font-semibold text-ink">You Create</span>
              </motion.span>
            </span>
          </h1>

          <div className="mt-6 flex flex-col items-center overflow-hidden">
            <motion.p
              variants={clipReveal}
              initial="hidden"
              animate="visible"
              custom={5}
              className="max-w-[560px] text-[15px] leading-relaxed text-[#4b4b52] md:text-[17px]"
            >
              Paymetopost connects creators with brands running real briefs on TikTok and
              Instagram. Submit your post, get verified engagement — get paid per like.
            </motion.p>
          </div>

          <motion.form
            variants={fadeUp}
            custom={3}
            onSubmit={(e) => e.preventDefault()}
            className="mt-10 flex w-full max-w-[480px] items-center gap-1 rounded-[100px] bg-[#111] p-1.5 shadow-[0_24px_50px_-20px_rgba(255,93,139,0.35)]"
          >
            <input
              type="email"
              required
              placeholder="Enter your email"
              className="min-w-0 flex-1 bg-transparent px-6 py-3.5 text-sm text-white placeholder:text-[#888] focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-[100px] bg-gradient-to-r from-[#ff7a9c] to-[#ffb7c8] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(255,93,139,0.7)] transition hover:scale-[1.02]"
            >
              Start Free Trial
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.form>

          <motion.p
            variants={fadeUp}
            custom={4}
            className="mt-4 text-[12px] font-medium text-[#888]"
          >
            We&apos;re in beta — every test brief still pays.
          </motion.p>
        </motion.div>

        {/* Dashboard preview */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.45 }}
          className="relative mx-auto mt-24 max-w-[1140px]"
        >
          <div className="pointer-events-none absolute -inset-x-20 -bottom-20 -top-6 -z-10 rounded-[60px] bg-[radial-gradient(50%_40%_at_50%_30%,rgba(255,183,212,0.1),transparent_70%)] blur-3xl" />
          <div className="relative overflow-hidden rounded-[24px] shadow-[0_24px_60px_-24px_rgba(20,12,8,0.1)] ring-1 ring-black/5 bg-[#fbf9f9]">
            <DashboardMock />
            {/* Soft fade at bottom to blend into the main background */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-44 bg-gradient-to-t from-[var(--color-cream)] via-[var(--color-cream)]/70 to-transparent" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
