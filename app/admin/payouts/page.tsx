"use client";

import { useState } from "react";
import {
  Wallet,
  CheckCircle2,
  Clock,
  AlertTriangle,
  ArrowUpRight,
  CreditCard,
  Banknote,
  PlayCircle,
  Filter,
} from "lucide-react";

const batches = [
  {
    id: "B-2026-W18",
    label: "Week 18 group",
    creators: 38,
    amount: 1240.4,
    status: "ready",
    eta: "Sends Mon 9:00 AM",
  },
  {
    id: "B-2026-W17",
    label: "Week 17 group",
    creators: 42,
    amount: 1842.0,
    status: "released",
    eta: "Sent 4d ago",
  },
  {
    id: "B-2026-W16",
    label: "Week 16 group",
    creators: 39,
    amount: 1602.5,
    status: "released",
    eta: "Sent 11d ago",
  },
];

const queue = [
  {
    id: "P-9412",
    creator: "@thedoglife",
    avatar: "LC",
    brief: "Funny pet voiceover",
    likes: "12.4k",
    gross: 320,
    fee: 16,
    net: 304,
    method: "Wise · USD",
    eta: "Mon",
    status: "queued",
  },
  {
    id: "P-9411",
    creator: "@morningritual",
    avatar: "MR",
    brief: "Get-ready short video",
    likes: "4.1k",
    gross: 205,
    fee: 10.25,
    net: 194.75,
    method: "PayPal",
    eta: "Mon",
    status: "queued",
  },
  {
    id: "P-9410",
    creator: "@quickrecipes",
    avatar: "QR",
    brief: "60-second cooking video",
    likes: "21.8k",
    gross: 540,
    fee: 27,
    net: 513,
    method: "ACH",
    eta: "On hold · ID check",
    status: "hold",
  },
  {
    id: "P-9409",
    creator: "@reactqueen",
    avatar: "RQ",
    brief: "Reaction to a popular clip",
    likes: "8.9k",
    gross: 178,
    fee: 8.9,
    net: 169.1,
    method: "Wise · USD",
    eta: "Sent",
    status: "released",
  },
];

const statusColor: Record<string, string> = {
  queued: "bg-[#ffc15c]/15 text-[#ffc15c] ring-1 ring-[#ffc15c]/30",
  released: "bg-[#1f9a4d]/15 text-[#1f9a4d] ring-1 ring-[#1f9a4d]/30",
  hold: "bg-[#ff4f7d]/15 text-[#ff4f7d] ring-1 ring-[#ff4f7d]/30",
  ready: "bg-[#1f9a4d]/15 text-[#1f9a4d] ring-1 ring-[#1f9a4d]/30",
};

