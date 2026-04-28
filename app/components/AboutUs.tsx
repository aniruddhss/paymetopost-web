"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ClipReveal } from "./AnimatedText";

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

export function AboutUs() {
  return (
    <section id="about" className="bg-cream py-24">
      <div className="container-page grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="flex flex-col"
        >
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#7B3FE4] ring-1 ring-[#7B3FE4]/20 shadow-sm">
            About Us
          </span>
          <ClipReveal
            as="h2"
            inView
            text={"Simple paid tasks\nfor approved creators"}
            className="mt-6 text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[1.1] tracking-tight text-[#0e0a1f]"
            style={{ fontFamily: "var(--font-display)" }}
          />
          <p className="mt-6 max-w-[520px] text-[15px] leading-relaxed text-[#5b5b62]">
            Paymetopost gives approved creators simple paid tasks on TikTok and
            Instagram. You post on your own account. You earn money based on real
            views and likes.
          </p>
          <p className="mt-4 max-w-[520px] text-[15px] leading-relaxed text-[#5b5b62]">
            Our admin team posts every task and checks every post. You see clear
            rules and fair pay before you start. Pay arrives every week. Simple for
            creators. Safe for everyone.
          </p>
          <a
            href="#how"
            className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-[#7B3FE4] px-6 py-3 text-[14px] font-semibold text-white shadow-[0_12px_28px_-10px_rgba(123,63,228,0.6)] transition hover:bg-[#6a30d1]"
          >
            See How It Works
            <ArrowRight className="h-4 w-4" />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{
            duration: 1,
            ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
          }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-[28px] aspect-[4/5] shadow-[0_30px_60px_-30px_rgba(20,12,8,0.35)]">
            <img
              src="/influencer (4).jpg"
              alt="Creator filming a paid task on a phone"
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-semibold text-[#0e0a1f] backdrop-blur">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#ff4f7d]" />
                Filming a paid task
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0e0a1f]/85 px-3 py-1.5 text-[11px] font-bold text-white backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ffb076]" />
                +$420 today
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
