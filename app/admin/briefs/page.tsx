"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Plus,
  Search,
  Filter,
  Music2,
  Pause,
  Play,
  MoreHorizontal,
  Pencil,
  Copy,
  Trash2,
  Eye,
  Flame,
} from "lucide-react";

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const STATUS_TABS = ["All", "Live", "Paused", "Draft", "Closed"] as const;

type Row = {
  id: number;
  title: string;
  type: "Post a video" | "Run an account";
  platform: "TikTok" | "Instagram";
  status: "Live" | "Paused" | "Draft" | "Closed";
  fill: number;
  total: number;
  spent: number;
  budget: number;
  cpl: string;
  postedAt: string;
};

const data: Row[] = [
  {
    id: 1,
    title: "Funny pet voiceover",
    type: "Post a video",
    platform: "TikTok",
    status: "Live",
    fill: 9,
    total: 24,
    spent: 247,
    budget: 650,
    cpl: "$0.59 / 1k",
    postedAt: "4h ago",
  },
  {
    id: 3,
    title: "Get-ready short video",
    type: "Post a video",
    platform: "Instagram",
    status: "Live",
    fill: 4,
    total: 18,
    spent: 218,
    budget: 1200,
    cpl: "$1.04 / 1k",
    postedAt: "2h ago",
  },
  {
    id: 2,
    title: "Music clip channel — new account",
    type: "Run an account",
    platform: "TikTok",
    status: "Live",
    fill: 6,
    total: 30,
    spent: 720,
    budget: 7200,
    cpl: "Monthly",
    postedAt: "1d ago",
  },
  {
    id: 5,
    title: "60-second cooking video",
    type: "Post a video",
    platform: "Instagram",
    status: "Paused",
    fill: 3,
    total: 15,
    spent: 145,
    budget: 900,
    cpl: "$1.48 / 1k",
    postedAt: "6h ago",
  },
  {
    id: 9,
    title: "Tech unboxing — new launch",
    type: "Post a video",
    platform: "TikTok",
    status: "Draft",
    fill: 0,
    total: 20,
    spent: 0,
    budget: 800,
    cpl: "—",
    postedAt: "Saved 12m ago",
  },
  {
    id: 10,
    title: "Holiday sale push",
    type: "Post a video",
    platform: "Instagram",
    status: "Closed",
    fill: 12,
    total: 12,
    spent: 720,
    budget: 720,
    cpl: "$0.42 / 1k",
    postedAt: "2w ago",
  },
];

const statusStyles: Record<Row["status"], string> = {
  Live: "bg-[#1f9a4d]/15 text-[#9bf2bf] ring-1 ring-[#1f9a4d]/30",
  Paused: "bg-[#ffc15c]/15 text-[#ffc15c] ring-1 ring-[#ffc15c]/30",
  Draft: "bg-black/[0.06] text-black/55 ring-1 ring-black/10",
  Closed: "bg-black/[0.04] text-black/35 ring-1 ring-black/10",
};

