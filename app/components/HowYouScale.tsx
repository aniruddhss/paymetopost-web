"use client";

import { motion } from "framer-motion";
import { ClipReveal } from "./AnimatedText";
import { CopyPlus, Layers, Infinity, ArrowUpRight } from "lucide-react";

export function HowYouScale() {
  return (
    <section className="bg-cream py-32 overflow-hidden">
      <div className="container-page">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
            className="flex flex-col"
          >
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#7B3FE4] shadow-sm ring-1 ring-[#7B3FE4]/20">
              Scale
            </span>
            <ClipReveal
              as="h2"
              inView
              text={"Earn more as\nyou post more"}
              className="mt-6 text-[clamp(2.5rem,5vw,4rem)] font-extrabold leading-[1.1] tracking-tight text-[#0e0a1f]"
              style={{ fontFamily: "var(--font-display)" }}
            />
            <p className="mt-8 max-w-md text-[17px] leading-relaxed text-[#5b5b62]">
              There is no limit to what you can earn. Take on more tasks, post consistent content, and watch your weekly payouts grow as your engagement scales.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-4 lg:gap-5 h-auto md:h-[500px]">
            {/* Top Left: Stack earnings */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="col-span-2 sm:col-span-1 row-span-1 bg-gradient-to-br from-[#fff7ec] to-white rounded-[32px] p-6 shadow-sm border border-black/5 relative overflow-hidden group"
            >
              <div className="absolute top-4 right-4 w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center text-[#ffb076]">
                <Layers className="w-6 h-6 group-hover:scale-110 transition-transform" />
              </div>
              <h3 className="text-[18px] font-bold text-[#0e0a1f] mt-16 max-w-[140px] leading-tight">Stack earnings across posts</h3>
              {/* Decorative elements */}
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-[#ffb076]/20 rounded-full blur-2xl group-hover:bg-[#ffb076]/30 transition-colors" />
            </motion.div>

            {/* Top Right (Tall): Higher engagement */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="col-span-2 sm:col-span-1 row-span-2 bg-gradient-to-br from-[#0e0a1f] to-[#1a1438] rounded-[32px] p-6 sm:p-8 shadow-xl relative overflow-hidden group flex flex-col"
            >
              <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-[#ff4f7d]">
                <ArrowUpRight className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </div>
              <h3 className="text-[22px] sm:text-[26px] font-bold text-white mt-10 max-w-[180px] leading-[1.1]">Higher engagement = higher payouts</h3>
              
              {/* Animated chart line */}
              <div className="mt-auto pt-10">
                <svg viewBox="0 0 100 50" className="w-full h-auto overflow-visible" preserveAspectRatio="none">
                  <motion.path 
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                    d="M0,50 Q20,45 30,30 T60,20 T100,5" 
                    fill="none" 
                    stroke="url(#gradient-line)" 
                    strokeWidth="4" 
                    strokeLinecap="round" 
                  />
                  <defs>
                    <linearGradient id="gradient-line" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#7B3FE4" />
                      <stop offset="100%" stopColor="#ff4f7d" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </motion.div>

            {/* Bottom Left 1: Take multiple tasks */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="col-span-1 sm:col-span-1 row-span-1 bg-gradient-to-br from-[#eaf5ff] to-white rounded-[32px] p-6 shadow-sm border border-black/5 relative overflow-hidden group"
            >
              <div className="w-10 h-10 bg-white rounded-full shadow-sm flex items-center justify-center text-[#41abff] mb-4">
                <CopyPlus className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </div>
              <h3 className="text-[16px] font-bold text-[#0e0a1f] leading-tight">Take multiple tasks</h3>
            </motion.div>

            {/* Bottom Left 2: No cap */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="col-span-1 sm:col-span-1 row-span-1 bg-gradient-to-br from-[#f3e3ff] to-white rounded-[32px] p-6 shadow-sm border border-black/5 relative overflow-hidden group"
            >
              <div className="w-10 h-10 bg-white rounded-full shadow-sm flex items-center justify-center text-[#c579ff] mb-4">
                <Infinity className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </div>
              <h3 className="text-[16px] font-bold text-[#0e0a1f] leading-tight">No cap on total income</h3>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
