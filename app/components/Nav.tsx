"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import { Logo } from "./Logo";

const links = [
  { label: "Home", href: "#home" },
  { label: "How It Works", href: "#how" },
  { label: "About Us", href: "#about" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact Us", href: "#contact" },
];

export function Nav() {
  const [active, setActive] = useState("Home");
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: "-100%" }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
      className="absolute top-0 z-50 w-full pt-4 md:pt-5 px-4 md:px-6"
    >
      <div className="mx-auto flex max-w-[1080px] items-center justify-between gap-4 rounded-full bg-white px-3 py-1.5 sm:px-4 sm:py-2 shadow-sm border border-black/5">
        <a href="#home" className="flex items-center">
          <Logo />
        </a>

        <ul className="hidden items-center gap-6 lg:flex flex-1 justify-center ml-4">
          {links.map((l) => {
            const isActive = active === l.label;
            return (
              <li key={l.label}>
                <a
                  href={l.href}
                  onClick={() => setActive(l.label)}
                  className={`relative text-[14px] font-semibold transition ${
                    isActive
                      ? "text-[#7056fe]"
                      : "text-[#8a8a92] hover:text-[#7056fe]"
                  }`}
                >
                  {l.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="/login"
            className="hidden sm:inline-flex items-center rounded-full px-4 py-2.5 text-[14px] font-semibold text-[#0e0a1f] transition hover:text-[#7056fe]"
          >
            Sign in
          </a>
          <a
            href="/signup"
            className="hidden sm:inline-flex items-center rounded-full bg-[#7056fe] px-5 py-2.5 text-[14px] font-semibold text-white shadow-[0_8px_22px_-10px_rgba(112,86,254,0.6)] transition hover:bg-[#5e44f0]"
          >
            Get started
          </a>
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full border border-[#1a1a1c]/15 bg-white/60 backdrop-blur-md lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden mx-5 mt-3 rounded-2xl bg-white/90 backdrop-blur-md p-3 shadow-xl ring-1 ring-black/5">
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  onClick={() => {
                    setActive(l.label);
                    setOpen(false);
                  }}
                  className="block rounded-xl px-4 py-3 text-[14px] font-medium text-[#1a1a1c] hover:bg-[#f5f1ff]"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="mt-1 grid grid-cols-2 gap-2">
              <a
                href="/login"
                onClick={() => setOpen(false)}
                className="inline-flex w-full items-center justify-center rounded-full border border-[#1a1a1c]/15 px-4 py-2.5 text-[14px] font-semibold text-[#0e0a1f]"
              >
                Sign in
              </a>
              <a
                href="/signup"
                onClick={() => setOpen(false)}
                className="inline-flex w-full items-center justify-center rounded-full bg-[#7056fe] px-4 py-2.5 text-[14px] font-semibold text-white"
              >
                Get started
              </a>
            </li>
          </ul>
        </div>
      )}
    </motion.header>
  );
}
