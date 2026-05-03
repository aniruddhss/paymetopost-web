"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Compass,
  ClipboardList,
  Wallet,
  TrendingUp,
  Settings,
  LifeBuoy,
  Headphones,
  LogOut,
  Search,
  Bell,
  Plus,
  ChevronDown,
  Menu,
  X,
  Lock,
} from "lucide-react";
import { useUser, type UserType } from "./UserTypeContext";
import { getRank } from "../../lib/ranks";

type NavLink = {
  label: string;
  href: string;
  icon: typeof LayoutDashboard;
  lockedFor?: UserType;
};

const primary: NavLink[] = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  {
    label: "Browse Tasks",
    href: "/dashboard/briefs",
    icon: Compass,
    lockedFor: "invited",
  },
  { label: "My Tasks", href: "/dashboard/submissions", icon: ClipboardList },
  { label: "Earnings", href: "/dashboard/earnings", icon: Wallet },
  { label: "Stats", href: "/dashboard/performance", icon: TrendingUp },
];
const secondary = [
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
  { label: "Support", href: "/dashboard/support", icon: Headphones },
  { label: "Help", href: "/dashboard/help", icon: LifeBuoy },
];

function SidebarInner({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const { user } = useUser();
  return (
    <div className="flex h-full flex-col px-5 py-6">
      {/* Brand */}
      <Link href="/" className="flex items-center gap-2.5 px-2" onClick={onNavigate}>
        <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-gradient-to-br from-[#832BFF] to-[#607CE9] shadow-sm">
          <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" aria-hidden>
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
            You still get paid during beta
          </span>
        </div>
      </div>

      <nav className="mt-6 flex flex-col gap-1">
        <p className="px-3 pb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#8a8a92]">
          Workspace
        </p>
        {primary.map((l) => {
          const Icon = l.icon;
          const isActive =
            pathname === l.href ||
            (l.href !== "/dashboard" && pathname.startsWith(l.href));
          const locked = l.lockedFor === user.userType;
          if (locked) {
            return (
              <span
                key={l.href}
                title="Locked — invited creators only do their assigned tasks"
                className="flex cursor-not-allowed items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-medium text-[#a8a8b0]"
              >
                <Icon className="h-[18px] w-[18px]" strokeWidth={2} />
                <span>{l.label}</span>
                <Lock className="ml-auto h-3 w-3" />
              </span>
            );
          }
          return (
            <Link
              key={l.href}
              href={l.href}
              onClick={onNavigate}
              className={`group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-medium transition ${
                isActive ? "bg-[#0e0a1f] text-white" : "text-[#3a3a40] hover:bg-black/[0.04]"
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
              onClick={onNavigate}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-medium transition ${
                isActive ? "bg-[#0e0a1f] text-white" : "text-[#3a3a40] hover:bg-black/[0.04]"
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
            Beta Bonus 
          </p>
          <p className="mt-1 text-[12.5px] leading-snug">
            Post within{" "}
            <span className="font-bold text-[#ffb076]">12 hours</span> of going
            live to unlock a{" "}
            <span className="font-bold text-[#ffb076]">1.5x bonus</span> on your
            earnings.
          </p>
        </div>
        <button className="mt-3 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-medium text-[#5b5b62] transition hover:bg-black/[0.04]">
          <LogOut className="h-[18px] w-[18px]" />
          Sign out
        </button>
      </div>
    </div>
  );
}

function Topbar({ onMenu }: { onMenu: () => void }) {
  const { user, setUserType } = useUser();
  const rank = getRank(user.rank);
  return (
    <header className="sticky top-0 z-40 flex items-center gap-2 border-b border-black/[0.06] bg-[#fbf9f7]/90 px-4 py-3 backdrop-blur-xl md:gap-3 md:px-8 md:py-4 lg:px-10">
      {/* Mobile menu button */}
      <button
        onClick={onMenu}
        aria-label="Open menu"
        className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-black/[0.06] bg-white lg:hidden"
      >
        <Menu className="h-4 w-4 text-[#0e0a1f]" />
      </button>

      <div className="hidden min-w-0 shrink items-center gap-2 rounded-full border border-[#ff7a2a]/20 bg-[#ff7a2a]/[0.06] px-3 py-1.5 xl:inline-flex">
        <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#ff7a2a] text-[10px] font-black text-white">
          β
        </span>
        <span className="truncate whitespace-nowrap text-[12px] font-semibold text-[#0e0a1f]">
          Paymetopost Beta v0.4
        </span>
        <span className="hidden whitespace-nowrap text-[12px] text-[#5b5b62] 2xl:inline">
          · Paid tasks open now
        </span>
      </div>

      {/* Demo: switch between user types so reviewers can see both flows */}
      <div
        className="hidden items-center gap-1 rounded-full border border-black/[0.06] bg-white p-1 lg:inline-flex"
        title="Demo toggle"
      >
        {(["existing", "invited"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setUserType(t)}
            className={`rounded-full px-3 py-1 text-[11px] font-semibold capitalize transition ${
              user.userType === t
                ? "bg-[#0e0a1f] text-white"
                : "text-[#5b5b62] hover:text-[#0e0a1f]"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="relative ml-auto w-full min-w-0 max-w-[360px] lg:max-w-[280px] xl:max-w-[360px]">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8a8a92]" />
        <input
          type="text"
          placeholder="Search tasks…"
          className="h-10 w-full rounded-full border border-black/[0.06] bg-white pl-11 pr-4 text-[13px] outline-none transition focus:border-[#7B3FE4]/30 focus:ring-2 focus:ring-[#7B3FE4]/10"
        />
        <kbd className="absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-md border border-black/10 bg-[#fbf9f7] px-1.5 py-0.5 text-[10px] font-medium text-[#8a8a92] xl:inline-block">
          ⌘ K
        </kbd>
      </div>

      <button className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#0e0a1f] px-4 py-2 text-[12.5px] font-semibold text-white transition hover:bg-[#2c1d57] sm:inline-flex">
        <Plus className="h-3.5 w-3.5" />
        <span className="hidden md:inline">New post</span>
        <span className="md:hidden">New</span>
      </button>

      <button
        aria-label="Notifications"
        className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full border border-black/[0.06] bg-white transition hover:bg-black/[0.03]"
      >
        <Bell className="h-4 w-4 text-[#3a3a40]" />
        <span className="absolute right-2 top-2 grid h-4 w-4 place-items-center rounded-full bg-[#ff4f7d] text-[9px] font-bold text-white">
          3
        </span>
      </button>

      <button className="flex shrink-0 items-center gap-2 rounded-full border border-black/[0.06] bg-white py-1 pl-1 pr-2 transition hover:bg-black/[0.03] xl:pr-3">
        <span className="relative grid h-8 w-8 shrink-0 place-items-center overflow-hidden rounded-full bg-gradient-to-br from-[#ff7a2a] to-[#ff4f7d] text-[12px] font-bold text-white">
          {user.initials}
          {/* Rank ring */}
          <span
            className={`pointer-events-none absolute -bottom-0.5 -right-0.5 grid h-3.5 w-3.5 place-items-center rounded-full text-[8px] font-extrabold ring-2 ring-white ${rank.swatch}`}
            aria-label={`${rank.label} rank`}
            title={`${rank.label} creator`}
          >
            {rank.level}
          </span>
        </span>
        <span className="hidden flex-col items-start whitespace-nowrap leading-tight xl:flex">
          <span className="text-[12.5px] font-semibold text-[#0e0a1f]">
            {user.name}
          </span>
          <span className="text-[10.5px] text-[#8a8a92]">
            {user.userType === "invited" ? "Invited creator" : `${rank.label} creator`}
          </span>
        </span>
        <ChevronDown className="hidden h-3.5 w-3.5 text-[#8a8a92] xl:block" />
      </button>
    </header>
  );
}

export function DashShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { user } = useUser();

  // close drawer on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Auto-route invited users away from Browse Tasks — they can only do
  // tasks the admin assigned to them.
  useEffect(() => {
    if (user.userType === "invited" && pathname.startsWith("/dashboard/briefs")) {
      router.replace("/dashboard/submissions");
    }
  }, [user.userType, pathname, router]);

  // lock body scroll when drawer is open
  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [open]);

  return (
    <div className="min-h-screen bg-[#fbf9f7] text-[#0c0c0d]">
      {/* Desktop fixed sidebar */}
      <aside className="fixed left-0 top-0 z-40 hidden h-screen w-[260px] overflow-y-auto border-r border-black/[0.06] bg-white/95 backdrop-blur-xl lg:block">
        <SidebarInner />
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[60] bg-black/45 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="fixed left-0 top-0 z-[70] h-screen w-[280px] overflow-y-auto border-r border-black/[0.06] bg-white shadow-2xl lg:hidden"
            >
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-black/[0.04] text-[#0e0a1f] hover:bg-black/[0.08]"
              >
                <X className="h-4 w-4" />
              </button>
              <SidebarInner onNavigate={() => setOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main column */}
      <div className="flex min-h-screen w-full flex-col lg:pl-[260px]">
        <Topbar onMenu={() => setOpen(true)} />
        <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 pb-12 pt-5 sm:px-6 md:px-10 md:pt-6">
          {children}
        </main>
      </div>

    </div>
  );
}
