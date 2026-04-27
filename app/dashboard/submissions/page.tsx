"use client";

import { motion } from "framer-motion";
import {
  CheckCircle2,
  CircleDot,
  Hourglass,
  Heart,
  Music2,
  ExternalLink,
  Filter,
  TrendingUp,
  AlertCircle,
  Eye,
  MessageSquare,
} from "lucide-react";
import { useState } from "react";

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

type Status = "draft" | "review" | "earning" | "paid" | "rejected";

const statusMeta: Record<
  Status,
  { label: string; color: string; icon: React.ComponentType<{ className?: string }> }
> = {
  draft: { label: "Draft", color: "bg-black/[0.06] text-[#5b5b62]", icon: CircleDot },
  review: { label: "QA review", color: "bg-[#7B3FE4]/10 text-[#7B3FE4]", icon: Hourglass },
  earning: { label: "Earning", color: "bg-[#ff7a2a]/10 text-[#ff7a2a]", icon: Heart },
  paid: { label: "Paid out", color: "bg-[#1f9a4d]/10 text-[#1f9a4d]", icon: CheckCircle2 },
  rejected: { label: "Rejected", color: "bg-[#ff4f7d]/10 text-[#ff4f7d]", icon: AlertCircle },
};

const submissions: {
  id: string;
  brief: string;
  cover: string;
  platform: "TikTok" | "Instagram";
  status: Status;
  likesTarget: number;
  likesCurrent: number;
  views: number;
  comments: number;
  payout: number;
  submitted: string;
  eta: string;
}[] = [
  {
    id: "S-2049",
    brief: "Cat Video Challenge",
    cover: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&q=70&auto=format&fit=crop",
    platform: "TikTok",
    status: "earning",
    likesTarget: 50_000,
    likesCurrent: 38_421,
    views: 412_900,
    comments: 1820,
    payout: 420,
    submitted: "Apr 25",
    eta: "2d left",
  },
  {
    id: "S-2048",
    brief: "Plant care GRWM",
    cover: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=400&q=70&auto=format&fit=crop",
    platform: "Instagram",
    status: "paid",
    likesTarget: 25_000,
    likesCurrent: 25_000,
    views: 280_000,
    comments: 940,
    payout: 300,
    submitted: "Apr 18",
    eta: "Paid Apr 25",
  },
  {
    id: "S-2047",
    brief: "EDM screen recording",
    cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&q=70&auto=format&fit=crop",
    platform: "TikTok",
    status: "review",
    likesTarget: 100_000,
    likesCurrent: 0,
    views: 0,
    comments: 0,
    payout: 0,
    submitted: "Apr 26",
    eta: "Awaiting QA",
  },
  {
    id: "S-2046",
    brief: "Funny pet voiceover",
    cover: "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=400&q=70&auto=format&fit=crop",
    platform: "TikTok",
    status: "earning",
    likesTarget: 30_000,
    likesCurrent: 14_600,
    views: 162_400,
    comments: 510,
    payout: 188,
    submitted: "Apr 24",
    eta: "5d left",
  },
  {
    id: "S-2045",
    brief: "Aesthetic GRWM short",
    cover: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&q=70&auto=format&fit=crop",
    platform: "Instagram",
    status: "draft",
    likesTarget: 40_000,
    likesCurrent: 0,
    views: 0,
    comments: 0,
    payout: 0,
    submitted: "—",
    eta: "Save & submit",
  },
  {
    id: "S-2044",
    brief: "POV reaction (v1)",
    cover: "https://images.unsplash.com/photo-1496449903678-68ddcb189a24?w=400&q=70&auto=format&fit=crop",
    platform: "TikTok",
    status: "rejected",
    likesTarget: 20_000,
    likesCurrent: 0,
    views: 0,
    comments: 0,
    payout: 0,
    submitted: "Apr 12",
    eta: "Resubmit needed",
  },
];

const FILTERS = ["All", "Earning", "Review", "Paid", "Drafts", "Rejected"] as const;

function formatNum(n: number) {
  if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, "") + "k";
  return String(n);
}

