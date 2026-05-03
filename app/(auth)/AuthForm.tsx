"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
  ShieldCheck,
} from "lucide-react";

type Mode = "login" | "signup";

// Three columns of real creator portraits — each column scrolls in opposite directions.
const colA = [
  { src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&q=80&auto=format&fit=crop", handle: "@softgirldiary", tag: "POV · daily" },
  { src: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&q=80&auto=format&fit=crop", handle: "@nightset", tag: "Aesthetic" },
  { src: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&q=80&auto=format&fit=crop", handle: "@kitchen.glow", tag: "Recipes" },
  { src: "https://images.unsplash.com/photo-1488161628813-04466f872be2?w=600&q=80&auto=format&fit=crop", handle: "@latenight.cuts", tag: "Music" },
];
const colB = [
  { src: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&q=80&auto=format&fit=crop", handle: "@quickrecipes", tag: "30s recipes" },
  { src: "https://images.unsplash.com/photo-1496440737103-cd596325d314?w=600&q=80&auto=format&fit=crop", handle: "@doglife.shorts", tag: "Pets" },
  { src: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=600&q=80&auto=format&fit=crop", handle: "@studio.flux", tag: "Beats" },
  { src: "https://images.unsplash.com/photo-1499952127939-9bbf5af6c51c?w=600&q=80&auto=format&fit=crop", handle: "@goodmorning", tag: "Lifestyle" },
];
const colC = [
  { src: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80&auto=format&fit=crop", handle: "@field.notes", tag: "Travel" },
  { src: "https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=600&q=80&auto=format&fit=crop", handle: "@city.signals", tag: "Street" },
  { src: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=600&q=80&auto=format&fit=crop", handle: "@vibes.only", tag: "Vibes" },
  { src: "https://images.unsplash.com/photo-1492288991661-058aa541ff43?w=600&q=80&auto=format&fit=crop", handle: "@look.book", tag: "Fashion" },
];

export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const isSignup = mode === "signup";
  const [showPw, setShowPw] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => router.push("/dashboard"), 600);
  };

  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-[#f7f3ec]">
      {/* Left — full-bleed wall of creators */}
      {/* Backdrop — soft light gradient stage */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(135deg,#fff5ec_0%,#f7f3ec_45%,#f1ecff_100%)]" />
      <div className="pointer-events-none absolute -left-32 top-1/4 z-0 h-[640px] w-[640px] rounded-full bg-[#b59cff]/40 blur-[160px]" />
      <div className="pointer-events-none absolute -right-32 -bottom-20 z-0 h-[560px] w-[560px] rounded-full bg-[#ffb076]/45 blur-[160px]" />
      <div className="pointer-events-none absolute right-1/4 -top-20 z-0 h-[420px] w-[420px] rounded-full bg-[#ff9bb5]/40 blur-[140px]" />

      {/* Scattered creator collage — non-grid, hand-placed tiles */}
      <div className="absolute inset-0 z-[1] hidden lg:block">
        {([
          { src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&q=80&auto=format&fit=crop", h: "@softgirldiary", t: "POV", style: "left-[2%] top-[6%] w-[180px] h-[230px] -rotate-[6deg]", delay: 0.05 },
          { src: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&q=80&auto=format&fit=crop", h: "@nightset", t: "Aesthetic", style: "left-[15%] top-[42%] w-[170px] h-[220px] rotate-[5deg]", delay: 0.18 },
          { src: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&q=80&auto=format&fit=crop", h: "@kitchen.glow", t: "Recipes", style: "left-[5%] bottom-[6%] w-[200px] h-[160px] rotate-[7deg]", delay: 0.32 },
          { src: "https://images.unsplash.com/photo-1488161628813-04466f872be2?w=600&q=80&auto=format&fit=crop", h: "@latenight.cuts", t: "Music", style: "left-[20%] top-[8%] w-[160px] h-[200px] rotate-[8deg]", delay: 0.1 },
          { src: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&q=80&auto=format&fit=crop", h: "@quickrecipes", t: "30s recipes", style: "right-[3%] top-[8%] w-[200px] h-[260px] rotate-[6deg]", delay: 0.08 },
          { src: "https://images.unsplash.com/photo-1496440737103-cd596325d314?w=600&q=80&auto=format&fit=crop", h: "@doglife", t: "Pets", style: "right-[18%] top-[6%] w-[150px] h-[190px] -rotate-[7deg]", delay: 0.22 },
          { src: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=600&q=80&auto=format&fit=crop", h: "@studio.flux", t: "Beats", style: "right-[2%] bottom-[18%] w-[180px] h-[230px] -rotate-[5deg]", delay: 0.4 },
          { src: "https://images.unsplash.com/photo-1499952127939-9bbf5af6c51c?w=600&q=80&auto=format&fit=crop", h: "@goodmorning", t: "Lifestyle", style: "right-[15%] bottom-[5%] w-[200px] h-[170px] rotate-[6deg]", delay: 0.28 },
          { src: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80&auto=format&fit=crop", h: "@field.notes", t: "Travel", style: "left-[3%] top-[42%] w-[150px] h-[180px] rotate-[4deg]", delay: 0.36 },
          { src: "https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=600&q=80&auto=format&fit=crop", h: "@city.signals", t: "Street", style: "right-[20%] top-[44%] w-[160px] h-[210px] rotate-[7deg]", delay: 0.45 },
          { src: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=600&q=80&auto=format&fit=crop", h: "@vibes.only", t: "Vibes", style: "left-[36%] bottom-[3%] w-[170px] h-[150px] -rotate-[4deg]", delay: 0.5 },
          { src: "https://images.unsplash.com/photo-1492288991661-058aa541ff43?w=600&q=80&auto=format&fit=crop", h: "@look.book", t: "Fashion", style: "right-[34%] top-[4%] w-[150px] h-[170px] rotate-[3deg]", delay: 0.15 },
        ] as const).map((p, i) => (
          <motion.figure
            key={i}
            initial={{ opacity: 0, y: 24, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: p.delay, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className={`absolute overflow-hidden rounded-[18px] bg-white p-1.5 ring-1 ring-black/[0.06] shadow-[0_30px_60px_-25px_rgba(14,10,31,0.35)] ${p.style}`}
          >
            <div className="relative h-full w-full overflow-hidden rounded-[12px]">
              <Image src={p.src} alt={p.h} fill sizes="220px" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-2.5 text-[10.5px] text-white">
                <p className="font-bold leading-none">{p.h}</p>
                <p className="mt-1 text-[9px] uppercase tracking-[0.18em] text-white/75">{p.t}</p>
              </figcaption>
            </div>
          </motion.figure>
        ))}
      </div>

      {/* Center spotlight — soft white halo behind the form */}
      <div className="pointer-events-none absolute inset-0 z-[5] bg-[radial-gradient(55%_45%_at_50%_50%,rgba(255,255,255,0.85)_0%,rgba(247,243,236,0.55)_45%,transparent_75%)]" />
      {/* Edge fades */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[6] h-32 bg-gradient-to-b from-[#f7f3ec] to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[6] h-40 bg-gradient-to-t from-[#f7f3ec] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 left-0 z-[6] w-24 bg-gradient-to-r from-[#f7f3ec]/80 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-[6] w-24 bg-gradient-to-l from-[#f7f3ec]/80 to-transparent" />

      {/* Brand bar — top left, full screen */}
      <Link
        href="/"
        className="absolute left-7 top-7 z-40 inline-flex items-center gap-2.5"
      >
        <span className="grid h-10 w-10 place-items-center rounded-[12px] bg-[#0e0a1f] shadow-[0_8px_24px_-8px_rgba(14,10,31,0.4)]">
          <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden>
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M0 7.5V15.5H2.77778C3.06959 15.5 3.35856 15.5518 3.6282 15.6523C3.89777 15.7528 4.14279 15.9001 4.34909 16.0858C4.55546 16.2715 4.71917 16.492 4.83087 16.7346C4.94249 16.9773 5 17.2373 5 17.5V20H11.6667L20 12.5V4.5H17.2222C16.9304 4.5 16.6414 4.44827 16.3718 4.34776C16.1022 4.24725 15.8572 4.09993 15.6509 3.91422C15.4446 3.7285 15.2808 3.50801 15.1691 3.26536C15.0575 3.02272 15 2.76265 15 2.5V0H8.33333L0 7.5ZM9.44444 15H5.55556V9.5L10.5556 5H14.4444V10.5L9.44444 15Z"
              fill="white"
            />
          </svg>
        </span>
        <span
          className="text-[18px] font-extrabold tracking-tight text-[#0e0a1f]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Paymetopost
        </span>
      </Link>
      {/* Joined this week — top right corner */}
      <div className="absolute right-7 top-7 z-40 hidden items-center gap-3 md:flex">
        <div className="flex -space-x-2">
          {[
            "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&q=80&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&q=80&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&q=80&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=80&q=80&auto=format&fit=crop",
          ].map((src, i) => (
            <span
              key={i}
              className="relative h-8 w-8 overflow-hidden rounded-full ring-2 ring-[#f7f3ec]"
            >
              <Image src={src} alt="" fill sizes="32px" className="object-cover" />
            </span>
          ))}
        </div>
        <p className="text-[11.5px] font-medium text-[#5b5b62]">
          12,400 creators<br />posting today
        </p>
      </div>

      {/* Right — form */}
      <main className="relative z-30 flex min-h-screen flex-col items-center justify-center px-5 py-10 sm:px-8 sm:py-14">
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-[440px] rounded-[28px] border border-black/[0.06] bg-white/85 p-7 backdrop-blur-2xl shadow-[0_40px_120px_-30px_rgba(14,10,31,0.25)] sm:p-9"
        >
          {/* glow underline */}
          <div className="pointer-events-none absolute -inset-px rounded-[28px] bg-gradient-to-b from-white to-transparent opacity-60" />
          <div className="relative">
          <span className="inline-flex w-fit items-center gap-1 rounded-full bg-[#7B3FE4]/10 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#7B3FE4]">
            {isSignup ? "Create your account" : "Welcome back"}
          </span>
          <h2
            className="mt-3 text-[28px] font-extrabold leading-[1.1] text-[#0e0a1f] sm:text-[32px]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {isSignup ? "Start earning today." : "Log in to your dashboard."}
          </h2>
          <p className="mt-2 text-[13.5px] text-[#5b5b62]">
            {isSignup
              ? "Takes less than a minute. No card needed."
              : "Welcome back. Your tasks are waiting."}
          </p>

          {/* OAuth buttons (visual only) */}
          <div className="mt-6 grid grid-cols-2 gap-2">
            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-black/[0.08] bg-white px-4 py-2.5 text-[12.5px] font-semibold text-[#0e0a1f] transition hover:bg-black/[0.03]"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden>
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.56c2.08-1.92 3.28-4.74 3.28-8.09Z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.56-2.76c-.99.66-2.25 1.06-3.72 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.11A6.6 6.6 0 0 1 5.5 12c0-.73.13-1.44.34-2.11V7.05H2.18A11 11 0 0 0 1 12c0 1.77.43 3.45 1.18 4.95l3.66-2.84Z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.07.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.05l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38Z"
                />
              </svg>
              Google
            </button>
            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-black/[0.08] bg-white px-4 py-2.5 text-[12.5px] font-semibold text-[#0e0a1f] transition hover:bg-black/[0.03]"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M16.37 1.43c.05 1.27-.42 2.5-1.21 3.42-.78.93-2.07 1.66-3.32 1.56-.06-1.27.5-2.49 1.27-3.36.85-.96 2.27-1.66 3.26-1.62Zm4.13 16.46c-.6 1.34-.89 1.94-1.66 3.13-1.08 1.66-2.6 3.73-4.49 3.74-1.67.02-2.1-1.07-4.36-1.06-2.27.01-2.74 1.08-4.41 1.06-1.89-.02-3.33-1.88-4.41-3.55C-.86 16.43-1.18 11 1.05 8.06 2.62 5.97 5.16 4.74 7.51 4.74c2.39 0 3.89 1.32 5.86 1.32 1.92 0 3.08-1.32 5.84-1.32 2.09 0 4.31 1.14 5.89 3.1-5.18 2.84-4.34 10.24-4.6 10.05Z" />
              </svg>
              Apple
            </button>
          </div>

          <div className="my-6 flex items-center gap-3 text-[11px] uppercase tracking-[0.16em] text-[#8a8a92]">
            <span className="h-px flex-1 bg-black/[0.08]" />
            or with email
            <span className="h-px flex-1 bg-black/[0.08]" />
          </div>

          <form onSubmit={onSubmit} className="flex flex-col gap-3">
            {isSignup && (
              <Field
                label="Full name"
                name="name"
                autoComplete="name"
                placeholder="Lassy Chester"
                required
              />
            )}
            <Field
              label="Email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@paymetopost.com"
              required
            />

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#5b5b62]"
                >
                  Password
                </label>
                {!isSignup && (
                  <Link
                    href="#"
                    className="text-[11.5px] font-semibold text-[#7B3FE4] hover:underline"
                  >
                    Forgot?
                  </Link>
                )}
              </div>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPw ? "text" : "password"}
                  autoComplete={isSignup ? "new-password" : "current-password"}
                  required
                  minLength={8}
                  placeholder={
                    isSignup ? "At least 8 characters" : "Your password"
                  }
                  className="h-11 w-full rounded-xl border border-black/[0.08] bg-white px-4 pr-11 text-[13.5px] outline-none transition focus:border-[#7B3FE4]/40 focus:ring-2 focus:ring-[#7B3FE4]/15"
                />
                <button
                  type="button"
                  onClick={() => setShowPw((v) => !v)}
                  aria-label={showPw ? "Hide password" : "Show password"}
                  className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg text-[#8a8a92] hover:bg-black/[0.04]"
                >
                  {showPw ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {isSignup && (
              <label className="mt-1 flex items-start gap-2 text-[12px] text-[#5b5b62]">
                <input
                  type="checkbox"
                  required
                  className="mt-0.5 h-4 w-4 rounded border-black/20 text-[#7B3FE4] focus:ring-[#7B3FE4]/30"
                />
                <span>
                  I agree to the{" "}
                  <Link href="#" className="font-semibold text-[#0e0a1f] underline">
                    Terms
                  </Link>{" "}
                  &{" "}
                  <Link href="#" className="font-semibold text-[#0e0a1f] underline">
                    Privacy Policy
                  </Link>
                </span>
              </label>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="mt-3 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#0e0a1f] text-[14px] font-bold text-white transition hover:bg-[#2c1d57] disabled:opacity-70"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {isSignup ? "Creating your account…" : "Logging in…"}
                </>
              ) : (
                <>
                  {isSignup ? "Create account" : "Log in"}
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-[12.5px] text-[#5b5b62]">
            {isSignup ? (
              <>
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="font-bold text-[#7B3FE4] hover:underline"
                >
                  Log in
                </Link>
              </>
            ) : (
              <>
                New to Paymetopost?{" "}
                <Link
                  href="/signup"
                  className="font-bold text-[#7B3FE4] hover:underline"
                >
                  Create an account
                </Link>
              </>
            )}
          </p>

          {/* Admin shortcut */}
          <div className="mt-5 flex items-center gap-3">
            <span className="h-px flex-1 bg-black/[0.08]" />
            <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#8a8a92]">
              Admin only
            </span>
            <span className="h-px flex-1 bg-black/[0.08]" />
          </div>
          <Link
            href="/admin"
            className="mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[#7B3FE4]/30 bg-[#7B3FE4]/[0.06] text-[13px] font-bold text-[#7B3FE4] transition hover:bg-[#7B3FE4]/[0.12]"
          >
            <ShieldCheck className="h-4 w-4" />
            Open admin panel
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          </div>
        </motion.div>
      </main>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string; name: string }) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-1.5 block text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#5b5b62]"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        {...rest}
        className="h-11 w-full rounded-xl border border-black/[0.08] bg-white px-4 text-[13.5px] outline-none transition focus:border-[#7B3FE4]/40 focus:ring-2 focus:ring-[#7B3FE4]/15"
      />
    </div>
  );
}
