"use client";

import { motion } from "framer-motion";
import { ClipReveal } from "./AnimatedText";
import { ShieldCheck } from "lucide-react";

export function ApprovalSection() {
  return (
    <section className="bg-white py-24 border-y border-black/5">
      <div className="container-page flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="relative w-full max-w-md lg:max-w-none lg:w-1/2 aspect-square rounded-[40px] bg-gradient-to-br from-[#f0fdf4] to-[#dcfce7] flex items-center justify-center shadow-inner"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.8),transparent_60%)]" />
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", delay: 0.3 }}
            className="relative z-10 w-48 h-48 rounded-full bg-white shadow-xl flex items-center justify-center ring-8 ring-white/50"
          >
            <ShieldCheck className="w-24 h-24 text-[#1f9a4d]" />
          </motion.div>
          {/* Floating tags */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="absolute top-1/4 left-8 bg-white px-4 py-2 rounded-xl shadow-md font-bold text-[#0e0a1f] text-[13px] rotate-[-6deg]"
          >
            Quality first
          </motion.div>
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="absolute bottom-1/4 right-8 bg-white px-4 py-2 rounded-xl shadow-md font-bold text-[#0e0a1f] text-[13px] rotate-[6deg]"
          >
            Fair payouts
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="w-full lg:w-1/2"
        >
          <ClipReveal
            as="h2"
            inView
            text={"Why we approve creators"}
            className="text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[1.1] tracking-tight text-[#0e0a1f]"
            style={{ fontFamily: "var(--font-display)" }}
          />
          <p className="mt-6 text-[18px] text-[#5b5b62]">
            We approve creators to:
          </p>
          <ul className="mt-4 flex flex-col gap-3 pl-6 list-disc marker:text-[#1f9a4d] text-[16px] font-medium text-[#0e0a1f]">
            <li>maintain content quality</li>
            <li>ensure fair payouts</li>
            <li>prevent spam</li>
          </ul>
          
          <div className="mt-10 inline-flex items-center gap-3 bg-[#f0fdf4] text-[#166534] px-5 py-3 rounded-xl font-semibold border border-[#dcfce7]">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22c55e] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-[#16a34a]"></span>
            </span>
            Most creators are approved quickly.
          </div>
        </motion.div>
      </div>
    </section>
  );
}
