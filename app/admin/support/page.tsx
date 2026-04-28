"use client";

import { useMemo, useState } from "react";
import {
  LifeBuoy,
  Search,
  Filter,
  Send,
  Paperclip,
  CheckCircle2,
  Clock,
  AlertTriangle,
  MessageSquare,
  ChevronRight,
  Sparkles,
  Wallet,
  Megaphone,
  ShieldCheck,
  Bug,
  HelpCircle,
  UserCircle2,
  Tag,
  ArrowUpRight,
  Inbox,
  Flame,
  TimerReset,
  CircleDot,
  MoreHorizontal,
} from "lucide-react";

type TicketStatus = "open" | "in-progress" | "waiting" | "resolved";
type TicketPriority = "low" | "normal" | "high" | "urgent";

type Reply = {
  from: "creator" | "agent";
  author: string;
  body: string;
  at: string;
};

type Ticket = {
  id: string;
  subject: string;
  category: "Payouts" | "Tasks" | "Account" | "Bug" | "Other";
  status: TicketStatus;
  priority: TicketPriority;
  creator: { name: string; handle: string; tier: string; avatar: string };
  assignee: string | null;
  createdAt: string;
  updatedAt: string;
  thread: Reply[];
  tags: string[];
};

const categoryMeta: Record<Ticket["category"], { icon: typeof Wallet; color: string }> = {
  Payouts: { icon: Wallet, color: "from-[#ffc15c] to-[#ff7a2a]" },
  Tasks: { icon: Megaphone, color: "from-[#ff7a9c] to-[#ff4f7d]" },
  Account: { icon: ShieldCheck, color: "from-[#b07bff] to-[#7B3FE4]" },
  Bug: { icon: Bug, color: "from-[#9bdc63] to-[#1f9a4d]" },
  Other: { icon: HelpCircle, color: "from-[#607CE9] to-[#7B3FE4]" },
};

const statusMeta: Record<TicketStatus, { label: string; tone: string; dot: string; icon: typeof Clock }> = {
  open: {
    label: "Open",
    tone: "bg-[#ff7a2a]/10 text-[#ff5b00] border-[#ff7a2a]/20",
    dot: "bg-[#ff7a2a]",
    icon: Clock,
  },
  "in-progress": {
    label: "In progress",
    tone: "bg-[#7B3FE4]/10 text-[#7B3FE4] border-[#7B3FE4]/20",
    dot: "bg-[#7B3FE4]",
    icon: MessageSquare,
  },
  waiting: {
    label: "Waiting on creator",
    tone: "bg-[#ffc15c]/15 text-[#a86200] border-[#ffc15c]/30",
    dot: "bg-[#ffc15c]",
    icon: TimerReset,
  },
  resolved: {
    label: "Resolved",
    tone: "bg-[#1f9a4d]/10 text-[#1f9a4d] border-[#1f9a4d]/20",
    dot: "bg-[#1f9a4d]",
    icon: CheckCircle2,
  },
};

const priorityMeta: Record<TicketPriority, { label: string; tone: string }> = {
  low: { label: "Low", tone: "bg-black/[0.05] text-[#5b5b62]" },
  normal: { label: "Normal", tone: "bg-[#7B3FE4]/10 text-[#7B3FE4]" },
  high: { label: "High", tone: "bg-[#ff7a2a]/10 text-[#ff5b00]" },
  urgent: { label: "Urgent", tone: "bg-[#ff4f7d]/10 text-[#ff4f7d]" },
};

