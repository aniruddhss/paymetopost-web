"use client";

import { motion } from "framer-motion";
import {
  Wallet,
  Coins,
  Banknote,
  ArrowDownToLine,
  ArrowUpRight,
  TrendingUp,
  Clock,
  Sparkles,
  CreditCard,
  Building2,
  CheckCircle2,
} from "lucide-react";

const months = [
  { m: "Nov", posting: 240, mgmt: 140 },
  { m: "Dec", posting: 320, mgmt: 200 },
  { m: "Jan", posting: 280, mgmt: 200 },
  { m: "Feb", posting: 460, mgmt: 260 },
  { m: "Mar", posting: 620, mgmt: 320 },
  { m: "Apr", posting: 780, mgmt: 400 },
];
const max = Math.max(...months.map((d) => d.posting + d.mgmt));

const payouts = [
  { brief: "Plant care GRWM", date: "Apr 25", amt: 300, method: "Stripe", status: "Paid" },
  { brief: "Pet pause v2", date: "Apr 22", amt: 184.5, method: "Stripe", status: "Paid" },
  { brief: "EDM screen recording", date: "Apr 18", amt: 240, method: "Wise", status: "Paid" },
  { brief: "Reaction to launch", date: "Apr 15", amt: 96, method: "Stripe", status: "Paid" },
  { brief: "Cooking dupe", date: "Apr 10", amt: 158.4, method: "Wise", status: "Paid" },
  { brief: "Skincare reel", date: "Apr 4", amt: 212.6, method: "Stripe", status: "Paid" },
];

const upcoming = [
  { brief: "Cat Video Challenge", releases: "Mon Apr 29", amt: 420 },
  { brief: "Funny pet voiceover", releases: "Thu May 2", amt: 188 },
];

