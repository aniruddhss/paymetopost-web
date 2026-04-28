"use client";

import { motion, type Variants } from "framer-motion";
import { Star } from "lucide-react";
import { ClipReveal } from "./AnimatedText";

const testimonials = [
  {
    id: 0,
    name: "Maya Johnson",
    role: "Short-form Creator",
    body: "I was approved quickly, and my first brief was clear from the start. I knew exactly what to post and how the payout would work.",
    avatar: "https://randomuser.me/api/portraits/women/32.jpg",
  },
  {
    id: 1,
    name: "Jordan Lee",
    role: "UGC Creator",
    body: "Paymetopost makes creator work feel organized. I pick a brief, post on my own channel, and track everything in one place.",
    avatar: "https://randomuser.me/api/portraits/men/44.jpg",
  },
  {
    id: 2,
    name: "Priya Shah",
    role: "Fashion Creator",
    body: "The earnings preview helps me choose the right campaign before I invest time in it. That saves a lot of guesswork.",
    avatar: "https://randomuser.me/api/portraits/women/55.jpg",
  },
  {
    id: 3,
    name: "Daniel Rivera",
    role: "Fitness Creator",
    body: "The weekly payout cycle is a huge win. I can plan my content around real income instead of waiting on random brand invoices.",
    avatar: "https://randomuser.me/api/portraits/men/68.jpg",
  },
  {
    id: 4,
    name: "Emma Lewis",
    role: "Brand Partnerships Lead",
    body: "We get better-quality content because creators are approved first. It keeps campaigns more consistent and easier to manage.",
    avatar: "https://randomuser.me/api/portraits/women/62.jpg",
  },
  {
    id: 5,
    name: "Noah Kim",
    role: "Growth Marketer",
    body: "The platform feels built for scale. Clear briefs, simple submissions, and performance tracking make the whole process easier.",
    avatar: "https://randomuser.me/api/portraits/men/75.jpg",
  },
];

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

export function Testimonials() {
  return (
    <section id="testimonials" className="overflow-hidden bg-[#f7f4ef] py-24">
      <div className="container-page">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="mx-auto flex max-w-2xl flex-col items-center text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#7B3FE4] shadow-sm ring-1 ring-[#7B3FE4]/20">
            Testimonials
          </span>
          <ClipReveal
            as="h2"
            inView
            text={"What creators are saying"}
            className="mt-6 text-[clamp(2rem,4.5vw,3.5rem)] font-extrabold leading-[1.1] tracking-tight text-[#0e0a1f]"
            style={{ fontFamily: "var(--font-display)" }}
          />
        </motion.div>
      </div>

      <div className="relative mt-14">
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-[#f7f4ef] to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-[#f7f4ef] to-transparent" />

        <div className="flex w-max gap-6 pmp-marquee">
          {[...testimonials, ...testimonials].map((t, i) => (
            <article
              key={`${t.id}-${i}`}
              className="w-[340px] shrink-0 rounded-3xl bg-white p-7 shadow-[0_18px_40px_-24px_rgba(20,12,8,0.18)] ring-1 ring-black/5"
            >
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[#7B3FE4] text-white">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4"
                  aria-hidden
                >
                  <path d="M7.17 6C4.87 6 3 7.87 3 10.17V18h7v-7.83H6.5c0-1.47 1.2-2.67 2.67-2.67H10V6H7.17zm10 0c-2.3 0-4.17 1.87-4.17 4.17V18h7v-7.83H16.5c0-1.47 1.2-2.67 2.67-2.67H20V6h-2.83z" />
                </svg>
              </span>
              <p className="mt-5 text-[14px] leading-relaxed text-[#3a3a3f]">
                {t.body}
              </p>
              <div className="mt-5 flex items-center gap-1 text-[#ffb000]">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <div className="mt-5 flex items-center gap-3 border-t border-black/5 pt-4">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="h-10 w-10 rounded-full object-cover"
                />
                <div>
                  <p className="text-[13px] font-bold text-[#0e0a1f]">{t.name}</p>
                  <p className="text-[11px] text-[#888]">{t.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