const seeded: Ticket[] = [
  {
    id: "TCK-1042",
    subject: "Payout for last week didn't show up",
    category: "Payouts",
    status: "in-progress",
    priority: "high",
    creator: { name: "Lily Chen", handle: "@lilychen.tv", tier: "Tier 3", avatar: "LC" },
    assignee: "Maya",
    createdAt: "2 days ago",
    updatedAt: "3h ago",
    thread: [
      {
        from: "creator",
        author: "Lily Chen",
        body: "Hey team — my Monday payout for $214.30 still hasn't landed. Tracker says 'sent' but my bank shows nothing.",
        at: "2 days ago",
      },
      {
        from: "agent",
        author: "Maya · Support",
        body: "Thanks for flagging — bank returned the transfer yesterday. Can you confirm the routing number ending in 4429?",
        at: "3h ago",
      },
    ],
    tags: ["ach-bounce", "vip"],
  },
  {
    id: "TCK-1041",
    subject: "Account locked after switching phone",
    category: "Account",
    status: "open",
    priority: "urgent",
    creator: { name: "Diego Ramos", handle: "@diegoramos", tier: "Tier 2", avatar: "DR" },
    assignee: null,
    createdAt: "1h ago",
    updatedAt: "1h ago",
    thread: [
      {
        from: "creator",
        author: "Diego Ramos",
        body: "I'm fully locked out after moving to a new phone. 2FA codes go to the old SIM. Help — I have a brand task due tonight.",
        at: "1h ago",
      },
    ],
    tags: ["2fa-reset", "deadline"],
  },
  {
    id: "TCK-1039",
    subject: "Auto-rejected post that fits the brief",
    category: "Tasks",
    status: "waiting",
    priority: "normal",
    creator: { name: "Sasha Kim", handle: "@sashakim", tier: "Tier 1", avatar: "SK" },
    assignee: "Devon",
    createdAt: "1 day ago",
    updatedAt: "5h ago",
    thread: [
      {
        from: "creator",
        author: "Sasha Kim",
        body: "Bot rejected my post for 'wrong audio'. The brief allowed any trending sound. Can you re-check?",
        at: "1 day ago",
      },
      {
        from: "agent",
        author: "Devon · Reviewer",
        body: "Looked again — model mis-call. Sent you the re-approval link. Can you confirm the post URL is still live?",
        at: "5h ago",
      },
    ],
    tags: ["model-error"],
  },
  {
    id: "TCK-1037",
    subject: "App crashes when uploading from Android",
    category: "Bug",
    status: "open",
    priority: "high",
    creator: { name: "Priya Shah", handle: "@priyaposts", tier: "Tier 2", avatar: "PS" },
    assignee: null,
    createdAt: "6h ago",
    updatedAt: "6h ago",
    thread: [
      {
        from: "creator",
        author: "Priya Shah",
        body: "App crashes the moment I tap 'upload'. Pixel 8, Android 14. Happens on both wifi and 5G.",
        at: "6h ago",
      },
    ],
    tags: ["android", "upload-flow"],
  },
  {
    id: "TCK-1031",
    subject: "Post rejected for watermark — not sure why",
    category: "Tasks",
    status: "resolved",
    priority: "normal",
    creator: { name: "Owen Park", handle: "@owenpark", tier: "Tier 1", avatar: "OP" },
    assignee: "Devon",
    createdAt: "5 days ago",
    updatedAt: "1 day ago",
    thread: [
      {
        from: "creator",
        author: "Owen Park",
        body: "Got rejected for watermark, but I shot it raw on iPhone, no overlays.",
        at: "5 days ago",
      },
      {
        from: "agent",
        author: "Devon · Reviewer",
        body: "Re-approved. Pay tracker is live on the post. Thanks for the patience!",
        at: "1 day ago",
      },
    ],
    tags: ["model-error", "resolved"],
  },
  {
    id: "TCK-1028",
    subject: "Where do I download a tax form?",
    category: "Other",
    status: "in-progress",
    priority: "low",
    creator: { name: "Jamie Wu", handle: "@jamiewu", tier: "Tier 2", avatar: "JW" },
    assignee: "Maya",
    createdAt: "3 days ago",
    updatedAt: "1 day ago",
    thread: [
      {
        from: "creator",
        author: "Jamie Wu",
        body: "Need a 1099 for last year. Where do I find it?",
        at: "3 days ago",
      },
      {
        from: "agent",
        author: "Maya · Support",
        body: "Sending it via the secure docs panel — should appear in your Earnings tab in 24h.",
        at: "1 day ago",
      },
    ],
    tags: ["tax"],
  },
];

type StatusFilter = "all" | TicketStatus;
type PriorityFilter = "all" | TicketPriority;