export default function AdminPayouts() {
  const [tab, setTab] = useState<"queued" | "released" | "hold">("queued");
  const filtered = queue.filter((q) => q.status === tab);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1
            className="text-[clamp(1.6rem,2.6vw,2.2rem)] font-extrabold leading-[1.05]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Pay creators
          </h1>
          <p className="mt-1 text-[13px] text-black/55">
            Plan, hold or send creator payments. Sends every Monday.
          </p>
        </div>
        <button className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#1f9a4d] to-[#9bdc63] px-5 py-2.5 text-[13px] font-extrabold text-[#0a0716] transition hover:opacity-95">
          <PlayCircle className="h-4 w-4" /> Send group now
        </button>
      </div>

      {/* Top stats */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <div className="rounded-2xl border border-[#7B3FE4]/30 bg-gradient-to-br from-[#7B3FE4]/[0.12] to-[#ff4f7d]/[0.06] p-5">
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#7B3FE4] text-white">
              <Wallet className="h-4 w-4" />
            </span>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#7B3FE4]">
              Ready to send
            </p>
          </div>
          <p className="mt-3 text-[32px] font-extrabold leading-none text-ink">$1,240.40</p>
          <p className="mt-1 text-[12px] text-black/65">38 creators · 47 items</p>
        </div>
        <div className="rounded-2xl border border-black/[0.07] bg-white p-5">
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#7B3FE4]/20 text-[#7B3FE4]">
              <Clock className="h-4 w-4" />
            </span>
            <p className="text-[11px] font-bold uppercase tracking-wider text-black/45">
              On hold (48h)
            </p>
          </div>
          <p className="mt-3 text-[32px] font-extrabold leading-none text-ink">$642.10</p>
          <p className="mt-1 text-[12px] text-black/55">
            Sent automatically once the like count is final
          </p>
        </div>
        <div className="rounded-2xl border border-black/[0.07] bg-white p-5">
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#1f9a4d]/20 text-[#1f9a4d]">
              <CheckCircle2 className="h-4 w-4" />
            </span>
            <p className="text-[11px] font-bold uppercase tracking-wider text-black/45">
              Paid this month
            </p>
          </div>
          <p className="mt-3 text-[32px] font-extrabold leading-none text-ink">$8,420.00</p>
          <p className="mt-1 text-[12px] text-black/55">
            Across 156 creators · avg $54
          </p>
        </div>
      </div>

      {/* Batch timeline — custom UI */}
      <div className="rounded-2xl border border-black/[0.07] bg-white p-5">
        <div className="mb-4 flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#0070cc]/15 text-[#0070cc]">
            <Banknote className="h-4 w-4" />
          </span>
          <h2 className="text-[16px] font-bold text-ink">Group schedule</h2>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {batches.map((b) => (
            <div
              key={b.id}
              className={`relative overflow-hidden rounded-xl border p-4 ${
                b.status === "ready"
                  ? "border-[#7B3FE4]/30 bg-[#7B3FE4]/[0.06]"
                  : "border-black/[0.07] bg-[#f8f6f4]"
              }`}
            >
              <p className="text-[10.5px] font-bold uppercase tracking-wider text-black/45">
                {b.id}
              </p>
              <p className="mt-1 text-[15px] font-bold text-ink">{b.label}</p>
              <p className="mt-2 text-[24px] font-extrabold text-ink">
                ${b.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </p>
              <p className="text-[11px] text-black/55">
                {b.creators} creators · {b.eta}
              </p>
              <span
                className={`mt-3 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${statusColor[b.status]}`}
              >
                {b.status === "ready" ? "Ready" : "Sent"}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Queue tabs */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1 rounded-full border border-black/10 bg-[#f8f6f4] p-1">
          {(["queued", "released", "hold"] as const).map((t) => {
            const label = t === "queued" ? "Waiting" : t === "released" ? "Sent" : "On hold";
            return (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11.5px] font-semibold transition ${
                tab === t
                  ? "bg-[#0e0a1f] text-white"
                  : "text-black/55 hover:text-ink"
              }`}
            >
              {t === "hold" && <AlertTriangle className="h-3 w-3" />}
              {label}
              <span
                className={`rounded-full px-1.5 text-[10px] ${
                  tab === t
                    ? "bg-white/20 text-white"
                    : "bg-black/[0.06] text-black/55"
                }`}
              >
                {queue.filter((q) => q.status === t).length}
              </span>
            </button>
            );
          })}
        </div>
        <button className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-[#f8f6f4] px-3 py-1.5 text-[11.5px] font-semibold text-black/65 transition hover:bg-black/[0.06] hover:text-ink">
          <Filter className="h-3 w-3" /> Filter
        </button>
      </div>

      {/* Line items */}
      <div className="overflow-hidden rounded-2xl border border-black/[0.07] bg-white">
        <div className="overflow-x-auto">
          <div className="min-w-[820px]">
            <div className="grid grid-cols-[1.4fr_120px_140px_120px_140px_60px] border-b border-black/[0.07] px-5 py-3 text-[10.5px] font-bold uppercase tracking-[0.14em] text-black/45">
              <span>Creator / Task</span>
              <span>Total</span>
              <span>Fee → Net</span>
              <span>Method</span>
              <span>When</span>
              <span></span>
            </div>
            {filtered.length === 0 && (
              <p className="px-5 py-8 text-center text-[12px] text-black/45">
                Nothing here right now.
              </p>
            )}
            {filtered.map((p) => (
              <div
                key={p.id}
                className="grid grid-cols-[1.4fr_120px_140px_120px_140px_60px] items-center gap-2 border-b border-black/[0.05] px-5 py-3.5 last:border-b-0 hover:bg-[#f8f6f4]"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#7B3FE4] to-[#ff4f7d] text-[11px] font-bold">
                    {p.avatar}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[12.5px] font-bold">{p.creator}</p>
                    <p className="truncate text-[11px] text-black/55">
                      {p.brief} · {p.likes} likes
                    </p>
                  </div>
                </div>
                <p className="text-[12.5px] font-bold">${p.gross.toFixed(2)}</p>
                <p className="text-[12px]">
                  <span className="text-[#ff4f7d]">-${p.fee.toFixed(2)}</span>
                  <span className="ml-1 font-bold text-[#1f9a4d]">
                    ${p.net.toFixed(2)}
                  </span>
                </p>
                <span className="inline-flex items-center gap-1 text-[11.5px] text-black/55">
                  <CreditCard className="h-3 w-3" /> {p.method}
                </span>
                <span
                  className={`inline-flex w-fit items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-bold ${statusColor[p.status]}`}
                >
                  {p.eta}
                </span>
                <button
                  className="grid h-8 w-8 place-items-center rounded-full border border-black/10 bg-[#f8f6f4] text-black/65 transition hover:text-ink"
                  aria-label="Open"
                >
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
