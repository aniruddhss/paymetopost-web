"use client";

import { Search, Bell, Plus, ChevronDown } from "lucide-react";

export function DashTopbar() {
  return (
    <header className="sticky top-0 z-40 flex items-center gap-3 border-b border-black/[0.06] bg-[#fbf9f7]/85 px-6 py-4 backdrop-blur-xl md:px-10">
      {/* Beta marquee strip — small */}
      <div className="hidden items-center gap-2 rounded-full border border-[#ff7a2a]/20 bg-[#ff7a2a]/[0.06] px-3 py-1.5 md:inline-flex">
        <span className="grid h-5 w-5 place-items-center rounded-full bg-[#ff7a2a] text-[10px] font-black text-white">
          β
        </span>
        <span className="text-[12px] font-semibold text-[#0e0a1f]">
          You&apos;re running Paymetopost Beta v0.4
        </span>
        <span className="text-[12px] text-[#5b5b62]">
          · Paid test briefs available
        </span>
      </div>

      {/* Search */}
      <div className="relative ml-auto w-full max-w-[360px]">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8a8a92]" />
        <input
          type="text"
          placeholder="Search briefs, hashtags, creators…"
          className="h-10 w-full rounded-full border border-black/[0.06] bg-white pl-11 pr-4 text-[13px] outline-none transition focus:border-[#7B3FE4]/30 focus:ring-2 focus:ring-[#7B3FE4]/10"
        />
        <kbd className="absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-md border border-black/10 bg-[#fbf9f7] px-1.5 py-0.5 text-[10px] font-medium text-[#8a8a92] sm:inline-block">
          ⌘ K
        </kbd>
      </div>

      {/* Action buttons */}
      <button className="hidden items-center gap-1.5 rounded-full bg-[#0e0a1f] px-4 py-2 text-[12.5px] font-semibold text-white transition hover:bg-[#2c1d57] sm:inline-flex">
        <Plus className="h-3.5 w-3.5" />
        New submission
      </button>

      <button
        aria-label="Notifications"
        className="relative grid h-10 w-10 place-items-center rounded-full border border-black/[0.06] bg-white transition hover:bg-black/[0.03]"
      >
        <Bell className="h-4 w-4 text-[#3a3a40]" />
        <span className="absolute right-2 top-2 grid h-4 w-4 place-items-center rounded-full bg-[#ff4f7d] text-[9px] font-bold text-white">
          3
        </span>
      </button>

      {/* Profile chip */}
      <button className="flex items-center gap-2 rounded-full border border-black/[0.06] bg-white py-1 pl-1 pr-3 transition hover:bg-black/[0.03]">
        <span className="grid h-8 w-8 place-items-center overflow-hidden rounded-full bg-gradient-to-br from-[#ff7a2a] to-[#ff4f7d] text-[12px] font-bold text-white">
          LC
        </span>
        <span className="hidden flex-col items-start leading-tight md:flex">
          <span className="text-[12.5px] font-semibold text-[#0e0a1f]">
            Lassy Chester
          </span>
          <span className="text-[10.5px] text-[#8a8a92]">Creator · Tier 2</span>
        </span>
        <ChevronDown className="h-3.5 w-3.5 text-[#8a8a92]" />
      </button>
    </header>
  );
}
