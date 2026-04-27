"use client";

import {
  User,
  Bell,
  Lock,
  CreditCard,
  Globe,
  Smartphone,
  Music2,
  Camera,
  Trash2,
  Check,
} from "lucide-react";
import { useState } from "react";

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const SECTIONS = [
  { id: "profile", label: "Profile", icon: User },
  { id: "socials", label: "Social accounts", icon: Globe },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Lock },
  { id: "billing", label: "Billing & tax", icon: CreditCard },
] as const;

function Toggle({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!on)}
      className={`relative h-6 w-11 rounded-full transition ${
        on ? "bg-[#0e0a1f]" : "bg-black/[0.1]"
      }`}
    >
      <span
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition ${
          on ? "left-[22px]" : "left-0.5"
        }`}
      />
    </button>
  );
}

export default function SettingsPage() {
  const [section, setSection] = useState<(typeof SECTIONS)[number]["id"]>("profile");
  const [notif, setNotif] = useState({
    newBriefs: true,
    likesMilestone: true,
    payouts: true,
    weeklyDigest: false,
    sms: false,
  });

  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <section>
        <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8a8a92]">
          Settings
        </p>
        <h1
          className="mt-2 text-[clamp(1.8rem,3vw,2.4rem)] font-extrabold leading-[1] tracking-tight text-[#0e0a1f]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Manage your account.
        </h1>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[240px_1fr]">
        {/* Side nav */}
        <aside className="flex flex-row gap-1 overflow-x-auto rounded-[20px] border border-black/[0.06] bg-white p-2 lg:flex-col">
          {SECTIONS.map((s) => {
            const Icon = s.icon;
            const isActive = section === s.id;
            return (
              <button
                key={s.id}
                onClick={() => setSection(s.id)}
                className={`flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2.5 text-[13px] font-medium transition ${
                  isActive ? "bg-[#0e0a1f] text-white" : "text-[#3a3a40] hover:bg-black/[0.04]"
                }`}
              >
                <Icon className="h-4 w-4" />
                {s.label}
              </button>
            );
          })}
        </aside>

        <div className="space-y-6">
          {/* Profile */}
          {section === "profile" && (
            <div className="rounded-[24px] border border-black/[0.06] bg-white p-6">
              <h3
                className="text-[18px] font-extrabold tracking-tight text-[#0e0a1f]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Profile
              </h3>
              <p className="text-[12px] text-[#5b5b62]">
                Public information shown to brands when you accept briefs.
              </p>

              <div className="mt-6 flex items-center gap-4 border-b border-black/[0.05] pb-6">
                <div className="relative">
                  <div className="grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-[#ff7a2a] to-[#ff4f7d] text-[28px] font-extrabold text-white">
                    LC
                  </div>
                  <button className="absolute -bottom-1 -right-1 grid h-7 w-7 place-items-center rounded-full border-2 border-white bg-[#0e0a1f] text-white">
                    <Camera className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div>
                  <p className="text-[15px] font-bold text-[#0e0a1f]">Lassy Chester</p>
                  <p className="text-[11.5px] text-[#5b5b62]">Creator · Tier 2 · Beta tester</p>
                  <button className="mt-2 text-[11px] font-semibold text-[#ff4f7d] hover:underline">
                    Remove photo
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 pt-6 md:grid-cols-2">
                <Field label="Display name" value="Lassy Chester" />
                <Field label="Username" value="@lassyc" />
                <Field label="Email" value="lassy@paymetopost.beta" type="email" />
                <Field label="Phone" value="+1 (415) 555 0192" />
                <Field
                  label="Bio"
                  value="Pet content creator with a soft spot for absurd voiceovers."
                  full
                />
              </div>

              <div className="mt-6 flex items-center justify-end gap-2 border-t border-black/[0.05] pt-5">
                <button className="rounded-full px-4 py-2 text-[12.5px] font-semibold text-[#5b5b62]">
                  Cancel
                </button>
                <button className="inline-flex items-center gap-1.5 rounded-full bg-[#0e0a1f] px-5 py-2 text-[12.5px] font-bold text-white hover:bg-[#2c1d57]">
                  <Check className="h-3.5 w-3.5" /> Save changes
                </button>
              </div>
            </div>
          )}

          {/* Socials */}
          {section === "socials" && (
            <div className="rounded-[24px] border border-black/[0.06] bg-white p-6">
              <h3
                className="text-[18px] font-extrabold tracking-tight text-[#0e0a1f]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Connected accounts
              </h3>
              <p className="text-[12px] text-[#5b5b62]">
                We pull engagement metrics directly from these accounts.
              </p>

              <ul className="mt-5 space-y-3">
                {[
                  { name: "TikTok", handle: "@lassycats · 124k followers", icon: Music2, connected: true, color: "bg-[#0e0a1f] text-white" },
                  { name: "Instagram", handle: "@lassyc · 41k followers", icon: InstagramIcon, connected: true, color: "bg-gradient-to-br from-[#fcb045] to-[#833ab4] text-white" },
                  { name: "YouTube Shorts", handle: "Connect to unlock Shorts briefs", icon: Smartphone, connected: false, color: "bg-[#ff4f4f] text-white" },
                ].map((s) => {
                  const Icon = s.icon;
                  return (
                    <li
                      key={s.name}
                      className="flex items-center gap-4 rounded-2xl border border-black/[0.06] p-4"
                    >
                      <span className={`grid h-11 w-11 place-items-center rounded-xl ${s.color}`}>
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="flex-1">
                        <p className="text-[13.5px] font-bold text-[#0e0a1f]">{s.name}</p>
                        <p className="text-[11.5px] text-[#5b5b62]">{s.handle}</p>
                      </div>
                      {s.connected ? (
                        <button className="rounded-full border border-black/[0.06] px-3 py-1.5 text-[11.5px] font-semibold text-[#5b5b62] hover:bg-black/[0.03]">
                          Disconnect
                        </button>
                      ) : (
                        <button className="rounded-full bg-[#0e0a1f] px-4 py-1.5 text-[11.5px] font-bold text-white">
                          Connect
                        </button>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {/* Notifications */}
          {section === "notifications" && (
            <div className="rounded-[24px] border border-black/[0.06] bg-white p-6">
              <h3
                className="text-[18px] font-extrabold tracking-tight text-[#0e0a1f]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Notification preferences
              </h3>
              <ul className="mt-5 divide-y divide-black/[0.05]">
                {[
                  { key: "newBriefs", title: "New briefs you match", body: "Email when a brief scores 80%+ for you." },
                  { key: "likesMilestone", title: "Likes milestones", body: "Push when an active post crosses 10k / 50k / 100k likes." },
                  { key: "payouts", title: "Payout released", body: "Email + push the moment funds hit your wallet." },
                  { key: "weeklyDigest", title: "Weekly digest", body: "Sunday recap of your earnings & engagement." },
                  { key: "sms", title: "SMS alerts", body: "Time-sensitive QA actions only." },
                ].map((n) => (
                  <li key={n.key} className="flex items-start justify-between gap-6 py-4">
                    <div>
                      <p className="text-[13.5px] font-bold text-[#0e0a1f]">{n.title}</p>
                      <p className="text-[11.5px] text-[#5b5b62]">{n.body}</p>
                    </div>
                    <Toggle
                      on={notif[n.key as keyof typeof notif]}
                      onChange={(v) => setNotif((p) => ({ ...p, [n.key]: v }))}
                    />
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Security */}
          {section === "security" && (
            <div className="space-y-4">
              <div className="rounded-[24px] border border-black/[0.06] bg-white p-6">
                <h3
                  className="text-[18px] font-extrabold tracking-tight text-[#0e0a1f]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Password
                </h3>
                <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                  <Field label="Current password" value="" type="password" />
                  <Field label="New password" value="" type="password" />
                </div>
                <button className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#0e0a1f] px-5 py-2 text-[12.5px] font-bold text-white">
                  Update password
                </button>
              </div>

              <div className="rounded-[24px] border border-black/[0.06] bg-white p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3
                      className="text-[18px] font-extrabold tracking-tight text-[#0e0a1f]"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      Two-factor auth
                    </h3>
                    <p className="text-[12px] text-[#5b5b62]">
                      Add a second step at sign-in via authenticator app.
                    </p>
                  </div>
                  <span className="rounded-full bg-[#1f9a4d]/10 px-3 py-1 text-[11px] font-bold text-[#1f9a4d]">
                    Enabled
                  </span>
                </div>
              </div>

              <div className="rounded-[24px] border border-[#ff4f7d]/20 bg-[#ff4f7d]/[0.04] p-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-[15px] font-bold text-[#ff4f7d]">Delete account</h3>
                    <p className="text-[12px] text-[#5b5b62]">
                      Permanently remove your data. Pending payouts will be released first.
                    </p>
                  </div>
                  <button className="inline-flex items-center gap-1.5 rounded-full border border-[#ff4f7d]/30 px-4 py-2 text-[12px] font-bold text-[#ff4f7d] hover:bg-[#ff4f7d]/10">
                    <Trash2 className="h-3.5 w-3.5" /> Delete
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Billing */}
          {section === "billing" && (
            <div className="rounded-[24px] border border-black/[0.06] bg-white p-6">
              <h3
                className="text-[18px] font-extrabold tracking-tight text-[#0e0a1f]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Tax info & invoicing
              </h3>
              <p className="text-[12px] text-[#5b5b62]">
                Required for payouts above $600/year (US) or local equivalent.
              </p>
              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                <Field label="Legal name" value="Lassy Chester" />
                <Field label="Country / region" value="United States" />
                <Field label="Tax ID (SSN/EIN)" value="•••• 4821" />
                <Field label="Address" value="2435 Mission St, San Francisco" full />
              </div>
              <div className="mt-5 flex items-center justify-between rounded-2xl bg-[#fbf9f7] p-4">
                <div>
                  <p className="text-[12.5px] font-bold text-[#0e0a1f]">W-9 form</p>
                  <p className="text-[11px] text-[#5b5b62]">Submitted Apr 12, 2026</p>
                </div>
                <button className="text-[11.5px] font-semibold text-[#7B3FE4] hover:underline">
                  Replace
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  type = "text",
  full = false,
}: {
  label: string;
  value: string;
  type?: string;
  full?: boolean;
}) {
  return (
    <label className={`block ${full ? "md:col-span-2" : ""}`}>
      <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#8a8a92]">
        {label}
      </span>
      <input
        type={type}
        defaultValue={value}
        className="mt-1.5 h-11 w-full rounded-xl border border-black/[0.06] bg-[#fbf9f7] px-4 text-[13px] outline-none transition focus:border-[#7B3FE4]/30 focus:bg-white focus:ring-2 focus:ring-[#7B3FE4]/10"
      />
    </label>
  );
}
