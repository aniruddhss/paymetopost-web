"use client";

import { motion } from "framer-motion";
import { Bell, Search, Info, Settings, HelpCircle, LogOut, ChevronDown, ListFilter, MessageCircle, Music, Clock } from "lucide-react";
import { useState } from "react";

const InstagramIcon = ({ className, style }: any) => (
  <svg className={className} style={style} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);

const TwitterIcon = ({ className, style }: any) => (
  <svg className={className} style={style} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
);

const tasks = [
  {
    id: 1,
    platform: "Instagram",
    color: "#E1306C",
    title: "Cat Video Challenge",
    time: "2 days",
    desc: "Create engaging cat content that showcases funny or cute moments",
    payRate: "$0.05 per like",
    estEarnings: "$50 - $500",
    recommended: true,
  },
  {
    id: 2,
    platform: "Tiktok",
    color: "#000000",
    title: "Cat Video Challenge",
    time: "2 days",
    desc: "Create engaging cat content that showcases funny or cute moments",
    payRate: "$0.05 per like",
    estEarnings: "$50 - $500",
  },
  {
    id: 3,
    platform: "Twitter",
    color: "#1DA1F2",
    title: "Cat Video Challenge",
    time: "2 days",
    desc: "Create engaging cat content that showcases funny or cute moments",
    payRate: "$0.05 per like",
    estEarnings: "$50 - $500",
  },
  {
    id: 4,
    platform: "Comments",
    color: "#FF8C00",
    title: "Cat Video Challenge",
    time: "2 days",
    desc: "Create engaging cat content that showcases funny or cute moments",
    payRate: "$0.05 per like",
    estEarnings: "$50 - $500",
  },
  {
    id: 5,
    platform: "SoundCloud",
    color: "#FF5500",
    title: "Cat Video Challenge",
    time: "2 days",
    desc: "Create engaging cat content that showcases funny or cute moments",
    payRate: "$0.05 per like",
    estEarnings: "$50 - $500",
  },
  {
    id: 6,
    platform: "Instagram",
    color: "#E1306C",
    title: "Cat Video Challenge",
    time: "2 days",
    desc: "Create engaging cat content that showcases funny or cute moments",
    payRate: "$0.05 per like",
    estEarnings: "$50 - $500",
  },
];

