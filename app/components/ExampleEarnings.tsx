"use client";

import { motion } from "framer-motion";
import { ClipReveal } from "./AnimatedText";
import { PlaySquare, Video, LayoutList, ChevronRight, Heart, DollarSign } from "lucide-react";

const examples = [
  {
    title: "Pet video",
    likes: "12,000",
    earned: "$600",
    videoSrc: "https://assets.mixkit.co/videos/preview/mixkit-cat-looking-up-and-playing-with-a-toy-106-large.mp4",
    icon: <PlaySquare className="w-4 h-4" />,
    color: "from-[#fd8451] to-[#ff5252]",
    delay: 0.1,
  },
  {
    title: "Reaction video",
    likes: "8,500",
    earned: "$425",
    videoSrc: "https://assets.mixkit.co/videos/preview/mixkit-girl-in-neon-sign-1232-large.mp4",
    icon: <Video className="w-4 h-4" />,
    color: "from-[#41abff] to-[#3a7bd5]",
    delay: 0.2,
  },
  {
    title: "3 posts",
    likes: "18,000+",
    earned: "$900+",
    videoSrc: "https://assets.mixkit.co/videos/preview/mixkit-woman-walking-in-the-city-with-a-skate-41662-large.mp4",
    icon: <LayoutList className="w-4 h-4" />,
    color: "from-[#c579ff] to-[#7B3FE4]",
    delay: 0.3,
  },
];

export function ExampleEarnings() {
  return (
    <section className="bg-cream py-32 relative">
      <div className="container-page relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="mx-auto flex max-w-2xl flex-col items-center text-center mb-20"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-[#1f9a4d]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#1f9a4d]">
            Earnings
          </span>
          <ClipReveal
            as="h2"
            inView
            text={"What creators are earning"}
            className="mt-6 text-[clamp(2.5rem,5vw,4rem)] font-extrabold leading-[1.1] tracking-tight text-[#0e0a1f]"
            style={{ fontFamily: "var(--font-display)" }}
          />
        </motion.div>

        {/* Social Proof Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col items-center gap-4 mb-16 text-center"
        >
          <div className="text-[14px] font-semibold text-[#0e0a1f] tracking-wide">
            Made by Creators. Loved by Millions.
          </div>
          <div className="flex items-center justify-center gap-6 flex-wrap">
            <div className="text-[13px] font-bold text-[#7B3FE4]">+$12,580</div>
            <div className="w-1 h-1 rounded-full bg-[#0e0a1f]/30" />
            <div className="text-[13px] font-bold text-[#7B3FE4]">+$8,340</div>
            <div className="w-1 h-1 rounded-full bg-[#0e0a1f]/30" />
            <div className="text-[13px] font-bold text-[#7B3FE4]">+$15,240</div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">


          {examples.map((ex, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: ex.delay, type: "spring", bounce: 0.3 }}
              whileHover={{ y: -8, scale: 1.01 }}
              className="group relative flex flex-col rounded-[32px] shadow-[0_20px_40px_-20px_rgba(20,12,8,0.08)] bg-black overflow-hidden cursor-pointer h-[500px]"
            >
              {/* Background Video */}
              <video 
                src={ex.videoSrc}
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/30 pointer-events-none" />

              {/* Content Container */}
              <div className="relative z-10 p-6 pb-8 flex-1 flex flex-col justify-between">
                
                {/* Top: Category Pill */}
                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 rounded-full bg-black/40 backdrop-blur-md px-3 py-1.5 border border-white/10 text-white">
                    <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${ex.color} flex items-center justify-center p-1`}>
                      {ex.icon}
                    </div>
                    <span className="text-[12px] font-semibold tracking-wide">{ex.title}</span>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-white/70 group-hover:bg-white group-hover:text-black transition-colors">
                    <ChevronRight className="w-4 h-4 ml-0.5" />
                  </div>
                </div>

                {/* Bottom: Info Overlay */}
                <div className="mt-auto space-y-4">
                  {/* Likes */}
                  <div className="flex items-center gap-2 text-white/90">
                    <Heart className="w-5 h-5 text-red-500 fill-red-500" />
                    <span className="text-[16px] font-semibold">{ex.likes} likes</span>
                  </div>
                  
                  {/* Payout Banner */}
                  <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/10 backdrop-blur-md p-4">
                     <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
                     <div className="relative z-10 flex flex-col gap-1">
                        <span className="text-[12px] font-medium text-white/70 uppercase tracking-wider">Earned</span>
                        <div className="flex items-center gap-2">
                           <span className="text-[36px] font-black text-white leading-none tracking-tight">
                             {ex.earned}
                           </span>
                        </div>
                     </div>
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
