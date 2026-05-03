"use client";

import { motion, type Variants, AnimatePresence } from "framer-motion";
import { Clock } from "lucide-react";
import { useState, useEffect } from "react";
import { ClipReveal } from "./AnimatedText";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      delay: i * 0.1,
    },
  }),
};

// Data for infinitely scrollable tasks
const taskCards = [
  {
    id: 1,
    icon: (
      <div className="grid h-full w-full place-items-center rounded-[10px] bg-[#a8a8a8]">
        <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5"><path d="M18.9 2H22L15 9.5 23.2 22H16.8l-5-6.5L6.1 22H3l7.5-8L2.8 2h6.5l4.5 5.9L18.9 2z"/></svg>
      </div>
    ),
    title: "Short Video",
    time: "Open now",
    desc: "Make a short video for the task",
    tag: "Open",
    isSkeleton: false,
  },
  {
    id: 2,
    icon: (
      <div className="h-full w-full rounded-[10px] bg-gradient-to-br from-[#fd8451] to-[#ff5252]" />
    ),
    title: "Product Review",
    time: "New today",
    desc: "Make a simple review video",
    tag: "High pay",
    isSkeleton: false,
  },
  {
    id: 3,
    icon: (
      <div className="grid h-full w-full place-items-center rounded-[10px] bg-[#ffb076]">
        <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.5 19c-2.5 0-4.5-2-4.5-4.5s2-4.5 4.5-4.5 4.5 2 4.5 4.5-2 4.5-4.5 4.5zM6.5 19c-2.5 0-4.5-2-4.5-4.5S4 10 6.5 10c2.5 0 4.5 2 4.5 4.5S9 19 6.5 19zM12 11c-2.5 0-4.5-2-4.5-4.5S9.5 2 12 2s4.5 2 4.5 4.5-2 4.5-4.5 4.5z"/></svg>
      </div>
    ),
    title: "Post and Earn",
    time: "Live now",
    desc: "Post the link and get paid",
    tag: "Weekly pay",
    isSkeleton: false,
  }
];

