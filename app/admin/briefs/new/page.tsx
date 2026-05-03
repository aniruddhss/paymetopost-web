"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Sparkles,
  Image as ImageIcon,
  Plus,
  X,
  Music2,
  Hash,
  DollarSign,
  Users,
  Heart,
  ListChecks,
  Lightbulb,
  CheckCircle2,
  XCircle,
  Send,
  Save,
  Wand2,
  Upload,
  Eye,
  Crown,
} from "lucide-react";
import { RANKS, getRank, type Rank } from "../../../lib/ranks";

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

const STEPS = [
  { id: 1, label: "Type & basics", icon: Sparkles },
  { id: 2, label: "Task details", icon: ListChecks },
  { id: 3, label: "Pay & how many", icon: DollarSign },
  { id: 4, label: "Examples & files", icon: ImageIcon },
  { id: 5, label: "Review & post", icon: Send },
];

type Form = {
  type: "Post a video";
  platform: "TikTok" | "Instagram" | "Both";
  title: string;
  brand: string;
  niches: string[];
  summary: string;
  requirements: string[];
  doList: string[];
  dontList: string[];
  hashtags: string[];
  hooks: string[];
  pay: string; // pay per like
  perViewRate: string; // optional extra: pay per view
  cap: string;
  videosNeeded: number;
  /** Minimum creator rank required to take this task. */
  minRank: Rank;
  followersMin: string;
  duration: string;
  audio: string;
  examples: { id: string; src: string; creator: string; likes: string }[];
  // Bonus economics
  bonusEnabled: boolean;
  bonusMetric: "likes" | "views";
  bonusThreshold: string;
  bonusWithinHours: string;
  bonusAmount: string;
};

const initial: Form = {
  type: "Post a video",
  platform: "TikTok",
  title: "",
  brand: "",
  niches: [],
  summary: "",
  requirements: [""],
  doList: [""],
  dontList: [""],
  hashtags: [],
  hooks: [""],
  pay: "0.04",
  perViewRate: "0.005",
  cap: "650",
  videosNeeded: 24,
  minRank: "bronze",
  followersMin: "10k+ on TikTok",
  duration: "36h",
  audio: "Original audio",
  examples: [],
  bonusEnabled: true,
  bonusMetric: "likes",
  bonusThreshold: "50000",
  bonusWithinHours: "10",
  bonusAmount: "50",
};

const NICHE_OPTIONS = [
  "Pets",
  "Beauty",
  "Music",
  "Food",
  "Gaming",
  "Travel",
  "Comedy",
  "Lifestyle",
  "Tech",
  "Fitness",
];

