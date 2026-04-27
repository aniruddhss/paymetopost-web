"use client";

import { motion, type Variants } from "framer-motion";
import { DashboardMock } from "./DashboardMock";
import { ClipReveal } from "./AnimatedText";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      delay: 0.55 + i * 0.08,
    },
  }),
};

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pb-16 pt-[150px] md:pb-24 md:pt-[180px]"
    >
      {/* Ambient pink + peach + lavender bloom */}
      <div className="pointer-events-none absolute inset-0 -z-0">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#fff4f2_0%,#fbeaf3_45%,#f3e3ff_100%)]" />
        <div className="absolute -top-40 left-[-10%] h-[640px] w-[640px] rounded-full bg-[radial-gradient(circle,rgba(255,201,168,0.55),transparent_60%)] blur-[60px]" />
        <div className="absolute -top-20 right-[-10%] h-[680px] w-[680px] rounded-full bg-[radial-gradient(circle,rgba(216,170,255,0.55),transparent_60%)] blur-[60px]" />
        <div className="absolute top-[40%] left-[35%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.9),transparent_60%)] blur-[60px]" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[var(--color-cream)] to-transparent" />
      </div>

      <div className="container-page relative z-10">
        <motion.div
          initial="hidden"
          animate="visible"
          className="mx-auto flex max-w-3xl flex-col items-center text-center"
        >
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="inline-flex items-center gap-3 rounded-full bg-white/60 px-2 py-1.5 pr-5 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.12em] text-[#0e0a1f] ring-1 ring-black/5 backdrop-blur-sm"
          >
            <span className="rounded-full bg-[#41abff] px-3 py-1 text-[10px] text-white shadow-sm">
              TASKS
            </span>
            FIND YOUR TASKS THAT SUITS YOU
          </motion.span>

          <ClipReveal
            as="h1"
            text={"Turn Your Creativity Into\nIncome Instantly"}
            delay={0.25}
            stagger={0.14}
            duration={1}
            lineClassName="whitespace-nowrap"
            className="mt-6 sm:mt-8 text-[clamp(2.5rem,7vw,5.5rem)] font-bold leading-[1.05] tracking-tight text-[#0e0a1f] max-w-[900px] w-full"
            style={{ fontFamily: "var(--font-display)" }}
          />

          <motion.p
            variants={fadeUp}
            custom={0}
            className="mt-6 max-w-[620px] text-[15px] leading-relaxed text-[#4b4b52] md:text-[17px]"
          >
            A modern, intelligent platform built for creators who want clear tasks, fast
            payouts, and personalized earnings — all in one simple dashboard.
          </motion.p>

          <motion.div
            variants={fadeUp}
            custom={1}
            className="mt-8 flex w-full max-w-[480px] flex-col items-center justify-center gap-4 px-4 sm:flex-row"
          >
            <a href="/login" className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#7056fe] px-8 py-4 text-[15px] font-semibold text-white shadow-[0_12px_28px_-10px_rgba(112,86,254,0.55)] transition hover:scale-[1.02]">
              Start Earning Now
            </a>
            <a href="/dashboard/briefs" className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border-2 border-transparent bg-white px-8 py-4 text-[15px] font-semibold text-[#0e0a1f] shadow-sm transition hover:bg-[#fafafa] hover:scale-[1.02]">
              Explore Tasks
            </a>
          </motion.div>
        </motion.div>

        {/* Dashboard preview */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 1.05 }}
          className="relative mx-auto mt-16 hidden max-w-[1140px] md:block"
        >
          <div className="pointer-events-none absolute -inset-x-20 -bottom-20 -top-6 -z-10 rounded-[60px] bg-[radial-gradient(50%_40%_at_50%_30%,rgba(216,170,255,0.25),transparent_70%)] blur-3xl" />
          <div className="relative">
            <DashboardMock />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
