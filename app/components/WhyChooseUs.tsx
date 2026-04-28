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
    title: "Curated creator access",
    body: "Creators are approved before they join, so campaigns reach the right people and every brief stays high quality.",
    bgColor: "bg-[#f3e3ff]", // lavender/purple tint
    ringColor: "ring-[#d8aaff]/40",
  },
  { 
    title: "Clear briefs, clear payouts",
    body: "Every campaign shows what to post, how it pays, and what success looks like before you start.",
    bgColor: "bg-[#eaf5ff]", // soft blue
    ringColor: "ring-[#41abff]/40",
  },
  {
    title: "Weekly payouts",
    body: "See estimated earnings up front and get paid on a weekly cycle after performance is verified.",
    bgColor: "bg-[#fff0f5]", // soft pink
    ringColor: "ring-[#ff4f7d]/40",
  },
  { 
    title: "Fraud checks built in",
    body: "Low-quality submissions and suspicious activity are flagged before payout, helping protect creators and brands.",
    bgColor: "bg-[#f0fdf4]", // soft cyan/green
    ringColor: "ring-[#4ade80]/40",
  },
  { 
    title: "Insights that help you grow",
    body: "Track views, engagement, campaign performance, and ROI so you know what to scale next.",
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
                Live shoot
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
                      Cat Video Challenge
                    </p>
                    <p className="text-[11px] text-[#888]">
                      Engaging cat content · cute or funny moments
                    </p>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-black/5 pt-2.5 text-[11px]">
                  <div>
                    <p className="text-[#888]">Pay rate</p>
                    <p className="font-semibold text-[#0e0a1f]">$0.05 / like</p>
                  </div>
                  <div>
                    <p className="text-[#888]">Est. earnings</p>
                    <p className="font-semibold text-[#0e0a1f]">$50 – $100</p>
                  </div>
                  <div className="rounded-xl bg-[#f6f3ff] px-3 py-1.5">
                    <p className="text-[#888]">Total</p>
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
            text={"Built for control, trust,\nand results"}
            className="mt-6 text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[1.1] tracking-tight text-[#0e0a1f]"
            style={{ fontFamily: "var(--font-display)" }}
          />
          <p className="mt-5 max-w-[560px] text-[15px] leading-relaxed text-[#5b5b62]">
            A curated creator network with clear campaign rules, stronger quality
            control, and weekly payouts that are easy to follow.
          </p>

          <ul className="mt-8 flex flex-col">
            {features.map((f, i) => {
              const isActive = i === active;
              return (
                <li
                  key={f.title}
                  onClick={() => setActive(i)}
                  className={`cursor-pointer border-b border-black/10 transition-colors duration-200 ${
                    isActive ? `${f.bgColor} rounded-2xl ring-1 ${f.ringColor} mt-2 mb-2 p-5 border-b-0` : "py-4 hover:bg-black/[0.02] px-2 rounded-xl border-b border-transparent"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <p className={`font-bold transition-all duration-200 ${isActive ? "text-[15px] text-[#0e0a1f]" : "text-[17px] text-[#0e0a1f] font-medium"}`}>
                      {f.title}
                    </p>
                    <motion.div
                      animate={{ rotate: isActive ? 180 : 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <ChevronDown className="h-5 w-5 text-gray-400" />
                    </motion.div>
                  </div>
                  <AnimatePresence initial={false}>
                    {isActive && f.body && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <p className="mt-2.5 text-[14px] leading-relaxed text-[#5b5b62]">
                          {f.body}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
