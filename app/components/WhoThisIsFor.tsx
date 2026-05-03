"use client";

import { motion } from "framer-motion";
import { ClipReveal } from "./AnimatedText";
import { MonitorPlay, Users, Sparkles, Play } from "lucide-react";

const TikTokLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 48 48" fill="none" aria-hidden {...props}>
    <defs>
      <linearGradient id="ttg" x1="0" x2="1">
        <stop offset="0%" stopColor="#00f2fe" />
        <stop offset="100%" stopColor="#4facfe" />
      </linearGradient>
    </defs>
    <path d="M30 10c0 0 0 6 6 6v6c-6 0-10-4-12-6v18c0 0-8 0-10-6 0 0 4 2 8 2V16c6 0 8-6 8-6z" fill="url(#ttg)" />
    <path d="M30 10v6c2 1.6 6 3 10 3v4c-3 0-8-1.2-10-3V10z" fill="#FF2D55" opacity="0.92" />
  </svg>
);

const InstagramLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="url(#ig)" stroke="none" />
    <defs>
      <linearGradient id="ig" x1="0" x2="1">
        <stop offset="0%" stopColor="#f093fb" />
        <stop offset="50%" stopColor="#f5576c" />
        <stop offset="100%" stopColor="#ffc371" />
      </linearGradient>
    </defs>
    <circle cx="12" cy="11" r="3.2" fill="rgba(255,255,255,0.9)" />
    <circle cx="17.2" cy="6.8" r="0.7" fill="rgba(255,255,255,0.9)" />
  </svg>
);

export function WhoThisIsFor() {
  return (
    <section className="bg-gradient-to-br from-[#7B3FE4] via-[#8a4dff] to-[#a06bff] py-32 md:py-40 relative overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 bg-[url('/bg-noise.png')] opacity-10 mix-blend-overlay" />
      <div className="absolute -top-[10%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.1),transparent_60%)] blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-[radial-gradient(circle,rgba(255,200,124,0.08),transparent_60%)] blur-[100px] pointer-events-none" />

      <div className="container-page relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="mx-auto flex flex-col items-center text-center mb-20"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/20 px-5 py-2 text-[11px] font-bold uppercase tracking-[0.2em] text-white shadow-sm backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5" />
            Who this is for
          </span>
          <ClipReveal
            as="h2"
            inView
            text={"Built for creators"}
            className="mt-6 text-[clamp(3rem,6vw,5rem)] font-extrabold leading-[1.05] tracking-tight text-white"
            style={{ fontFamily: "var(--font-display)" }}
          />
          <p className="mt-4 text-white/80 text-[16px] md:text-[18px] max-w-lg font-medium">
            Whether you&apos;re dancing, reviewing, or just vlogging your life — if you have an audience, you can earn.
          </p>
        </motion.div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          
          {/* Main Huge Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            whileHover={{ scale: 1.01 }}
            className="md:col-span-2 relative overflow-hidden rounded-[3rem] bg-white/95 border border-white/20 p-10 min-h-[380px] group shadow-2xl"
          >
            {/* Soft orb behind */}
            <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-[#7B3FE4] blur-[90px] opacity-10 group-hover:opacity-20 transition-opacity duration-700" />
            
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#7B3FE4] to-[#8a4dff] flex items-center justify-center shadow-[0_0_20px_rgba(123,63,228,0.25)] mb-8">
                <TikTokLogo className="w-8 h-8 text-white" />
              </div>
              
              <div>
                <h3 className="text-4xl font-extrabold text-[#0e0a1f] mb-4 tracking-tight">TikTok creators</h3>
                <p className="text-[#5b5b62] text-lg max-w-sm leading-relaxed">
                  Turn your FYP dominance into steady income. Grab trending tasks and get paid for every view and like.
                </p>
              </div>
            </div>

            {/* Abstract phone mockup floating */}
            <div className="absolute right-0 bottom-0 translate-x-[20%] translate-y-[20%] w-[260px] h-[500px] border-[6px] border-white/30 rounded-[2.5rem] bg-white/50 backdrop-blur-sm -rotate-12 group-hover:-rotate-6 transition-all duration-700 pointer-events-none flex flex-col items-center justify-center shadow-2xl">
               <div className="w-24 h-24 rounded-full border border-white/30 flex items-center justify-center mb-10">
                 <Play className="w-8 h-8 text-white/40 fill-white/40 ml-1" />
               </div>
            </div>
          </motion.div>

          {/* Secondary Card (Instagram) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ scale: 1.02 }}
            className="md:col-span-1 relative overflow-hidden rounded-[3rem] bg-white/95 border border-white/20 p-10 min-h-[380px] group shadow-2xl"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#f093fb] to-[#f5576c] opacity-0 group-hover:opacity-6 transition-opacity duration-500" />
            <div className="absolute -right-10 top-10 w-40 h-40 bg-[#f5576c] blur-[60px] opacity-04 group-hover:opacity-10 transition-opacity duration-500" />

            <div className="relative z-10 h-full flex flex-col justify-between">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#f093fb] to-[#f5576c] flex items-center justify-center shadow-[0_8px_20px_rgba(245,87,108,0.2)] mb-8">
                <InstagramLogo className="w-8 h-8 text-white" />
              </div>
              
              <div>
                 <h3 className="text-3xl font-extrabold text-[#0e0a1f] mb-3 tracking-tight">Instagram creators</h3>
                 <p className="text-[#5b5b62] text-[15px] leading-relaxed">
                   Monetize your Reels. Post gorgeous aesthetic content and watch your earnings multiply with every save and share.
                 </p>
              </div>
            </div>
          </motion.div>

          {/* Tertiary Bottom Left Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ scale: 1.02 }}
            className="md:col-span-1 relative overflow-hidden rounded-[3rem] bg-white/95 border border-white/20 p-10 group flex flex-col items-center text-center justify-center min-h-[300px] shadow-2xl"
          >
             <div className="absolute inset-0 bg-gradient-to-t from-[#7579ff]/6 to-transparent opacity-0 group-hover:opacity-40 transition-opacity duration-500" />
             
             <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#7B3FE4] to-[#8a4dff] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
               <MonitorPlay className="w-7 h-7 text-white" />
             </div>
             <h3 className="text-xl font-bold text-[#0e0a1f] mb-2">Short-form Pros</h3>
             <p className="text-[#555] text-[14px]">
               YouTube Shorts & anywhere vertical videos live. Just link and earn.
             </p>
          </motion.div>

          {/* Bottom Wide Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            whileHover={{ scale: 1.01 }}
            className="md:col-span-2 relative overflow-hidden rounded-[3rem] bg-white/95 border border-white/20 p-10 min-h-[300px] flex items-center group shadow-2xl"
          >
             <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(255,177,153,0.08),transparent_60%)] group-hover:opacity-100 opacity-40 transition-opacity duration-700 pointer-events-none" />

             <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-8 text-center md:text-left">
                <div className="shrink-0 w-24 h-24 rounded-full bg-gradient-to-br from-[#7B3FE4] to-[#8a4dff] flex items-center justify-center shadow-[0_8px_30px_rgba(123,63,228,0.25)]">
                  <Users className="w-10 h-10 text-white" />
                </div>
                <div>
                   <h3 className="text-3xl font-extrabold text-[#0e0a1f] mb-3 tracking-tight">Anyone posting content</h3>
                   <p className="text-[#4b4b52] text-lg max-w-md">
                     Don&apos;t have millions of followers? <b>It doesn&apos;t matter.</b> We pay micro-influencers and everyday posters equally based solely on engagement.
                   </p>
                </div>
             </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