export default function EarningsPage() {
  const total = payouts.reduce((a, p) => a + p.amt, 0);
  const upcomingTotal = upcoming.reduce((a, p) => a + p.amt, 0);

  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <section className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8a8a92]">
            Earnings
          </p>
          <h1
            className="mt-2 text-[clamp(1.8rem,3vw,2.4rem)] font-extrabold leading-[1] tracking-tight text-[#0e0a1f]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Track every dollar your content earns.
          </h1>
        </div>
        <button className="inline-flex items-center gap-2 rounded-full bg-[#0e0a1f] px-5 py-2.5 text-[13px] font-bold text-white hover:bg-[#2c1d57]">
          <ArrowDownToLine className="h-4 w-4" /> Withdraw funds
        </button>
      </section>

      {/* Wallet + breakdown */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#0e0a1f] to-[#2c1d57] p-6 text-white lg:col-span-2"
        >
          <div className="pointer-events-none absolute -right-20 -top-16 h-60 w-60 rounded-full bg-[#ff7a2a]/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 h-60 w-60 rounded-full bg-[#7B3FE4]/30 blur-3xl" />

          <div className="relative">
            <div className="flex items-center gap-2">
              <Wallet className="h-4 w-4 text-[#ffb076]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/60">
                Available balance
              </span>
            </div>
            <p
              className="mt-3 text-[44px] font-extrabold leading-none tracking-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              $2,343.50
            </p>
            <p className="mt-2 text-[12.5px] text-white/60">
              Auto-payout every Monday · Next: <b className="text-[#ffb076]">Mon Apr 29</b>
            </p>

            <div className="mt-6 grid grid-cols-3 gap-3">
              {[
                { label: "Lifetime earned", value: "$8,420", trend: "+18%" },
                { label: "This month", value: "$1,180", trend: "+24%" },
                { label: "Avg / brief", value: "$214", trend: "+9%" },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl bg-white/[0.07] p-3 ring-1 ring-white/10">
                  <p className="text-[10px] uppercase tracking-wider text-white/50">{s.label}</p>
                  <p className="mt-1 text-[18px] font-extrabold tracking-tight">{s.value}</p>
                  <p className="text-[10px] text-[#9bdc63]">{s.trend} vs last mo</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Pending */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="rounded-[24px] border border-black/[0.06] bg-white p-6"
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ff7a2a]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#ff7a2a]">
              <Clock className="h-3 w-3" /> Upcoming
            </span>
            <span className="text-[10.5px] text-[#8a8a92]">2 releases</span>
          </div>
          <p
            className="mt-3 text-[28px] font-extrabold leading-none tracking-tight text-[#0e0a1f]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            ${upcomingTotal.toFixed(2)}
          </p>
          <p className="text-[11.5px] text-[#5b5b62]">pending across active briefs</p>

          <ul className="mt-4 space-y-2">
            {upcoming.map((u) => (
              <li
                key={u.brief}
                className="flex items-center gap-3 rounded-xl bg-[#fbf9f7] p-2.5"
              >
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#ff7a2a]/10 text-[#ff7a2a]">
                  <Coins className="h-3.5 w-3.5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[12px] font-semibold text-[#0e0a1f]">
                    {u.brief}
                  </p>
                  <p className="text-[10.5px] text-[#8a8a92]">{u.releases}</p>
                </div>
                <span className="text-[12.5px] font-bold text-[#1f9a4d]">+${u.amt}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </section>

      {/* Earnings chart */}
      <section className="rounded-[24px] border border-black/[0.06] bg-white p-6 pb-8">
        <div className="mb-5 flex items-end justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8a8a92]">
              Monthly breakdown
            </p>
            <h3
              className="mt-1 text-[20px] font-extrabold tracking-tight text-[#0e0a1f]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Posting vs Account mgmt
            </h3>
          </div>
          <div className="flex items-center gap-3 text-[11px]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#0e0a1f]" /> Posting
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#ff7a2a]" /> Account mgmt
            </span>
          </div>
        </div>

        <div className="grid grid-cols-6 items-end gap-3 h-[240px] pb-2">
          {months.map((m, i) => {
            const total = m.posting + m.mgmt;
            const hPosting = (m.posting / max) * 200;
            const hMgmt = (m.mgmt / max) * 200;
            return (
              <div key={m.m} className="flex flex-col items-center gap-2">
                <span className="text-[10.5px] font-bold text-[#0e0a1f]">${total}</span>
                <div className="flex w-full flex-col items-center justify-end h-[200px]">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: hMgmt }}
                    transition={{ duration: 0.7, delay: i * 0.06 }}
                    className="w-full max-w-[40px] rounded-t-md bg-[#ff7a2a]"
                  />
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: hPosting }}
                    transition={{ duration: 0.7, delay: i * 0.06 + 0.05 }}
                    className="w-full max-w-[40px] rounded-b-md bg-[#0e0a1f]"
                  />
                </div>
                <span className="text-[10.5px] font-medium text-[#8a8a92]">{m.m}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Payout history + payment methods */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-[24px] border border-black/[0.06] bg-white p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3
                className="text-[18px] font-extrabold tracking-tight text-[#0e0a1f]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Payout history
              </h3>
              <p className="text-[11.5px] text-[#5b5b62]">
                Total received: <b className="text-[#1f9a4d]">${total.toFixed(2)}</b>
              </p>
            </div>
            <button className="text-[11.5px] font-semibold text-[#7B3FE4] hover:underline">
              Export CSV
            </button>
          </div>

          <ul className="divide-y divide-black/[0.05]">
            {payouts.map((p) => (
              <li key={p.brief + p.date} className="flex items-center gap-4 py-3">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#1f9a4d]/10 text-[#1f9a4d]">
                  <Coins className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-semibold text-[#0e0a1f]">{p.brief}</p>
                  <p className="text-[11px] text-[#8a8a92]">
                    {p.date} · via {p.method}
                  </p>
                </div>
                <span className="hidden rounded-full bg-[#1f9a4d]/10 px-2 py-0.5 text-[10px] font-bold text-[#1f9a4d] sm:inline-flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3" /> {p.status}
                </span>
                <span className="text-[14px] font-bold text-[#1f9a4d]">+${p.amt.toFixed(2)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <div className="rounded-[24px] border border-black/[0.06] bg-white p-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8a8a92]">
              Payout methods
            </p>
            <h3
              className="mt-1 text-[16px] font-extrabold tracking-tight text-[#0e0a1f]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              How we send your money
            </h3>

            <ul className="mt-4 space-y-3">
              <li className="flex items-center gap-3 rounded-2xl border border-[#7B3FE4]/15 bg-[#7B3FE4]/[0.03] p-3">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#7B3FE4]/10 text-[#7B3FE4]">
                  <CreditCard className="h-4 w-4" />
                </span>
                <div className="flex-1">
                  <p className="text-[12.5px] font-bold text-[#0e0a1f]">Stripe · default</p>
                  <p className="text-[10.5px] text-[#8a8a92]">•••• 4821</p>
                </div>
                <span className="rounded-full bg-[#1f9a4d]/10 px-2 py-0.5 text-[10px] font-bold text-[#1f9a4d]">
                  Active
                </span>
              </li>
              <li className="flex items-center gap-3 rounded-2xl border border-black/[0.06] p-3">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#0e0a1f]/5 text-[#0e0a1f]">
                  <Building2 className="h-4 w-4" />
                </span>
                <div className="flex-1">
                  <p className="text-[12.5px] font-bold text-[#0e0a1f]">Wise</p>
                  <p className="text-[10.5px] text-[#8a8a92]">USD account · ••6712</p>
                </div>
                <button className="text-[10.5px] font-semibold text-[#5b5b62] hover:underline">
                  Set default
                </button>
              </li>
            </ul>

            <button className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-black/[0.06] py-2 text-[12px] font-semibold text-[#0e0a1f] hover:bg-black/[0.04]">
              + Add new method
            </button>
          </div>

          <div className="rounded-[24px] bg-gradient-to-br from-[#fff1e8] to-[#ffd9b8] p-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/70 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#ff5b00]">
              <Sparkles className="h-3 w-3" /> Beta perk
            </span>
            <p
              className="mt-3 text-[16px] font-extrabold leading-tight text-[#0e0a1f]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Zero withdrawal fees during beta.
            </p>
            <p className="mt-2 text-[11.5px] text-[#5b5b62]">
              Stripe & Wise transfers are 100% covered by us until v1.0 ships.
            </p>
            <button className="mt-3 inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#0e0a1f] hover:underline">
              Read perks <ArrowUpRight className="h-3 w-3" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
