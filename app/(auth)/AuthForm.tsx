"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
  Sparkles,
  ShieldCheck,
  Wallet,
  TrendingUp,
  Heart,
  Flame,
} from "lucide-react";

type Mode = "login" | "signup";

const perks = [
  {
    icon: Wallet,
    title: "Paid per like",
    body: "Earn directly from the engagement your content drives.",
  },
  {
    icon: ShieldCheck,
    title: "Verified brands only",
    body: "Every brief is reviewed before it lands in your feed.",
  },
  {
    icon: TrendingUp,
    title: "Beta payout boost",
    body: "Top testers unlock a 1.5x multiplier each week.",
  },
];

export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const isSignup = mode === "signup";
  const [showPw, setShowPw] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    // mock auth — would hit an API; route to dashboard on success
    setTimeout(() => router.push("/dashboard"), 600);
  };

  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[1.05fr_1fr]">
      {/* Left — brand panel */}
      <aside className="relative hidden overflow-hidden bg-[#0e0a1f] p-10 text-white lg:flex lg:flex-col lg:justify-between">
        {/* Animated gradient mesh */}
        <motion.div
          aria-hidden
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4 }}
          className="pointer-events-none absolute inset-0"
        >
          <motion.div
            animate={{
              x: ["-10%", "10%", "-10%"],
              y: ["-5%", "8%", "-5%"],
            }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-[#7B3FE4]/45 blur-3xl"
          />
          <motion.div
            animate={{
              x: ["8%", "-12%", "8%"],
              y: ["6%", "-4%", "6%"],
            }}
            transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-32 -left-24 h-[460px] w-[460px] rounded-full bg-[#ff7a2a]/30 blur-3xl"
          />
          <motion.div
            animate={{ x: ["0%", "6%", "0%"], y: ["0%", "-6%", "0%"] }}
            transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-1/3 top-1/3 h-[260px] w-[260px] rounded-full bg-[#ff4f7d]/25 blur-3xl"
          />
        </motion.div>

        {/* Subtle grid texture */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
          }}
        />

        <Link href="/" className="relative z-10 inline-flex items-center gap-2.5">
          <span className="grid h-10 w-10 place-items-center rounded-[12px] bg-gradient-to-br from-[#832BFF] to-[#607CE9] shadow-lg">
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
          <span
            className="text-[18px] font-extrabold tracking-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Paymetopost
          </span>
        </Link>

        <div className="relative z-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#ffb076] ring-1 ring-white/15 backdrop-blur">
            <Sparkles className="h-3 w-3" /> Creator beta · v0.4
          </span>
          <h1
            className="mt-5 text-[clamp(2rem,3.4vw,2.8rem)] font-extrabold leading-[1.05]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Get paid for the
            <br />
            <span className="bg-gradient-to-r from-[#ffb076] via-[#ff7a9c] to-[#b07bff] bg-clip-text text-transparent">
              content you already make.
            </span>
          </h1>
          <p className="mt-4 max-w-md text-[14px] leading-relaxed text-white/70">
            Sign in to grab fresh briefs, track your likes-to-cash rate, and watch
            your payout meter climb in real time.
          </p>

          {/* Floating brief preview card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative mt-8 max-w-sm rounded-2xl bg-white/[0.08] p-4 ring-1 ring-white/10 backdrop-blur-md"
          >
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-[#fd5c8e] to-[#a431b9]">
                <Heart className="h-4 w-4 text-white" fill="currentColor" />
              </span>
              <div className="flex-1">
                <p className="text-[12.5px] font-bold">Funny pet voiceover</p>
                <p className="text-[11px] text-white/55">TikTok · trending</p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#1f9a4d]/25 px-2 py-0.5 text-[10px] font-bold text-[#9bf2bf] ring-1 ring-[#1f9a4d]/40">
                <Flame className="h-2.5 w-2.5" /> Live
              </span>
            </div>
            <div className="mt-3 flex items-center justify-between text-[11px]">
              <span className="text-white/55">Earning</span>
              <span className="font-bold text-[#ffb076]">$0.04 / like</span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "62%" }}
                transition={{ delay: 0.8, duration: 1.2, ease: "easeOut" }}
                className="h-full rounded-full bg-gradient-to-r from-[#ffb076] to-[#ff4f7d]"
              />
            </div>
            <p className="mt-2 text-[10.5px] text-white/50">9 / 24 slots filled</p>
          </motion.div>

          <ul className="mt-6 grid gap-2.5">
            {perks.map((p) => {
              const Icon = p.icon;
              return (
                <li
                  key={p.title}
                  className="flex items-start gap-3 rounded-xl bg-white/[0.04] p-3 ring-1 ring-white/10 backdrop-blur"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#832BFF] to-[#607CE9]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[13px] font-bold">{p.title}</p>
                    <p className="text-[12px] text-white/65">{p.body}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="relative z-10 flex items-center justify-between text-[11px] text-white/45">
          <span>© {new Date().getFullYear()} Paymetopost</span>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#9bf2bf]" />
              Trusted by 1,200+ creators
            </span>
          </div>
        </div>
      </aside>

      {/* Right — form */}
      <main className="flex flex-col px-5 py-8 sm:px-8 sm:py-12 lg:px-16 lg:py-14">
        {/* Mobile brand */}
        <Link href="/" className="mb-8 inline-flex items-center gap-2 lg:hidden">
          <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-gradient-to-br from-[#832BFF] to-[#607CE9]">
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden>
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M0 7.5V15.5H2.77778C3.06959 15.5 3.35856 15.5518 3.6282 15.6523C3.89777 15.7528 4.14279 15.9001 4.34909 16.0858C4.55546 16.2715 4.71917 16.492 4.83087 16.7346C4.94249 16.9773 5 17.2373 5 17.5V20H11.6667L20 12.5V4.5H17.2222C16.9304 4.5 16.6414 4.44827 16.3718 4.34776C16.1022 4.24725 15.8572 4.09993 15.6509 3.91422C15.4446 3.7285 15.2808 3.50801 15.1691 3.26536C15.0575 3.02272 15 2.76265 15 2.5V0H8.33333L0 7.5ZM9.44444 15H5.55556V9.5L10.5556 5H14.4444V10.5L9.44444 15Z"
                fill="white"
              />
            </svg>
          </span>
          <span className="text-[16px] font-bold tracking-tight text-[#0e0a1f]">
            Paymetopost
          </span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto flex w-full max-w-[440px] flex-1 flex-col justify-center"
        >
          <span className="inline-flex w-fit items-center gap-1 rounded-full bg-[#7B3FE4]/10 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#7B3FE4]">
            {isSignup ? "Create your account" : "Welcome back"}
          </span>
          <h2
            className="mt-3 text-[28px] font-extrabold leading-[1.1] text-[#0e0a1f] sm:text-[32px]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {isSignup ? "Start earning today." : "Sign in to your dashboard."}
          </h2>
          <p className="mt-2 text-[13.5px] text-[#5b5b62]">
            {isSignup
              ? "It takes under a minute. No credit card needed."
              : "Pick up where you left off — your briefs are waiting."}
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
                  {isSignup ? "Creating your account…" : "Signing in…"}
                </>
              ) : (
                <>
                  {isSignup ? "Create account" : "Sign in"}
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
                  Sign in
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
              Internal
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
