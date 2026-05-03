"use client";

import { useMemo, useState } from "react";
import {
  Mail,
  Send,
  Eye,
  MessageSquare,
  CalendarCheck,
  Plus,
  Search,
  Filter,
  Sparkles,
  Wand2,
  Users,
  ChevronRight,
  Music2,
  ShieldCheck,
  Clock,
  CheckCircle2,
  XCircle,
  PauseCircle,
  PlayCircle,
  MoreHorizontal,
  ArrowUpRight,
  Inbox,
  Reply,
  Target,
  Hash,
  Globe,
  Pencil,
  Copy,
  Trash2,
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

type CampaignStatus = "live" | "paused" | "draft" | "done";

type Campaign = {
  id: string;
  name: string;
  status: CampaignStatus;
  niche: string;
  platform: "TikTok" | "Instagram" | "Both";
  prospects: number;
  sent: number;
  opens: number;
  replies: number;
  booked: number; // creators who joined the platform from this list
  startedAt: string;
  accent: string;
  steps: { day: number; subject: string; preview: string }[];
  audience: { label: string; value: string }[];
};

const campaigns: Campaign[] = [
  {
    id: "c_001",
    name: "Pet creators · Spring batch",
    status: "live",
    niche: "Pets & animals",
    platform: "TikTok",
    prospects: 480,
    sent: 312,
    opens: 184,
    replies: 47,
    booked: 18,
    startedAt: "Started 6 days ago",
    accent: "from-[#ff7a2a] to-[#ff4f7d]",
    audience: [
      { label: "Niche", value: "Pets, animals, funny pets" },
      { label: "Followers", value: "10k – 250k" },
      { label: "Region", value: "AU + NZ" },
      { label: "Posting cadence", value: "≥ 2 / week" },
    ],
    steps: [
      {
        day: 0,
        subject: "{{handle}} — join Paymetopost (paid per like)",
        preview:
          "Hey {{first_name}}, your pet voiceover videos are unreal. Paymetopost is a creator platform where you get paid per like and per view — no flat fee, no caps you'll hate. Want a quick invite?",
      },
      {
        day: 3,
        subject: "Re: join Paymetopost",
        preview:
          "Just floating this back up — our pet creators are averaging $400-$800/video on the platform. Sign up takes 2 mins, then you pick the tasks you actually like. Want the invite link?",
      },
      {
        day: 7,
        subject: "Last one — closing this list",
        preview:
          "Closing this list on Friday. If paid-by-performance creator work sounds like your thing, reply 'in' and I'll send your invite.",
      },
    ],
  },
  {
    id: "c_002",
    name: "Skincare · Instagram micro",
    status: "live",
    niche: "Skincare & beauty",
    platform: "Instagram",
    prospects: 612,
    sent: 612,
    opens: 388,
    replies: 102,
    booked: 41,
    startedAt: "Started 3 weeks ago",
    accent: "from-[#7B3FE4] to-[#ff7a9c]",
    audience: [
      { label: "Niche", value: "Skincare, beauty, GRWM" },
      { label: "Followers", value: "5k – 80k" },
      { label: "Region", value: "AU only" },
      { label: "Engagement", value: "≥ 4%" },
    ],
    steps: [
      {
        day: 0,
        subject: "{{first_name}}, join Paymetopost (paid creator platform)",
        preview:
          "Hey — saw your last GRWM, the lighting alone is unreal. Paymetopost is a paid creator platform: you join, browse open tasks, and get paid per like + per view. No flat retainers, no agency cuts. Want an invite?",
      },
      {
        day: 4,
        subject: "Re: join Paymetopost",
        preview:
          "Following up — we typically have 30+ open skincare tasks at any time. You pick the ones that fit your style. Should I send your invite link?",
      },
      {
        day: 9,
        subject: "Final note",
        preview:
          "No worries if not — closing the list this Friday. Reply yes and I'll get you onboarded same day.",
      },
    ],
  },
  {
    id: "c_003",
    name: "Fitness · TikTok mid-tier",
    status: "paused",
    niche: "Fitness & gym",
    platform: "TikTok",
    prospects: 240,
    sent: 96,
    opens: 41,
    replies: 8,
    booked: 2,
    startedAt: "Paused 2 days ago",
    accent: "from-[#1f9a4d] to-[#7B3FE4]",
    audience: [
      { label: "Niche", value: "Fitness, gym, calisthenics" },
      { label: "Followers", value: "20k – 500k" },
      { label: "Region", value: "Global EN" },
      { label: "Posts/wk", value: "≥ 3" },
    ],
    steps: [
      {
        day: 0,
        subject: "Paymetopost — paid platform for fitness creators",
        preview:
          "Hey {{first_name}} — we run a creator platform paying per like + per view. No flat fee, no agency cut. Want an invite to join?",
      },
      {
        day: 5,
        subject: "Bumping this",
        preview: "Quick bump — still keen to get you on the platform. Reply 'in' for an invite.",
      },
    ],
  },
  {
    id: "c_004",
    name: "Food creators · recruitment list",
    status: "draft",
    niche: "Food & cooking",
    platform: "Both",
    prospects: 0,
    sent: 0,
    opens: 0,
    replies: 0,
    booked: 0,
    startedAt: "Draft",
    accent: "from-[#607CE9] to-[#7B3FE4]",
    audience: [
      { label: "Niche", value: "Cooking, recipes, ASMR food" },
      { label: "Followers", value: "8k+" },
      { label: "Region", value: "AU + NZ" },
    ],
    steps: [
      {
        day: 0,
        subject: "Join Paymetopost — paid platform for food creators",
        preview:
          "Draft outreach copy — replace with your hook before launching.",
      },
    ],
  },
  {
    id: "c_005",
    name: "Outdoor / camping batch",
    status: "done",
    niche: "Outdoor & travel",
    platform: "Instagram",
    prospects: 180,
    sent: 180,
    opens: 121,
    replies: 38,
    booked: 14,
    startedAt: "Wrapped 2 weeks ago",
    accent: "from-[#ffb076] to-[#ff7a2a]",
    audience: [
      { label: "Niche", value: "Camping, hiking, vanlife" },
      { label: "Followers", value: "15k – 300k" },
      { label: "Region", value: "AU" },
    ],
    steps: [
      {
        day: 0,
        subject: "Join Paymetopost — outdoor creators",
        preview: "Wrapped recruitment list — ran 2 weeks, 14 creators joined.",
      },
    ],
  },
];

type ProspectStatus =
  | "queued"
  | "sent"
  | "opened"
  | "replied"
  | "booked"
  | "bounced";

type Prospect = {
  id: string;
  name: string;
  handle: string;
  email: string;
  platform: "TikTok" | "Instagram";
  followers: string;
  niche: string;
  campaignId: string;
  status: ProspectStatus;
  lastTouch: string;
  accent: string;
};

const prospects: Prospect[] = [
  {
    id: "p1",
    name: "Lassy Chester",
    handle: "@thedoglife",
    email: "lassy@thedoglife.co",
    platform: "TikTok",
    followers: "240k",
    niche: "Pets",
    campaignId: "c_001",
    status: "replied",
    lastTouch: "2h ago",
    accent: "from-[#ff7a2a] to-[#ff4f7d]",
  },
  {
    id: "p2",
    name: "Mira Holt",
    handle: "@mirabakes",
    email: "mira@mirabakes.com",
    platform: "Instagram",
    followers: "58k",
    niche: "Food",
    campaignId: "c_004",
    status: "queued",
    lastTouch: "—",
    accent: "from-[#7B3FE4] to-[#607CE9]",
  },
  {
    id: "p3",
    name: "Devon Ruiz",
    handle: "@devonlifts",
    email: "devon@devonlifts.fit",
    platform: "TikTok",
    followers: "112k",
    niche: "Fitness",
    campaignId: "c_003",
    status: "opened",
    lastTouch: "Yesterday",
    accent: "from-[#1f9a4d] to-[#7B3FE4]",
  },
  {
    id: "p4",
    name: "Sara Tomasi",
    handle: "@saraskincare",
    email: "sara@saraskincare.au",
    platform: "Instagram",
    followers: "31k",
    niche: "Skincare",
    campaignId: "c_002",
    status: "booked",
    lastTouch: "3d ago",
    accent: "from-[#ff4f7d] to-[#7B3FE4]",
  },
  {
    id: "p5",
    name: "Kai Forester",
    handle: "@offgridkai",
    email: "kai@offgridkai.com",
    platform: "Instagram",
    followers: "84k",
    niche: "Outdoor",
    campaignId: "c_005",
    status: "booked",
    lastTouch: "2w ago",
    accent: "from-[#ffb076] to-[#ff7a2a]",
  },
  {
    id: "p6",
    name: "Anouk Lee",
    handle: "@anouk.skin",
    email: "anouk@anoukskin.co",
    platform: "Instagram",
    followers: "22k",
    niche: "Skincare",
    campaignId: "c_002",
    status: "sent",
    lastTouch: "1d ago",
    accent: "from-[#ff7a9c] to-[#ff4f7d]",
  },
  {
    id: "p7",
    name: "Tomo Iwata",
    handle: "@tomovoice",
    email: "tomo@tomovoice.tv",
    platform: "TikTok",
    followers: "76k",
    niche: "Pets",
    campaignId: "c_001",
    status: "opened",
    lastTouch: "5h ago",
    accent: "from-[#7B3FE4] to-[#ff7a2a]",
  },
  {
    id: "p8",
    name: "River Ng",
    handle: "@rivercooks",
    email: "river@rivercooks.au",
    platform: "Instagram",
    followers: "44k",
    niche: "Food",
    campaignId: "c_004",
    status: "queued",
    lastTouch: "—",
    accent: "from-[#607CE9] to-[#1f9a4d]",
  },
  {
    id: "p9",
    name: "Zia Park",
    handle: "@ziafit",
    email: "zia@ziafit.gym",
    platform: "TikTok",
    followers: "190k",
    niche: "Fitness",
    campaignId: "c_003",
    status: "bounced",
    lastTouch: "4d ago",
    accent: "from-[#ff4f7d] to-[#ff7a2a]",
  },
  {
    id: "p10",
    name: "Ben Iwasaki",
    handle: "@benandzeke",
    email: "ben@benandzeke.tv",
    platform: "TikTok",
    followers: "320k",
    niche: "Pets",
    campaignId: "c_001",
    status: "replied",
    lastTouch: "1h ago",
    accent: "from-[#ffb076] to-[#ff4f7d]",
  },
];

const TABS = ["Campaigns", "Prospects", "Templates", "Inbox"] as const;
type Tab = (typeof TABS)[number];

const STATUS_BADGE: Record<CampaignStatus, { label: string; cls: string; icon: typeof PlayCircle }> = {
  live: {
    label: "Live",
    cls: "bg-[#1f9a4d]/15 text-[#117a3a] border-[#1f9a4d]/25",
    icon: PlayCircle,
  },
  paused: {
    label: "Paused",
    cls: "bg-[#ffb076]/20 text-[#a14b00] border-[#ffb076]/30",
    icon: PauseCircle,
  },
  draft: {
    label: "Draft",
    cls: "bg-black/[0.06] text-black/60 border-black/10",
    icon: Pencil,
  },
  done: {
    label: "Wrapped",
    cls: "bg-[#7B3FE4]/12 text-[#5a25b5] border-[#7B3FE4]/25",
    icon: CheckCircle2,
  },
};

const PROSPECT_BADGE: Record<ProspectStatus, { label: string; cls: string }> = {
  queued: {
    label: "Queued",
    cls: "bg-black/[0.06] text-black/60 border-black/10",
  },
  sent: {
    label: "Sent",
    cls: "bg-[#607CE9]/15 text-[#3a4fb0] border-[#607CE9]/25",
  },
  opened: {
    label: "Opened",
    cls: "bg-[#7B3FE4]/12 text-[#5a25b5] border-[#7B3FE4]/25",
  },
  replied: {
    label: "Replied",
    cls: "bg-[#1f9a4d]/15 text-[#117a3a] border-[#1f9a4d]/25",
  },
  booked: {
    label: "Joined",
    cls: "bg-gradient-to-r from-[#ff7a2a]/20 to-[#ff4f7d]/20 text-[#a14b00] border-[#ff7a2a]/30",
  },
  bounced: {
    label: "Bounced",
    cls: "bg-[#ff4f7d]/12 text-[#a8204b] border-[#ff4f7d]/25",
  },
};

const TEMPLATES = [
  {
    id: "t1",
    name: "Pet creators · cold open",
    niche: "Pets",
    uses: 312,
    replyRate: "15%",
    accent: "from-[#ff7a2a] to-[#ff4f7d]",
    preview:
      "Hey {{first_name}}, your pet voiceover videos are unreal — want an invite to Paymetopost?…",
  },
  {
    id: "t2",
    name: "Skincare · soft intro",
    niche: "Skincare",
    uses: 612,
    replyRate: "17%",
    accent: "from-[#7B3FE4] to-[#ff7a9c]",
    preview:
      "Hey — saw your last GRWM. Paymetopost is a paid creator platform — want an invite?…",
  },
  {
    id: "t3",
    name: "Fitness · 1-line punch",
    niche: "Fitness",
    uses: 96,
    replyRate: "8%",
    accent: "from-[#1f9a4d] to-[#7B3FE4]",
    preview:
      "Paid creator platform for fitness creators — per-like + per-view, no flat fee.",
  },
  {
    id: "t4",
    name: "Generic · platform invite",
    niche: "All",
    uses: 1480,
    replyRate: "12%",
    accent: "from-[#607CE9] to-[#7B3FE4]",
    preview:
      "Paymetopost pays creators per like + per view. Want an invite to the platform?…",
  },
];

const INBOX = [
  {
    id: "i1",
    name: "Lassy Chester",
    handle: "@thedoglife",
    accent: "from-[#ff7a2a] to-[#ff4f7d]",
    subject: "Re: join Paymetopost",
    preview:
      "Yes please send the invite — happy to sign up and have a look at what tasks are open.",
    time: "2h ago",
    unread: true,
    sentiment: "positive" as const,
  },
  {
    id: "i2",
    name: "Sara Tomasi",
    handle: "@saraskincare",
    accent: "from-[#ff4f7d] to-[#7B3FE4]",
    subject: "Re: join Paymetopost",
    preview:
      "Signed up — already browsing the open tasks. Thanks for the fast follow-up.",
    time: "3h ago",
    unread: true,
    sentiment: "positive" as const,
  },
  {
    id: "i3",
    name: "Tomo Iwata",
    handle: "@tomovoice",
    accent: "from-[#7B3FE4] to-[#ff7a2a]",
    subject: "Re: join Paymetopost",
    preview:
      "Could be keen — how do payouts work and is there a minimum follower count to join?",
    time: "5h ago",
    unread: false,
    sentiment: "neutral" as const,
  },
  {
    id: "i4",
    name: "Devon Ruiz",
    handle: "@devonlifts",
    accent: "from-[#1f9a4d] to-[#7B3FE4]",
    subject: "Re: Paymetopost — paid platform for fitness creators",
    preview:
      "Not for me right now — locked into another platform until July. Hit me up after?",
    time: "Yesterday",
    unread: false,
    sentiment: "neutral" as const,
  },
  {
    id: "i5",
    name: "Ben Iwasaki",
    handle: "@benandzeke",
    accent: "from-[#ffb076] to-[#ff4f7d]",
    subject: "Re: Last one — closing this list",
    preview: "I'm in 🐾 send the invite",
    time: "1h ago",
    unread: true,
    sentiment: "positive" as const,
  },
];

export default function OutreachPage() {
  const [activeTab, setActiveTab] = useState<Tab>("Campaigns");
  const [selectedId, setSelectedId] = useState<string>(campaigns[0].id);
  const [statusFilter, setStatusFilter] = useState<CampaignStatus | "all">(
    "all"
  );
  const [prospectQuery, setProspectQuery] = useState("");

  const selected = useMemo(
    () => campaigns.find((c) => c.id === selectedId) ?? campaigns[0],
    [selectedId]
  );

  const totals = useMemo(() => {
    const sent = campaigns.reduce((a, c) => a + c.sent, 0);
    const opens = campaigns.reduce((a, c) => a + c.opens, 0);
    const replies = campaigns.reduce((a, c) => a + c.replies, 0);
    const booked = campaigns.reduce((a, c) => a + c.booked, 0);
    return { sent, opens, replies, booked };
  }, []);

  const filteredCampaigns = useMemo(
    () =>
      campaigns.filter((c) =>
        statusFilter === "all" ? true : c.status === statusFilter
      ),
    [statusFilter]
  );

  const filteredProspects = useMemo(() => {
    const q = prospectQuery.toLowerCase().trim();
    if (!q) return prospects;
    return prospects.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.handle.toLowerCase().includes(q) ||
        p.email.toLowerCase().includes(q) ||
        p.niche.toLowerCase().includes(q)
    );
  }, [prospectQuery]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#7B3FE4]">
            <Mail className="h-3 w-3" /> Email outreach
          </p>
          <h1 className="mt-1 text-[26px] font-extrabold tracking-tight text-ink">
            Recruit creators to the platform
          </h1>
          <p className="mt-1 text-[12.5px] text-black/55">
            Build prospect lists by niche, run multi-step sequences, and onboard
            replies straight into Paymetopost — outreach is for finding creators,
            not pushing specific tasks.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-3.5 py-2 text-[12.5px] font-semibold text-ink hover:bg-black/[0.04]">
            <Wand2 className="h-3.5 w-3.5" /> AI prospect finder
          </button>
          <button className="inline-flex items-center gap-1.5 rounded-full bg-[#0e0a1f] px-4 py-2 text-[12.5px] font-bold text-white hover:scale-[1.01]">
            <Plus className="h-3.5 w-3.5" /> New campaign
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Kpi
          label="Emails sent"
          value={totals.sent.toLocaleString()}
          delta="+18% wk"
          icon={Send}
          tint="from-[#7B3FE4]/15 to-[#7B3FE4]/0"
          iconCls="bg-[#7B3FE4]/15 text-[#7B3FE4]"
        />
        <Kpi
          label="Open rate"
          value={`${Math.round((totals.opens / Math.max(totals.sent, 1)) * 100)}%`}
          delta={`${totals.opens.toLocaleString()} opens`}
          icon={Eye}
          tint="from-[#607CE9]/15 to-[#607CE9]/0"
          iconCls="bg-[#607CE9]/15 text-[#3a4fb0]"
        />
        <Kpi
          label="Reply rate"
          value={`${Math.round((totals.replies / Math.max(totals.sent, 1)) * 100)}%`}
          delta={`${totals.replies} replies`}
          icon={Reply}
          tint="from-[#1f9a4d]/15 to-[#1f9a4d]/0"
          iconCls="bg-[#1f9a4d]/15 text-[#117a3a]"
        />
        <Kpi
          label="Creators joined"
          value={totals.booked.toString()}
          delta="from outreach"
          icon={CalendarCheck}
          tint="from-[#ff7a2a]/15 to-[#ff7a2a]/0"
          iconCls="bg-[#ff7a2a]/15 text-[#a14b00]"
        />
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-black/[0.07] pb-2">
        {TABS.map((t) => {
          const active = activeTab === t;
          return (
            <button
              key={t}
              onClick={() => setActiveTab(t)}
              className={`relative rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition ${
                active
                  ? "bg-[#0e0a1f] text-white"
                  : "text-black/60 hover:text-ink"
              }`}
            >
              {t}
              {t === "Inbox" && (
                <span className="ml-1.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#ff4f7d] px-1 text-[9.5px] font-bold text-white">
                  3
                </span>
              )}
            </button>
          );
        })}
      </div>

      {activeTab === "Campaigns" && (
        <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr]">
          {/* Campaign list */}
          <div className="rounded-2xl border border-black/[0.07] bg-white">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.06] p-4">
              <div className="flex items-center gap-2">
                <p className="text-[13px] font-bold text-ink">Campaigns</p>
                <span className="rounded-full bg-black/[0.05] px-2 py-0.5 text-[11px] font-semibold text-black/55">
                  {filteredCampaigns.length}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                {(["all", "live", "paused", "draft", "done"] as const).map(
                  (s) => (
                    <button
                      key={s}
                      onClick={() => setStatusFilter(s)}
                      className={`rounded-full px-2.5 py-1 text-[11px] font-semibold capitalize transition ${
                        statusFilter === s
                          ? "bg-[#0e0a1f] text-white"
                          : "text-black/55 hover:bg-black/[0.05]"
                      }`}
                    >
                      {s === "all" ? "All" : s}
                    </button>
                  )
                )}
              </div>
            </div>
            <div className="divide-y divide-black/[0.05]">
              {filteredCampaigns.map((c) => {
                const Status = STATUS_BADGE[c.status];
                const StatusIcon = Status.icon;
                const openRate =
                  c.sent > 0 ? Math.round((c.opens / c.sent) * 100) : 0;
                const replyRate =
                  c.sent > 0 ? Math.round((c.replies / c.sent) * 100) : 0;
                const progress =
                  c.prospects > 0
                    ? Math.round((c.sent / c.prospects) * 100)
                    : 0;
                const isSel = c.id === selectedId;
                return (
                  <button
                    key={c.id}
                    onClick={() => setSelectedId(c.id)}
                    className={`group block w-full px-4 py-4 text-left transition ${
                      isSel
                        ? "bg-[#7B3FE4]/[0.05]"
                        : "hover:bg-black/[0.025]"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${c.accent} text-white shadow-sm`}
                      >
                        {c.platform === "Instagram" ? (
                          <InstagramIcon className="h-4 w-4" />
                        ) : c.platform === "TikTok" ? (
                          <Music2 className="h-4 w-4" />
                        ) : (
                          <Sparkles className="h-4 w-4" />
                        )}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="truncate text-[13.5px] font-bold text-ink">
                            {c.name}
                          </p>
                          <span
                            className={`inline-flex items-center gap-1 rounded-full border px-1.5 py-0.5 text-[10px] font-bold ${Status.cls}`}
                          >
                            <StatusIcon className="h-2.5 w-2.5" />{" "}
                            {Status.label}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[11.5px] text-black/55">
                          {c.niche} · {c.prospects} prospects · {c.startedAt}
                        </p>

                        <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11.5px]">
                          <span className="text-black/60">
                            <b className="text-ink">{c.sent}</b> sent
                          </span>
                          <span className="text-black/60">
                            <b className="text-ink">{openRate}%</b> opens
                          </span>
                          <span className="text-black/60">
                            <b className="text-ink">{replyRate}%</b> replies
                          </span>
                          <span className="text-black/60">
                            <b className="text-[#1f9a4d]">{c.booked}</b> joined
                          </span>
                        </div>

                        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-black/[0.06]">
                          <div
                            className={`h-full bg-gradient-to-r ${c.accent}`}
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      </div>
                      <ChevronRight
                        className={`h-4 w-4 shrink-0 transition ${
                          isSel ? "text-[#7B3FE4]" : "text-black/30"
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Detail panel */}
          <div className="space-y-4">
            <div className="overflow-hidden rounded-2xl border border-black/[0.07] bg-white">
              <div
                className={`relative h-20 bg-gradient-to-br ${selected.accent}`}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.35),transparent_60%)]" />
                <div className="absolute bottom-3 left-4 flex items-center gap-2 text-white">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-white/20 backdrop-blur">
                    {selected.platform === "Instagram" ? (
                      <InstagramIcon className="h-4 w-4" />
                    ) : selected.platform === "TikTok" ? (
                      <Music2 className="h-4 w-4" />
                    ) : (
                      <Sparkles className="h-4 w-4" />
                    )}
                  </span>
                  <p className="text-[12.5px] font-bold">{selected.name}</p>
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <p className="inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-black/45">
                    <Target className="h-3 w-3" /> Audience
                  </p>
                  <button className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#7B3FE4] hover:underline">
                    <Pencil className="h-3 w-3" /> Edit
                  </button>
                </div>
                <ul className="mt-2 space-y-1.5">
                  {selected.audience.map((a) => (
                    <li
                      key={a.label}
                      className="flex items-baseline justify-between text-[12px]"
                    >
                      <span className="text-black/55">{a.label}</span>
                      <span className="font-semibold text-ink">{a.value}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex items-center gap-2">
                  {selected.status === "live" ? (
                    <button className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#ffb076]/40 bg-[#ffb076]/15 py-2 text-[12px] font-bold text-[#a14b00] hover:bg-[#ffb076]/25">
                      <PauseCircle className="h-3.5 w-3.5" /> Pause
                    </button>
                  ) : selected.status === "paused" ? (
                    <button className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#1f9a4d] py-2 text-[12px] font-bold text-white hover:bg-[#117a3a]">
                      <PlayCircle className="h-3.5 w-3.5" /> Resume
                    </button>
                  ) : selected.status === "draft" ? (
                    <button className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#0e0a1f] py-2 text-[12px] font-bold text-white hover:scale-[1.01]">
                      <Send className="h-3.5 w-3.5" /> Launch
                    </button>
                  ) : (
                    <button className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-black/10 py-2 text-[12px] font-bold text-ink hover:bg-black/[0.04]">
                      <Copy className="h-3.5 w-3.5" /> Duplicate
                    </button>
                  )}
                  <button className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 text-black/55 hover:bg-black/[0.04]">
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-black/[0.07] bg-white p-4">
              <div className="flex items-center justify-between">
                <p className="inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-black/45">
                  <Mail className="h-3 w-3" /> Sequence
                </p>
                <span className="text-[11px] text-black/45">
                  {selected.steps.length} steps
                </span>
              </div>
              <ol className="mt-3 space-y-3">
                {selected.steps.map((s, idx) => (
                  <li
                    key={idx}
                    className="relative rounded-xl border border-black/[0.07] bg-[#f8f6f4] p-3"
                  >
                    <div className="flex items-center justify-between text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#7B3FE4]">
                      <span>
                        Day {s.day}
                        {s.day === 0 ? " · cold" : " · follow-up"}
                      </span>
                      <button className="text-black/40 hover:text-ink">
                        <Pencil className="h-3 w-3" />
                      </button>
                    </div>
                    <p className="mt-1 text-[12.5px] font-bold text-ink">
                      {s.subject}
                    </p>
                    <p className="mt-1 text-[11.5px] leading-relaxed text-black/60">
                      {s.preview}
                    </p>
                  </li>
                ))}
              </ol>
              <button className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-black/15 py-2 text-[11.5px] font-semibold text-black/55 hover:border-[#7B3FE4]/40 hover:text-[#7B3FE4]">
                <Plus className="h-3.5 w-3.5" /> Add follow-up
              </button>
            </div>

            <div className="rounded-2xl border border-black/[0.07] bg-white p-4">
              <p className="inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-black/45">
                <Sparkles className="h-3 w-3" /> Recent activity
              </p>
              <ul className="mt-3 space-y-2.5 text-[12px]">
                <ActivityRow
                  who="Lassy Chester"
                  action="replied"
                  detail="“Yes please send the invite…”"
                  time="2h ago"
                  tone="green"
                />
                <ActivityRow
                  who="Tomo Iwata"
                  action="opened"
                  detail="Day 0 · cold"
                  time="5h ago"
                  tone="purple"
                />
                <ActivityRow
                  who="Ben Iwasaki"
                  action="replied"
                  detail="“I'm in 🐾”"
                  time="1h ago"
                  tone="green"
                />
                <ActivityRow
                  who="Mira Holt"
                  action="queued"
                  detail="Day 0 sends in 6h"
                  time="just now"
                  tone="grey"
                />
              </ul>
            </div>
          </div>
        </div>
      )}

      {activeTab === "Prospects" && (
        <div className="rounded-2xl border border-black/[0.07] bg-white">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.06] p-4">
            <div className="flex items-center gap-2">
              <p className="text-[13px] font-bold text-ink">Prospect pool</p>
              <span className="rounded-full bg-black/[0.05] px-2 py-0.5 text-[11px] font-semibold text-black/55">
                {filteredProspects.length}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-black/40" />
                <input
                  value={prospectQuery}
                  onChange={(e) => setProspectQuery(e.target.value)}
                  placeholder="Search name, handle, niche…"
                  className="h-9 w-64 rounded-full border border-black/10 bg-[#f8f6f4] pl-8 pr-3 text-[12px] outline-none focus:border-[#7B3FE4]/40"
                />
              </div>
              <button className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-3 py-1.5 text-[11.5px] font-semibold text-ink hover:bg-black/[0.04]">
                <Filter className="h-3.5 w-3.5" /> Filters
              </button>
              <button className="inline-flex items-center gap-1.5 rounded-full bg-[#0e0a1f] px-3 py-1.5 text-[11.5px] font-bold text-white hover:scale-[1.01]">
                <Plus className="h-3.5 w-3.5" /> Add prospects
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-[12.5px]">
              <thead className="text-left text-[10.5px] font-bold uppercase tracking-[0.12em] text-black/45">
                <tr className="border-b border-black/[0.05]">
                  <th className="px-4 py-3">Creator</th>
                  <th className="px-4 py-3">Niche</th>
                  <th className="px-4 py-3">Followers</th>
                  <th className="px-4 py-3">Campaign</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Last touch</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.05]">
                {filteredProspects.map((p) => {
                  const camp = campaigns.find((c) => c.id === p.campaignId);
                  const badge = PROSPECT_BADGE[p.status];
                  return (
                    <tr key={p.id} className="hover:bg-black/[0.02]">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <span
                            className={`grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br ${p.accent} text-[11px] font-bold text-white`}
                          >
                            {p.name
                              .split(" ")
                              .map((n) => n[0])
                              .slice(0, 2)
                              .join("")}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-ink">
                              {p.name}
                            </p>
                            <p className="text-[11px] text-black/50">
                              {p.handle} · {p.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-black/70">{p.niche}</td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center gap-1 text-black/70">
                          {p.platform === "Instagram" ? (
                            <InstagramIcon className="h-3 w-3" />
                          ) : (
                            <Music2 className="h-3 w-3" />
                          )}
                          {p.followers}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-black/70">
                        {camp?.name ?? "—"}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex rounded-full border px-2 py-0.5 text-[10.5px] font-bold ${badge.cls}`}
                        >
                          {badge.label}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-black/55">{p.lastTouch}</td>
                      <td className="px-4 py-3 text-right">
                        <button className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-black/10 text-black/55 hover:bg-black/[0.04]">
                          <MoreHorizontal className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "Templates" && (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {TEMPLATES.map((t) => (
            <div
              key={t.id}
              className="group flex flex-col rounded-2xl border border-black/[0.07] bg-white p-4 transition hover:border-[#7B3FE4]/30"
            >
              <div className="flex items-center gap-3">
                <span
                  className={`grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br ${t.accent} text-white`}
                >
                  <Mail className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-bold text-ink">
                    {t.name}
                  </p>
                  <p className="text-[11px] text-black/55">{t.niche}</p>
                </div>
              </div>
              <p className="mt-3 line-clamp-3 text-[11.5px] leading-relaxed text-black/65">
                {t.preview}
              </p>
              <div className="mt-3 flex items-center justify-between border-t border-black/[0.06] pt-3 text-[11px]">
                <span className="text-black/55">
                  Used <b className="text-ink">{t.uses}</b>×
                </span>
                <span className="text-black/55">
                  Reply <b className="text-[#1f9a4d]">{t.replyRate}</b>
                </span>
                <button className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#7B3FE4] hover:underline">
                  Use <ArrowUpRight className="h-3 w-3" />
                </button>
              </div>
            </div>
          ))}
          <button className="flex min-h-[180px] items-center justify-center rounded-2xl border border-dashed border-black/15 text-[12px] font-semibold text-black/55 hover:border-[#7B3FE4]/40 hover:text-[#7B3FE4]">
            <Plus className="mr-1.5 h-3.5 w-3.5" /> New template
          </button>
        </div>
      )}

      {activeTab === "Inbox" && (
        <div className="rounded-2xl border border-black/[0.07] bg-white">
          <div className="flex items-center justify-between border-b border-black/[0.06] p-4">
            <div className="flex items-center gap-2">
              <Inbox className="h-4 w-4 text-[#7B3FE4]" />
              <p className="text-[13px] font-bold text-ink">
                Replies — needs your attention
              </p>
            </div>
            <button className="text-[11.5px] font-semibold text-black/55 hover:text-ink">
              Mark all read
            </button>
          </div>
          <ul className="divide-y divide-black/[0.05]">
            {INBOX.map((m) => (
              <li
                key={m.id}
                className="flex cursor-pointer items-start gap-3 px-4 py-3.5 hover:bg-black/[0.025]"
              >
                <span
                  className={`mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br ${m.accent} text-[11px] font-bold text-white`}
                >
                  {m.name
                    .split(" ")
                    .map((n) => n[0])
                    .slice(0, 2)
                    .join("")}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="truncate text-[13px] font-bold text-ink">
                      {m.name}{" "}
                      <span className="font-normal text-black/45">
                        {m.handle}
                      </span>
                    </p>
                    {m.unread && (
                      <span className="inline-flex h-1.5 w-1.5 rounded-full bg-[#ff4f7d]" />
                    )}
                    <span
                      className={`inline-flex rounded-full border px-1.5 py-0.5 text-[10px] font-bold ${
                        m.sentiment === "positive"
                          ? "bg-[#1f9a4d]/15 text-[#117a3a] border-[#1f9a4d]/25"
                          : "bg-black/[0.05] text-black/55 border-black/10"
                      }`}
                    >
                      {m.sentiment === "positive" ? "Interested" : "Neutral"}
                    </span>
                    <span className="ml-auto text-[11px] text-black/45">
                      {m.time}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-[12px] font-semibold text-black/70">
                    {m.subject}
                  </p>
                  <p className="mt-0.5 line-clamp-1 text-[11.5px] text-black/55">
                    {m.preview}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <button className="inline-flex items-center gap-1 rounded-full bg-[#1f9a4d] px-2.5 py-1 text-[10.5px] font-bold text-white hover:bg-[#117a3a]">
                    <Send className="h-3 w-3" /> Send invite
                  </button>
                  <button className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-black/10 text-black/55 hover:bg-black/[0.04]">
                    <Reply className="h-3.5 w-3.5" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function Kpi({
  label,
  value,
  delta,
  icon: Icon,
  tint,
  iconCls,
}: {
  label: string;
  value: string;
  delta: string;
  icon: typeof Send;
  tint: string;
  iconCls: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-black/[0.07] bg-gradient-to-br ${tint} bg-white p-4`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-black/45">
            {label}
          </p>
          <p className="mt-1.5 text-[24px] font-extrabold tracking-tight text-ink">
            {value}
          </p>
          <p className="mt-1 text-[11px] text-black/55">{delta}</p>
        </div>
        <span
          className={`grid h-9 w-9 place-items-center rounded-xl ${iconCls}`}
        >
          <Icon className="h-4 w-4" />
        </span>
      </div>
    </div>
  );
}

function ActivityRow({
  who,
  action,
  detail,
  time,
  tone,
}: {
  who: string;
  action: string;
  detail: string;
  time: string;
  tone: "green" | "purple" | "grey";
}) {
  const dot =
    tone === "green"
      ? "bg-[#1f9a4d]"
      : tone === "purple"
      ? "bg-[#7B3FE4]"
      : "bg-black/30";
  return (
    <li className="flex items-start gap-2.5">
      <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${dot}`} />
      <div className="min-w-0 flex-1">
        <p className="text-[12px] text-ink">
          <b>{who}</b>{" "}
          <span className="text-black/55">{action}</span>{" "}
          <span className="text-black/70">— {detail}</span>
        </p>
        <p className="text-[10.5px] text-black/40">{time}</p>
      </div>
    </li>
  );
}
