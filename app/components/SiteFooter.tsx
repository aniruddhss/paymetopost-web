"use client";

import { Mail, Link as LinkIcon } from "lucide-react";

const YoutubeIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.4 3.5 12 3.5 12 3.5s-7.4 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c2 .6 9.4.6 9.4.6s7.4 0 9.4-.6a3 3 0 0 0 2.1-2.1c.4-1.9.5-3.8.5-5.8s-.1-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
  </svg>
);

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z" />
  </svg>
);

const columns = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "#home" },
      { label: "How it Works", href: "#how" },
      { label: "About Us", href: "#about" },
      { label: "Why Choose Us", href: "#why" },
      { label: "Testimonials", href: "#testimonials" },
    ],
  },
  {
    title: "For Creators",
    links: [
      { label: "Apply to Join", href: "/signup" },
      { label: "Browse Campaigns", href: "/dashboard/briefs" },
      { label: "Track Earnings", href: "/dashboard/earnings" },
      { label: "Get Help", href: "/dashboard/help" },
    ],
  },
  {
    title: "For Teams",
    links: [
      { label: "Admin Dashboard", href: "/admin" },
      { label: "Analytics", href: "/admin/analytics" },
      { label: "Submissions", href: "/admin/submissions" },
      { label: "Trust & Safety", href: "/admin/trust" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer id="contact" className="bg-cream">
      {/* Send us an email marquee */}
      <div className="relative overflow-hidden border-y border-black/10 py-6">
        <div className="pmp-marquee flex w-max items-center gap-12 whitespace-nowrap">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="flex items-center gap-4">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#8A4DFF]">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="-rotate-45">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
              <span
                className="text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-tight text-[#0e0a1f]"
              >
                Send us an email
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="container-page pt-14 pb-10">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-5">
          {columns.map((c) => (
            <div key={c.title}>
              <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#0e0a1f]">
                {c.title}
              </p>
              <ul className="mt-4 space-y-2.5 text-[13px] text-[#5b5b62]">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="transition hover:text-[#7B3FE4]">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#0e0a1f]">
              Contact
            </p>
            <ul className="mt-4 space-y-2.5 text-[13px] text-[#5b5b62]">
              <li className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5" />
                <a
                  href="mailto:hello@paymetopost.com"
                  className="transition hover:text-[#7B3FE4]"
                >
                  hello@paymetopost.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#0e0a1f]">
              Follow Us
            </p>
            <div className="mt-4 flex items-center gap-3">
              <a
                href="#"
                aria-label="YouTube"
                className="grid h-8 w-8 place-items-center rounded-full bg-white text-[#FF0000] ring-1 ring-black/5 shadow-sm transition hover:scale-110"
              >
                <YoutubeIcon className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="grid h-8 w-8 place-items-center rounded-full bg-white ring-1 ring-black/5 shadow-sm transition hover:scale-110"
              >
                {/* Custom colored Instagram Icon */}
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <defs>
                    <radialGradient id="insta-grad" r="1.5" cx="0.3" cy="1.07" >
                      <stop offset="0" stopColor="#fdf497" />
                      <stop offset="0.05" stopColor="#fdf497" />
                      <stop offset="0.45" stopColor="#fd5949" />
                      <stop offset="0.6" stopColor="#d6249f" />
                      <stop offset="0.9" stopColor="#285AEB" />
                    </radialGradient>
                  </defs>
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" stroke="url(#insta-grad)" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" stroke="url(#insta-grad)" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" stroke="url(#insta-grad)" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="grid h-8 w-8 place-items-center rounded-full bg-white text-[#0077B5] ring-1 ring-black/5 shadow-sm transition hover:scale-110"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="Link"
                className="grid h-8 w-8 place-items-center rounded-full bg-white text-[#0e0a1f] ring-1 ring-black/5 shadow-sm transition hover:scale-110"
              >
                <LinkIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="overflow-hidden">
        <div className="container-page flex items-center justify-center">
          <div
            className="flex w-full items-center justify-center gap-[clamp(0.5rem,3vw,1.5rem)] leading-none"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <span className="relative flex shrink-0 h-[clamp(3rem,11.5vw,10.5rem)] w-[clamp(3rem,11.5vw,10.5rem)] items-center justify-center rounded-[20%] bg-gradient-to-br from-[#832BFF] to-[#607CE9] shadow-lg">
              <svg
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="h-[55%] w-[55%]"
                aria-hidden
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M0 7.5V15.5H2.77778C3.06959 15.5 3.35856 15.5518 3.6282 15.6523C3.89777 15.7528 4.14279 15.9001 4.34909 16.0858C4.55546 16.2715 4.71917 16.492 4.83087 16.7346C4.94249 16.9773 5 17.2373 5 17.5V20H11.6667L20 12.5V4.5H17.2222C16.9304 4.5 16.6414 4.44827 16.3718 4.34776C16.1022 4.24725 15.8572 4.09993 15.6509 3.91422C15.4446 3.7285 15.2808 3.50801 15.1691 3.26536C15.0575 3.02272 15 2.76265 15 2.5V0H8.33333L0 7.5ZM9.44444 15H5.55556V9.5L10.5556 5H14.4444V10.5L9.44444 15Z"
                  fill="white"
                />
              </svg>
            </span>
            <span className="text-[clamp(2.5rem,14vw,13rem)] font-extrabold tracking-tight text-[#0e0a1f] pb-[clamp(0rem,0.5vw,0.5rem)]">
              PAYMETOPOST
            </span>
          </div>
        </div>
      </div>

      <div className="border-t border-black/10 py-5">
        <div className="container-page flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center text-[12px] text-[#888]">
          <p>Copyright 2026 Paymetopost. All rights reserved.</p>
          <span className="hidden h-3 w-px bg-black/15 sm:inline-block" />
          <a
            href="/admin"
            className="inline-flex items-center gap-1 font-semibold text-[#888] transition hover:text-[#ff5b00]"
          >
            Admin console
          </a>
        </div>
      </div>
    </footer>
  );
}
