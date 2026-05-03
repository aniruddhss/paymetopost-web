"use client";

import { motion, AnimatePresence, type Variants } from "framer-motion";
import { useState } from "react";
import { ClipReveal } from "./AnimatedText";
import { ChevronDown } from "lucide-react";

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  },
};

const features = [
  {
    title: "Only approved creators",
    body: "We approve every creator before they join. This keeps the quality high for every task.",
    bgColor: "bg-[#f3e3ff]", // lavender/purple tint
    ringColor: "ring-[#d8aaff]/40",
  },
  { 
    title: "Clear tasks, clear pay",
    body: "Every task shows what to post, how much you earn, and what we expect before you start.",
    bgColor: "bg-[#eaf5ff]", // soft blue
    ringColor: "ring-[#41abff]/40",
  },
  {
    title: "Weekly pay",
    body: "See how much you can earn before you accept. Get paid every week after we check your post.",
    bgColor: "bg-[#fff0f5]", // soft pink
    ringColor: "ring-[#ff4f7d]/40",
  },
  { 
    title: "Built-in safety checks",
    body: "We catch low-quality and fake posts before payout. This keeps creators and the platform safe.",
    bgColor: "bg-[#f0fdf4]", // soft cyan/green
    ringColor: "ring-[#4ade80]/40",
  },
  { 
    title: "Simple stats to grow",
    body: "See your views, likes, and earnings in one place. Know what works for your audience.",
    bgColor: "bg-[#fff7ec]", // cream/orange (original)
    ringColor: "ring-[#ffd9a0]/40",
  },
];

export function WhyChooseUs() {
  const [active, setActive] = useState(0);

  return (
    <section id="why" className="bg-cream py-24">
      <div className="container-page grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Left — creator collage with overlay card */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="relative"
        >
          <div className="relative grid grid-cols-2 gap-3">
            {/* Tall main image — creator filming a social video */}
            <div className="relative col-span-1 row-span-2 overflow-hidden rounded-[28px] aspect-[3/5] shadow-[0_30px_60px_-30px_rgba(20,12,8,0.35)]">
              <img
                src="/influencer (1).jpg"
                alt="Creator filming a social video on phone"
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
              <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#7B3FE4] backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ff4f7d]" />
                Live task
              </span>
            </div>

            {/* Top right — ring light / setup */}
            <div className="relative overflow-hidden rounded-[24px] aspect-square shadow-[0_22px_40px_-26px_rgba(20,12,8,0.3)]">
              <img
                src="/influencer (2).jpg"
                alt="Phone, ring light and creator gear"
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
            </div>

            {/* Bottom right — content review on laptop */}
            <div className="relative overflow-hidden rounded-[24px] aspect-square shadow-[0_22px_40px_-26px_rgba(20,12,8,0.3)]">
              <img
                src="/influencer (3).jpg"
                alt="Creators collaborating on content"
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>

            {/* Floating earnings card — overlaps bottom of collage */}
            <div className="pointer-events-none absolute -bottom-4 left-3 right-3 sm:left-6 sm:right-6">
              <div className="pointer-events-auto rounded-2xl bg-white/95 p-4 shadow-xl ring-1 ring-black/5 backdrop-blur">
                <div className="flex items-start gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[#fd5c8e] to-[#a431b9]">
                    <InstagramIcon className="h-4 w-4 text-white" />
                  </span>
                  <div className="flex-1">
                    <p className="text-[13px] font-semibold text-[#0e0a1f]">
                      Cat Video Task
                    </p>
                    <p className="text-[11px] text-[#888]">
                      Post a cute or funny cat video
                    </p>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-black/5 pt-2.5 text-[11px]">
                  <div>
                    <p className="text-[#888]">Pay rate</p>
                    <p className="font-semibold text-[#0e0a1f]">$0.05 per like</p>
                  </div>
                  <div>
                    <p className="text-[#888]">You can earn</p>
                    <p className="font-semibold text-[#0e0a1f]">$50 – $100</p>
                  </div>
                  <div className="rounded-xl bg-[#f6f3ff] px-3 py-1.5">
                    <p className="text-[#888]">Max pay</p>
                    <p className="font-bold text-[#7B3FE4]">$500</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right — feature list */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="flex flex-col"
        >
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#7B3FE4] ring-1 ring-[#7B3FE4]/20 shadow-sm">
            Why Choose Us
          </span>
          <ClipReveal
            as="h2"
            inView
            text={"Clear, performance-based\nearnings"}
            className="mt-6 text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[1.1] tracking-tight text-[#0e0a1f]"
            style={{ fontFamily: "var(--font-display)" }}
          />

          <div className="mt-10 overflow-hidden rounded-[24px] border border-black/5 bg-white shadow-sm">
            <div className="grid grid-cols-2 bg-[#fafafa] border-b border-black/5 p-5">
              <p className="font-bold text-[#888] text-[13px] uppercase tracking-wider">Normal Posting</p>
              <p className="font-bold text-[#7B3FE4] text-[13px] uppercase tracking-wider">Paymetopost</p>
            </div>
            
            <div className="grid grid-cols-2 border-b border-black/5 p-5">
              <p className="text-[15px] text-[#5b5b62] pr-4">Unpredictable income</p>
              <p className="text-[15px] font-semibold text-[#0e0a1f] flex items-center gap-2">
                <span className="text-[#2e7d32]">✓</span> Paid per like
              </p>
            </div>
            
            <div className="grid grid-cols-2 border-b border-black/5 p-5">
              <p className="text-[15px] text-[#5b5b62] pr-4">No clear payout</p>
              <p className="text-[15px] font-semibold text-[#0e0a1f] flex items-center gap-2">
                <span className="text-[#2e7d32]">✓</span> Fixed rates upfront
              </p>
            </div>

            <div className="grid grid-cols-2 p-5 bg-[#fcfaff]">
              <p className="text-[15px] text-[#5b5b62] pr-4">Hard to estimate earnings</p>
              <p className="text-[15px] font-semibold text-[#0e0a1f] flex items-center gap-2">
                <span className="text-[#2e7d32]">✓</span> Earnings scale with performance
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
