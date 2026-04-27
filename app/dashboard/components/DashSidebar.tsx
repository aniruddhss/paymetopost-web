"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Compass,
  ClipboardList,
  Wallet,
  TrendingUp,
  Settings,
  LifeBuoy,
  LogOut,
} from "lucide-react";

const primary = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Browse Briefs", href: "/dashboard/briefs", icon: Compass },
  { label: "My Submissions", href: "/dashboard/submissions", icon: ClipboardList },
  { label: "Earnings", href: "/dashboard/earnings", icon: Wallet },
  { label: "Performance", href: "/dashboard/performance", icon: TrendingUp },
];

const secondary = [
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
  { label: "Help center", href: "/dashboard/help", icon: LifeBuoy },
];

export function DashSidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-50 hidden h-screen w-[260px] flex-col overflow-y-auto border-r border-black/[0.06] bg-white/95 px-5 py-6 backdrop-blur-xl lg:flex">
      {/* Brand */}
      <Link href="/" className="flex items-center gap-2.5 px-2">
        <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-gradient-to-br from-[#832BFF] to-[#607CE9] shadow-sm">
          <svg
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4"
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
        <span className="text-[16px] font-bold tracking-tight text-[#0e0a1f]">
          Paymetopost
        </span>
      </Link>

      {/* Beta pill */}
      <div className="mt-5 flex items-center gap-2 rounded-2xl border border-[#7B3FE4]/15 bg-[#7B3FE4]/[0.04] p-3">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#7B3FE4] opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#7B3FE4]" />
        </span>
        <div className="flex flex-col leading-tight">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#7B3FE4]">
            Beta access
          </span>
          <span className="text-[11px] text-[#5b5b62]">
            You still get paid for tests
          </span>
        </div>
      </div>

      {/* Primary links */}
      <nav className="mt-6 flex flex-col gap-1">
        <p className="px-3 pb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#8a8a92]">
          Workspace
        </p>
        {primary.map((l) => {
          const Icon = l.icon;
          const isActive =
            pathname === l.href ||
            (l.href !== "/dashboard" && pathname.startsWith(l.href));
          return (
            <Link
              key={l.href}
              href={l.href}
              className={`group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-medium transition ${
                isActive
                  ? "bg-[#0e0a1f] text-white"
                  : "text-[#3a3a40] hover:bg-black/[0.04]"
              }`}
            >
              <Icon className="h-[18px] w-[18px]" strokeWidth={2} />
              <span>{l.label}</span>
              {isActive && (
                <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#ff7a2a]" />
              )}
            </Link>
          );
        })}
      </nav>

      <nav className="mt-6 flex flex-col gap-1">
        <p className="px-3 pb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#8a8a92]">
          Account
        </p>
        {secondary.map((l) => {
          const Icon = l.icon;
          const isActive = pathname === l.href;
          return (
            <Link
              key={l.href}
              href={l.href}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-medium transition ${
                isActive
                  ? "bg-[#0e0a1f] text-white"
                  : "text-[#3a3a40] hover:bg-black/[0.04]"
              }`}
            >
              <Icon className="h-[18px] w-[18px]" strokeWidth={2} />
              {l.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto pt-6">
        <div className="rounded-2xl bg-gradient-to-br from-[#0e0a1f] to-[#2c1d57] p-4 text-white">
          <p className="text-[12px] font-bold uppercase tracking-wider text-[#b3a4ff]">
            Pro tip
          </p>
          <p className="mt-1 text-[12.5px] leading-snug">
            Submit briefs within{" "}
            <span className="font-bold text-[#ffb076]">12h</span> for a 1.5x
            engagement multiplier on your earnings.
          </p>
        </div>

        <button className="mt-3 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-medium text-[#5b5b62] transition hover:bg-black/[0.04]">
          <LogOut className="h-[18px] w-[18px]" />
          Sign out
        </button>
      </div>
    </aside>
  );
}