export default function NewBriefPage() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<Form>(initial);
  const [showPreview, setShowPreview] = useState(false);

  const update = <K extends keyof Form>(k: K, v: Form[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  const next = () => setStep((s) => Math.min(s + 1, STEPS.length));
  const prev = () => setStep((s) => Math.max(s - 1, 1));

  const estimate = useMemo(() => {
    const cap = parseFloat(form.cap || "0");
    return {
      max: cap * form.videosNeeded,
      cpl:
        parseFloat(form.pay || "0") > 0
          ? `$${(parseFloat(form.pay) * 1000).toFixed(2)} / 1k likes`
          : "—",
    };
  }, [form]);

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link
            href="/admin/briefs"
            className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-black/55 transition hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All tasks
          </Link>
          <h1
            className="mt-2 text-[clamp(1.6rem,2.6vw,2.2rem)] font-extrabold leading-[1.05]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Add a new task
          </h1>
          <p className="mt-1 text-[13px] text-black/55">
            Creators see this exactly how you write it. Be clear and to the point.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setShowPreview(true)}
            className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-black/[0.04] px-4 py-2 text-[12.5px] font-semibold text-ink transition hover:bg-black/[0.08]"
          >
            <Eye className="h-3.5 w-3.5" /> See as creator
          </button>
          <button className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-black/[0.04] px-4 py-2 text-[12.5px] font-semibold text-ink transition hover:bg-black/[0.08]">
            <Save className="h-3.5 w-3.5" /> Save draft
          </button>
        </div>
      </div>

      {/* Stepper — custom UI */}
      <div className="flex items-center gap-2 overflow-x-auto rounded-2xl border border-black/[0.07] bg-[#f8f6f4] p-3">
        {STEPS.map((s, i) => {
          const Icon = s.icon;
          const done = step > s.id;
          const current = step === s.id;
          return (
            <div key={s.id} className="flex items-center gap-2 whitespace-nowrap">
              <button
                onClick={() => setStep(s.id)}
                className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-[12px] font-semibold transition ${
                  current
                    ? "bg-[#7B3FE4] text-white"
                    : done
                    ? "bg-[#1f9a4d]/15 text-[#1f9a4d]"
                    : "text-black/55 hover:bg-black/[0.06]"
                }`}
              >
                <span
                  className={`grid h-5 w-5 place-items-center rounded-full text-[10px] font-bold ${
                    current
                      ? "bg-white text-[#7B3FE4]"
                      : done
                      ? "bg-[#1f9a4d]/30"
                      : "bg-black/[0.08]"
                  }`}
                >
                  {done ? <Check className="h-3 w-3" /> : s.id}
                </span>
                <Icon className="h-3.5 w-3.5" /> {s.label}
              </button>
              {i < STEPS.length - 1 && (
                <span className="h-px w-6 bg-black/10" />
              )}
            </div>
          );
        })}
      </div>

      {/* Body */}
      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="rounded-2xl border border-black/[0.07] bg-white p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              {step === 1 && (
                <div className="flex flex-col gap-5">
                  <Field label="Platform" required>
                    <div className="flex gap-2">
                      {(["TikTok", "Instagram", "Both"] as const).map((p) => (
                        <button
                          key={p}
                          onClick={() => update("platform", p)}
                          className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[12.5px] font-semibold transition ${
                            form.platform === p
                              ? "bg-[#0e0a1f] text-white"
                              : "border border-black/10 bg-[#f8f6f4] text-ink hover:bg-black/[0.06]"
                          }`}
                        >
                          {p === "TikTok" ? (
                            <Music2 className="h-3.5 w-3.5" />
                          ) : p === "Instagram" ? (
                            <InstagramIcon className="h-3.5 w-3.5" />
                          ) : (
                            <Sparkles className="h-3.5 w-3.5" />
                          )}
                          {p}
                        </button>
                      ))}
                    </div>
                  </Field>

                  <Field label="Task title" required hint="What creators see first — keep it short and clear.">
                    <input
                      value={form.title}
                      onChange={(e) => update("title", e.target.value)}
                      placeholder="e.g. Funny pet voiceover"
                      className="h-11 w-full rounded-xl border border-black/10 bg-[#f8f6f4] px-4 text-[13.5px] text-ink placeholder-black/35 outline-none focus:border-[#7B3FE4]/50 focus:ring-2 focus:ring-[#7B3FE4]/20"
                    />
                  </Field>

                  <div className="grid gap-4 md:grid-cols-2">
                    <Field label="Tag (internal)">
                      <input
                        value={form.brand}
                        onChange={(e) => update("brand", e.target.value)}
                        placeholder="e.g. Spring 2026 batch"
                        className="h-11 w-full rounded-xl border border-black/10 bg-[#f8f6f4] px-4 text-[13.5px] text-ink placeholder-black/35 outline-none focus:border-[#7B3FE4]/50 focus:ring-2 focus:ring-[#7B3FE4]/20"
                      />
                    </Field>
                    <Field label="Time to post">
                      <input
                        value={form.duration}
                        onChange={(e) => update("duration", e.target.value)}
                        placeholder="e.g. 36h, 48h, Open"
                        className="h-11 w-full rounded-xl border border-black/10 bg-[#f8f6f4] px-4 text-[13.5px] text-ink placeholder-black/35 outline-none focus:border-[#7B3FE4]/50 focus:ring-2 focus:ring-[#7B3FE4]/20"
                      />
                    </Field>
                  </div>

                  <Field label="Topics" hint="Pick all that fit — used to match creators.">
                    <div className="flex flex-wrap gap-2">
                      {NICHE_OPTIONS.map((n) => {
                        const active = form.niches.includes(n);
                        return (
                          <button
                            key={n}
                            onClick={() =>
                              update(
                                "niches",
                                active
                                  ? form.niches.filter((x) => x !== n)
                                  : [...form.niches, n]
                              )
                            }
                            className={`rounded-full px-3 py-1.5 text-[12px] font-semibold transition ${
                              active
                                ? "bg-[#7B3FE4] text-white"
                                : "border border-black/10 bg-[#f8f6f4] text-black/65 hover:text-ink"
                            }`}
                          >
                            {active && "✓ "}
                            {n}
                          </button>
                        );
                      })}
                    </div>
                  </Field>
                </div>
              )}

              {step === 2 && (
                <div className="flex flex-col gap-5">
                  <Field
                    label="Task summary"
                    required
                    hint="2-3 short, clear sentences about what you want."
                  >
                    <textarea
                      value={form.summary}
                      onChange={(e) => update("summary", e.target.value)}
                      rows={4}
                      placeholder="We want short funny videos where you give your pet a silly inner-voice voiceover…"
                      className="w-full rounded-xl border border-black/10 bg-[#f8f6f4] px-4 py-3 text-[13.5px] text-ink placeholder-black/35 outline-none focus:border-[#7B3FE4]/50 focus:ring-2 focus:ring-[#7B3FE4]/20"
                    />
                    <button className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#7B3FE4]/30 bg-[#7B3FE4]/[0.06] px-3 py-1 text-[10.5px] font-semibold text-[#ffb076] transition hover:bg-[#7B3FE4]/15">
                      <Wand2 className="h-3 w-3" /> Make better with AI
                    </button>
                  </Field>

                  <ListField
                    label="Rules"
                    icon={ListChecks}
                    iconColor="text-white"
                    iconBg="bg-[#0e0a1f]"
                    placeholder="e.g. Vertical video, 12 to 24 seconds long"
                    values={form.requirements}
                    onChange={(v) => update("requirements", v)}
                  />

                  <div className="grid gap-4 md:grid-cols-2">
                    <ListField
                      label="Do"
                      icon={CheckCircle2}
                      iconColor="text-[#9bf2bf]"
                      iconBg="bg-[#1f9a4d]/15"
                      placeholder="Use a real pet"
                      values={form.doList}
                      onChange={(v) => update("doList", v)}
                    />
                    <ListField
                      label="Don't"
                      icon={XCircle}
                      iconColor="text-[#ff9bb3]"
                      iconBg="bg-[#ff4f7d]/15"
                      placeholder="No paid ads or boosted posts"
                      values={form.dontList}
                      onChange={(v) => update("dontList", v)}
                    />
                  </div>

                  <Field label="Hashtags to use" hint="Comma-separated. Tap a chip to remove.">
                    <ChipInput
                      values={form.hashtags}
                      onChange={(v) => update("hashtags", v)}
                      placeholder="#petparade, #funnyanimals"
                      icon={Hash}
                    />
                  </Field>

                  <ListField
                    label="Hook ideas"
                    icon={Lightbulb}
                    iconColor="text-[#ffb076]"
                    iconBg="bg-[#7B3FE4]/15"
                    placeholder='e.g. "My dog finally tells me what he really thinks…"'
                    values={form.hooks}
                    onChange={(v) => update("hooks", v)}
                  />

                  <Field label="Audio">
                    <input
                      value={form.audio}
                      onChange={(e) => update("audio", e.target.value)}
                      placeholder="Original — use your own voice"
                      className="h-11 w-full rounded-xl border border-black/10 bg-[#f8f6f4] px-4 text-[13.5px] text-ink placeholder-black/35 outline-none focus:border-[#7B3FE4]/50 focus:ring-2 focus:ring-[#7B3FE4]/20"
                    />
                  </Field>
                </div>
              )}

              {step === 3 && (
                <div className="flex flex-col gap-5">
                  <div className="rounded-2xl border border-[#1f9a4d]/25 bg-[#1f9a4d]/[0.06] p-4">
                    <p className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#0e0a1f]">
                      <Heart className="h-3.5 w-3.5 text-[#ff4f7d]" />
                      Performance pay only
                    </p>
                    <p className="mt-0.5 text-[11.5px] text-black/60">
                      Set a per-like rate and a per-view rate. Add a speed bonus to reward creators who hit targets fast. Creators only get paid when their post performs.
                    </p>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <Field label="Pay per like" required>
                      <div className="relative">
                        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[13px] text-black/45">
                          $
                        </span>
                        <input
                          value={form.pay}
                          onChange={(e) => update("pay", e.target.value)}
                          inputMode="decimal"
                          className="h-11 w-full rounded-xl border border-black/10 bg-[#f8f6f4] pl-7 pr-4 text-[13.5px] text-ink outline-none focus:border-[#7B3FE4]/50 focus:ring-2 focus:ring-[#7B3FE4]/20"
                        />
                      </div>
                    </Field>
                    <Field label="Pay per view" required>
                      <div className="relative">
                        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[13px] text-black/45">
                          $
                        </span>
                        <input
                          value={form.perViewRate}
                          onChange={(e) => update("perViewRate", e.target.value)}
                          inputMode="decimal"
                          className="h-11 w-full rounded-xl border border-black/10 bg-[#f8f6f4] pl-7 pr-4 text-[13.5px] text-ink outline-none focus:border-[#7B3FE4]/50 focus:ring-2 focus:ring-[#7B3FE4]/20"
                        />
                      </div>
                    </Field>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <Field label="Max per video" required>
                      <div className="relative">
                        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[13px] text-black/45">
                          $
                        </span>
                        <input
                          value={form.cap}
                          onChange={(e) => update("cap", e.target.value)}
                          inputMode="decimal"
                          className="h-11 w-full rounded-xl border border-black/10 bg-[#f8f6f4] pl-7 pr-4 text-[13.5px] text-ink outline-none focus:border-[#7B3FE4]/50 focus:ring-2 focus:ring-[#7B3FE4]/20"
                        />
                      </div>
                    </Field>
                    <Field label="How many videos / creators" required>
                      <input
                        type="number"
                        min={1}
                        value={form.videosNeeded}
                        onChange={(e) =>
                          update("videosNeeded", parseInt(e.target.value, 10) || 0)
                        }
                        className="h-11 w-full rounded-xl border border-black/10 bg-[#f8f6f4] px-4 text-[13.5px] text-ink outline-none focus:border-[#7B3FE4]/50 focus:ring-2 focus:ring-[#7B3FE4]/20"
                      />
                    </Field>
                  </div>

                  <Field label="Min followers needed">
                    <input
                      value={form.followersMin}
                      onChange={(e) => update("followersMin", e.target.value)}
                      placeholder="e.g. 10k+ on TikTok"
                      className="h-11 w-full rounded-xl border border-black/10 bg-[#f8f6f4] px-4 text-[13.5px] text-ink placeholder-black/35 outline-none focus:border-[#7B3FE4]/50 focus:ring-2 focus:ring-[#7B3FE4]/20"
                    />
                  </Field>

                  {/* Rank gate — restrict who can see and take this task */}
                  <div className="rounded-2xl border border-[#7B3FE4]/20 bg-[#7B3FE4]/[0.04] p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#0e0a1f]">
                          <Crown className="h-3.5 w-3.5 text-[#7B3FE4]" />
                          Minimum creator rank
                        </p>
                        <p className="mt-0.5 text-[11.5px] text-black/55">
                          Only creators at this rank or higher will see this task. Use higher ranks for premium / strategic campaigns.
                        </p>
                      </div>
                      <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${getRank(form.minRank).chip}`}>
                        {getRank(form.minRank).label}+ unlocks
                      </span>
                    </div>
                    <div className="mt-4 grid gap-2 sm:grid-cols-4">
                      {RANKS.map((r) => {
                        const active = form.minRank === r.id;
                        return (
                          <button
                            key={r.id}
                            type="button"
                            onClick={() => update("minRank", r.id)}
                            className={`flex items-center gap-2.5 rounded-xl border p-3 text-left transition ${
                              active
                                ? "border-[#7B3FE4] bg-white shadow-sm"
                                : "border-black/10 bg-white/60 hover:bg-white"
                            }`}
                            aria-pressed={active}
                          >
                            <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-[11px] font-extrabold ${r.swatch}`}>
                              {r.level}
                            </span>
                            <span className="min-w-0">
                              <span className="block text-[12.5px] font-bold text-ink">{r.label}</span>
                              <span className="block text-[10.5px] text-black/55">
                                Score {r.minScore}+
                              </span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    <p className="mt-3 rounded-xl bg-white px-3 py-2 text-[11.5px] text-black/65">
                      Preview: visible to{" "}
                      <b className="text-ink">
                        {RANKS.filter((r) => r.level >= getRank(form.minRank).level)
                          .map((r) => r.label)
                          .join(", ")}
                      </b>{" "}
                      creators.
                    </p>
                  </div>

                  {/* Bonus rule builder */}
                  <div className="rounded-2xl border border-[#ff7a2a]/25 bg-[#ff7a2a]/[0.05] p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#0e0a1f]">
                          <Sparkles className="h-3.5 w-3.5 text-[#ff7a2a]" />
                          Speed bonus
                        </p>
                        <p className="mt-0.5 text-[11.5px] text-black/55">
                          Reward creators who hit a target fast. e.g. 50,000
                          likes within 10 hours = +$50.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => update("bonusEnabled", !form.bonusEnabled)}
                        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                          form.bonusEnabled ? "bg-[#1f9a4d]" : "bg-black/15"
                        }`}
                        aria-pressed={form.bonusEnabled}
                        aria-label="Toggle speed bonus"
                      >
                        <span
                          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition ${
                            form.bonusEnabled ? "left-5" : "left-0.5"
                          }`}
                        />
                      </button>
                    </div>

                    {form.bonusEnabled && (
                      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        <Field label="Target metric">
                          <div className="flex gap-2">
                            {(["likes", "views"] as const).map((m) => (
                              <button
                                key={m}
                                type="button"
                                onClick={() => update("bonusMetric", m)}
                                className={`flex-1 rounded-xl px-3 py-2 text-[12px] font-semibold capitalize transition ${
                                  form.bonusMetric === m
                                    ? "bg-[#0e0a1f] text-white"
                                    : "border border-black/10 bg-white text-black/65 hover:text-ink"
                                }`}
                              >
                                {m}
                              </button>
                            ))}
                          </div>
                        </Field>
                        <Field label={`${form.bonusMetric} target`}>
                          <input
                            value={form.bonusThreshold}
                            onChange={(e) => update("bonusThreshold", e.target.value)}
                            inputMode="numeric"
                            placeholder="50000"
                            className="h-11 w-full rounded-xl border border-black/10 bg-white px-4 text-[13.5px] text-ink outline-none focus:border-[#7B3FE4]/50 focus:ring-2 focus:ring-[#7B3FE4]/20"
                          />
                        </Field>
                        <Field label="Within (hours)">
                          <input
                            value={form.bonusWithinHours}
                            onChange={(e) =>
                              update("bonusWithinHours", e.target.value)
                            }
                            inputMode="numeric"
                            placeholder="10"
                            className="h-11 w-full rounded-xl border border-black/10 bg-white px-4 text-[13.5px] text-ink outline-none focus:border-[#7B3FE4]/50 focus:ring-2 focus:ring-[#7B3FE4]/20"
                          />
                        </Field>
                        <Field label="Bonus amount">
                          <div className="relative">
                            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[13px] text-black/45">
                              $
                            </span>
                            <input
                              value={form.bonusAmount}
                              onChange={(e) => update("bonusAmount", e.target.value)}
                              inputMode="decimal"
                              className="h-11 w-full rounded-xl border border-black/10 bg-white pl-7 pr-4 text-[13.5px] text-ink outline-none focus:border-[#7B3FE4]/50 focus:ring-2 focus:ring-[#7B3FE4]/20"
                            />
                          </div>
                        </Field>
                        <p className="rounded-xl bg-white px-3 py-2 text-[11.5px] text-black/65 sm:col-span-2 lg:col-span-4">
                          Preview: <b>{Number(form.bonusThreshold || 0).toLocaleString()} {form.bonusMetric}</b> within{" "}
                          <b>{form.bonusWithinHours || 0}h</b> earns an extra{" "}
                          <b className="text-[#1f9a4d]">${form.bonusAmount || 0}</b>.
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Live cost projection */}
                  <div className="rounded-2xl border border-[#7B3FE4]/30 bg-gradient-to-br from-[#7B3FE4]/[0.12] to-[#ff4f7d]/[0.06] p-5">
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-[#ffb076]" />
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#ffb076]">
                        Cost guess
                      </p>
                    </div>
                    <div className="mt-3 grid gap-3 sm:grid-cols-3">
                      <div>
                        <p className="text-[10.5px] uppercase tracking-wider text-black/45">
                          Most you might spend
                        </p>
                        <p className="mt-1 text-[24px] font-extrabold leading-none">
                          ${estimate.max.toLocaleString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10.5px] uppercase tracking-wider text-black/45">
                          Cost per 1k likes
                        </p>
                        <p className="mt-1 text-[16px] font-bold">{estimate.cpl}</p>
                      </div>
                      <div>
                        <p className="text-[10.5px] uppercase tracking-wider text-black/45">
                          Likes you may get
                        </p>
                        <p className="mt-1 text-[16px] font-bold">
                          {parseFloat(form.pay) > 0
                            ? `~${Math.round(estimate.max / parseFloat(form.pay)).toLocaleString()}`
                            : "—"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="flex flex-col gap-5">
                  <Field
                    label="Example videos"
                    hint="Drop screenshots or paste links. 3 to 6 examples work best."
                  >
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                      {form.examples.map((e) => (
                        <div
                          key={e.id}
                          className="group relative aspect-[9/14] overflow-hidden rounded-xl border border-black/10"
                        >
                          <img
                            src={e.src}
                            alt=""
                            className="h-full w-full object-cover"
                          />
                          <button
                            onClick={() =>
                              update(
                                "examples",
                                form.examples.filter((x) => x.id !== e.id)
                              )
                            }
                            className="absolute right-2 top-2 grid h-6 w-6 place-items-center rounded-full bg-black/60 text-white opacity-0 transition group-hover:opacity-100"
                          >
                            <X className="h-3 w-3" />
                          </button>
                          <div className="absolute inset-x-2 bottom-2 rounded-md bg-black/55 px-2 py-1 text-[10.5px] font-semibold backdrop-blur">
                            {e.creator} · {e.likes}
                          </div>
                        </div>
                      ))}

                      <button
                        onClick={() =>
                          update("examples", [
                            ...form.examples,
                            {
                              id: Math.random().toString(36).slice(2, 7),
                              src: `https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=400&q=80&auto=format&fit=crop`,
                              creator: "@creator" + (form.examples.length + 1),
                              likes: "500k",
                            },
                          ])
                        }
                        className="grid aspect-[9/14] place-items-center rounded-xl border-2 border-dashed border-black/15 bg-[#f8f6f4] text-black/55 transition hover:border-[#7B3FE4]/40 hover:bg-[#7B3FE4]/[0.04] hover:text-[#7B3FE4]"
                      >
                        <div className="text-center">
                          <Plus className="mx-auto h-5 w-5" />
                          <p className="mt-1 text-[11.5px] font-semibold">
                            Add example
                          </p>
                        </div>
                      </button>
                    </div>
                  </Field>

                  <Field label="Task files" hint="PDFs, brand kits, logos.">
                    <button className="flex w-full items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-black/15 bg-[#f8f6f4] py-8 text-black/65 transition hover:border-[#7B3FE4]/40 hover:bg-[#7B3FE4]/[0.04] hover:text-[#7B3FE4]">
                      <Upload className="h-5 w-5" />
                      <div className="text-left">
                        <p className="text-[13.5px] font-semibold">
                          Drop files or click to upload
                        </p>
                        <p className="text-[11.5px] text-black/45">
                          PDF, ZIP, MP4 · up to 100MB each
                        </p>
                      </div>
                    </button>
                  </Field>
                </div>
              )}

              {step === 5 && <ReviewSummary form={form} estimate={estimate} />}
            </motion.div>
          </AnimatePresence>

          {/* Step nav */}
          <div className="mt-6 flex items-center justify-between border-t border-black/[0.07] pt-5">
            <button
              onClick={prev}
              disabled={step === 1}
              className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-black/[0.04] px-4 py-2 text-[12.5px] font-semibold text-ink transition hover:bg-black/[0.08] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back
            </button>
            {step < STEPS.length ? (
              <button
                onClick={next}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#7B3FE4] px-5 py-2 text-[12.5px] font-bold text-white transition hover:bg-[#5e2bbd]"
              >
                Continue <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <button className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#1f9a4d] to-[#9bdc63] px-5 py-2 text-[12.5px] font-extrabold text-[#0a0716] transition hover:opacity-95">
                <Send className="h-3.5 w-3.5" /> Post task
              </button>
            )}
          </div>
        </div>

        {/* Live preview pane */}
        <aside className="hidden flex-col gap-3 lg:flex">
          <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-black/40">
            Live preview
          </p>
          <BriefPreview form={form} estimate={estimate} />
        </aside>
      </div>

      {/* Mobile preview modal */}
      <AnimatePresence>
        {showPreview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowPreview(false)}
            className="fixed inset-0 z-[80] grid place-items-center bg-black/70 p-4 backdrop-blur lg:hidden"
          >
            <motion.div
              initial={{ y: 20 }}
              animate={{ y: 0 }}
              exit={{ y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[80vh] w-full max-w-[420px] overflow-y-auto rounded-2xl"
            >
              <BriefPreview form={form} estimate={estimate} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────
function Field({
  label,
  children,
  required,
  hint,
}: {
  label: string;
  children: React.ReactNode;
  required?: boolean;
  hint?: string;
}) {
  return (
    <label className="flex flex-col">
      <span className="mb-1.5 inline-flex items-center gap-1 text-[12px] font-semibold text-black/75">
        {label}
        {required && <span className="text-[#7B3FE4]">*</span>}
      </span>
      {children}
      {hint && <span className="mt-1 text-[11px] text-black/40">{hint}</span>}
    </label>
  );
}

function ListField({
  label,
  values,
  onChange,
  placeholder,
  icon: Icon,
  iconColor,
  iconBg,
}: {
  label: string;
  values: string[];
  onChange: (v: string[]) => void;
  placeholder: string;
  icon: React.ComponentType<{ className?: string }>;
  iconColor: string;
  iconBg: string;
}) {
  return (
    <div className="flex flex-col">
      <div className="mb-2 flex items-center gap-2">
        <span
          className={`grid h-6 w-6 place-items-center rounded-md ${iconBg} ${iconColor}`}
        >
          <Icon className="h-3.5 w-3.5" />
        </span>
        <span className="text-[12px] font-semibold text-black/75">{label}</span>
      </div>
      <div className="flex flex-col gap-2">
        {values.map((v, i) => (
          <div key={i} className="flex items-center gap-2">
            <input
              value={v}
              onChange={(e) => {
                const next = [...values];
                next[i] = e.target.value;
                onChange(next);
              }}
              placeholder={placeholder}
              className="h-10 flex-1 rounded-xl border border-black/10 bg-[#f8f6f4] px-4 text-[13px] text-ink placeholder-black/35 outline-none focus:border-[#7B3FE4]/50 focus:ring-2 focus:ring-[#7B3FE4]/20"
            />
            <button
              onClick={() => onChange(values.filter((_, j) => j !== i))}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-black/10 bg-[#f8f6f4] text-black/55 transition hover:bg-black/[0.06] hover:text-ink"
              aria-label="Remove"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
        <button
          onClick={() => onChange([...values, ""])}
          className="inline-flex items-center gap-1.5 self-start rounded-full border border-dashed border-black/15 bg-[#f8f6f4] px-3 py-1.5 text-[11.5px] font-semibold text-black/65 transition hover:border-[#7B3FE4]/40 hover:text-[#7B3FE4]"
        >
          <Plus className="h-3 w-3" /> Add item
        </button>
      </div>
    </div>
  );
}

function ChipInput({
  values,
  onChange,
  placeholder,
  icon: Icon,
}: {
  values: string[];
  onChange: (v: string[]) => void;
  placeholder: string;
  icon: React.ComponentType<{ className?: string }>;
}) {
  const [input, setInput] = useState("");
  const add = () => {
    const trimmed = input.trim().replace(/,$/, "");
    if (!trimmed) return;
    onChange([...values, trimmed]);
    setInput("");
  };
  return (
    <div className="flex min-h-11 flex-wrap items-center gap-1.5 rounded-xl border border-black/10 bg-[#f8f6f4] p-2">
      {values.map((v, i) => (
        <span
          key={`${v}-${i}`}
          className="inline-flex items-center gap-1 rounded-full bg-[#7B3FE4]/15 px-2.5 py-1 text-[11.5px] font-semibold text-[#b07bff]"
        >
          <Icon className="h-2.5 w-2.5" /> {v}
          <button
            onClick={() => onChange(values.filter((_, j) => j !== i))}
            className="opacity-60 transition hover:opacity-100"
          >
            <X className="h-2.5 w-2.5" />
          </button>
        </span>
      ))}
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === ",") {
            e.preventDefault();
            add();
          }
        }}
        onBlur={add}
        placeholder={values.length === 0 ? placeholder : ""}
        className="min-w-[120px] flex-1 bg-transparent px-2 text-[13px] text-ink placeholder-black/35 outline-none"
      />
    </div>
  );
}

function ReviewSummary({
  form,
  estimate,
}: {
  form: Form;
  estimate: { max: number; cpl: string };
}) {
  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-2xl border border-[#1f9a4d]/30 bg-[#1f9a4d]/[0.08] p-4">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-[#1f9a4d]" />
          <p className="text-[12.5px] font-bold text-[#1f9a4d]">
            Looks good — ready to post
          </p>
        </div>
        <p className="mt-1 text-[12px] text-black/65">
          When you post, creators will see this in their feed within 60 seconds.
        </p>
      </div>

      <div className="rounded-2xl border border-black/[0.07] bg-white p-5">
        <Row label="Type" value={`${form.type} · ${form.platform}`} />
        <Row label="Title" value={form.title || "—"} />
        <Row label="Tag" value={form.brand || "—"} />
        <Row
          label="Topics"
          value={form.niches.length ? form.niches.join(", ") : "—"}
        />
        <Row label="How to pay" value="Per like + per view" />
        <Row label="Pay" value={`$${form.pay} / like`} />
        {parseFloat(form.perViewRate) > 0 && (
          <Row label="View bonus" value={`$${form.perViewRate} / view`} />
        )}
        <Row label="Max" value={`$${form.cap} per video`} />
        <Row label="Videos needed" value={String(form.videosNeeded)} />
        <Row label="Min rank" value={`${getRank(form.minRank).label}+`} />
        <Row
          label="Most you might spend"
          value={`$${estimate.max.toLocaleString()}`}
          highlight
        />
        <Row label="Time to post" value={form.duration} />
        <Row
          label="Hashtags"
          value={form.hashtags.length ? form.hashtags.join(" ") : "—"}
        />
        <Row label="Examples" value={`${form.examples.length} added`} />
      </div>
    </div>
  );
}

function Row({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-3 border-b border-black/[0.06] py-2.5 last:border-b-0">
      <span className="text-[11.5px] font-semibold uppercase tracking-wider text-black/45">
        {label}
      </span>
      <span
        className={`max-w-[60%] text-right text-[12.5px] ${
          highlight ? "font-extrabold text-[#7B3FE4]" : "text-ink"
        }`}
      >
        {value}
      </span>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Live preview — what the creator will see
// ─────────────────────────────────────────────────────────────────────────────
function BriefPreview({
  form,
  estimate,
}: {
  form: Form;
  estimate: { max: number; cpl: string };
}) {
  return (
    <div className="admin-preview-card overflow-hidden rounded-2xl border border-white/[0.06] bg-[#0e0a1f]">
      <div className="relative h-32 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=600&q=80&auto=format&fit=crop"
          alt=""
          className="h-full w-full object-cover opacity-70"
        />
        <div className="admin-preview-overlay absolute inset-0 bg-gradient-to-t from-[#0e0a1f] via-[#0e0a1f]/60 to-transparent" />
        <div className="absolute inset-x-4 bottom-3 flex items-center justify-between gap-2">
          <span className="rounded-full bg-white/95 px-2 py-0.5 text-[10px] font-bold text-[#ff4f7d]">
            New
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-black/55 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur">
            {form.platform === "TikTok" ? (
              <Music2 className="h-2.5 w-2.5" />
            ) : (
              <InstagramIcon className="h-2.5 w-2.5" />
            )}
            {form.platform}
          </span>
        </div>
      </div>
      <div className="p-4">
        <p className="text-[10px] font-bold uppercase tracking-wider text-black/45">
          {form.type}
        </p>
        <p className="mt-0.5 text-[14px] font-bold leading-tight">
          {form.title || "Your task title goes here"}
        </p>
        <p className="mt-2 line-clamp-3 text-[11.5px] leading-relaxed text-black/55">
          {form.summary || "Your summary will show here just like creators see it."}
        </p>

        <div className="mt-3 flex items-end justify-between">
          <div>
            <p className="bg-gradient-to-r from-[#ffb076] to-[#ff4f7d] bg-clip-text text-[20px] font-extrabold text-transparent">
              ${form.pay}
            </p>
            <p className="text-[10px] text-black/45">
              per like · max ${form.cap}
              {parseFloat(form.perViewRate) > 0 && ` · +$${form.perViewRate}/view`}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[10px] uppercase tracking-wider text-black/45">
              Most spend
            </p>
            <p className="text-[12.5px] font-bold">
              ${estimate.max.toLocaleString()}
            </p>
          </div>
        </div>

        <button className="mt-3 inline-flex w-full items-center justify-center gap-1 rounded-full bg-white py-2 text-[11.5px] font-bold text-[#0e0a1f]">
          <Eye className="h-3 w-3" /> See task
        </button>
      </div>
    </div>
  );
}