export function DashboardMock() {
  const [showFilters, setShowFilters] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto mt-16 max-w-[1100px] overflow-hidden rounded-[24px] bg-[#F6F7FB] shadow-[0_20px_80px_-20px_rgba(20,12,40,0.15)] ring-1 ring-gray-200 relative"
    >
        {/* Top Header */}
        <div className="bg-[#111224] px-6 py-4 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="text-[17px] font-bold">Dashboard</span>
            <span className="rounded-full bg-[#202138] px-3 py-1.5 text-[12px] font-medium text-white/80">
              👋 Welcome Back Adrian
            </span>
          </div>

          <div className="flex items-center gap-4 text-[13px] text-white/70">
            <span>Mon, Oct 23, 2024</span>
            <button className="grid h-9 w-9 place-items-center rounded-full bg-[#1b1c31] hover:bg-[#252640] transition">
              <Bell className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-2 rounded-full bg-[#1b1c31] px-2 py-1.5 hover:bg-[#252640] transition cursor-pointer">
              <img
                src="https://i.pravatar.cc/100?img=5"
                alt="Profile"
                className="h-6 w-6 rounded-full"
              />
              <span className="pl-1 pr-2 font-medium">Maria Wilson</span>
              <ChevronDown className="h-3 w-3" />
            </div>
          </div>
        </div>

        {/* Header Tabs */}
        <div className="mt-6 flex items-center gap-6 text-[14px] font-medium text-white/60">
          <button className="flex flex-col gap-3 text-white">
            <span>Available Tasks</span>
            <span className="h-[2px] w-full rounded-t-sm bg-[#7056fe]" />
          </button>
          <button className="flex flex-col gap-3 hover:text-white transition">
            <span>My Active Tasks</span>
            <span className="h-[2px] w-full rounded-t-sm bg-transparent" />
          </button>
        </div>
      </div>

      {/* Filter Row */}
      <div className="flex items-center justify-between bg-[#1f2038] px-6 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <button className="inline-flex items-center gap-1.5 rounded-full bg-[#7056fe] px-4 py-1.5 text-[13px] font-medium text-white transition hover:bg-[#6049e6]">
            <ListFilter className="h-3.5 w-3.5" /> All
          </button>
          <button className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-transparent px-4 py-1.5 text-[13px] font-medium text-white/70 transition hover:bg-white/5">
            <InstagramIcon className="h-3.5 w-3.5" /> Instagram
          </button>
          <button className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-transparent px-4 py-1.5 text-[13px] font-medium text-white/70 transition hover:bg-white/5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg> Tiktok
          </button>
          <button className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-transparent px-4 py-1.5 text-[13px] font-medium text-white/70 transition hover:bg-white/5">
            <TwitterIcon className="h-3.5 w-3.5" /> Twitter
          </button>
          <button className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-transparent px-4 py-1.5 text-[13px] font-medium text-white/70 transition hover:bg-white/5">
            <MessageCircle className="h-3.5 w-3.5" /> Comments
          </button>
          <button className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-transparent px-4 py-1.5 text-[13px] font-medium text-white/70 transition hover:bg-white/5">
            <Music className="h-3.5 w-3.5" /> SoundCloud
          </button>
        </div>

        <div className="relative">
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-transparent px-4 py-1.5 text-[13px] font-medium text-white/70 transition hover:bg-white/5"
          >
            <ListFilter className="h-3.5 w-3.5" /> Filters <ChevronDown className="h-3 w-3" />
          </button>

          {/* Filtering Dropdown Box */}
          {showFilters && (
            <motion.div 
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute right-0 top-[calc(100%+8px)] z-20 w-[280px] rounded-[16px] bg-white p-5 shadow-2xl ring-1 ring-black/5"
            >
              <div className="flex items-center justify-between">
                <span className="text-[14px] font-bold text-black">Filters</span>
                <span className="cursor-pointer text-[12px] text-gray-500 underline">Clear Filters</span>
              </div>
              
              <div className="mt-4">
                <span className="text-[12px] font-semibold text-gray-700">Est. Earnings</span>
                <div className="mt-2 h-1.5 w-full rounded-full bg-gray-200">
                  <div className="ml-[10%] h-full w-[60%] rounded-full bg-[#7056fe] relative">
                    <div className="absolute -left-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border-[3px] border-white bg-[#7056fe] shadow" />
                    <div className="absolute -right-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border-[3px] border-white bg-[#7056fe] shadow" />
                  </div>
                </div>
                <div className="mt-2 flex justify-between text-[12px] text-gray-500">
                  <span>$50</span>
                  <span>$500</span>
                </div>
              </div>

              <div className="mt-4">
                <span className="text-[12px] font-semibold text-gray-700">Task Type</span>
                <div className="mt-2 flex flex-wrap gap-2">
                  <span className="rounded-full border border-[#7056fe] bg-[#7056fe]/10 px-3 py-1 text-[11px] font-medium text-[#7056fe]">Video</span>
                  <span className="rounded-full border border-gray-200 px-3 py-1 text-[11px] text-gray-600">Repost</span>
                  <span className="rounded-full border border-gray-200 px-3 py-1 text-[11px] text-gray-600">Comment</span>
                  <span className="rounded-full border border-gray-200 px-3 py-1 text-[11px] text-gray-600">Image</span>
                  <span className="rounded-full border border-gray-200 px-3 py-1 text-[11px] text-gray-600">Story</span>
                  <span className="rounded-full border border-gray-200 px-3 py-1 text-[11px] text-gray-600">Show All</span>
                </div>
              </div>

              <div className="mt-4">
                <span className="text-[12px] font-semibold text-gray-700">Duration</span>
                <div className="mt-2 flex flex-wrap gap-2">
                  <span className="rounded-full border border-[#7056fe] bg-[#7056fe]/10 px-3 py-1 text-[11px] font-medium text-[#7056fe]">&lt; 24 hours</span>
                  <span className="rounded-full border border-gray-200 px-3 py-1 text-[11px] text-gray-600">1-2 days</span>
                  <span className="rounded-full border border-gray-200 px-3 py-1 text-[11px] text-gray-600">3-5 days</span>
                  <span className="rounded-full border border-gray-200 px-3 py-1 text-[11px] text-gray-600">7+ days</span>
                  <span className="rounded-full border border-gray-200 px-3 py-1 text-[11px] text-gray-600">Show All</span>
                </div>
              </div>

              <button className="mt-5 w-full rounded-full bg-[#7056fe] py-2.5 text-[13px] font-semibold text-white transition hover:bg-[#6049e6]">
                Apply Filters
              </button>
            </motion.div>
          )}
        </div>
      </div>

      {/* Tasks Grid */}
      <div className="grid grid-cols-1 gap-4 p-6 sm:grid-cols-2">
        {tasks.map((t, i) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="group relative flex flex-col justify-between overflow-hidden rounded-[20px] bg-white p-5 shadow-sm ring-1 ring-gray-100 transition-all hover:shadow-md hover:ring-[#7056fe]/30"
          >
            {t.recommended && (
              <span className="absolute right-5 top-5 rounded-md bg-[#ffb37b] px-2 py-0.5 text-[10px] font-bold text-[#8a4200]">
                Recommended for you
              </span>
            )}
            
            <div className="flex items-start gap-4">
              <div 
                className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-xl"
                style={{ backgroundColor: t.platform === "Tiktok" || t.platform === "Twitter" ? "#000" : (t.color + "15") }}
              >
                {t.platform === "Instagram" && <InstagramIcon className="h-6 w-6" style={{ color: t.color }} />}
                {t.platform === "Tiktok" && <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>}
                {t.platform === "Twitter" && <TwitterIcon className="h-5 w-5 text-white fill-white" />}
                {t.platform === "Comments" && <MessageCircle className="h-6 w-6" style={{ color: t.color }} />}
                {t.platform === "SoundCloud" && <Music className="h-6 w-6" style={{ color: t.color }} />}
              </div>
              
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-[15px] font-bold text-gray-900">{t.title}</h3>
                  {!t.recommended && (
                    <span className="flex items-center gap-1 rounded-full border border-gray-200 px-2 py-0.5 text-[10px] font-medium text-gray-500">
                      <Clock className="h-3 w-3" /> {t.time}
                    </span>
                  )}
                  {t.recommended && (
                    <span className="mt-1 flex items-center gap-1 text-[11px] font-medium text-gray-500">
                      <Clock className="h-3 w-3" /> {t.time}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-[13px] text-gray-500">
                  {t.desc}
                </p>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
              <div className="flex items-center gap-6">
                <div>
                  <p className="text-[10px] text-gray-400">Pay Rate</p>
                  <p className="text-[13px] font-bold text-gray-900">{t.payRate}</p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400">Est. Earnings</p>
                  <p className="text-[13px] font-bold text-gray-900">{t.estEarnings}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button className="rounded-full bg-[#7056fe]/10 px-5 py-2 text-[13px] font-bold text-[#7056fe] transition hover:bg-[#7056fe] hover:text-white">
                  Accept Task
                </button>
                <button className="grid h-9 w-9 place-items-center rounded-full border border-gray-200 text-gray-400 transition hover:bg-gray-50">
                  <ChevronDown className="h-4 w-4 -rotate-90" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
