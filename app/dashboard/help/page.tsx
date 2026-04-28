"use client";

import { useState } from "react";
import {
  Search,
  Sparkles,
  MessageCircle,
  BookOpen,
  Mail,
  ChevronDown,
  Heart,
  Wallet,
  Shield,
  PlayCircle,
  ArrowUpRight,
} from "lucide-react";

const faqs = [
  {
    q: "How is my pay-per-like money worked out?",
    a: "Each post-a-video task has a fixed price per like (for example $0.04). Once your post passes review, you earn that price for every like, up to the task's max amount. We check likes from the platform every 60 seconds.",
  },
  {
    q: "When do I get paid?",
    a: "Pay is sent every Monday for any task that has finished its 7-day like count. You can also ask for an early send once you have over $50 in your balance.",
  },
  {
    q: "What is the difference between Post a video and Run an account?",
    a: "Post a video tasks are one-off videos. You get paid per like up to a max amount. Run an account tasks are monthly — you look after a full social account and get a flat monthly pay, plus extra when posts get lots of likes and views.",
  },
  {
    q: "Why was my post rejected?",
    a: "Posts can be rejected if they miss the task tags, use the wrong audio, have a watermark from another platform, or do not follow the safety rules. You will always get a clear reason and one free chance to fix and re-send.",
  },
  {
    q: "What is special about this early phase?",
    a: "We are still improving pay speed, task matching, and the post tools. To say thanks for testing, you keep every dollar you earn AND we cover all the fees when you take your money out.",
  },
  {
    q: "Can I delete a draft post?",
    a: "Yes — open the draft from My Posts and choose 'Delete'. Drafts older than 30 days are deleted on their own.",
  },
];

const topics = [
  {
    icon: Heart,
    title: "Tasks & posts",
    body: "Taking tasks, sending posts, and review steps.",
    color: "from-[#ff7a9c] to-[#ff4f7d]",
  },
  {
    icon: Wallet,
    title: "Getting paid",
    body: "How likes turn into money, ways to take it out, taxes.",
    color: "from-[#ffc15c] to-[#ff7a2a]",
  },
  {
    icon: Shield,
    title: "Account & safety",
    body: "2-step login, privacy, content rules, problems.",
    color: "from-[#b07bff] to-[#7B3FE4]",
  },
  {
    icon: Sparkles,
    title: "Early access",
    body: "What we are testing, perks, and how to send feedback.",
    color: "from-[#9bdc63] to-[#1f9a4d]",
  },
];

export default function HelpPage() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="flex flex-col gap-8">
      {/* Hero search */}
      <section className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#fff1e8] via-[#ffe0cf] to-[#fce6ec] p-6 sm:p-8 md:p-10">
        <div className="pointer-events-none absolute -top-20 right-10 h-60 w-60 rounded-full bg-[#ff7a2a]/30 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-10 h-60 w-60 rounded-full bg-[#7B3FE4]/20 blur-3xl" />
        <div className="relative max-w-2xl">
          <h1
            className="text-[clamp(1.8rem,3vw,2.6rem)] font-extrabold leading-none tracking-tight text-[#0e0a1f]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Help
          </h1>
          <p className="mt-2 text-[13.5px] text-[#5b5b62]">
            We usually reply in{" "}
            <b className="text-[#0e0a1f]">under 4 hours</b>.
          </p>

          <div className="relative mt-5">
            <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-[#8a8a92]" />
            <input
              type="text"
              placeholder="Try ‘how do likes turn into money’"
              className="h-14 w-full rounded-full border border-black/[0.06] bg-white pl-14 pr-24 text-[14px] outline-none transition focus:border-[#7B3FE4]/30 focus:ring-2 focus:ring-[#7B3FE4]/10 sm:pr-32"
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-[#0e0a1f] px-3 py-2 text-[11.5px] font-bold text-white sm:px-5 sm:py-2.5 sm:text-[12.5px]">
              Search
            </button>
          </div>
        </div>
      </section>

      {/* Topic cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {topics.map((t) => {
          const Icon = t.icon;
          return (
            <a
              key={t.title}
              href="#"
              className="group rounded-[20px] border border-black/[0.06] bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <span className={`inline-grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br ${t.color} text-white`}>
                <Icon className="h-4 w-4" />
              </span>
              <p className="mt-3 text-[14.5px] font-bold text-[#0e0a1f]">{t.title}</p>
              <p className="mt-1 text-[12px] leading-relaxed text-[#5b5b62]">{t.body}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#7B3FE4] opacity-0 transition group-hover:opacity-100">
                See guides <ArrowUpRight className="h-3 w-3" />
              </span>
            </a>
          );
        })}
      </section>

      {/* FAQ + contact */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-[24px] border border-black/[0.06] bg-white p-6 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h3
              className="text-[18px] font-extrabold tracking-tight text-[#0e0a1f]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Common questions
            </h3>
            <span className="text-[10.5px] text-[#8a8a92]">{faqs.length} answers</span>
          </div>

          <ul className="divide-y divide-black/[0.05]">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <li key={f.q}>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-start justify-between gap-4 py-4 text-left"
                  >
                    <span className="text-[13.5px] font-semibold text-[#0e0a1f]">
                      {f.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#5b5b62] transition ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 pr-8 text-[12.5px] leading-relaxed text-[#5b5b62]">
                      {f.a}
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        {/* Contact rail */}
        <div className="space-y-4">
          <div className="rounded-[24px] bg-gradient-to-br from-[#0e0a1f] to-[#2c1d57] p-6 text-white">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#ffb076]">
              <MessageCircle className="h-3 w-3" /> Live chat
            </span>
            <p
              className="mt-3 text-[18px] font-extrabold leading-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Talk to a real person now.
            </p>
            <p className="mt-1.5 text-[12px] text-white/70">
              We reply faster on weekdays from 9am to 9pm PT.
            </p>
            <button className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#ff7a2a] py-2.5 text-[12.5px] font-bold text-white hover:bg-[#ff5b00]">
              Start chat
            </button>
          </div>

          <div className="rounded-[24px] border border-black/[0.06] bg-white p-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#7B3FE4]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#7B3FE4]">
              <Mail className="h-3 w-3" /> Email
            </span>
            <p
              className="mt-3 text-[15px] font-bold text-[#0e0a1f]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              creators@paymetopost.beta
            </p>
            <p className="mt-1 text-[11.5px] text-[#5b5b62]">
              Usually replies in about 3 hours.
            </p>
          </div>

          <div className="rounded-[24px] border border-black/[0.06] bg-white p-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1f9a4d]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#1f9a4d]">
              <BookOpen className="h-3 w-3" /> Guides
            </span>
            <ul className="mt-3 space-y-2 text-[12.5px]">
              {[
                "How to pick tasks that fit your audience",
                "Writing hooks that get 30k likes",
                "Top 5 reasons posts get rejected (and how to avoid them)",
              ].map((g) => (
                <li key={g}>
                  <a
                    href="#"
                    className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-[#3a3a40] hover:bg-black/[0.03]"
                  >
                    <PlayCircle className="h-3.5 w-3.5 text-[#ff7a2a]" />
                    <span className="flex-1">{g}</span>
                    <ArrowUpRight className="h-3 w-3 text-[#8a8a92]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
