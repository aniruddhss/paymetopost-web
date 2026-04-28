"use client";

import { use, useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Sparkles,
  Heart,
  Hourglass,
  Music2,
  Star,
  CheckCircle2,
  XCircle,
  ListChecks,
  FileText,
  Hash,
  PlayCircle,
  Bookmark,
  Share2,
  ShieldCheck,
  Users,
  Wallet,
  Calendar,
  Flame,
  ChevronDown,
  Lightbulb,
  Link2,
  UploadCloud,
  Download,
  Send,
  Eye,
  Gift,
  Calculator,
  TrendingUp,
} from "lucide-react";
import { getBrief, type Brief } from "../data";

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

export default function BriefDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const brief = getBrief(id);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [accepted, setAccepted] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [submitUrl, setSubmitUrl] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [checks, setChecks] = useState<Record<number, boolean>>({});

  if (!brief) return notFound();

  const PlatformIcon = brief.platform === "TikTok" ? Music2 : InstagramIcon;
  const fillPct = Math.round((brief.videosClaimed / brief.videosNeeded) * 100);

  return (
    <div className="flex flex-col gap-6">
      {/* Breadcrumb / back */}
      <div className="flex items-center justify-between">
        <Link
          href="/dashboard/briefs"
          className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#5b5b62] transition hover:text-[#0e0a1f]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to all tasks
        </Link>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setBookmarked((b) => !b)}
            className={`grid h-9 w-9 place-items-center rounded-full border border-black/[0.06] bg-white transition ${
              bookmarked ? "text-[#ff7a2a]" : "text-[#5b5b62] hover:text-[#0e0a1f]"
            }`}
            aria-label="Save task"
          >
            <Bookmark className="h-4 w-4" fill={bookmarked ? "currentColor" : "none"} />
          </button>
          <button
            className="grid h-9 w-9 place-items-center rounded-full border border-black/[0.06] bg-white text-[#5b5b62] transition hover:text-[#0e0a1f]"
            aria-label="Share"
          >
            <Share2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#0e0a1f] to-[#2c1d57] p-6 text-white md:p-8">
        <div className="pointer-events-none absolute -right-12 -top-16 h-72 w-72 rounded-full bg-[#ff7a2a]/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-12 h-72 w-72 rounded-full bg-[#7B3FE4]/30 blur-3xl" />

        <div className="relative grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[10.5px] font-bold ${brief.badge.color}`}
              >
                <Sparkles className="h-3 w-3" /> {brief.badge.label}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/[0.08] px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-white/70 ring-1 ring-white/10">
                <PlatformIcon className="h-3 w-3" /> {brief.platform}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/[0.08] px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-white/70 ring-1 ring-white/10">
                {brief.type}
              </span>
              <span className="text-[11.5px] text-white/50">{brief.postedAt}</span>
            </div>

            <h1
              className="mt-4 text-[clamp(1.8rem,3.4vw,2.8rem)] font-extrabold leading-[1.05]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {brief.title}
            </h1>
            <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-white/75">
              {brief.summary}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 rounded-full bg-white/[0.06] px-3 py-1.5 text-[12px] ring-1 ring-white/10">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-gradient-to-br from-[#ff7a2a] to-[#ff4f7d] text-[10px] font-extrabold">
                  {brief.brand
                    .split(" ")
                    .map((w) => w[0])
                    .slice(0, 2)
                    .join("")}
                </span>
                <span className="font-semibold">{brief.brand}</span>
                <span className="text-white/50">· {brief.brandTagline}</span>
              </div>
              <div className="inline-flex items-center gap-1 rounded-full bg-[#1f9a4d]/20 px-3 py-1 text-[11px] font-bold text-[#9bf2bf] ring-1 ring-[#1f9a4d]/30">
                <ShieldCheck className="h-3 w-3" /> Approved task
              </div>
            </div>
          </div>

          {/* Right summary card */}
          <div className="relative overflow-hidden rounded-2xl bg-white/[0.06] p-5 ring-1 ring-white/10 backdrop-blur">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-white/50">
                  Earn
                </p>
                <p
                  className={`bg-gradient-to-r ${brief.accent} bg-clip-text text-[36px] font-extrabold leading-none tracking-tight text-transparent`}
                >
                  {brief.pay}
                </p>
                <p className="mt-1 text-[12px] text-white/60">
                  {brief.payNote} · {brief.cap}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-white/50">
                  Match
                </p>
                <p className="text-[28px] font-extrabold leading-none">{brief.match}%</p>
              </div>
            </div>

            {/* Slot fill bar — custom UI */}
            <div className="mt-5">
              <div className="flex items-center justify-between text-[11px] text-white/60">
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-3 w-3" /> Creator spots
                </span>
              </div>
              <div className="mt-1.5 flex gap-1">
                {Array.from({ length: brief.videosNeeded }).map((_, i) => (
                  <span
                    key={i}
                    className={`h-2.5 flex-1 rounded-full ${
                      i < brief.videosClaimed
                        ? "bg-gradient-to-r from-[#ffb076] to-[#ff7a2a]"
                        : "bg-white/10"
                    }`}
                  />
                ))}
              </div>
              <p className="mt-2 text-[11px] text-white/50">
                {fillPct}% filled
              </p>
            </div>

            <button
              onClick={() => setAccepted(true)}
              disabled={accepted}
              className={`mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full py-3 text-[13.5px] font-bold transition ${
                accepted
                  ? "bg-[#1f9a4d] text-white"
                  : "bg-white text-[#0e0a1f] hover:scale-[1.01]"
              }`}
            >
              {accepted ? (
                <>
                  <CheckCircle2 className="h-4 w-4" /> Task taken — see in My Tasks
                </>
              ) : (
                <>
                  <Flame className="h-4 w-4" /> Take this task
                </>
              )}
            </button>
            <p className="mt-2 text-center text-[10.5px] text-white/45">
              Taking the task holds your spot for 24 hours. Post your video within {brief.duration}.
            </p>
          </div>
        </div>
      </section>

      {/* Quick facts strip */}
      <section className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          {
            label: "Total budget",
            value: brief.totalBudget,
            icon: Wallet,
            color: "text-[#1f9a4d] bg-[#1f9a4d]/10",
          },
          {
            label: "Time to post",
            value: brief.duration,
            icon: Hourglass,
            color: "text-[#ff7a2a] bg-[#ff7a2a]/10",
          },
          {
            label: "Min followers",
            value: brief.followersMin,
            icon: Users,
            color: "text-[#7B3FE4] bg-[#7B3FE4]/10",
          },
          {
            label: "When you get paid",
            value: brief.payoutWindow,
            icon: Calendar,
            color: "text-[#41abff] bg-[#41abff]/10",
          },
        ].map((f) => {
          const Icon = f.icon;
          return (
            <div
              key={f.label}
              className="rounded-2xl border border-black/[0.06] bg-white p-4"
            >
              <div className="flex items-center gap-2">
                <span className={`grid h-8 w-8 place-items-center rounded-lg ${f.color}`}>
                  <Icon className="h-4 w-4" />
                </span>
                <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#8a8a92]">
                  {f.label}
                </p>
              </div>
              <p className="mt-2 text-[14px] font-bold leading-snug text-[#0e0a1f]">
                {f.value}
              </p>
            </div>
          );
        })}
      </section>

      {/* Pay breakdown — transparent earnings calculator */}
      <PayBreakdown brief={brief} />

      {/* Two column body */}
      <section className="grid gap-6 lg:grid-cols-[1.55fr_1fr]">
        <div className="flex flex-col gap-6">
          {/* Cover */}
          <div className="relative h-[260px] overflow-hidden rounded-[24px]">
            <img
              src={brief.cover}
              alt={brief.title}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {brief.niches.map((n) => (
                  <span
                    key={n}
                    className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#0e0a1f]"
                  >
                    {n}
                  </span>
                ))}
              </div>
              <button className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-[11.5px] font-semibold text-[#0e0a1f]">
                <PlayCircle className="h-3.5 w-3.5" /> Watch task video
              </button>
            </div>
          </div>

          {/* Requirements */}
          <div className="rounded-[24px] border border-black/[0.06] bg-white p-6">
            <div className="mb-4 flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#0e0a1f] text-white">
                <ListChecks className="h-4 w-4" />
              </span>
              <h2 className="text-[18px] font-bold text-[#0e0a1f]">Task rules</h2>
              <span className="ml-auto rounded-full bg-[#7B3FE4]/10 px-2.5 py-0.5 text-[10.5px] font-bold text-[#7B3FE4]">
                {Object.values(checks).filter(Boolean).length}/{brief.requirements.length} done
              </span>
            </div>
            <p className="mb-3 text-[12.5px] text-[#5b5b62]">
              Tick each rule once your post follows it. All boxes must be
              ticked before you send your post.
            </p>
            <ul className="grid gap-2.5">
              {brief.requirements.map((r, i) => {
                const on = !!checks[i];
                return (
                  <li key={i}>
                    <button
                      type="button"
                      onClick={() =>
                        setChecks((c) => ({ ...c, [i]: !c[i] }))
                      }
                      className={`flex w-full items-start gap-3 rounded-xl px-4 py-3 text-left text-[13px] transition ${
                        on
                          ? "border border-[#7B3FE4]/30 bg-[#7B3FE4]/[0.06] text-[#0e0a1f]"
                          : "border border-transparent bg-[#fbf9f7] text-[#1a1a1c] hover:bg-black/[0.03]"
                      }`}
                    >
                      <span
                        className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border transition ${
                          on
                            ? "border-[#7B3FE4] bg-[#7B3FE4] text-white"
                            : "border-black/20 bg-white text-transparent"
                        }`}
                        aria-hidden
                      >
                        <CheckCircle2 className="h-3 w-3" strokeWidth={3} />
                      </span>
                      <span className={on ? "line-through opacity-70" : ""}>{r}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Do / Dont */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-[20px] border border-[#1f9a4d]/20 bg-[#e8f5d9]/40 p-5">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#1f9a4d]">
                <CheckCircle2 className="h-3.5 w-3.5" /> Do
              </div>
              <ul className="grid gap-2">
                {brief.doList.map((d, i) => (
                  <li key={i} className="flex gap-2 text-[12.5px] text-[#1a1a1c]">
                    <span className="text-[#1f9a4d]">✓</span> {d}
                  </li>
                ))}
                {brief.doList.length === 0 && (
                  <li className="text-[12px] italic text-[#5b5b62]">
                    No specific dos listed.
                  </li>
                )}
              </ul>
            </div>
            <div className="rounded-[20px] border border-[#ff4f7d]/20 bg-[#ffeede]/40 p-5">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#ff4f7d]">
                <XCircle className="h-3.5 w-3.5" /> Don&apos;t
              </div>
              <ul className="grid gap-2">
                {brief.dontList.map((d, i) => (
                  <li key={i} className="flex gap-2 text-[12.5px] text-[#1a1a1c]">
                    <span className="text-[#ff4f7d]">✗</span> {d}
                  </li>
                ))}
                {brief.dontList.length === 0 && (
                  <li className="text-[12px] italic text-[#5b5b62]">
                    No specific don&apos;ts listed.
                  </li>
                )}
              </ul>
            </div>
          </div>

          {/* Assets + Submit work */}
          <div className="grid gap-4 md:grid-cols-2">
            {/* Assets */}
            <div className="rounded-[20px] border border-black/[0.06] bg-white p-5">
              <div className="mb-3 flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#7B3FE4]/10 text-[#7B3FE4]">
                  <Download className="h-4 w-4" />
                </span>
                <h3 className="text-[15px] font-bold text-[#0e0a1f]">Assets</h3>
              </div>
              <p className="mb-3 text-[12px] text-[#5b5b62]">
                Logo, audio and helper files for this task.
              </p>
              <button className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-black/15 bg-[#fbf9f7] px-4 py-3 text-[12.5px] font-semibold text-[#0e0a1f] transition hover:border-[#7B3FE4]/40 hover:bg-[#7B3FE4]/[0.04]">
                <Download className="h-3.5 w-3.5" /> Download logo &amp; audio
              </button>
              <ul className="mt-3 grid gap-1.5 text-[11.5px] text-[#5b5b62]">
                <li>· task-details.pdf · 240 KB</li>
                <li>· logo-pack.zip · 1.4 MB</li>
                <li>· audio.mp3 · 820 KB</li>
              </ul>
            </div>

            {/* Submit work */}
            <div className="rounded-[20px] border border-black/[0.06] bg-white p-5">
              <div className="mb-3 flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-[#832BFF] to-[#607CE9] text-white">
                  <UploadCloud className="h-4 w-4" />
                </span>
                <h3 className="text-[15px] font-bold text-[#0e0a1f]">
                  Send your post
                </h3>
              </div>
              {!accepted ? (
                <p className="rounded-xl bg-[#fbf9f7] px-3 py-3 text-[12px] text-[#5b5b62]">
                  Take this task to unlock the submit form.
                </p>
              ) : submitted ? (
                <div className="flex items-start gap-2 rounded-xl border border-[#1f9a4d]/30 bg-[#1f9a4d]/[0.06] px-3 py-3 text-[12.5px] text-[#1f9a4d]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    Sent for review — you will get a message once it is
                    approved (usually within 24 hours).
                  </span>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!submitUrl) return;
                    setSubmitted(true);
                  }}
                  className="flex flex-col gap-3"
                >
                  <label className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#5b5b62]">
                    Post URL
                  </label>
                  <div className="relative">
                    <Link2 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8a8a92]" />
                    <input
                      type="url"
                      required
                      value={submitUrl}
                      onChange={(e) => setSubmitUrl(e.target.value)}
                      placeholder="https://www.tiktok.com/@you/video/..."
                      className="h-11 w-full rounded-xl border border-black/[0.08] bg-white pl-10 pr-3 text-[13px] outline-none transition focus:border-[#7B3FE4]/40 focus:ring-2 focus:ring-[#7B3FE4]/15"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7B3FE4] to-[#5e2bbd] text-[13px] font-bold text-white transition hover:opacity-95"
                  >
                    <Send className="h-4 w-4" /> Send for review
                  </button>
                  <p className="text-[10.5px] text-[#8a8a92]">
                    Make sure every rule above is checked before sending.
                  </p>
                </form>
              )}
            </div>
          </div>

          {/* Examples */}
          {brief.examples.length > 0 && (
            <div className="rounded-[24px] border border-black/[0.06] bg-white p-6">
              <div className="mb-4 flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#7B3FE4]/10 text-[#7B3FE4]">
                  <Star className="h-4 w-4" />
                </span>
                <h2 className="text-[18px] font-bold text-[#0e0a1f]">
                  Examples
                </h2>
              </div>
              <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                {brief.examples.map((e) => (
                  <motion.div
                    key={e.id}
                    whileHover={{ y: -3 }}
                    className="group relative aspect-[9/14] overflow-hidden rounded-2xl"
                  >
                    <img src={e.src} alt="" className="h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <button className="absolute inset-0 grid place-items-center opacity-0 transition group-hover:opacity-100">
                      <span className="grid h-12 w-12 place-items-center rounded-full bg-white/90 text-[#0e0a1f]">
                        <PlayCircle className="h-6 w-6" />
                      </span>
                    </button>
                    <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-[11px] font-semibold text-white">
                      <span className="truncate">{e.creator}</span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-black/55 px-2 py-0.5 backdrop-blur">
                        <Heart className="h-2.5 w-2.5" /> {e.likes}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Hooks */}
          {brief.hooks.length > 0 && (
            <div className="rounded-[24px] border border-black/[0.06] bg-white p-6">
              <div className="mb-3 flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#ff7a2a]/10 text-[#ff7a2a]">
                  <Lightbulb className="h-4 w-4" />
                </span>
                <h2 className="text-[18px] font-bold text-[#0e0a1f]">Hook ideas</h2>
                <span className="ml-auto text-[11px] text-[#5b5b62]">
                  Tap to copy — or write your own
                </span>
              </div>
              <div className="flex flex-col gap-2">
                {brief.hooks.map((h, i) => (
                  <button
                    key={i}
                    className="flex items-start justify-between gap-3 rounded-xl border border-dashed border-black/10 bg-[#fbf9f7] px-4 py-3 text-left text-[13px] text-[#0e0a1f] transition hover:border-[#ff7a2a]/40 hover:bg-white"
                  >
                    <span className="flex-1">&ldquo;{h}&rdquo;</span>
                    <span className="text-[10.5px] font-semibold uppercase tracking-wider text-[#ff7a2a]">
                      Copy
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* FAQ */}
          {brief.faq.length > 0 && (
            <div className="rounded-[24px] border border-black/[0.06] bg-white p-6">
              <h2 className="mb-3 text-[18px] font-bold text-[#0e0a1f]">FAQ</h2>
              <div className="flex flex-col">
                {brief.faq.map((f, i) => {
                  const open = openFaq === i;
                  return (
                    <button
                      key={i}
                      onClick={() => setOpenFaq(open ? null : i)}
                      className="flex flex-col border-b border-black/[0.05] py-3 text-left last:border-b-0"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-[13.5px] font-semibold text-[#0e0a1f]">
                          {f.q}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 text-[#8a8a92] transition ${
                            open ? "rotate-180" : ""
                          }`}
                        />
                      </div>
                      {open && (
                        <p className="mt-2 text-[12.5px] leading-relaxed text-[#5b5b62]">
                          {f.a}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Right column: hashtags, audio, similar */}
        <aside className="flex flex-col gap-4">
          <div className="rounded-[20px] border border-black/[0.06] bg-white p-5">
            <div className="mb-3 flex items-center gap-2">
              <Hash className="h-4 w-4 text-[#7B3FE4]" />
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8a8a92]">
                Hashtags to use
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {brief.hashtags.map((h) => (
                <span
                  key={h}
                  className="rounded-full bg-[#7B3FE4]/8 px-2.5 py-1 text-[11.5px] font-semibold text-[#7B3FE4]"
                >
                  {h}
                </span>
              ))}
            </div>
          </div>

          {brief.audio && (
            <div className="rounded-[20px] border border-black/[0.06] bg-white p-5">
              <div className="mb-2 flex items-center gap-2">
                <Music2 className="h-4 w-4 text-[#0e0a1f]" />
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8a8a92]">
                  Audio
                </p>
              </div>
              <p className="text-[13px] text-[#1a1a1c]">{brief.audio}</p>
            </div>
          )}

          <div className="rounded-[20px] border border-black/[0.06] bg-white p-5">
            <div className="mb-3 flex items-center gap-2">
              <FileText className="h-4 w-4 text-[#0e0a1f]" />
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8a8a92]">
                Task files
              </p>
            </div>
            <ul className="grid gap-2 text-[12.5px] text-[#1a1a1c]">
              {[
                "task-details.pdf",
                "style-guide.pdf",
                "logo-pack.zip",
              ].map((file) => (
                <li
                  key={file}
                  className="flex items-center justify-between rounded-lg border border-black/[0.06] px-3 py-2"
                >
                  <span className="truncate">{file}</span>
                  <button className="text-[11px] font-semibold text-[#7B3FE4]">
                    Download
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[20px] bg-gradient-to-br from-[#0e0a1f] to-[#2c1d57] p-5 text-white">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#b3a4ff]">
              Speed bonus
            </p>
            <p className="mt-1 text-[13px] leading-snug">
              Post within{" "}
              <span className="font-bold text-[#ffb076]">12 hours</span> of taking the task and
              we will pay you{" "}
              <span className="font-bold text-[#ffb076]">1.5x</span> on your first 5,000
              likes.
            </p>
          </div>
        </aside>
      </section>

      {/* Sticky bottom apply bar (mobile) */}
      <div className="sticky bottom-3 z-30 flex items-center justify-between gap-3 rounded-2xl border border-black/[0.06] bg-white p-3 shadow-[0_8px_30px_-12px_rgba(20,12,8,0.18)] lg:hidden">
        <div>
          <p
            className={`bg-gradient-to-r ${brief.accent} bg-clip-text text-[18px] font-extrabold leading-none text-transparent`}
          >
            {brief.pay}
          </p>
          <p className="text-[10.5px] text-[#8a8a92]">
            {brief.payNote} · {brief.cap}
          </p>
        </div>
        <button
          onClick={() => setAccepted(true)}
          disabled={accepted}
          className={`flex-1 rounded-full py-3 text-[13px] font-bold transition ${
            accepted ? "bg-[#1f9a4d] text-white" : "bg-[#0e0a1f] text-white"
          }`}
        >
          {accepted ? "Taken ✓" : "Take task"}
        </button>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────
// PayBreakdown — transparent earnings calculator on every task detail page.
// Shows: per-like rate, per-view rate, base earnings, optional bonus,
// and total potential earnings.
// ────────────────────────────────────────────────────────────────────────
function PayBreakdown({ brief }: { brief: Brief }) {
  // Fall back to parsing the pay string for older briefs that don't yet
  // declare explicit perLikeRate / perViewRate.
  const perLike =
    brief.perLikeRate ?? (brief.payNote === "per like" ? parseFloat(brief.pay.replace("$", "")) || 0 : 0);
  const perView = brief.perViewRate ?? 0;
  const proj = brief.projection ?? { likes: 8000, views: 160000 };
  const cap = brief.capAmount ?? Number.POSITIVE_INFINITY;

  const [likes, setLikes] = useState(proj.likes);
  const [views, setViews] = useState(proj.views);

  const likesEarn = likes * perLike;
  const viewsEarn = views * perView;
  const baseRaw = likesEarn + viewsEarn;
  const baseCapped = Math.min(baseRaw, cap);
  const cappedHit = baseRaw > cap;

  const bonusHits =
    !!brief.bonus &&
    (brief.bonus.metric === "likes" ? likes : views) >= brief.bonus.threshold;
  const bonusAmount = bonusHits ? brief.bonus!.amount : 0;

  const total = baseCapped + bonusAmount;

  const fmt = (n: number) =>
    `$${n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  return (
    <section className="rounded-[24px] border border-black/[0.06] bg-white p-6">
      <div className="mb-4 flex items-center gap-2">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#1f9a4d]/10 text-[#1f9a4d]">
          <Calculator className="h-4 w-4" />
        </span>
        <h2 className="text-[18px] font-bold text-[#0e0a1f]">How your pay is worked out</h2>
      </div>
      <p className="mb-5 text-[12.5px] text-[#5b5b62]">
        Move the sliders to see what you could earn at different like / view
        counts. We pay base + bonus when the rules are met.
      </p>

      {/* Rate chips */}
      <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <RateChip
          label="Per like"
          value={perLike > 0 ? `$${perLike.toFixed(3).replace(/0$/, "")}` : "—"}
          icon={Heart}
          color="text-[#ff4f7d] bg-[#ff4f7d]/10"
        />
        <RateChip
          label="Per view"
          value={perView > 0 ? `$${perView.toFixed(4).replace(/0+$/, "")}` : "—"}
          icon={Eye}
          color="text-[#41abff] bg-[#41abff]/10"
        />
        <RateChip
          label="Max per video"
          value={cap === Number.POSITIVE_INFINITY ? "No cap" : `$${cap}`}
          icon={ShieldCheck}
          color="text-[#7B3FE4] bg-[#7B3FE4]/10"
        />
      </div>

      {/* Sliders */}
      <div className="grid gap-4 md:grid-cols-2">
        <SliderRow
          label="Likes"
          icon={Heart}
          value={likes}
          min={0}
          max={Math.max(100000, proj.likes * 4)}
          step={500}
          onChange={setLikes}
          format={(n) => n.toLocaleString()}
          accent="#ff4f7d"
        />
        <SliderRow
          label="Views"
          icon={Eye}
          value={views}
          min={0}
          max={Math.max(2000000, proj.views * 4)}
          step={5000}
          onChange={setViews}
          format={(n) => n.toLocaleString()}
          accent="#41abff"
        />
      </div>

      {/* Calculation rows */}
      <div className="mt-6 overflow-hidden rounded-2xl border border-black/[0.06] bg-[#fbf9f7]">
        <CalcRow
          label={`Likes earnings (${likes.toLocaleString()} × $${perLike})`}
          value={fmt(likesEarn)}
        />
        {perView > 0 && (
          <CalcRow
            label={`Views earnings (${views.toLocaleString()} × $${perView})`}
            value={fmt(viewsEarn)}
          />
        )}
        <CalcRow
          label={cappedHit ? `Base earnings (capped at ${fmt(cap)})` : "Base earnings"}
          value={fmt(baseCapped)}
          strong
        />
        {brief.bonus && (
          <CalcRow
            label={
              <span className="flex items-center gap-1.5">
                <Gift className="h-3.5 w-3.5 text-[#ff7a2a]" />
                Bonus: {brief.bonus.threshold.toLocaleString()} {brief.bonus.metric}{" "}
                within {brief.bonus.withinHours}h
              </span>
            }
            value={
              bonusHits ? (
                <span className="text-[#1f9a4d]">+{fmt(bonusAmount)}</span>
              ) : (
                <span className="text-[#8a8a92]">Not yet</span>
              )
            }
          />
        )}
      </div>

      {/* Total */}
      <div className="mt-4 flex items-center justify-between rounded-2xl bg-gradient-to-r from-[#0e0a1f] to-[#2c1d57] p-5 text-white">
        <div>
          <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-white/55">
            Total potential earnings
          </p>
          <p
            className="mt-1 text-[28px] font-extrabold leading-none tracking-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {fmt(total)}
          </p>
        </div>
        <div className="hidden text-right sm:block">
          <p className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#9bf2bf]">
            <TrendingUp className="h-3 w-3" /> Base + bonus
          </p>
          <p className="mt-1 text-[11px] text-white/55">
            We update this every 24h after you post.
          </p>
        </div>
      </div>
    </section>
  );
}

function RateChip({
  label,
  value,
  icon: Icon,
  color,
}: {
  label: string;
  value: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-black/[0.06] bg-white p-3">
      <span className={`grid h-9 w-9 place-items-center rounded-lg ${color}`}>
        <Icon className="h-4 w-4" />
      </span>
      <div>
        <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#8a8a92]">
          {label}
        </p>
        <p className="text-[16px] font-extrabold text-[#0e0a1f]">{value}</p>
      </div>
    </div>
  );
}

function SliderRow({
  label,
  icon: Icon,
  value,
  min,
  max,
  step,
  onChange,
  format,
  accent,
}: {
  label: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (n: number) => void;
  format: (n: number) => string;
  accent: string;
}) {
  return (
    <div className="rounded-2xl border border-black/[0.06] bg-white p-4">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#5b5b62]">
          <Icon className="h-3.5 w-3.5" style={{ color: accent }} /> {label}
        </span>
        <span className="text-[14px] font-extrabold text-[#0e0a1f]">
          {format(value)}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value, 10))}
        className="mt-3 w-full accent-[var(--c)]"
        style={{ ['--c' as string]: accent }}
      />
      <div className="mt-1 flex justify-between text-[10.5px] text-[#8a8a92]">
        <span>{format(min)}</span>
        <span>{format(max)}</span>
      </div>
    </div>
  );
}

function CalcRow({
  label,
  value,
  strong,
}: {
  label: React.ReactNode;
  value: React.ReactNode;
  strong?: boolean;
}) {
  return (
    <div
      className={`flex items-center justify-between border-b border-black/[0.05] px-4 py-3 last:border-b-0 ${
        strong ? "bg-white" : ""
      }`}
    >
      <span className={`text-[12.5px] ${strong ? "font-bold text-[#0e0a1f]" : "text-[#5b5b62]"}`}>
        {label}
      </span>
      <span className={`text-[13.5px] ${strong ? "font-extrabold text-[#0e0a1f]" : "font-semibold text-[#1a1a1c]"}`}>
        {value}
      </span>
    </div>
  );
}
