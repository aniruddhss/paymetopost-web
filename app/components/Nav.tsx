"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import { Logo } from "./Logo";

const links = [
  { label: "Home", href: "#home", active: true },
  { label: "How it works", href: "#howitworks", caret: true },
  { label: "Experiences", href: "#experiences" },
  { label: "Analytics", href: "#analytics" },
  { label: "Pricing", href: "#pricing" },
];

export function Nav() {
  const [active, setActive] = useState("Home");

  return (
    <motion.header 
      initial={{ y: "-100%" }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      className="absolute top-0 z-50 w-full pt-4 md:pt-6"
    >
      <div className="mx-auto flex flex-wrap md:flex-nowrap gap-4 max-w-[1240px] items-center justify-between px-4 sm:px-6">
        <div className="flex items-center rounded-[100px] bg-white/80 py-1.5 px-4 sm:px-5 shadow-sm backdrop-blur-xl ring-1 ring-black/5">
          <Logo />
        </div>

        <ul className="hidden items-center p-1 rounded-[100px] bg-white/80 shadow-sm backdrop-blur-xl ring-1 ring-black/5 lg:flex">
          {links.map((l) => {
            const isActive = active === l.label;
            return (
              <li key={l.label}>
                <button
                  onClick={() => setActive(l.label)}
                  className={`relative flex items-center gap-1.5 rounded-[100px] px-5 py-2.5 text-[14px] font-medium transition ${
                    isActive
                      ? "text-white"
                      : "text-[#555] hover:text-ink"
                  }`}
                >
                  {isActive && (
                    <span className="absolute inset-0 -z-10 rounded-[100px] bg-gradient-to-r from-[#ff8fb1] to-[#ff7a9c] shadow-[0_4px_16px_-6px_rgba(255,143,177,0.8)]" />
                  )}
                  {l.label}
                  {l.caret && <ChevronDown className="h-[14px] w-[14px] opacity-70" />}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-1 rounded-[100px] bg-white/80 p-1.5 shadow-sm backdrop-blur-xl ring-1 ring-black/5">
          <a href="#login" className="px-4 py-2 sm:px-5 text-[14px] font-medium text-[#444] transition hover:text-ink">
            Login
          </a>
          <a href="#signup" className="flex flex-shrink-0 items-center rounded-[100px] bg-[#111] px-4 py-2 sm:px-6 text-[14px] font-medium text-white shadow-[#111/20] shadow-md transition hover:scale-[1.02] hover:bg-[#222]">
            Sign Up
          </a>
        </div>
      </div>
    </motion.header>
  );
}
