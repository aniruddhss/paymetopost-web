"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const trustItems = [
  "Likes are tracked automatically",
  "Every post is reviewed",
  "Only real engagement counts",
  "Payments processed after verification",
  "No upfront fees",
];

export function TrustAndTransparency() {
  return (
    <section className="bg-[#111116] py-24 text-white">
      <div className="container-page">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative overflow-hidden rounded-[32px] aspect-square lg:aspect-auto lg:h-[500px]">
             {/* Simple aesthetic pattern */}
             <div className="absolute inset-0 bg-gradient-to-br from-[#1c1c24] to-[#0e0e12]" />
             <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(123,63,228,0.15),transparent_60%)]" />
             <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,rgba(65,171,255,0.1),transparent_60%)]" />
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-[#1a1a24] rounded-full blur-[80px]" />
             
             {/* Center icon */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#7B3FE4] to-[#41abff] flex items-center justify-center shadow-[0_0_60px_rgba(123,63,228,0.4)]">
                   <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                   </svg>
                </div>
             </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[1.1] tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
              How payouts work
            </h2>
            <p className="mt-5 text-[16px] text-white/70 max-w-md leading-relaxed">
              We value trust and transparency. You focus on creating great content, and we make sure you get paid accurately for your performance.
            </p>
            <ul className="mt-8 space-y-4">
              {trustItems.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex items-center gap-3 text-[16px] font-medium text-white/90"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#41abff]" />
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
