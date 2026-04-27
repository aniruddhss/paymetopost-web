"use client";

import { motion, type Variants } from "framer-motion";
import { useState } from "react";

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
    title: "Why Creators Choose Us",
    body: "A smarter, faster, and more transparent earning platform designed to match creators with the right tasks, real opportunities, and clear earning potential.",
  },
  { title: "Built For Real Creators" },
  { title: "Smarter Tools. Better Earnings." },
  { title: "Your Success, Simplified" },
  { title: "A Platform That Works" },
];

export function WhyChooseUs() {
  const [active, setActive] = useState(0);

  return (
    <section id="why" className="bg-cream py-24">
      <div className="container-page grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Left — creator card with overlay */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-[28px] aspect-[4/5] shadow-[0_30px_60px_-30px_rgba(20,12,8,0.35)]">
            <img
              src="https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=900&q=70&auto=format&fit=crop"
              alt="Creator"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-white/95 p-4 shadow-xl backdrop-blur">
              <div className="flex items-start gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[#fd5c8e] to-[#a431b9]">
                  <InstagramIcon className="h-4 w-4 text-white" />
                </span>
                <div className="flex-1">
                  <p className="text-[13px] font-semibold text-[#0e0a1f]">
                    Cat Video Challenge
                  </p>
                  <p className="text-[11px] text-[#888]">
                    Create engaging cat content that showcases funny or cute moments
                  </p>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-black/5 pt-2.5 text-[11px]">
                <div>
                  <p className="text-[#888]">Pay Rate</p>
                  <p className="font-semibold text-[#0e0a1f]">$0.05 per like</p>
                </div>
                <div>
                  <p className="text-[#888]">Est. Earnings</p>
                  <p className="font-semibold text-[#0e0a1f]">$50 - $100</p>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between rounded-xl bg-[#f6f3ff] px-3 py-2 text-[11px]">
                <span className="text-[#888]">Total earnings:</span>
                <span className="font-bold text-[#7B3FE4]">$500</span>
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
          <h2
            className="mt-6 text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[1.1] tracking-tight text-[#0e0a1f]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            What Makes Us Better
          </h2>

          <ul className="mt-8 flex flex-col">
            {features.map((f, i) => {
              const isActive = i === active;
              return (
                <li
                  key={f.title}
                  onClick={() => setActive(i)}
                  className="cursor-pointer border-b border-black/10 py-4 transition"
                >
                  {isActive && f.body ? (
                    <div className="rounded-2xl bg-[#fff7ec] p-5 ring-1 ring-[#ffd9a0]/40">
                      <p className="text-[15px] font-bold text-[#0e0a1f]">
                        {f.title}
                      </p>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-[#5b5b62]">
                        {f.body}
                      </p>
                    </div>
                  ) : (
                    <p className="text-[17px] font-medium text-[#0e0a1f]">
                      {f.title}
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
