"use client";

import { motion } from "framer-motion";
import { ClipReveal } from "./AnimatedText";
import { DashboardMock } from "./DashboardMock";
import { CheckCircle2 } from "lucide-react";

const features = [
  "Browse tasks",
  "Track likes and earnings",
  "See performance in real time",
  "Manage all posts in one dashboard",
];

export function ProductSection() {
  return (
    <section className="bg-cream py-24 overflow-hidden">
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="mx-auto flex max-w-2xl flex-col items-center text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#7B3FE4] shadow-sm ring-1 ring-[#7B3FE4]/20">
            Platform
          </span>
          <ClipReveal
            as="h2"
            inView
            text={"Everything in one place"}
            className="mt-6 text-[clamp(2rem,4.5vw,3.5rem)] font-extrabold leading-[1.1] tracking-tight text-[#0e0a1f]"
            style={{ fontFamily: "var(--font-display)" }}
          />
          
          <div className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-4 max-w-xl mx-auto">
             {features.map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-[15px] font-semibold text-[#5b5b62]">
                   <CheckCircle2 className="w-4 h-4 text-[#7B3FE4]" />
                   {item}
                </div>
             ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative mx-auto max-w-[1000px]"
        >
          <div className="pointer-events-none absolute -inset-x-10 -bottom-10 -top-6 -z-10 rounded-[40px] bg-[radial-gradient(circle_at_50%_30%,rgba(123,63,228,0.15),transparent_70%)] blur-2xl" />
          <DashboardMock />
        </motion.div>
      </div>
    </section>
  );
}
