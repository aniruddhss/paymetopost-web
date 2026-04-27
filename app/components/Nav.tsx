"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Logo } from "./Logo";

const links = [
  { label: "Home", href: "#home", active: true },
  { label: "Briefs", href: "#features", caret: true },
  { label: "Creators", href: "#solutions" },
  { label: "Analytics", href: "#analytics" },
  { label: "Pricing", href: "#pricing" },
];

export function Nav() {
  const [active, setActive] = useState("Home");

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="container-page pt-5">
        <nav className="flex items-center justify-between rounded-full bg-paper/70 px-5 py-2 backdrop-blur-md ring-1 ring-[var(--color-line)] shadow-[0_8px_30px_-12px_rgba(20,12,8,0.12)]">
          <Logo />

          <ul className="hidden items-center gap-1 md:flex">
            {links.map((l) => {
              const isActive = active === l.label;
              return (
                <li key={l.label}>
                  <button
                    onClick={() => setActive(l.label)}
                    className={`relative flex items-center gap-1 rounded-full px-4 py-2 text-sm transition ${
                      isActive
                        ? "text-ink"
                        : "text-[var(--color-ink-mute)] hover:text-ink"
                    }`}
                  >
                    {isActive && (
                      <span className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#ffb7c8] via-[#ff8fb1] to-[#ff7a9c] shadow-[0_8px_20px_-6px_rgba(255,122,156,0.55)]" />
                    )}
                    {l.label}
                    {l.caret && <ChevronDown className="h-3.5 w-3.5 opacity-70" />}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a href="#login" className="btn-ghost px-5 text-sm">
              Login
            </a>
            <a href="#signup" className="btn-dark px-5 text-sm">
              Sign Up
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