export default function AdminSupportPage() {
  const [tickets, setTickets] = useState<Ticket[]>(seeded);
  const [activeId, setActiveId] = useState<string | null>(seeded[0]?.id ?? null);
  const [status, setStatus] = useState<StatusFilter>("all");
  const [priority, setPriority] = useState<PriorityFilter>("all");
  const [query, setQuery] = useState("");
  const [reply, setReply] = useState("");
  const [internalNote, setInternalNote] = useState(false);

  const counts = useMemo(() => {
    const base = { all: tickets.length, open: 0, "in-progress": 0, waiting: 0, resolved: 0 };
    tickets.forEach((t) => {
      base[t.status] += 1;
    });
    return base;
  }, [tickets]);

  const urgentCount = tickets.filter((t) => t.priority === "urgent" && t.status !== "resolved").length;
  const unassignedCount = tickets.filter((t) => !t.assignee && t.status !== "resolved").length;

  const filtered = useMemo(() => {
    return tickets.filter((t) => {
      if (status !== "all" && t.status !== status) return false;
      if (priority !== "all" && t.priority !== priority) return false;
      if (query) {
        const q = query.toLowerCase();
        if (
          !t.subject.toLowerCase().includes(q) &&
          !t.id.toLowerCase().includes(q) &&
          !t.creator.name.toLowerCase().includes(q) &&
          !t.creator.handle.toLowerCase().includes(q)
        )
          return false;
      }
      return true;
    });
  }, [tickets, status, priority, query]);

  const active = tickets.find((t) => t.id === activeId) ?? null;

  const updateActive = (mut: (t: Ticket) => Ticket) => {
    if (!active) return;
    setTickets((prev) => prev.map((t) => (t.id === active.id ? mut(t) : t)));
  };

  const handleSend = () => {
    if (!active || !reply.trim()) return;
    if (internalNote) {
      setReply("");
      return;
    }
    updateActive((t) => ({
      ...t,
      updatedAt: "just now",
      status: "waiting",
      thread: [
        ...t.thread,
        { from: "agent", author: "You · Admin", body: reply.trim(), at: "just now" },
      ],
    }));
    setReply("");
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Header / KPIs */}
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          label="Open queue"
          value={counts.open + counts["in-progress"] + counts.waiting}
          sub={`${counts.open} brand new`}
          icon={Inbox}
          accent="from-[#7B3FE4] to-[#607CE9]"
        />
        <KpiCard
          label="Urgent"
          value={urgentCount}
          sub="Reply within 1 hour"
          icon={Flame}
          accent="from-[#ff4f7d] to-[#ff7a2a]"
        />
        <KpiCard
          label="Unassigned"
          value={unassignedCount}
          sub="Drop into a queue"
          icon={UserCircle2}
          accent="from-[#ffc15c] to-[#ff7a2a]"
        />
        <KpiCard
          label="Resolved (7d)"
          value={counts.resolved}
          sub="+12% vs last week"
          icon={CheckCircle2}
          accent="from-[#1f9a4d] to-[#9bdc63]"
        />
      </section>

      {/* Toolbar */}
      <section className="flex flex-wrap items-center gap-3 rounded-[20px] border border-black/[0.06] bg-white p-3">
        <div className="relative w-full max-w-md">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-black/45" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by ID, subject, or creator…"
            className="h-10 w-full rounded-full border border-black/[0.06] bg-[#fbf9f7] pl-11 pr-4 text-[13px] outline-none transition focus:border-[#7B3FE4]/30 focus:ring-2 focus:ring-[#7B3FE4]/15"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {([
            ["all", "All"],
            ["open", "Open"],
            ["in-progress", "Active"],
            ["waiting", "Waiting"],
            ["resolved", "Resolved"],
          ] as const).map(([key, label]) => {
            const isActive = status === key;
            const c = counts[key as keyof typeof counts];
            return (
              <button
                key={key}
                onClick={() => setStatus(key as StatusFilter)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11.5px] font-semibold transition ${
                  isActive
                    ? "border-[#0e0a1f] bg-[#0e0a1f] text-white"
                    : "border-black/[0.07] bg-white text-black/65 hover:bg-black/[0.04]"
                }`}
              >
                {label}
                <span
                  className={`rounded-full px-1.5 text-[10px] ${
                    isActive ? "bg-white/15 text-white" : "bg-black/[0.06] text-black/55"
                  }`}
                >
                  {c}
                </span>
              </button>
            );
          })}
        </div>

        <div className="ml-auto flex items-center gap-2">
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as PriorityFilter)}
            className="h-10 rounded-full border border-black/[0.07] bg-white px-3.5 text-[12px] font-semibold text-black/70 outline-none focus:border-[#7B3FE4]/30 focus:ring-2 focus:ring-[#7B3FE4]/15"
          >
            <option value="all">All priorities</option>
            <option value="urgent">Urgent</option>
            <option value="high">High</option>
            <option value="normal">Normal</option>
            <option value="low">Low</option>
          </select>
        </div>
      </section>

      {/* Workspace */}
      <section className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,420px)_1fr_280px]">
        {/* List */}
        <aside className="rounded-[24px] border border-black/[0.06] bg-white">
          <div className="flex items-center justify-between border-b border-black/[0.05] px-4 py-3">
            <div className="flex items-center gap-2">
              <LifeBuoy className="h-4 w-4 text-[#7B3FE4]" />
              <span className="text-[12.5px] font-bold text-ink">Inbox</span>
              <span className="rounded-full bg-black/[0.06] px-2 text-[10.5px] font-semibold text-black/55">
                {filtered.length}
              </span>
            </div>
            <button className="grid h-7 w-7 place-items-center rounded-full text-black/50 hover:bg-black/[0.05]">
              <MoreHorizontal className="h-4 w-4" />
            </button>
          </div>

          <ul className="max-h-[680px] divide-y divide-black/[0.05] overflow-y-auto">
            {filtered.length === 0 && (
              <li className="p-10 text-center">
                <Filter className="mx-auto h-6 w-6 text-black/45" />
                <p className="mt-2 text-[12.5px] text-black/55">No tickets match.</p>
              </li>
            )}
            {filtered.map((t) => {
              const meta = statusMeta[t.status];
              const StatusIcon = meta.icon;
              const CatIcon = categoryMeta[t.category].icon;
              const isActive = activeId === t.id;
              return (
                <li key={t.id}>
                  <button
                    onClick={() => setActiveId(t.id)}
                    className={`flex w-full items-start gap-3 px-4 py-3.5 text-left transition ${
                      isActive ? "bg-[#7B3FE4]/[0.06]" : "hover:bg-black/[0.025]"
                    }`}
                  >
                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${categoryMeta[t.category].color} text-white`}
                    >
                      <CatIcon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10.5px] font-bold uppercase tracking-wider text-black/45">
                          {t.id}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2 py-[1px] text-[10px] font-bold ${priorityMeta[t.priority].tone}`}
                        >
                          {priorityMeta[t.priority].label}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-[13.5px] font-semibold text-ink">
                        {t.subject}
                      </p>
                      <div className="mt-1 flex items-center gap-1.5 text-[11px] text-black/55">
                        <span className="truncate font-medium text-black/70">
                          {t.creator.name}
                        </span>
                        <span>·</span>
                        <span className="truncate">{t.creator.handle}</span>
                      </div>
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10.5px] font-semibold ${meta.tone}`}
                        >
                          <StatusIcon className="h-3 w-3" /> {meta.label}
                        </span>
                        <span className="text-[10.5px] text-black/45">{t.updatedAt}</span>
                      </div>
                    </div>
                    <ChevronRight className="mt-2 h-3.5 w-3.5 shrink-0 text-black/40" />
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        {/* Detail */}
        <article className="flex min-h-[600px] flex-col rounded-[24px] border border-black/[0.06] bg-white">
          {!active ? (
            <div className="flex flex-1 items-center justify-center p-10 text-center">
              <div>
                <Sparkles className="mx-auto h-7 w-7 text-[#7B3FE4]" />
                <p className="mt-3 text-[14px] font-semibold text-ink">
                  Pick a ticket from the inbox.
                </p>
              </div>
            </div>
          ) : (
            <>
              <header className="flex flex-wrap items-start justify-between gap-3 border-b border-black/[0.05] p-5">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-[11px] text-black/55">
                    <span className="font-bold uppercase tracking-wider text-black/45">
                      {active.id}
                    </span>
                    <span>·</span>
                    <span>{active.category}</span>
                    <span>·</span>
                    <span>Created {active.createdAt}</span>
                  </div>
                  <h2
                    className="mt-1 text-[19px] font-extrabold leading-snug text-ink"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {active.subject}
                  </h2>
                  <div className="mt-2 flex flex-wrap items-center gap-1.5">
                    {active.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 rounded-full bg-black/[0.05] px-2 py-0.5 text-[10.5px] font-medium text-black/65"
                      >
                        <Tag className="h-2.5 w-2.5" /> {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={active.status}
                    onChange={(e) =>
                      updateActive((t) => ({
                        ...t,
                        status: e.target.value as TicketStatus,
                        updatedAt: "just now",
                      }))
                    }
                    className="h-9 rounded-full border border-black/[0.07] bg-white px-3 text-[11.5px] font-semibold text-ink outline-none focus:border-[#7B3FE4]/30 focus:ring-2 focus:ring-[#7B3FE4]/15"
                  >
                    {(Object.keys(statusMeta) as TicketStatus[]).map((s) => (
                      <option key={s} value={s}>
                        {statusMeta[s].label}
                      </option>
                    ))}
                  </select>
                  <select
                    value={active.priority}
                    onChange={(e) =>
                      updateActive((t) => ({
                        ...t,
                        priority: e.target.value as TicketPriority,
                      }))
                    }
                    className="h-9 rounded-full border border-black/[0.07] bg-white px-3 text-[11.5px] font-semibold text-ink outline-none focus:border-[#7B3FE4]/30 focus:ring-2 focus:ring-[#7B3FE4]/15"
                  >
                    {(Object.keys(priorityMeta) as TicketPriority[]).map((p) => (
                      <option key={p} value={p}>
                        {priorityMeta[p].label}
                      </option>
                    ))}
                  </select>
                </div>
              </header>

              <div className="flex-1 space-y-4 overflow-y-auto p-5">
                {active.thread.map((m, i) => {
                  const isAgent = m.from === "agent";
                  return (
                    <div
                      key={i}
                      className={`flex gap-3 ${isAgent ? "flex-row-reverse text-right" : ""}`}
                    >
                      <span
                        className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-[11px] font-bold text-white ${
                          isAgent
                            ? "bg-gradient-to-br from-[#7B3FE4] to-[#607CE9]"
                            : "bg-gradient-to-br from-[#ff7a2a] to-[#ff4f7d]"
                        }`}
                      >
                        {isAgent ? "A" : m.author.charAt(0)}
                      </span>
                      <div className="max-w-[78%]">
                        <div className="flex items-center gap-2 text-[10.5px] text-black/50">
                          <span className="font-semibold text-black/75">{m.author}</span>
                          <span>· {m.at}</span>
                        </div>
                        <div
                          className={`mt-1 rounded-2xl px-4 py-3 text-[13px] leading-relaxed ${
                            isAgent
                              ? "bg-[#0e0a1f] text-white"
                              : "border border-black/[0.06] bg-[#fbf9f7] text-ink"
                          }`}
                        >
                          {m.body}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <footer className="border-t border-black/[0.05] p-4">
                <div className="mb-2 flex items-center gap-1 text-[11px]">
                  <button
                    onClick={() => setInternalNote(false)}
                    className={`rounded-full px-3 py-1 font-semibold transition ${
                      !internalNote
                        ? "bg-[#0e0a1f] text-white"
                        : "text-black/55 hover:text-ink"
                    }`}
                  >
                    Reply to creator
                  </button>
                  <button
                    onClick={() => setInternalNote(true)}
                    className={`rounded-full px-3 py-1 font-semibold transition ${
                      internalNote
                        ? "bg-[#ffc15c] text-[#0e0a1f]"
                        : "text-black/55 hover:text-ink"
                    }`}
                  >
                    Internal note
                  </button>
                </div>

                <div
                  className={`flex items-end gap-2 rounded-2xl border p-2 transition focus-within:ring-2 ${
                    internalNote
                      ? "border-[#ffc15c]/40 bg-[#fff8e8] focus-within:border-[#ffc15c] focus-within:ring-[#ffc15c]/20"
                      : "border-black/[0.06] bg-[#fbf9f7] focus-within:border-[#7B3FE4]/30 focus-within:ring-[#7B3FE4]/10"
                  }`}
                >
                  <button
                    type="button"
                    aria-label="Attach"
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-black/50 hover:bg-black/[0.05]"
                  >
                    <Paperclip className="h-4 w-4" />
                  </button>
                  <textarea
                    value={reply}
                    onChange={(e) => setReply(e.target.value)}
                    rows={1}
                    placeholder={
                      internalNote
                        ? "Add an internal note (only your team sees this)…"
                        : "Type your reply to the creator…"
                    }
                    className="min-h-[40px] flex-1 resize-none bg-transparent px-1 py-2 text-[13px] outline-none"
                  />
                  <button
                    onClick={handleSend}
                    disabled={!reply.trim()}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2.5 text-[12px] font-bold transition disabled:cursor-not-allowed disabled:opacity-40 ${
                      internalNote
                        ? "bg-[#0e0a1f] text-white hover:bg-[#2c1d57]"
                        : "bg-[#0e0a1f] text-white hover:bg-[#2c1d57]"
                    }`}
                  >
                    <Send className="h-3.5 w-3.5" />
                    {internalNote ? "Save note" : "Send"}
                  </button>
                </div>

                <div className="mt-2 flex flex-wrap gap-1.5">
                  {[
                    "Hi! Looking into this now.",
                    "Could you share a screenshot?",
                    "Re-running payout — back in 24h.",
                  ].map((s) => (
                    <button
                      key={s}
                      onClick={() => setReply(s)}
                      className="rounded-full border border-black/[0.07] bg-white px-3 py-1 text-[11px] font-medium text-black/65 hover:bg-black/[0.04]"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </footer>
            </>
          )}
        </article>

        {/* Side panel */}
        <aside className="hidden flex-col gap-4 xl:flex">
          {active && (
            <>
              <div className="rounded-[20px] border border-black/[0.06] bg-white p-5">
                <p className="text-[10.5px] font-bold uppercase tracking-widest text-black/45">
                  Creator
                </p>
                <div className="mt-3 flex items-center gap-3">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#ff7a2a] to-[#ff4f7d] text-[13px] font-bold text-white">
                    {active.creator.avatar}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[14px] font-bold text-ink">
                      {active.creator.name}
                    </p>
                    <p className="truncate text-[11.5px] text-black/55">
                      {active.creator.handle} · {active.creator.tier}
                    </p>
                  </div>
                </div>
                <a
                  href="#"
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-black/[0.07] bg-white px-3 py-1.5 text-[11.5px] font-semibold text-ink hover:bg-black/[0.04]"
                >
                  Open profile <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>

              <div className="rounded-[20px] border border-black/[0.06] bg-white p-5">
                <p className="text-[10.5px] font-bold uppercase tracking-widest text-black/45">
                  Assignment
                </p>
                <select
                  value={active.assignee ?? ""}
                  onChange={(e) =>
                    updateActive((t) => ({
                      ...t,
                      assignee: e.target.value || null,
                    }))
                  }
                  className="mt-2 h-10 w-full rounded-xl border border-black/[0.07] bg-[#fbf9f7] px-3 text-[12.5px] font-semibold text-ink outline-none focus:border-[#7B3FE4]/30 focus:ring-2 focus:ring-[#7B3FE4]/15"
                >
                  <option value="">Unassigned</option>
                  <option value="Maya">Maya</option>
                  <option value="Devon">Devon</option>
                  <option value="Jordan">Jordan</option>
                  <option value="You">You</option>
                </select>

                <p className="mt-4 text-[10.5px] font-bold uppercase tracking-widest text-black/45">
                  Timeline
                </p>
                <ul className="mt-2 space-y-2 text-[11.5px] text-black/65">
                  <li className="flex items-center gap-2">
                    <CircleDot className="h-3 w-3 text-[#7B3FE4]" /> Created{" "}
                    {active.createdAt}
                  </li>
                  <li className="flex items-center gap-2">
                    <Clock className="h-3 w-3 text-black/45" /> Last update{" "}
                    {active.updatedAt}
                  </li>
                </ul>
              </div>

              <div className="rounded-[20px] border border-[#1f9a4d]/20 bg-[#1f9a4d]/[0.06] p-5">
                <p className="text-[10.5px] font-bold uppercase tracking-widest text-[#1f9a4d]">
                  Quick action
                </p>
                <button
                  onClick={() =>
                    updateActive((t) => ({
                      ...t,
                      status: "resolved",
                      updatedAt: "just now",
                    }))
                  }
                  className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#1f9a4d] py-2.5 text-[12px] font-bold text-white hover:bg-[#177a3c]"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" /> Mark resolved
                </button>
                <button
                  onClick={() =>
                    updateActive((t) => ({
                      ...t,
                      status: "waiting",
                      updatedAt: "just now",
                    }))
                  }
                  className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-black/[0.07] bg-white py-2.5 text-[12px] font-semibold text-ink hover:bg-black/[0.04]"
                >
                  <AlertTriangle className="h-3.5 w-3.5" /> Waiting on creator
                </button>
              </div>
            </>
          )}
        </aside>
      </section>
    </div>
  );
}

function KpiCard({
  label,
  value,
  sub,
  icon: Icon,
  accent,
}: {
  label: string;
  value: number | string;
  sub: string;
  icon: typeof Inbox;
  accent: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-[20px] border border-black/[0.06] bg-white p-5">
      <span
        className={`absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br ${accent} opacity-15 blur-2xl`}
      />
      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-[10.5px] font-bold uppercase tracking-widest text-black/45">
            {label}
          </p>
          <p
            className="mt-2 text-[24px] font-extrabold leading-none text-ink"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {value}
          </p>
          <p className="mt-1 text-[11px] text-black/55">{sub}</p>
        </div>
        <span
          className={`grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br ${accent} text-white`}
        >
          <Icon className="h-4 w-4" />
        </span>
      </div>
    </div>
  );
}
