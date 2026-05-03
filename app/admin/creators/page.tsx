"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Music2,
  ShieldCheck,
  ShieldAlert,
  Filter,
  UserPlus,
  Mail,
  MoreHorizontal,
  Users,
  UserCheck,
  Send,
  Crown,
  Download,
  CheckCircle2,
  Clock,
  XCircle,
} from "lucide-react";
import { getRank, type Rank } from "../../lib/ranks";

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

type UserType = "existing" | "invited";
type InviteStatus = "active" | "pending" | "declined";

type Creator = {
  id: string;
  name: string;
  handle: string;
  email: string;
  avatar: string;
  platform: "TikTok" | "Instagram";
  followers: string;
  completed: number;
  assigned: number;
  earned: string;
  rank: Rank;
  trustScore: number;
  flagged: boolean;
  type: UserType;
  status: InviteStatus;
  joinedAt: string;
  invitedBy?: string;
  accent: string;
};

const TABS = ["All", "Signed up", "Invited", "Flagged"] as const;
type Tab = (typeof TABS)[number];

const creators: Creator[] = [
  {
    id: "u_001",
    name: "Lassy Chester",
    handle: "@thedoglife",
    email: "lassy@thedoglife.co",
    avatar: "LC",
    platform: "TikTok",
    followers: "240k",
    completed: 32,
    assigned: 0,
    earned: "$2,840",
    rank: "silver",
    trustScore: 58,
    flagged: false,
    type: "existing",
    status: "active",
    joinedAt: "Jan 14, 2026",
    accent: "from-[#ff7a9c] to-[#ff4f7d]",
  },
  {
    id: "u_002",
    name: "Maya R.",
    handle: "@morningritual",
    email: "maya@morningritual.io",
    avatar: "MR",
    platform: "Instagram",
    followers: "98k",
    completed: 21,
    assigned: 0,
    earned: "$1,920",
    rank: "silver",
    trustScore: 52,
    flagged: false,
    type: "existing",
    status: "active",
    joinedAt: "Feb 02, 2026",
    accent: "from-[#ffc15c] to-[#7B3FE4]",
  },
  {
    id: "u_003",
    name: "Quick Bites",
    handle: "@quickrecipes",
    email: "team@quickbites.tv",
    avatar: "QR",
    platform: "Instagram",
    followers: "412k",
    completed: 48,
    assigned: 2,
    earned: "$5,210",
    rank: "platinum",
    trustScore: 94,
    flagged: false,
    type: "invited",
    status: "active",
    joinedAt: "Nov 22, 2025",
    invitedBy: "Sasha (Ops)",
    accent: "from-[#9bdc63] to-[#1f9a4d]",
  },
  {
    id: "u_004",
    name: "React Queen",
    handle: "@reactqueen",
    email: "hi@reactqueen.app",
    avatar: "RQ",
    platform: "TikTok",
    followers: "76k",
    completed: 14,
    assigned: 0,
    earned: "$1,120",
    rank: "bronze",
    trustScore: 28,
    flagged: false,
    type: "existing",
    status: "active",
    joinedAt: "Mar 09, 2026",
    accent: "from-[#6cc6ff] to-[#41abff]",
  },
  {
    id: "u_005",
    name: "Cat Dad",
    handle: "@bigcatenergy",
    email: "catdad@bigcat.fm",
    avatar: "CD",
    platform: "TikTok",
    followers: "180k",
    completed: 7,
    assigned: 0,
    earned: "$840",
    rank: "gold",
    trustScore: 74,
    flagged: true,
    type: "existing",
    status: "active",
    joinedAt: "Dec 03, 2025",
    accent: "from-[#b07bff] to-[#7B3FE4]",
  },
  {
    id: "u_006",
    name: "Sound Wave",
    handle: "@basslineplays",
    email: "soundwave@bassline.studio",
    avatar: "SW",
    platform: "TikTok",
    followers: "12k",
    completed: 90,
    assigned: 4,
    earned: "$960",
    rank: "bronze",
    trustScore: 22,
    flagged: false,
    type: "invited",
    status: "active",
    joinedAt: "Aug 17, 2025",
    invitedBy: "Daniel (Founder)",
    accent: "from-[#7e8cff] to-[#3a4dff]",
  },
  {
    id: "u_007",
    name: "Nora Velvet",
    handle: "@noravelvet",
    email: "nora@velvet.studio",
    avatar: "NV",
    platform: "Instagram",
    followers: "55k",
    completed: 0,
    assigned: 1,
    earned: "$0",
    rank: "bronze",
    trustScore: 12,
    flagged: false,
    type: "invited",
    status: "pending",
    joinedAt: "Apr 22, 2026",
    invitedBy: "Sasha (Ops)",
    accent: "from-[#ff7a9c] to-[#7B3FE4]",
  },
  {
    id: "u_008",
    name: "Field Notes",
    handle: "@fieldnotesau",
    email: "hello@fieldnotes.au",
    avatar: "FN",
    platform: "Instagram",
    followers: "210k",
    completed: 0,
    assigned: 2,
    earned: "$0",
    rank: "silver",
    trustScore: 46,
    flagged: false,
    type: "invited",
    status: "pending",
    joinedAt: "Apr 25, 2026",
    invitedBy: "Daniel (Founder)",
    accent: "from-[#ffc15c] to-[#ff7a9c]",
  },
  {
    id: "u_009",
    name: "Tide Pool",
    handle: "@tidepool.tv",
    email: "tide@pool.tv",
    avatar: "TP",
    platform: "TikTok",
    followers: "31k",
    completed: 0,
    assigned: 0,
    earned: "$0",
    rank: "bronze",
    trustScore: 8,
    flagged: false,
    type: "invited",
    status: "declined",
    joinedAt: "Apr 12, 2026",
    invitedBy: "Sasha (Ops)",
    accent: "from-[#6cc6ff] to-[#7e8cff]",
  },
];

