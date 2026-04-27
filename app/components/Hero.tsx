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
          <span className="chip flex items-center justify-center gap-2 py-1.5 px-4 font-medium bg-white/70 backdrop-blur border-line shadow-sm overflow-hidden relative">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff4065]" />
            <style jsx>{`
              @keyframes shimmerText {
                0% { background-position: -200% 0; }
                100% { background-position: 200% 0; }
              }
            `}</style>
            <span className="bg-gradient-to-r from-[#ff4065] via-[#ff7300] to-[#ff4065] bg-[length:200%_auto] bg-clip-text text-transparent" style={{ animation: 'shimmerText 3s linear infinite' }}>
              Get Paid To Post Viral Content
            </span>
          </span>

          <h1 className="mt-8 md:mt-10 flex flex-col items-center">
            <span className="flex flex-wrap overflow-visible sm:overflow-hidden pb-2 md:pb-4 justify-center">
              <motion.span variants={clipReveal} initial="hidden" animate="visible" custom={1} className="text-display flex flex-wrap md:flex-nowrap items-center justify-center gap-x-2 gap-y-1 sm:gap-4 text-[clamp(2.1rem,6vw,5rem)] text-ink leading-[1.1] tracking-tight text-center">
                <span className="whitespace-nowrap">Earn From Every</span>
                <span className="relative inline-flex items-center justify-center rounded-xl sm:rounded-2xl bg-gradient-to-br from-[#ffeaf1] to-[#ffd1df] px-2 sm:px-3.5 py-1 sm:py-1.5 shadow-[inset_0_2px_4px_rgba(255,255,255,0.9),0_6px_12px_rgba(255,140,170,0.2)] border border-[#ffb6ce]/30 -translate-y-1 rotate-3 transition-transform hover:rotate-6 sm:ml-1 shrink-0">
                  <svg viewBox="0 0 24 24" className="w-[clamp(1.75rem,5vw,3.5rem)] h-[clamp(1.75rem,5vw,3.5rem)] drop-shadow-md" fill="url(#heart-grad)">
                    <defs>
                      <linearGradient id="heart-grad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#ff4065" />
                        <stop offset="100%" stopColor="#d91038" />
                      </linearGradient>
                    </defs>
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                  </svg>
                </span>
                <span className="text-italic-serif text-[clamp(2.75rem,7.5vw,6.2rem)] leading-none italic font-normal tracking-normal whitespace-nowrap">Like</span>
              </motion.span>
            </span>
            <span className="flex flex-wrap overflow-visible sm:overflow-hidden pb-4 justify-center mt-1 md:mt-0">
              <motion.span variants={clipReveal} initial="hidden" animate="visible" custom={3} className="text-display flex flex-wrap md:flex-nowrap items-center justify-center gap-x-2 gap-y-1 sm:gap-4 text-[clamp(2.1rem,6vw,5rem)] text-ink leading-[1.1] tracking-tight text-center">
                <span className="font-semibold shrink-0">&amp;</span>
                <span className="relative inline-flex items-center justify-center rounded-[14px] sm:rounded-[18px] bg-gradient-to-b from-[#fff0e6] to-[#fae2c8] px-2 sm:px-3.5 py-1.5 sm:py-3 shadow-[inset_0_2px_4px_rgba(255,255,255,0.9),0_6px_12px_rgba(255,160,100,0.3),inset_0_-4px_6px_rgba(250,150,90,0.4)] border border-[#ffdbb2]/50 -translate-y-1 -rotate-2 transition-transform hover:-rotate-6 sm:ml-1 shrink-0">
                  <svg viewBox="0 0 24 24" className="w-[clamp(1.6rem,4.5vw,3.2rem)] h-[clamp(1.6rem,4.5vw,3.2rem)] drop-shadow-sm" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 4.5C7.5 4.5 3.32 7.61 1.5 12C3.32 16.39 7.5 19.5 12 19.5C16.5 19.5 20.68 16.39 22.5 12C20.68 7.61 16.5 4.5 12 4.5ZM12 17C9.24 17 7 14.76 7 12C7 9.24 9.24 7 12 7C14.76 7 17 9.24 17 12C17 14.76 14.76 17 12 17ZM12 9C10.34 9 9 10.34 9 12C9 13.66 10.34 15 12 15C13.66 15 15 13.66 15 12C15 10.34 13.66 9 12 9Z" fill="#ff7300"/>
                    <circle cx="12" cy="12" r="3" fill="#ff7300"/>
                  </svg>
                </span>
                <span className="text-italic-serif text-[clamp(2.75rem,7.5vw,6.2rem)] leading-none italic font-normal tracking-normal whitespace-nowrap">View</span>
                 <span className="font-semibold text-ink whitespace-nowrap">You Create</span>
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

          <motion.div
            variants={fadeUp}
            custom={3}
            className="mt-10 flex w-full flex-col sm:flex-row max-w-[480px] items-center justify-center gap-4 px-4"
          >
            <button className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-[100px] bg-ink px-8 py-3.5 text-[15px] font-semibold text-white shadow-[0_10px_24px_-8px_rgba(20,12,8,0.4)] transition hover:scale-[1.02]">
              Start Now
              <ArrowRight className="h-4 w-4" />
            </button>
            <button className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-[100px] bg-white border border-[#eaeaea] px-8 py-3.5 text-[15px] font-semibold text-ink shadow-sm transition hover:bg-gray-50 hover:scale-[1.02]">
              Learn More
            </button>
          </motion.div>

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
