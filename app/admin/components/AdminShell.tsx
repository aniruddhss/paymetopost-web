"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Megaphone,
  ClipboardCheck,
  Users,
  Wallet,
  BarChart3,
  Settings,
  ShieldCheck,
  LifeBuoy,
  LogOut,
  Search,
  Bell,
  Plus,
  ChevronDown,
  Menu,
  X,
  Sparkles,
  Mail,
} from "lucide-react";

const primary = [
  { label: "Overview", href: "/admin", icon: LayoutDashboard },
  { label: "Tasks", href: "/admin/briefs", icon: Megaphone },
  { label: "Posts", href: "/admin/submissions", icon: ClipboardCheck },
  { label: "Creators", href: "/admin/creators", icon: Users },
  { label: "Outreach", href: "/admin/outreach", icon: Mail },
  { label: "Pay", href: "/admin/payouts", icon: Wallet },
  { label: "Stats", href: "/admin/analytics", icon: BarChart3 },
];
const secondary = [
  { label: "Support", href: "/admin/support", icon: LifeBuoy },
  { label: "Settings", href: "/admin/settings", icon: Settings },
  { label: "Trust & safety", href: "/admin/trust", icon: ShieldCheck },
];

function SidebarInner({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <div className="flex h-full flex-col px-5 py-6 text-ink">
      {/* Brand */}
      <Link
        href="/"
        className="flex items-center gap-2.5 px-2"
        onClick={onNavigate}
      >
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
        <div className="leading-tight">
          <span className="block text-[15px] font-bold tracking-tight">
            Paymetopost
          </span>
          <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#7B3FE4]">
            Admin console
          </span>
        </div>
      </Link>

      <div className="mt-5 flex items-center gap-2 rounded-2xl border border-[#7B3FE4]/20 bg-[#7B3FE4]/[0.06] p-3">
        <span className="grid h-6 w-6 place-items-center rounded-full bg-[#7B3FE4] text-[10px] font-black text-white">
          β
        </span>
        <div className="flex flex-col leading-tight">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#7B3FE4]">
            Beta · v0.4
          </span>
          <span className="text-[11px] text-black/55">
            Test tasks pay real money
          </span>
        </div>
      </div>

      <nav className="mt-6 flex flex-col gap-1">
        <p className="px-3 pb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-black/40">
          Workspace
        </p>
        {primary.map((l) => {
          const Icon = l.icon;
          const isActive =
            pathname === l.href ||
            (l.href !== "/admin" && pathname.startsWith(l.href));
          return (
            <Link
              key={l.href}
              href={l.href}
              onClick={onNavigate}
              className={`group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-medium transition ${
                isActive
                  ? "bg-[#0e0a1f] text-white"
                  : "text-black/70 hover:bg-black/[0.06] hover:text-black"
              }`}
            >
              <Icon className="h-[18px] w-[18px]" strokeWidth={2} />
              <span>{l.label}</span>
              {isActive && (
                <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#7B3FE4]" />
              )}
            </Link>
          );
        })}
      </nav>

      <nav className="mt-6 flex flex-col gap-1">
        <p className="px-3 pb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-black/40">
          Settings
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
                isActive
                  ? "bg-[#0e0a1f] text-white"
                  : "text-black/70 hover:bg-black/[0.06] hover:text-black"
              }`}
            >
              <Icon className="h-[18px] w-[18px]" strokeWidth={2} />
              {l.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto pt-6">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0e0a1f] via-[#1a1140] to-[#2c1d57] p-4 text-white">
          <span className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-[#7B3FE4]/40 blur-2xl" />
          <div className="relative flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 text-[#ffb076]" />
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#b3a4ff]">
              Quick add
            </p>
          </div>
          <p className="relative mt-1.5 text-[12px] leading-snug text-white">
            Need posts fast? Add a new task in under 60 seconds.
          </p>
          <Link
            href="/admin/briefs/new"
            className="relative mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-white py-2 text-[12px] font-bold text-[#0e0a1f] transition hover:bg-white/90"
          >
            <Plus className="h-3.5 w-3.5" /> New task
          </Link>
        </div>
        <button className="mt-3 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-medium text-black/65 transition hover:bg-black/[0.04] hover:text-black">
          <LogOut className="h-[18px] w-[18px]" />
          Log out
        </button>
      </div>
    </div>
  );
}

function Topbar({ onMenu }: { onMenu: () => void }) {
  return (
    <header className="admin-topbar sticky top-0 z-40 flex items-center gap-2 border-b border-black/[0.06] bg-[#fbf9f7]/90 px-4 py-3 text-ink backdrop-blur-xl md:gap-3 md:px-8 md:py-4 lg:px-10">
      <button
        onClick={onMenu}
        aria-label="Open menu"
        className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-black/[0.06] bg-white lg:hidden"
      >
        <Menu className="h-4 w-4" />
      </button>

      <div className="hidden min-w-0 shrink items-center gap-2 rounded-full border border-[#7B3FE4]/20 bg-[#7B3FE4]/[0.06] px-3 py-1.5 xl:inline-flex">
        <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#7B3FE4] text-[10px] font-black text-white">
          A
        </span>
        <span className="truncate whitespace-nowrap text-[12px] font-semibold">Admin · Bassline ops</span>
        <span className="hidden whitespace-nowrap text-[12px] text-black/45 2xl:inline">· 3 reviewers online</span>
      </div>

      <div className="relative ml-auto w-full min-w-0 max-w-[360px] lg:max-w-[280px] xl:max-w-[360px]">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-black/45" />
        <input
          type="text"
          placeholder="Search tasks, creators, posts…"
          className="h-10 w-full rounded-full border border-black/[0.06] bg-white pl-11 pr-4 text-[13px] text-ink placeholder-black/40 outline-none transition focus:border-[#7B3FE4]/30 focus:ring-2 focus:ring-[#7B3FE4]/15"
        />
        <kbd className="absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-md border border-black/10 bg-[#fbf9f7] px-1.5 py-0.5 text-[10px] font-medium text-black/45 xl:inline-block">
          ⌘ K
        </kbd>
      </div>

      <Link
        href="/admin/briefs/new"
        className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#0e0a1f] px-4 py-2 text-[12.5px] font-semibold text-white transition hover:bg-[#2c1d57] sm:inline-flex"
      >
        <Plus className="h-3.5 w-3.5" />
        <span className="hidden md:inline">New task</span>
        <span className="md:hidden">New</span>
      </Link>

      <button
        aria-label="Notifications"
        className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full border border-black/[0.06] bg-white transition hover:bg-black/[0.03]"
      >
        <Bell className="h-4 w-4" />
        <span className="absolute right-2 top-2 grid h-4 w-4 place-items-center rounded-full bg-[#ff4f7d] text-[9px] font-bold text-white">
          7
        </span>
      </button>

      <button className="flex shrink-0 items-center gap-2 rounded-full border border-black/[0.06] bg-white py-1 pl-1 pr-2 transition hover:bg-black/[0.03] xl:pr-3">
        <span className="grid h-8 w-8 shrink-0 place-items-center overflow-hidden rounded-full bg-gradient-to-br from-[#832BFF] to-[#607CE9] text-[12px] font-bold text-white">
          AD
        </span>
        <span className="hidden flex-col items-start whitespace-nowrap leading-tight xl:flex">
          <span className="text-[12.5px] font-semibold">Adam Dayan</span>
          <span className="text-[10.5px] text-black/45">Owner · Admin</span>
        </span>
        <ChevronDown className="hidden h-3.5 w-3.5 text-black/45 xl:block" />
      </button>
    </header>
  );
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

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
    <div
      data-admin-light="true"
      className="admin-shell-root min-h-screen bg-[#fbf9f7] text-ink"
    >
      {/* Desktop sidebar */}
      <aside className="admin-sidebar fixed left-0 top-0 z-40 hidden h-screen w-[260px] overflow-y-auto border-r border-black/[0.06] bg-white/95 backdrop-blur-xl lg:block">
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
              className="fixed inset-0 z-[60] bg-black/55 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="admin-sidebar fixed left-0 top-0 z-[70] h-screen w-[280px] overflow-y-auto border-r border-black/[0.07] bg-white shadow-2xl lg:hidden"
            >
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-black/[0.06] text-ink hover:bg-black/[0.1]"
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