const typeStyles: Record<UserType, { dot: string; chip: string; label: string }> = {
  existing: {
    dot: "bg-[#1f9a4d]",
    chip: "bg-[#1f9a4d]/10 text-[#1f6f3a] ring-1 ring-[#1f9a4d]/25",
    label: "Signed up",
  },
  invited: {
    dot: "bg-[#7B3FE4]",
    chip: "bg-[#7B3FE4]/10 text-[#5e2bbd] ring-1 ring-[#7B3FE4]/25",
    label: "Invited",
  },
};

const statusStyles: Record<
  InviteStatus,
  { chip: string; icon: typeof CheckCircle2; label: string }
> = {
  active: {
    chip: "bg-[#1f9a4d]/10 text-[#1f6f3a] ring-1 ring-[#1f9a4d]/25",
    icon: CheckCircle2,
    label: "Active",
  },
  pending: {
    chip: "bg-[#ffb076]/15 text-[#b86a18] ring-1 ring-[#ffb076]/40",
    icon: Clock,
    label: "Waiting",
  },
  declined: {
    chip: "bg-black/[0.05] text-black/55 ring-1 ring-black/10",
    icon: XCircle,
    label: "Declined",
  },
};

export default function AdminCreators() {
  const [tab, setTab] = useState<Tab>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return creators.filter((c) => {
      const matchesTab =
        tab === "All"
          ? true
          : tab === "Flagged"
            ? c.flagged
            : tab === "Signed up"
              ? c.type === "existing"
              : c.type === "invited";
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.handle.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.platform.toLowerCase().includes(q);
      return matchesTab && matchesQuery;
    });
  }, [tab, query]);

  const totals = useMemo(() => {
    const total = creators.length;
    const existing = creators.filter((c) => c.type === "existing").length;
    const invited = creators.filter((c) => c.type === "invited").length;
    const pending = creators.filter((c) => c.status === "pending").length;
    return { total, existing, invited, pending };
  }, []);

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1
            className="text-[clamp(1.6rem,2.6vw,2.2rem)] font-extrabold leading-[1.05]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Creators
          </h1>
          <p className="mt-1 text-[13px] text-black/55">
            Two lists in one place — creators who signed up to take open tasks, and creators you invited for set tasks.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-[12px] font-semibold text-ink transition hover:bg-black/[0.04]">
            <Download className="h-3.5 w-3.5" /> Export CSV
          </button>
          <button className="inline-flex items-center gap-2 rounded-full bg-[#0e0a1f] px-4 py-2 text-[12px] font-bold text-white transition hover:bg-[#1a1140]">
            <UserPlus className="h-3.5 w-3.5" /> Invite creator
          </button>
        </div>
      </div>

      {/* Stats strip */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          {
            label: "All creators",
            value: totals.total.toString(),
            icon: Users,
            tint: "text-[#7B3FE4]",
          },
          {
            label: "Signed up",
            value: totals.existing.toString(),
            icon: UserCheck,
            tint: "text-[#1f9a4d]",
          },
          {
            label: "Invited",
            value: totals.invited.toString(),
            icon: Send,
            tint: "text-[#7B3FE4]",
          },
          {
            label: "Waiting on invites",
            value: totals.pending.toString(),
            icon: Clock,
            tint: "text-[#b86a18]",
          },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.label}
              className="rounded-2xl border border-black/[0.07] bg-white p-4"
            >
              <div className="flex items-center gap-2">
                <span className="grid h-7 w-7 place-items-center rounded-md bg-black/[0.06]">
                  <Icon className={`h-3.5 w-3.5 ${s.tint}`} />
                </span>
                <p className="text-[10.5px] font-bold uppercase tracking-wider text-black/45">
                  {s.label}
                </p>
              </div>
              <p className="mt-2 text-[22px] font-extrabold leading-none text-ink">
                {s.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Type explainer */}
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-2xl border border-[#1f9a4d]/20 bg-[#1f9a4d]/[0.04] p-4">
          <div className="flex items-center gap-2">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-[#1f9a4d]/15">
              <UserCheck className="h-3.5 w-3.5 text-[#1f6f3a]" />
            </span>
            <p className="text-[12px] font-extrabold uppercase tracking-wider text-[#1f6f3a]">
              Signed-up creators
            </p>
          </div>
          <p className="mt-1.5 text-[12.5px] leading-snug text-black/65">
            They signed up on their own. They can browse open tasks and take any one that fits their tier.
          </p>
        </div>
        <div className="rounded-2xl border border-[#7B3FE4]/20 bg-[#7B3FE4]/[0.05] p-4">
          <div className="flex items-center gap-2">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-[#7B3FE4]/15">
              <Send className="h-3.5 w-3.5 text-[#5e2bbd]" />
            </span>
            <p className="text-[12px] font-extrabold uppercase tracking-wider text-[#5e2bbd]">
              Invited creators
            </p>
          </div>
          <p className="mt-1.5 text-[12.5px] leading-snug text-black/65">
            You invited them. They only see the tasks you assigned and cannot take other tasks.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-[200px] max-w-[420px] flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-black/45" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, handle, email or platform…"
            className="h-11 w-full rounded-full border border-black/10 bg-[#f8f6f4] pl-11 pr-4 text-[13px] text-ink placeholder-black/35 outline-none focus:border-[#7B3FE4]/40 focus:ring-2 focus:ring-[#7B3FE4]/20"
          />
        </div>
        <div className="flex items-center gap-1 rounded-full border border-black/10 bg-[#f8f6f4] p-1">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`rounded-full px-3 py-1.5 text-[11.5px] font-semibold transition ${
                tab === t
                  ? "bg-[#0e0a1f] text-white"
                  : "text-black/55 hover:text-ink"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <button className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-[#f8f6f4] px-4 py-2 text-[12px] font-semibold text-black/65 transition hover:bg-black/[0.06] hover:text-ink">
          <Filter className="h-3.5 w-3.5" /> Sort
        </button>
        <p className="ml-auto text-[12px] text-black/50">
          Showing{" "}
          <span className="font-semibold text-ink">{filtered.length}</span> of{" "}
          {creators.length}
        </p>
      </div>

      {/* User table */}
      <div className="overflow-hidden rounded-2xl border border-black/[0.07] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[920px] border-collapse text-left">
            <thead>
              <tr className="border-b border-black/[0.06] bg-[#f8f6f4] text-[10.5px] font-bold uppercase tracking-wider text-black/50">
                <th className="px-5 py-3">Creator</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Platform</th>
                <th className="px-4 py-3">Followers</th>
                <th className="px-4 py-3">Rank</th>
                <th className="px-4 py-3">Tasks</th>
                <th className="px-4 py-3">Earned</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Joined</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="text-[12.5px] text-ink">
              {filtered.map((c, idx) => {
                const Icon = c.platform === "TikTok" ? Music2 : InstagramIcon;
                const t = typeStyles[c.type];
                const s = statusStyles[c.status];
                const SIcon = s.icon;
                const cRank = getRank(c.rank);
                return (
                  <tr
                    key={c.id}
                    className={`group transition hover:bg-[#f8f6f4]/70 ${
                      idx !== filtered.length - 1
                        ? "border-b border-black/[0.05]"
                        : ""
                    }`}
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <span
                          className={`grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br ${c.accent} text-[12px] font-extrabold text-white`}
                        >
                          {c.avatar}
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <p className="truncate font-semibold text-ink">
                              {c.name}
                            </p>
                            {c.rank === "platinum" && (
                              <Crown className="h-3 w-3 text-[#7B3FE4]" />
                            )}
                            {c.flagged ? (
                              <ShieldAlert className="h-3.5 w-3.5 text-[#ff4f7d]" />
                            ) : (
                              <ShieldCheck className="h-3.5 w-3.5 text-[#1f9a4d]/70" />
                            )}
                          </div>
                          <p className="truncate text-[11px] text-black/50">
                            {c.handle} · {c.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10.5px] font-bold ${t.chip}`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${t.dot}`} />
                        {t.label}
                      </span>
                      {c.type === "invited" && c.invitedBy && (
                        <p className="mt-1 text-[10px] text-black/45">
                          by {c.invitedBy}
                        </p>
                      )}
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="inline-flex items-center gap-1.5 text-[12px] text-black/70">
                        <Icon className="h-3.5 w-3.5" />
                        {c.platform}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 font-semibold">{c.followers}</td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2">
                        <span
                          className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-[11px] font-extrabold ${cRank.swatch}`}
                          aria-label={`${cRank.label} rank`}
                          title={`${cRank.label} · trust ${c.trustScore}/100`}
                        >
                          {cRank.level}
                        </span>
                        <div className="min-w-0 leading-tight">
                          <p className={`text-[11.5px] font-bold`} style={{ color: cRank.solid }}>
                            {cRank.label}
                          </p>
                          <p className="text-[10px] text-black/45">{c.trustScore}/100</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-baseline gap-1.5 whitespace-nowrap">
                        <span className="font-semibold text-ink">
                          {c.completed}
                        </span>
                        <span className="text-[10.5px] text-black/45">done</span>
                        {c.type === "invited" && c.assigned > 0 && (
                          <span className="ml-1 rounded-full bg-[#7B3FE4]/10 px-1.5 py-0.5 text-[10px] font-bold text-[#5e2bbd]">
                            +{c.assigned}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 font-semibold">{c.earned}</td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-bold ${s.chip}`}
                      >
                        <SIcon className="h-3 w-3" />
                        {s.label}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-[11.5px] text-black/55 whitespace-nowrap">
                      {c.joinedAt}
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center justify-end gap-1.5 whitespace-nowrap">
                        {c.type === "invited" && c.status === "pending" ? (
                          <button className="rounded-full bg-[#7B3FE4] px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-[#5e2bbd]">
                            Resend
                          </button>
                        ) : c.type === "invited" ? (
                          <button className="rounded-full bg-[#7B3FE4]/10 px-3 py-1.5 text-[11px] font-bold text-[#5e2bbd] transition hover:bg-[#7B3FE4]/20">
                            Give task
                          </button>
                        ) : (
                          <button className="rounded-full bg-black/[0.06] px-3 py-1.5 text-[11px] font-semibold text-ink transition hover:bg-black/[0.1]">
                            Invite
                          </button>
                        )}
                        <button
                          className="grid h-8 w-8 place-items-center rounded-full border border-black/[0.08] bg-white text-black/55 transition hover:text-ink"
                          aria-label="Email creator"
                        >
                          <Mail className="h-3.5 w-3.5" />
                        </button>
                        <button
                          className="grid h-8 w-8 place-items-center rounded-full border border-black/[0.08] bg-white text-black/55 transition hover:text-ink"
                          aria-label="More actions"
                        >
                          <MoreHorizontal className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={10}
                    className="px-5 py-16 text-center text-[13px] text-black/50"
                  >
                    No creators match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.05] bg-[#f8f6f4] px-5 py-3 text-[11.5px] text-black/55">
          <p>
            <span className="font-semibold text-ink">{filtered.length}</span>{" "}
            creators
          </p>
          <div className="flex items-center gap-1">
            <button className="rounded-md border border-black/10 bg-white px-2.5 py-1 font-semibold text-black/55 hover:text-ink">
              Prev
            </button>
            <button className="rounded-md border border-black/10 bg-white px-2.5 py-1 font-semibold text-ink">
              1
            </button>
            <button className="rounded-md border border-black/10 bg-white px-2.5 py-1 font-semibold text-black/55 hover:text-ink">
              2
            </button>
            <button className="rounded-md border border-black/10 bg-white px-2.5 py-1 font-semibold text-black/55 hover:text-ink">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
