"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  XCircle,
  Heart,
  Music2,
  Flag,
  AlertTriangle,
  Play,
  ExternalLink,
  Clock,
  ShieldAlert,
  MessageSquare,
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

type Submission = {
  id: string;
  creator: string;
  handle: string;
  avatar: string;
  brief: string;
  platform: "TikTok" | "Instagram";
  postUrl: string;
  thumbnail: string;
  likes: string;
  views: string;
  submittedAt: string;
  flags: string[];
  status: "pending" | "approved" | "rejected";
  notes?: string;
};

const seed: Submission[] = [
  {
    id: "S-2049",
    creator: "Lassy Chester",
    handle: "@thedoglife",
    avatar: "LC",
    brief: "Funny pet voiceover trend",
    platform: "TikTok",
    postUrl: "https://tiktok.com/@thedoglife/video/123",
    thumbnail:
      "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=600&q=80&auto=format&fit=crop",
    likes: "12.4k",
    views: "98k",
    submittedAt: "2m ago",
    flags: [],
    status: "pending",
  },
  {
    id: "S-2048",
    creator: "Maya R.",
    handle: "@morningritual",
    avatar: "MR",
    brief: "Aesthetic GRWM short",
    platform: "Instagram",
    postUrl: "https://instagram.com/p/abc",
    thumbnail:
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600&q=80&auto=format&fit=crop",
    likes: "4.1k",
    views: "32k",
    submittedAt: "14m ago",
    flags: ["Possible reposted clip", "No #softstudioGRWM hashtag"],
    status: "pending",
  },
  {
    id: "S-2047",
    creator: "Quick Bites",
    handle: "@quickrecipes",
    avatar: "QR",
    brief: "Cooking dupe in 60 seconds",
    platform: "Instagram",
    postUrl: "https://instagram.com/p/xyz",
    thumbnail:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&q=80&auto=format&fit=crop",
    likes: "21.8k",
    views: "189k",
    submittedAt: "32m ago",
    flags: [],
    status: "pending",
  },
  {
    id: "S-2046",
    creator: "React Queen",
    handle: "@reactqueen",
    avatar: "RQ",
    brief: "POV reaction to viral clip",
    platform: "TikTok",
    postUrl: "https://tiktok.com/@reactqueen/video/456",
    thumbnail:
      "https://images.unsplash.com/photo-1496449903678-68ddcb189a24?w=600&q=80&auto=format&fit=crop",
    likes: "8.9k",
    views: "67k",
    submittedAt: "1h ago",
    flags: [],
    status: "approved",
  },
];

const TABS = ["Pending", "Approved", "Rejected", "Flagged"] as const;

