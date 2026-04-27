"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  Users,
  CalendarRange,
  Layers,
  Camera,
  Megaphone,
} from "lucide-react";
import Image from "next/image";
import { useState, useEffect } from "react";

const features = [
  {
    icon: BarChart3,
    iconColor: "text-white",
    iconBg: "bg-gradient-to-br from-[#ff8a3d] to-[#ff5d8b]",
    title: "Pay-Per-Like Engine",
    body: "Creators are paid for the engagement they generate",
  },
  {
    icon: Users,
    iconColor: "text-[#666]",
    iconBg: "bg-[#f5f5f5]",
    title: "Creator Marketplace",
    body: "Real influencers with proven content",
  },
  {
    icon: CalendarRange,
    iconColor: "text-[#666]",
    iconBg: "bg-[#f5f5f5]",
    title: "Smart Brief Scheduling",
    body: "Automatically push briefs to creators",
  },
  {
    icon: Layers,
    iconColor: "text-[#666]",
    iconBg: "bg-[#f5f5f5]",
    title: "Multi-Platform Briefs",
    body: "Run the same campaign across many platforms",
  },
];

export function SmartPlatform() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((current) => (current + 1) % features.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="solutions" className="py-24 bg-cream">
      <div className="container-page grid grid-cols-1 items-center gap-12 lg:gap-20 lg:grid-cols-2">
        {/* Creator card */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[500px] lg:max-w-full"
        >
          <div className="relative overflow-hidden rounded-[32px] shadow-2xl shadow-pink-500/10">
            {/* The Image inside Card */}
            <div className="relative aspect-[3/4] w-full bg-[#1a0f14] overflow-hidden">
               <video 
                 autoPlay 
                 loop 
                 muted 
                 playsInline 
                 className="absolute inset-0 h-full w-full object-cover mix-blend-overlay opacity-80"
                 src="https://cdn.pixabay.com/video/2019/04/24/23011-332400320_large.mp4"
               />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1f0d11] via-[#2a130f]/10 to-[#1f0d11]/70" />
            </div>

            {/* Right rail icons */}
            <div className="absolute right-5 top-12 flex flex-col gap-3">
              {[
                  <svg key="1" viewBox="0 0 24 24" fill="white" className="w-4 h-4"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>,
                  <svg key="2" viewBox="0 0 24 24" fill="white" className="w-4 h-4"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>,
                  <svg key="3" viewBox="0 0 24 24" fill="white" className="w-4 h-4"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>
              ].map((g, i) => (
                <button
                  key={i}
                  className="grid h-[42px] w-[42px] place-items-center rounded-full bg-white/20 text-white backdrop-blur-md transition hover:bg-white/30"
                >
                  {g}
                </button>
              ))}
            </div>

            {/* Bottom info card */}
            <div className="absolute inset-x-0 bottom-0 p-8 pb-10">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <h3 className="text-[28px] font-medium text-white tracking-tight">Lassy Chester</h3>
                  <svg viewBox="0 0 24 24" fill="#1d9bf0" className="w-6 h-6"><path d="M22.5 12.5c0 5.8-4.7 10.5-10.5 10.5S1.5 18.3 1.5 12.5 6.2 2 12 2s10.5 4.7 10.5 10.5z"/><path d="M10 15.5l-3.5-3.5 1.5-1.5 2 2 5-5 1.5 1.5-6.5 6.5z" fill="white"/></svg>
                </div>
              </div>
              <div className="flex items-center gap-1.5 mb-8 text-[#d1c5c2] text-sm">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                Washington, USA
              </div>

              <div className="flex gap-2.5">
                <button className="flex-1 flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-[13px] font-medium text-white backdrop-blur-md transition hover:bg-white/20">
                  <Camera className="h-3.5 w-3.5" />
                  Content
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-[13px] font-medium text-white backdrop-blur-md transition hover:bg-white/20">
                  <Megaphone className="h-3.5 w-3.5" />
                  Campaign
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-[13px] font-medium text-white backdrop-blur-md transition hover:bg-white/20">
                  <BarChart3 className="h-3.5 w-3.5" />
                  Analytics
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right copy */}
        <div className="flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="text-[clamp(2.5rem,4.5vw,3.5rem)] font-medium leading-[1.1] tracking-tight text-ink">
              A Smart Platform for
              <br />
              <span className="text-italic-serif font-normal italic pr-1">Pay-Per-Engagement</span>
              <br />
              Briefs
            </h2>
            <p className="mt-5 max-w-[460px] text-[15px] leading-relaxed text-[#666]">
              Track performance, analyze audience reaction, and only release budget when real engagement comes in. Built for brands that hate wasting ad spend.
            </p>
          </motion.div>

          <div className="mt-12 relative">
            <ul className="space-y-4 relative">
              {features.map((f, i) => {
                const Icon = f.icon;
                const isActive = i === activeIndex;
                
                return (
                  <div key={f.title} className="relative flex items-stretch">
                    {/* Vertical Progress Bar Container */}
                    <div className="absolute left-[2px] top-1.5 bottom-1.5 w-[2px] bg-[#f0eadd] rounded-full overflow-hidden">
                      {isActive && (
                        <motion.div
                          className="w-full bg-[#ff7a2a]"
                          initial={{ height: "0%" }}
                          animate={{ height: "100%" }}
                          transition={{ duration: 3, ease: "linear" }}
                        />
                      )}
                    </div>

                    <div 
                      className={`flex-1 flex items-start gap-4 cursor-pointer ml-4 py-2 transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-60 hover:opacity-100'}`}
                      onClick={() => setActiveIndex(i)}
                    >
                      <div className={`grid h-[36px] w-[36px] shrink-0 place-items-center rounded-xl transition-colors duration-300 ${isActive ? 'bg-gradient-to-br from-[#ff8a3d] to-[#ff5d8b] shadow-sm' : 'bg-transparent'}`}>
                        <Icon className={`h-[20px] w-[20px] ${isActive ? 'text-white' : 'text-[#ff8a3d]'}`} />
                      </div>
                      <div className="pt-1 focus-text-left flex-1">
                        <p className={`text-[17px] font-medium transition-colors duration-300 ${isActive ? 'text-ink' : 'text-ink/80'}`}>
                          {f.title}
                        </p>
                        <p className="mt-1 text-[15px] leading-relaxed text-[var(--color-ink-mute)] max-w-sm">
                           {f.body}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