export function HowItWorks() {
  const [activeIndex, setActiveIndex] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % taskCards.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="how" className="bg-cream py-24 md:py-32 overflow-hidden">
      <div className="container-page">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="mx-auto flex max-w-2xl flex-col items-center text-center"
        >
          <span className="inline-flex items-center rounded-full bg-[#41abff] px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white shadow-sm">
            HOW IT WORKS
          </span>
          <ClipReveal
            as="h2"
            inView
            text={"Create. Post. Get paid."}
            className="mt-6 text-[clamp(2.25rem,5vw,3.75rem)] font-extrabold leading-[1] tracking-tighter text-[#0e0a1f]"
            style={{ fontFamily: "var(--font-display)" }}
          />
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Card 1 — Pick tasks */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            custom={0}
            className="group relative flex min-h-[420px] flex-col items-center gap-7 overflow-hidden rounded-[32px] bg-[#fff5f6] p-10 px-8 shadow-sm"
          >
            <h3
              className="text-center text-[28px] font-bold leading-[1.2] text-[#0e0a1f] z-10"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Step 1: Pick a task
            </h3>
            <p className="text-[15px] text-center text-[#5b5b62] z-10 -mt-5 max-w-[280px]">
              Choose from content ideas with clear rules and payout rates.
            </p>

            <div className="relative mt-2 flex w-full flex-col items-center justify-center h-[260px] z-10">
              
              {taskCards.map((card, i) => {
                // Calculate position relative to active index
                let offset = i - activeIndex;
                if (offset === -2) offset = 1;
                if (offset === 2) offset = -1;

                const isActive = offset === 0;
                const isTop = offset === -1;
                const isBottom = offset === 1;

                // Animate properties
                const yPos = isActive ? 0 : isTop ? -80 : 80;
                const scale = isActive ? 1 : 0.85;
                const opacity = isActive ? 1 : 0.6;
                const zIndex = isActive ? 20 : 10;

                return (
                  <motion.div
                    key={card.id}
                    animate={{ y: yPos, scale, opacity, zIndex }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className={`absolute flex w-[95%] max-w-[350px] flex-row items-center gap-4 rounded-2xl p-5 shadow-sm bg-white ${isActive ? 'border border-[#7B3FE4] shadow-xl' : 'backdrop-blur-md border border-white/40 bg-white/60'}`}
                  >
                    <div className={`shrink-0 ${isActive ? 'h-14 w-14' : 'h-11 w-11'}`}>
                      {card.icon}
                    </div>

                    {!card.isSkeleton ? (
                      <div className="flex flex-col justify-center flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <p className={`font-bold text-[#0e0a1f] truncate ${isActive ? 'text-[15px]' : 'text-[13px]'}`}>
                            {card.title}
                          </p>
                          <div className={`flex items-center gap-1 text-[#888] transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-0'}`}>
                            <Clock className="w-3 h-3" />
                            <span className="text-[9px] font-medium whitespace-nowrap">{card.time}</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <p className={`text-[#666] truncate pr-2 ${isActive ? 'text-[12px]' : 'text-[10px]'}`}>
                            {card.desc}
                          </p>
                          <span className={`rounded-full bg-[#dff7e3] px-2.5 py-1 text-[10px] font-bold text-[#1f9a4d] whitespace-nowrap transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-0'}`}>
                            {card.tag}
                          </span>
                        </div>

                        {/* Cursor popping in only on active */}
                        {isActive && (
                          <motion.div
                            initial={{ scale: 0, opacity: 0, x: 20, y: 20 }}
                            animate={{ scale: 1, opacity: 1, x: 0, y: 0 }}
                            transition={{ delay: 0.2, type: "spring", bounce: 0.5 }}
                            className="absolute -bottom-4 -right-1"
                          >
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M5.5 3.5L18.5 10.5L12 13L9 19.5L5.5 3.5Z" fill="#7B3FE4" stroke="white" strokeWidth="2" strokeLinejoin="round"/>
                            </svg>
                          </motion.div>
                        )}
                      </div>
                    ) : (
                      <div className="flex flex-col gap-2 w-full">
                        <div className="h-2.5 w-3/4 rounded-full bg-black/5" />
                        <div className="h-2.5 w-1/2 rounded-full bg-black/5" />
                      </div>
                    )}
                  </motion.div>
                );
              })}

            </div>
          </motion.div>

          {/* Card 2 — Create content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            custom={1}
            className="group relative flex min-h-[420px] flex-col items-center gap-7 overflow-hidden rounded-[32px] bg-[#f6fde5]/80 p-10 shadow-sm"
          >
            <h3
              className="text-center text-[28px] font-bold leading-[1.2] text-[#0e0a1f] z-10"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Step 2: Post on your account
            </h3>
            <p className="text-[15px] text-center text-[#5b5b62] z-10 -mt-5 max-w-[280px]">
              Create and publish content in your own style.
            </p>

            <div className="relative mt-2 flex w-full flex-col items-center justify-center h-[260px] z-10">
              
               {/* Background stacked cards */}
               <motion.div 
                 initial={{ rotate: 0, scale: 0.8 }}
                 whileInView={{ rotate: 12, scale: 1 }}
                 transition={{ duration: 0.6 }}
                 className="absolute top-12 right-[15%] h-[160px] w-[210px] rounded-2xl bg-[#c579ff] shadow-sm ring-1 ring-black/5" 
               />
               <motion.div 
                 initial={{ rotate: 0, scale: 0.8 }}
                 whileInView={{ rotate: -8, scale: 1 }}
                 transition={{ duration: 0.6, delay: 0.1 }}
                 className="absolute top-10 left-[15%] h-[170px] w-[220px] rounded-2xl bg-[#ffdf6b] shadow-md ring-1 ring-black/5" 
               />

               {/* Foreground polaroid */}
               <motion.div 
                 initial={{ y: 30, opacity: 0 }}
                 whileInView={{ y: 0, opacity: 1, rotate: -2 }}
                 transition={{ duration: 0.5, delay: 0.2 }}
                 className="relative z-20 p-2 pb-5 bg-white rounded-xl shadow-xl w-[240px]"
               >
                 <div className="relative h-[130px] w-full overflow-hidden rounded-lg">
                   <img
                     src="https://images.unsplash.com/photo-1526510747491-58f928ec870f?w=600&q=80&auto=format&fit=crop"
                     alt="Creators"
                     className="h-full w-full object-cover"
                   />
                 </div>
                 {/* Instagram icon badge */}
                 <div className="absolute -top-3 -right-3 grid h-10 w-10 place-items-center rounded-[10px] shadow-lg bg-gradient-to-br from-[#fcb045] via-[#fd1d1d] to-[#833ab4]">
                    <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                      <rect width="16" height="16" x="4" y="4" rx="4" ry="4" />
                      <circle cx="12" cy="12" r="3" />
                      <line x1="16.5" x2="16.5" y1="7.5" y2="7.5" />
                    </svg>
                 </div>
                 
                 {/* Decorative polaroid lines */}
                 <div className="mt-3 flex flex-col gap-1.5 px-1">
                   <div className="h-2.5 w-3/4 rounded-full bg-[#f0f0f0]" />
                   <div className="h-2.5 w-1/2 rounded-full bg-[#f0f0f0]" />
                 </div>
               </motion.div>
            </div>
          </motion.div>

          {/* Card 3 — Earn per like */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            custom={2}
            className="group relative flex min-h-[420px] flex-col items-center gap-7 overflow-hidden rounded-[32px] bg-[#f4f2ff] px-8 pt-10 shadow-sm"
          >
            <h3
              className="text-center px-8 text-[28px] font-bold leading-[1.2] text-[#0e0a1f] z-10"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Step 3: Get paid
            </h3>
            <p className="text-[15px] text-center text-[#5b5b62] z-10 -mt-5 max-w-[280px]">
              Get paid based on likes and engagement.
            </p>

            <div className="relative flex h-[260px] w-full items-end">
              
              {/* Background grid lines */}
              <div className="absolute inset-0 top-10 flex flex-col justify-between pb-8">
                 {[1,2,3,4,5].map((i) => (
                   <div key={i} className="w-full h-px bg-black/[0.04] z-0" />
                 ))}
              </div>

              {/* Chart SVG */}
              <div className="relative w-full h-[180px] z-10">
                <svg viewBox="0 0 400 180" className="absolute bottom-0 w-full h-full" preserveAspectRatio="none">
                  <path 
                    d="M-20 120 C 40 160, 60 80, 130 95 C 180 105, 190 145, 230 110 S 280 80, 360 85 S 380 70, 420 70"
                    fill="none"
                    stroke="#7B3FE4"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path 
                    d="M-20 120 C 40 160, 60 80, 130 95 C 180 105, 190 145, 230 110 S 280 80, 360 85 S 380 70, 420 70 L 420 180 L -20 180 Z"
                    fill="url(#chart-grad)"
                  />
                  <defs>
                    <linearGradient id="chart-grad" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#7B3FE4" stopOpacity="0.12" />
                      <stop offset="100%" stopColor="#7B3FE4" stopOpacity="0.01" />
                    </linearGradient>
                  </defs>
                </svg>
                
                {/* Active point on chart */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 }}
                  className="absolute left-[62%] top-[108px] -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center"
                >
                   {/* Tooltip */}
                   <div className="absolute bottom-6 bg-white rounded-xl shadow-sm px-4 py-2 border border-black/5 flex flex-col items-center z-20" style={{ boxShadow: '0 8px 30px rgba(0,0,0,0.06)' }}>
                     <p className="text-[10px] text-[#666] font-medium whitespace-nowrap">Your likes grew!</p>
                     <p className="text-[18px] font-bold text-[#0e0a1f] whitespace-nowrap mt-0.5 tracking-tight">+ $430</p>
                   </div>
                   
                   {/* Vertical Line */}
                   <div className="absolute top-[8px] w-px bg-gradient-to-b from-[#7B3FE4] to-[#7B3FE4]/10 h-[100px] left-1/2 -translate-x-1/2 -z-10" />

                   {/* Dot */}
                   <div className="w-[14px] h-[14px] rounded-full bg-[#7B3FE4] border-[3px] border-[#f4f2ff] z-10 relative" />
                </motion.div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