export default function AdminSubmissions() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Pending");
  const [submissions, setSubmissions] = useState<Submission[]>(seed);
  const [active, setActive] = useState<Submission | null>(seed[0]);

  const filtered = submissions.filter((s) => {
    if (tab === "Pending") return s.status === "pending";
    if (tab === "Approved") return s.status === "approved";
    if (tab === "Rejected") return s.status === "rejected";
    if (tab === "Flagged") return s.flags.length > 0;
    return true;
  });

  function update(id: string, status: Submission["status"]) {
    setSubmissions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status } : s))
    );
    if (active?.id === id) {
      const next = submissions.find(
        (s) => s.id !== id && s.status === "pending"
      );
      setActive(next ?? null);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1
          className="text-[clamp(1.6rem,2.6vw,2.2rem)] font-extrabold leading-[1.05]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Submission review
        </h1>
        <p className="mt-1 text-[13px] text-black/55">
          Approve creators&apos; posts to release their payout. Auto-approval
          kicks in after 48h if you don&apos;t act.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1 rounded-full border border-black/10 bg-[#f8f6f4] p-1">
          {TABS.map((t) => {
            const count =
              t === "Pending"
                ? submissions.filter((s) => s.status === "pending").length
                : t === "Approved"
                ? submissions.filter((s) => s.status === "approved").length
                : t === "Rejected"
                ? submissions.filter((s) => s.status === "rejected").length
                : submissions.filter((s) => s.flags.length > 0).length;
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
                {t === "Flagged" && <ShieldAlert className="h-3 w-3" />}
                {t}
                <span
                  className={`rounded-full px-1.5 text-[10px] ${
                    tab === t
                      ? "bg-white/20 text-white"
                      : "bg-black/[0.06] text-black/55"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-[#f8f6f4] px-3 py-1.5 text-[11.5px] text-black/55 sm:ml-auto">
          <Clock className="h-3.5 w-3.5" />
          Avg review time: <span className="font-bold text-ink">4m 12s</span>
        </div>
      </div>

      {/* Body — split view */}
      <div className="grid gap-5 lg:grid-cols-[400px_1fr]">
        {/* Queue list */}
        <div
          className="flex max-h-[480px] flex-col gap-2 overflow-y-auto rounded-2xl border border-black/[0.07] bg-white p-3 lg:max-h-[720px]">
          {filtered.length === 0 && (
            <p className="px-3 py-8 text-center text-[12px] text-black/45">
              Nothing here. Take a break ☕
            </p>
          )}
          {filtered.map((s) => {
            const Icon = s.platform === "TikTok" ? Music2 : InstagramIcon;
            const isActive = active?.id === s.id;
            return (
              <button
                key={s.id}
                onClick={() => setActive(s)}
                className={`flex items-center gap-3 rounded-xl border p-3 text-left transition ${
                  isActive
                    ? "border-[#7B3FE4]/40 bg-[#7B3FE4]/[0.06]"
                    : "border-black/[0.07] bg-white hover:bg-[#f8f6f4]"
                }`}
              >
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg">
                  <img
                    src={s.thumbnail}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute inset-0 grid place-items-center bg-black/30">
                    <Play className="h-4 w-4 text-white/85" fill="white" />
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-gradient-to-br from-[#7B3FE4] to-[#ff4f7d] text-[9px] font-bold">
                      {s.avatar}
                    </span>
                    <p className="truncate text-[12.5px] font-semibold">
                      {s.handle}
                    </p>
                    <Icon className="h-3 w-3 text-black/45" />
                  </div>
                  <p className="truncate text-[11px] text-black/55">{s.brief}</p>
                  <div className="mt-1 flex items-center gap-2 text-[10.5px] text-black/45">
                    <span className="inline-flex items-center gap-0.5">
                      <Heart className="h-2.5 w-2.5" /> {s.likes}
                    </span>
                    <span>·</span>
                    <span>{s.submittedAt}</span>
                    {s.flags.length > 0 && (
                      <span className="ml-auto inline-flex items-center gap-0.5 rounded-full bg-[#ff4f7d]/15 px-1.5 py-0.5 text-[9.5px] font-bold text-[#ff9bb3]">
                        <Flag className="h-2.5 w-2.5" /> {s.flags.length}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Detail viewer */}
        <div className="flex flex-col gap-4">
          {active ? (
            <SubmissionDetail
              s={active}
              onApprove={() => update(active.id, "approved")}
              onReject={() => update(active.id, "rejected")}
            />
          ) : (
            <div className="grid h-[400px] place-items-center rounded-2xl border border-dashed border-black/10 bg-[#f8f6f4] text-[13px] text-black/45">
              Select a submission from the queue to review
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function SubmissionDetail({
  s,
  onApprove,
  onReject,
}: {
  s: Submission;
  onApprove: () => void;
  onReject: () => void;
}) {
  const [reason, setReason] = useState("");
  const [showReject, setShowReject] = useState(false);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={s.id}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid gap-4"
      >
        {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-black/[0.07] bg-white p-4">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-[#7B3FE4] to-[#ff4f7d] text-[12px] font-bold">
              {s.avatar}
            </span>
            <div>
              <p className="text-[13.5px] font-bold text-ink">
                {s.creator}{" "}
                <span className="text-black/45">{s.handle}</span>
              </p>
              <p className="text-[11.5px] text-black/55">
                {s.id} · {s.brief}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={s.postUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-black/10 bg-black/[0.04] px-3 py-1.5 text-[11.5px] font-semibold transition hover:bg-black/[0.08] text-ink"
            >
              <ExternalLink className="h-3 w-3" /> Open post
            </a>
            <button className="grid h-9 w-9 place-items-center rounded-full border border-black/10 bg-black/[0.04] text-black/65 transition hover:text-ink">
              <MessageSquare className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Player + meta */}
        <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
          <div className="relative aspect-[9/14] overflow-hidden rounded-2xl border border-black/[0.07]">
            <img
              src={s.thumbnail}
              alt=""
              className="h-full w-full object-cover"
            />
            <button className="absolute inset-0 grid place-items-center bg-black/30 transition hover:bg-black/40">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-white/95 text-[#0e0a1f]">
                <Play className="h-6 w-6" fill="currentColor" />
              </span>
            </button>
            <div className="absolute inset-x-3 bottom-3 flex items-center justify-between text-[11px] font-semibold text-white">
              <span className="inline-flex items-center gap-1 rounded-full bg-black/55 px-2 py-1 backdrop-blur">
                <Heart className="h-3 w-3" /> {s.likes}
              </span>
              <span className="rounded-full bg-black/55 px-2 py-1 backdrop-blur">
                {s.views} views
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {/* QA checklist (auto + manual) */}
              <div className="rounded-2xl border border-black/[0.07] bg-white p-4">
              <p className="mb-3 text-[10.5px] font-bold uppercase tracking-[0.16em] text-black/45">
                Auto compliance check
              </p>
              <ul className="grid gap-2">
                {[
                  { label: "Vertical 9:16 ratio", ok: true },
                  { label: "Length within 12-24s", ok: true },
                  { label: "Required hashtag #petparade", ok: s.flags.length === 0 },
                  { label: "Brand tag @petparade.co", ok: true },
                  { label: "No competitor mentions", ok: true },
                  { label: "Original (not reposted)", ok: s.flags.length === 0 },
                ].map((c) => (
                  <li
                    key={c.label}
                    className="flex items-center gap-2 text-[12.5px]"
                  >
                    {c.ok ? (
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#1f9a4d]" />
                    ) : (
                      <AlertTriangle className="h-3.5 w-3.5 text-[#ff4f7d]" />
                    )}
                    <span className={c.ok ? "text-black/75" : "text-[#ff4f7d]"}>
                      {c.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {s.flags.length > 0 && (
              <div className="rounded-2xl border border-[#ff4f7d]/30 bg-[#ff4f7d]/[0.08] p-4">
                <div className="flex items-center gap-2 text-[#ff9bb3]">
                  <ShieldAlert className="h-4 w-4" />
                  <p className="text-[12.5px] font-bold">
                    {s.flags.length} reviewer flag{s.flags.length > 1 ? "s" : ""}
                  </p>
                </div>
                <ul className="mt-2 grid gap-1 text-[12px] text-black/75">
                  {s.flags.map((f, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-[#ff9bb3]">•</span> {f}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="grid grid-cols-3 gap-2">
              {[
                { label: "Likes", value: s.likes, color: "text-[#ff4f7d]" },
                { label: "Views", value: s.views, color: "text-[#0070cc]" },
                {
                  label: "Payout",
                  value: "$172.40",
                  color: "text-[#1f9a4d]",
                },
              ].map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-black/[0.07] bg-[#f8f6f4] p-3"
                >
                  <p className="text-[10.5px] uppercase tracking-wider text-black/45">
                    {m.label}
                  </p>
                  <p className={`mt-0.5 text-[16px] font-extrabold ${m.color}`}>
                    {m.value}
                  </p>
                </div>
              ))}
            </div>

            {showReject && (
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Reason for rejection (sent to creator)…"
                rows={3}
                className="rounded-xl border border-[#ff4f7d]/30 bg-[#ff4f7d]/[0.04] px-4 py-3 text-[12.5px] text-ink placeholder-black/35 outline-none focus:border-[#ff4f7d]/50"
              />
            )}

            <div className="flex flex-wrap gap-2">
              <button
                onClick={onApprove}
                disabled={s.status !== "pending"}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#1f9a4d] to-[#9bdc63] py-3 text-[12.5px] font-extrabold text-[#0a0716] transition hover:opacity-95 disabled:opacity-40"
              >
                <CheckCircle2 className="h-4 w-4" />
                {s.status === "approved" ? "Approved ✓" : "Approve & release payout"}
              </button>
              <button
                onClick={() => {
                  if (showReject) onReject();
                  else setShowReject(true);
                }}
                disabled={s.status !== "pending"}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#ff4f7d]/40 bg-[#ff4f7d]/[0.06] px-5 py-3 text-[12.5px] font-bold text-[#ff9bb3] transition hover:bg-[#ff4f7d]/15 disabled:opacity-40"
              >
                <XCircle className="h-4 w-4" />
                {showReject ? "Confirm reject" : "Reject"}
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