export default function SubmissionsPage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");

  const filtered = submissions.filter((s) => {
    if (filter === "All") return true;
    if (filter === "Earning") return s.status === "earning";
    if (filter === "Review") return s.status === "review";
    if (filter === "Paid") return s.status === "paid";
    if (filter === "Drafts") return s.status === "draft";
    if (filter === "Rejected") return s.status === "rejected";
    return true;
  });

  const totals = {
    earning: submissions.filter((s) => s.status === "earning").length,
    paid: submissions
      .filter((s) => s.status === "paid")
      .reduce((a, s) => a + s.payout, 0),
    pending: submissions
      .filter((s) => s.status === "earning")
      .reduce((a, s) => a + s.payout, 0),
    review: submissions.filter((s) => s.status === "review").length,
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <section className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8a8a92]">
            My submissions
          </p>
          <h1
            className="mt-2 text-[clamp(1.8rem,3vw,2.4rem)] font-extrabold leading-[1] tracking-tight text-[#0e0a1f]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Every post, every payout — in one feed.
          </h1>
        </div>
        <button className="inline-flex items-center gap-2 rounded-full bg-[#ff7a2a] px-5 py-2.5 text-[13px] font-bold text-white hover:bg-[#ff5b00]">
          + Compose new submission
        </button>
      </section>

      {/* Mini stats */}
      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { label: "Currently earning", value: totals.earning, suffix: " posts", color: "from-[#fff1e8] to-[#ffe0cf]", fg: "text-[#ff5b00]" },
          { label: "Pending payout", value: `$${totals.pending}`, color: "from-[#ece6ff] to-[#dccfff]", fg: "text-[#7B3FE4]" },
          { label: "Total paid", value: `$${totals.paid}`, color: "from-[#e8f5d9] to-[#dbf0bf]", fg: "text-[#1f9a4d]" },
          { label: "In review", value: totals.review, suffix: " posts", color: "from-[#fce6ec] to-[#fbd2dd]", fg: "text-[#ff4f7d]" },
        ].map((s) => (
          <div
            key={s.label}
            className={`rounded-[18px] bg-gradient-to-br ${s.color} p-4`}
          >
            <p className="text-[11px] font-medium text-[#0e0a1f]/60">{s.label}</p>
            <p
              className={`mt-1 text-[24px] font-extrabold tracking-tight ${s.fg}`}
              style={{ fontFamily: "var(--font-display)" }}
            >
              {s.value}
              {"suffix" in s && (
                <span className="text-[11px] font-medium text-[#0e0a1f]/40">
                  {s.suffix}
                </span>
              )}
            </p>
          </div>
        ))}
      </section>

      {/* Filters */}
      <section className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.06] pb-3">
        <div className="flex items-center gap-1 overflow-x-auto rounded-full border border-black/[0.06] bg-white p-1">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-1.5 text-[12.5px] font-semibold transition ${
                filter === f ? "bg-[#0e0a1f] text-white" : "text-[#5b5b62]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <button className="inline-flex items-center gap-2 rounded-full border border-black/[0.06] bg-white px-3 py-2 text-[11.5px] font-semibold text-[#5b5b62]">
          <Filter className="h-3.5 w-3.5" /> Sort: Newest
        </button>
      </section>

      {/* Submissions list */}
      <section className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        {filtered.map((s, i) => {
          const Meta = statusMeta[s.status];
          const Icon = Meta.icon;
          const Platform = s.platform === "TikTok" ? Music2 : InstagramIcon;
          const pct = s.likesTarget
            ? Math.min(100, Math.round((s.likesCurrent / s.likesTarget) * 100))
            : 0;

          return (
            <motion.article
              key={s.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04, duration: 0.45 }}
              className="overflow-hidden rounded-[20px] border border-black/[0.06] bg-white p-4"
            >
              <div className="flex gap-4">
                <div className="relative h-[110px] w-[88px] shrink-0 overflow-hidden rounded-2xl">
                  <img
                    src={s.cover}
                    alt={s.brief}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-2 top-2 grid h-6 w-6 place-items-center rounded-full bg-black/40 text-white backdrop-blur">
                    <Platform className="h-3 w-3" />
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${Meta.color}`}>
                      <Icon className="h-3 w-3" /> {Meta.label}
                    </span>
                    <span className="text-[10.5px] text-[#8a8a92]">{s.id}</span>
                  </div>
                  <h3 className="mt-1.5 text-[14.5px] font-bold leading-tight text-[#0e0a1f]">
                    {s.brief}
                  </h3>

                  <div className="mt-2 flex items-center gap-4 text-[10.5px] text-[#5b5b62]">
                    <span className="inline-flex items-center gap-1">
                      <Heart className="h-3 w-3 text-[#ff4f7d]" /> {formatNum(s.likesCurrent)} / {formatNum(s.likesTarget)}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Eye className="h-3 w-3" /> {formatNum(s.views)}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MessageSquare className="h-3 w-3" /> {s.comments}
                    </span>
                  </div>

                  {/* Progress */}
                  {s.status === "earning" && (
                    <div className="mt-3">
                      <div className="h-1.5 overflow-hidden rounded-full bg-black/[0.05]">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                          className="h-full rounded-full bg-gradient-to-r from-[#ff7a2a] to-[#ff4f7d]"
                        />
                      </div>
                      <div className="mt-1.5 flex items-center justify-between text-[10.5px] text-[#5b5b62]">
                        <span>{pct}% to payout cap</span>
                        <span className="inline-flex items-center gap-1 text-[#1f9a4d]">
                          <TrendingUp className="h-3 w-3" /> ${s.payout} earned
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-black/[0.05] pt-3 text-[11.5px]">
                <span className="text-[#8a8a92]">
                  Submitted {s.submitted} · <b className="text-[#0e0a1f]">{s.eta}</b>
                </span>
                <button className="inline-flex items-center gap-1 font-semibold text-[#7B3FE4] hover:underline">
                  Open <ExternalLink className="h-3 w-3" />
                </button>
              </div>
            </motion.article>
          );
        })}
      </section>

      {filtered.length === 0 && (
        <p className="rounded-[20px] border border-dashed border-black/10 p-10 text-center text-[13px] text-[#8a8a92]">
          No submissions match this filter yet.
        </p>
      )}
    </div>
  );
}