export default function AdminBriefs() {
  const [tab, setTab] = useState<(typeof STATUS_TABS)[number]>("All");
  const filtered = data.filter((d) => tab === "All" || d.status === tab);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1
            className="text-[clamp(1.6rem,2.6vw,2.2rem)] font-extrabold leading-[1.05]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Tasks
          </h1>
          <p className="mt-1 text-[13px] text-black/55">
            Every task you&apos;ve added. Pause, copy, or add more pay any time.
          </p>
        </div>
        <Link
          href="/admin/briefs/new"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#7B3FE4] px-5 py-2.5 text-[13px] font-bold text-white transition hover:bg-[#5e2bbd]"
        >
          <Plus className="h-3.5 w-3.5" /> New task
        </Link>
      </div>

      {/* Filter row */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px] max-w-[420px]">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-black/45" />
          <input
            placeholder="Search tasks by title or topic…"
            className="h-11 w-full rounded-full border border-black/10 bg-[#f8f6f4] pl-11 pr-4 text-[13px] text-ink placeholder-black/35 outline-none focus:border-[#7B3FE4]/40 focus:ring-2 focus:ring-[#7B3FE4]/20"
          />
        </div>
        <div className="flex items-center gap-1 rounded-full border border-black/10 bg-[#f8f6f4] p-1">
          {STATUS_TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`rounded-full px-3 py-1.5 text-[11.5px] font-semibold transition ${
                tab === t
                  ? "bg-[#0e0a1f] text-white"
                  : "text-black/55 hover:text-ink"
              }`}
            >
              {t}
              {t !== "All" && (
                <span className="ml-1 text-[10px] text-black/35">
                  {data.filter((d) => d.status === t).length}
                </span>
              )}
            </button>
          ))}
        </div>
        <button className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-[#f8f6f4] px-4 py-2 text-[12px] font-semibold text-black/65 transition hover:bg-black/[0.06] hover:text-ink">
          <Filter className="h-3.5 w-3.5" /> Filters
        </button>
      </div>

      {/* Mobile: stacked cards */}
      <div className="flex flex-col gap-3 md:hidden">
        {filtered.map((r) => {
          const Icon = r.platform === "TikTok" ? Music2 : InstagramIcon;
          const pct = r.total ? Math.round((r.fill / r.total) * 100) : 0;
          return (
            <div
              key={r.id}
              className="rounded-2xl border border-black/[0.07] bg-white p-4"
            >
              <div className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-[#7B3FE4] to-[#ff4f7d] text-white">
                  <Flame className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/admin/briefs/${r.id}`}
                    className="block truncate text-[13.5px] font-bold hover:underline"
                  >
                    {r.title}
                  </Link>
                  <p className="mt-0.5 inline-flex items-center gap-1 text-[10.5px] text-black/45">
                    <Icon className="h-2.5 w-2.5" /> {r.platform} · {r.type}
                  </p>
                </div>
                <RowMenu status={r.status} />
              </div>

              <div className="mt-3 flex items-center justify-between gap-2">
                <span
                  className={`inline-flex w-fit items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-bold ${statusStyles[r.status]}`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      r.status === "Live"
                        ? "animate-pulse bg-[#1f9a4d]"
                        : r.status === "Paused"
                        ? "bg-[#ffc15c]"
                        : "bg-black/35"
                    }`}
                  />
                  {r.status}
                </span>
                <span className="text-[11px] text-black/45">{r.postedAt}</span>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-3 border-t border-black/[0.05] pt-3 text-[11px]">
                <div>
                  <p className="text-[9.5px] font-bold uppercase tracking-wider text-black/40">
                    Spots
                  </p>
                  <p className="mt-0.5 font-semibold text-ink">
                    {r.fill}/{r.total}
                  </p>
                  <div className="mt-1 h-1 overflow-hidden rounded-full bg-black/[0.08]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#ffb076] to-[#7B3FE4]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
                <div>
                  <p className="text-[9.5px] font-bold uppercase tracking-wider text-black/40">
                    Spent
                  </p>
                  <p className="mt-0.5 font-semibold text-ink">
                    ${r.spent}
                    <span className="text-black/45"> / ${r.budget}</span>
                  </p>
                </div>
                <div>
                  <p className="text-[9.5px] font-bold uppercase tracking-wider text-black/40">
                    CPL
                  </p>
                  <p className="mt-0.5 font-semibold text-[#0070cc]">{r.cpl}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Desktop: table */}
      <div className="hidden overflow-hidden rounded-2xl border border-black/[0.07] bg-white md:block">
        <div className="overflow-x-auto">
          <div className="min-w-[840px]">
            <div className="grid grid-cols-[1.5fr_120px_120px_140px_140px_120px_60px] border-b border-black/[0.07] px-5 py-3 text-[10.5px] font-bold uppercase tracking-[0.14em] text-black/45">
              <span>Task</span>
              <span>Status</span>
              <span>Spots</span>
              <span>Spent</span>
              <span>CPL</span>
              <span>Added</span>
              <span></span>
            </div>
            {filtered.map((r) => {
              const Icon = r.platform === "TikTok" ? Music2 : InstagramIcon;
              const pct = r.total ? Math.round((r.fill / r.total) * 100) : 0;
              return (
                <div
                  key={r.id}
                  className="grid grid-cols-[1.5fr_120px_120px_140px_140px_120px_60px] items-center gap-2 border-b border-black/[0.05] px-5 py-3.5 last:border-b-0 hover:bg-[#f8f6f4]"
                >
                  <div className="flex items-center gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-[#7B3FE4] to-[#ff4f7d] text-white">
                      <Flame className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <Link
                        href={`/admin/briefs/${r.id}`}
                        className="truncate text-[13px] font-bold hover:underline"
                      >
                        {r.title}
                      </Link>
                      <p className="inline-flex items-center gap-1 text-[10.5px] text-black/45">
                        <Icon className="h-2.5 w-2.5" /> {r.platform} · {r.type}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`inline-flex w-fit items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-bold ${statusStyles[r.status]}`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        r.status === "Live"
                          ? "animate-pulse bg-[#1f9a4d]"
                          : r.status === "Paused"
                          ? "bg-[#ffc15c]"
                          : "bg-black/35"
                      }`}
                    />
                    {r.status}
                  </span>
                  <div>
                    <p className="text-[12px] font-semibold">
                      {r.fill}/{r.total}
                    </p>
                    <div className="mt-1 h-1.5 w-20 overflow-hidden rounded-full bg-black/[0.08]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#ffb076] to-[#7B3FE4]"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                  <p className="text-[12px] font-semibold text-ink">
                    ${r.spent}{" "}
                    <span className="text-black/45">/ ${r.budget}</span>
                  </p>
                  <span className="text-[12px] font-semibold text-[#0070cc]">
                    {r.cpl}
                  </span>
                  <span className="text-[11.5px] text-black/45">{r.postedAt}</span>
                  <RowMenu status={r.status} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function RowMenu({ status }: { status: Row["status"] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative flex justify-end">
      <button
        onClick={() => setOpen((o) => !o)}
        className="grid h-8 w-8 place-items-center rounded-full border border-black/10 bg-[#f8f6f4] text-black/65 transition hover:bg-black/[0.06] hover:text-ink"
        aria-label="Row menu"
      >
        <MoreHorizontal className="h-4 w-4" />
      </button>
      {open && (
        <>
          <div
            className="fixed inset-0 z-30"
            onClick={() => setOpen(false)}
          />
          <div className="admin-dropdown-surface absolute right-0 top-9 z-40 w-44 overflow-hidden rounded-xl border border-black/10 bg-white shadow-xl">
            {[
              { label: "View", icon: Eye },
              { label: "Edit", icon: Pencil },
              {
                label: status === "Live" ? "Pause" : "Resume",
                icon: status === "Live" ? Pause : Play,
              },
              { label: "Duplicate", icon: Copy },
              { label: "Delete", icon: Trash2, danger: true },
            ].map((opt) => {
              const Icon = opt.icon;
              return (
                <button
                  key={opt.label}
                  className={`flex w-full items-center gap-2 px-3 py-2 text-left text-[12px] transition hover:bg-black/[0.05] ${
                    opt.danger ? "text-[#ff4f7d]" : "text-black/85"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {opt.label}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
