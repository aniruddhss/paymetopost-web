"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Logo } from "./Logo";

export function CtaFooter() {
  return (
    <section id="pricing" className="bg-cream pb-12 pt-10">
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[36px] p-10 md:p-16 bg-hero-bloom noise"
        >
          <div className="pointer-events-none absolute -right-20 -top-20 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(255,93,139,0.6),transparent_60%)] blur-2xl" />
          <div className="relative mx-auto flex max-w-2xl flex-col items-center text-center">
            <span className="chip">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-peach-500)]" />
              Beta Open · Test Briefs Still Pay
            </span>
            <h2 className="text-display mt-5 text-[clamp(2.25rem,5vw,3.75rem)] text-ink">
              Ready to <span className="text-italic-serif">get paid</span> for what you
              were posting anyway?
            </h2>
            <p className="mt-4 max-w-lg text-[var(--color-ink-mute)]">
              Pick a brief, post the content, and watch your balance update with every
              verified like. No contracts, no upfront fees.
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-9 flex w-full max-w-[440px] items-center gap-1 rounded-full bg-ink p-1.5 shadow-[0_24px_50px_-20px_rgba(20,12,8,0.55)]"
            >
              <input
                type="email"
                required
                placeholder="Enter your email"
                className="min-w-0 flex-1 bg-transparent px-5 py-2.5 text-sm text-white placeholder:text-white/50 focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-br from-[#ffb7c8] via-[#ff8fb1] to-[#ff5d8b] px-5 py-2.5 text-sm font-semibold text-[#2a0f1a] shadow-[0_10px_24px_-8px_rgba(255,93,139,0.7)] transition hover:scale-[1.02]"
              >
                Join Free Beta
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </motion.div>

        {/* footer */}
        <footer className="mt-14 grid grid-cols-2 gap-10 border-t border-[var(--color-line)] pt-10 text-sm md:grid-cols-5">
          <div className="col-span-2 max-w-xs">
            <Logo />
            <p className="mt-3 text-[13px] text-[var(--color-ink-mute)]">
              © {new Date().getFullYear()} Paymetopost. All rights reserved.
            </p>
          </div>
          {[
            { h: "Product", l: ["Briefs", "Creators", "Analytics", "Payouts"] },
            { h: "Company", l: ["About", "Careers", "Press", "Contact"] },
            { h: "Legal", l: ["Terms", "Privacy", "Beta Notice", "Trust"] },
          ].map((c) => (
            <div key={c.h}>
              <p className="text-display text-[13px] uppercase tracking-[0.16em] text-[var(--color-ink-faint)]">
                {c.h}
              </p>
              <ul className="mt-3 space-y-2 text-[var(--color-ink-mute)]">
                {c.l.map((i) => (
                  <li key={i}>
                    <a href="#" className="transition hover:text-ink">
                      {i}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </footer>
      </div>

      <div className="flex w-full items-center justify-center pt-8 pb-4 overflow-hidden pointer-events-none select-none max-w-full">
        <div className="flex items-center gap-[2vw] text-black/[0.04] w-full max-w-full justify-center whitespace-nowrap">
          <svg viewBox="0 0 20 20" fill="currentColor" className="h-[clamp(5rem,10vw,11rem)] w-[clamp(5rem,10vw,11rem)]" aria-hidden="true">
            <path fillRule="evenodd" clipRule="evenodd" d="M0 7.5V15.5H2.77778C3.06959 15.5 3.35856 15.5518 3.6282 15.6523C3.89777 15.7528 4.14279 15.9001 4.34909 16.0858C4.55546 16.2715 4.71917 16.492 4.83087 16.7346C4.94249 16.9773 5 17.2373 5 17.5V20H11.6667L20 12.5V4.5H17.2222C16.9304 4.5 16.6414 4.44827 16.3718 4.34776C16.1022 4.24725 15.8572 4.09993 15.6509 3.91422C15.4446 3.7285 15.2808 3.50801 15.1691 3.26536C15.0575 3.02272 15 2.76265 15 2.5V0H8.33333L0 7.5ZM9.44444 15H5.55556V9.5L10.5556 5H14.4444V10.5L9.44444 15Z"/>
          </svg>
          <span className="text-[clamp(5.5rem,14vw,17rem)] font-bold tracking-tighter leading-none pb-2 mix-blend-multiply">Paymetopost</span>
        </div>
      </div>
    </section>
  );
}
