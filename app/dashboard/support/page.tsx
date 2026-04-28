"use client";

import { useMemo, useState } from "react";
import {
  LifeBuoy,
  Plus,
  Send,
  Paperclip,
  Search,
  Filter,
  MessageSquare,
  Clock,
  CheckCircle2,
  AlertTriangle,
  ChevronRight,
  Sparkles,
  X,
  Wallet,
  Megaphone,
  ShieldCheck,
  Bug,
  HelpCircle,
} from "lucide-react";

type TicketStatus = "open" | "in-progress" | "waiting" | "resolved";
type TicketPriority = "low" | "normal" | "high" | "urgent";

type TicketReply = {
  from: "you" | "support";
  author: string;
  body: string;
  at: string;
};

type Ticket = {
  id: string;
  subject: string;
  category: string;
  status: TicketStatus;
  priority: TicketPriority;
  createdAt: string;
  updatedAt: string;
  unread: number;
  thread: TicketReply[];
};

const categories = [
  { id: "payouts", label: "Payouts & balance", icon: Wallet, color: "from-[#ffc15c] to-[#ff7a2a]" },
  { id: "tasks", label: "Tasks & posts", icon: Megaphone, color: "from-[#ff7a9c] to-[#ff4f7d]" },
  { id: "account", label: "Account & login", icon: ShieldCheck, color: "from-[#b07bff] to-[#7B3FE4]" },
  { id: "bug", label: "Bug or glitch", icon: Bug, color: "from-[#9bdc63] to-[#1f9a4d]" },
  { id: "other", label: "Something else", icon: HelpCircle, color: "from-[#607CE9] to-[#7B3FE4]" },
];

const seededTickets: Ticket[] = [
  {
    id: "TCK-1042",
    subject: "Payout for last week didn't show up",
    category: "Payouts & balance",
    status: "in-progress",
    priority: "high",
    createdAt: "2 days ago",
    updatedAt: "3 hours ago",
    unread: 1,
    thread: [
      {
        from: "you",
        author: "You",
        body: "Hey team — my Monday payout for $214.30 still hasn't landed. The tracker says 'sent' but my bank shows nothing. Can you check?",
        at: "2 days ago",
      },
      {
        from: "support",
        author: "Maya · Support",
        body: "Thanks for flagging — I can see the transfer was returned by your bank yesterday. Can you confirm your routing number is still ending in 4429?",
        at: "3 hours ago",
      },
    ],
  },
  {
    id: "TCK-1031",
    subject: "Post rejected for watermark — not sure why",
    category: "Tasks & posts",
    status: "waiting",
    priority: "normal",
    createdAt: "5 days ago",
    updatedAt: "1 day ago",
    unread: 0,
    thread: [
      {
        from: "you",
        author: "You",
        body: "My post for the 'Cozy Coffee' task got marked rejected for watermark. I shot it raw on my iPhone, no overlays. Can someone re-check?",
        at: "5 days ago",
      },
      {
        from: "support",
        author: "Devon · Reviewer",
        body: "Looked again — the rejection was a model mis-call. I've re-approved it and your free re-send is still available. Pay tracking is now live on this post.",
        at: "1 day ago",
      },
    ],
  },
  {
    id: "TCK-0978",
    subject: "Two-step login isn't sending the code",
    category: "Account & login",
    status: "resolved",
    priority: "normal",
    createdAt: "2 weeks ago",
    updatedAt: "12 days ago",
    unread: 0,
    thread: [
      {
        from: "you",
        author: "You",
        body: "I'm not getting the 6-digit code on SMS. Tried both phone and email.",
        at: "2 weeks ago",
      },
      {
        from: "support",
        author: "Maya · Support",
        body: "Sorted — our SMS provider had a hiccup that morning. Logging in now should work. Marking this resolved, ping back if it returns.",
        at: "12 days ago",
      },
    ],
  },
];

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
    label: "Waiting on you",
    tone: "bg-[#ffc15c]/15 text-[#a86200] border-[#ffc15c]/30",
    dot: "bg-[#ffc15c]",
    icon: AlertTriangle,
  },
  resolved: {
    label: "Resolved",
    tone: "bg-[#1f9a4d]/10 text-[#1f9a4d] border-[#1f9a4d]/20",
    dot: "bg-[#1f9a4d]",
    icon: CheckCircle2,
  },
};

const priorityMeta: Record<TicketPriority, string> = {
  low: "text-[#5b5b62]",
  normal: "text-[#3a3a40]",
  high: "text-[#ff5b00]",
  urgent: "text-[#ff4f7d]",
};

type Filter = "all" | TicketStatus;

export default function SupportPage() {
  const [tickets, setTickets] = useState<Ticket[]>(seededTickets);
  const [activeId, setActiveId] = useState<string | null>(seededTickets[0]?.id ?? null);
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [showNew, setShowNew] = useState(false);
  const [reply, setReply] = useState("");

  const filtered = useMemo(() => {
    return tickets.filter((t) => {
      if (filter !== "all" && t.status !== filter) return false;
      if (query) {
        const q = query.toLowerCase();
        if (!t.subject.toLowerCase().includes(q) && !t.id.toLowerCase().includes(q))
          return false;
      }
      return true;
    });
  }, [tickets, filter, query]);

  const active = tickets.find((t) => t.id === activeId) ?? null;

  const counts = useMemo(() => {
    const base = { all: tickets.length, open: 0, "in-progress": 0, waiting: 0, resolved: 0 };
    tickets.forEach((t) => {
      base[t.status] += 1;
    });
    return base;
  }, [tickets]);

  const handleSendReply = () => {
    if (!active || !reply.trim()) return;
    const updated = tickets.map((t) =>
      t.id === active.id
        ? {
            ...t,
            updatedAt: "just now",
            status: t.status === "waiting" ? ("in-progress" as TicketStatus) : t.status,
            thread: [
              ...t.thread,
              { from: "you" as const, author: "You", body: reply.trim(), at: "just now" },
            ],
          }
        : t,
    );
    setTickets(updated);
    setReply("");
  };

  const handleCreate = (data: { subject: string; category: string; priority: TicketPriority; body: string }) => {
    const id = `TCK-${1100 + tickets.length}`;
    const newTicket: Ticket = {
      id,
      subject: data.subject,
      category: data.category,
      priority: data.priority,
      status: "open",
      createdAt: "just now",
      updatedAt: "just now",
      unread: 0,
      thread: [
        { from: "you", author: "You", body: data.body, at: "just now" },
      ],
    };
    setTickets([newTicket, ...tickets]);
    setActiveId(id);
    setShowNew(false);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#0e0a1f] via-[#1a1140] to-[#2c1d57] p-6 text-white sm:p-8">
        <div className="pointer-events-none absolute -top-24 -right-10 h-72 w-72 rounded-full bg-[#7B3FE4]/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 left-10 h-60 w-60 rounded-full bg-[#ff7a2a]/30 blur-3xl" />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[10.5px] font-bold uppercase tracking-widest text-[#ffb076]">
              <LifeBuoy className="h-3 w-3" /> Support
            </span>
            <h1
              className="mt-3 text-[clamp(1.8rem,3vw,2.6rem)] font-extrabold leading-tight tracking-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Got an issue? Raise a ticket.
            </h1>
            <p className="mt-2 max-w-md text-[13px] leading-relaxed text-white/70">
              We reply in <b className="text-white">under 4 hours</b> on weekdays.
              Urgent payout or account stuff jumps the queue.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left backdrop-blur">
              <p className="text-[10.5px] font-bold uppercase tracking-widest text-white/55">
                Open tickets
              </p>
              <p
                className="mt-1 text-[22px] font-extrabold leading-none"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {counts.open + counts["in-progress"] + counts.waiting}
              </p>
            </div>
            <button
              onClick={() => setShowNew(true)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#ff7a2a] px-5 py-3 text-[12.5px] font-bold text-white transition hover:bg-[#ff5b00]"
            >
              <Plus className="h-3.5 w-3.5" /> New ticket
            </button>
          </div>
        </div>
      </section>

      {/* Quick categories */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
        {categories.map((c) => {
          const Icon = c.icon;
          return (
            <button
              key={c.id}
              onClick={() => setShowNew(true)}
              className="group flex items-center gap-3 rounded-[18px] border border-black/[0.06] bg-white p-4 text-left transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <span
                className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${c.color} text-white`}
              >
                <Icon className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-[13px] font-bold text-[#0e0a1f]">{c.label}</p>
                <p className="text-[11px] text-[#8a8a92]">Start a ticket</p>
              </div>
            </button>
          );
        })}
      </section>

      {/* Tickets workspace */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,360px)_1fr]">
        {/* List */}
        <aside className="rounded-[24px] border border-black/[0.06] bg-white">
          <div className="border-b border-black/[0.05] p-4">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8a8a92]" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search tickets…"
                className="h-11 w-full rounded-full border border-black/[0.06] bg-[#fbf9f7] pl-10 pr-4 text-[13px] outline-none transition focus:border-[#7B3FE4]/30 focus:ring-2 focus:ring-[#7B3FE4]/10"
              />
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {([
                ["all", "All"],
                ["open", "Open"],
                ["in-progress", "Active"],
                ["waiting", "Waiting"],
                ["resolved", "Resolved"],
              ] as const).map(([key, label]) => {
                const isActive = filter === key;
                const c = counts[key as keyof typeof counts];
                return (
                  <button
                    key={key}
                    onClick={() => setFilter(key as Filter)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11.5px] font-semibold transition ${
                      isActive
                        ? "border-[#0e0a1f] bg-[#0e0a1f] text-white"
                        : "border-black/[0.07] bg-white text-[#3a3a40] hover:bg-black/[0.04]"
                    }`}
                  >
                    {label}
                    <span
                      className={`rounded-full px-1.5 text-[10px] ${
                        isActive ? "bg-white/15 text-white" : "bg-black/[0.06] text-[#5b5b62]"
                      }`}
                    >
                      {c}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <ul className="max-h-[640px] divide-y divide-black/[0.05] overflow-y-auto">
            {filtered.length === 0 && (
              <li className="p-8 text-center">
                <Filter className="mx-auto h-6 w-6 text-[#8a8a92]" />
                <p className="mt-2 text-[12.5px] text-[#5b5b62]">No tickets match this filter.</p>
              </li>
            )}
            {filtered.map((t) => {
              const meta = statusMeta[t.status];
              const StatusIcon = meta.icon;
              const isActive = activeId === t.id;
              return (
                <li key={t.id}>
                  <button
                    onClick={() => setActiveId(t.id)}
                    className={`flex w-full items-start gap-3 px-4 py-3.5 text-left transition ${
                      isActive ? "bg-[#7B3FE4]/[0.06]" : "hover:bg-black/[0.025]"
                    }`}
                  >
                    <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${meta.dot}`} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#8a8a92]">
                          {t.id}
                        </span>
                        {t.unread > 0 && (
                          <span className="rounded-full bg-[#ff4f7d] px-1.5 py-[1px] text-[9.5px] font-bold text-white">
                            {t.unread} new
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 truncate text-[13.5px] font-semibold text-[#0e0a1f]">
                        {t.subject}
                      </p>
                      <div className="mt-1.5 flex items-center gap-2 text-[11px] text-[#5b5b62]">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10.5px] font-semibold ${meta.tone}`}
                        >
                          <StatusIcon className="h-3 w-3" /> {meta.label}
                        </span>
                        <span className="truncate">· {t.category}</span>
                      </div>
                      <p className="mt-1 text-[10.5px] text-[#8a8a92]">
                        Updated {t.updatedAt}
                      </p>
                    </div>
                    <ChevronRight className="mt-2 h-3.5 w-3.5 shrink-0 text-[#8a8a92]" />
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        {/* Detail */}
        <article className="flex min-h-[520px] flex-col rounded-[24px] border border-black/[0.06] bg-white">
          {!active ? (
            <div className="flex flex-1 items-center justify-center p-10 text-center">
              <div>
                <Sparkles className="mx-auto h-7 w-7 text-[#7B3FE4]" />
                <p className="mt-3 text-[14px] font-semibold text-[#0e0a1f]">
                  Pick a ticket to read the thread.
                </p>
                <p className="mt-1 text-[12px] text-[#5b5b62]">
                  Or start a new one if your question isn&apos;t here yet.
                </p>
                <button
                  onClick={() => setShowNew(true)}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#0e0a1f] px-4 py-2 text-[12px] font-bold text-white"
                >
                  <Plus className="h-3 w-3" /> New ticket
                </button>
              </div>
            </div>
          ) : (
            <>
              <header className="flex flex-wrap items-start justify-between gap-3 border-b border-black/[0.05] p-5">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-[11px] text-[#5b5b62]">
                    <span className="font-bold uppercase tracking-wider text-[#8a8a92]">
                      {active.id}
                    </span>
                    <span>·</span>
                    <span>{active.category}</span>
                    <span>·</span>
                    <span className={priorityMeta[active.priority]}>
                      {active.priority} priority
                    </span>
                  </div>
                  <h2
                    className="mt-1 text-[18px] font-extrabold leading-snug text-[#0e0a1f]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {active.subject}
                  </h2>
                  <p className="mt-1 text-[11.5px] text-[#8a8a92]">
                    Started {active.createdAt} · last update {active.updatedAt}
                  </p>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold ${statusMeta[active.status].tone}`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${statusMeta[active.status].dot}`} />
                  {statusMeta[active.status].label}
                </span>
              </header>

              <div className="flex-1 space-y-4 overflow-y-auto p-5">
                {active.thread.map((m, i) => {
                  const isYou = m.from === "you";
                  return (
                    <div
                      key={i}
                      className={`flex gap-3 ${isYou ? "flex-row-reverse text-right" : ""}`}
                    >
                      <span
                        className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-[11px] font-bold text-white ${
                          isYou
                            ? "bg-gradient-to-br from-[#ff7a2a] to-[#ff4f7d]"
                            : "bg-gradient-to-br from-[#7B3FE4] to-[#607CE9]"
                        }`}
                      >
                        {isYou ? "Y" : m.author.charAt(0)}
                      </span>
                      <div className={`max-w-[80%] ${isYou ? "items-end" : ""}`}>
                        <div className="flex items-center gap-2 text-[10.5px] text-[#8a8a92]">
                          <span className="font-semibold text-[#3a3a40]">{m.author}</span>
                          <span>· {m.at}</span>
                        </div>
                        <div
                          className={`mt-1 rounded-2xl px-4 py-3 text-[13px] leading-relaxed ${
                            isYou
                              ? "bg-[#0e0a1f] text-white"
                              : "border border-black/[0.06] bg-[#fbf9f7] text-[#0e0a1f]"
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
                <div className="flex items-end gap-2 rounded-2xl border border-black/[0.06] bg-[#fbf9f7] p-2 focus-within:border-[#7B3FE4]/30 focus-within:ring-2 focus-within:ring-[#7B3FE4]/10">
                  <button
                    type="button"
                    aria-label="Attach file"
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-[#5b5b62] hover:bg-black/[0.05]"
                  >
                    <Paperclip className="h-4 w-4" />
                  </button>
                  <textarea
                    value={reply}
                    onChange={(e) => setReply(e.target.value)}
                    rows={1}
                    placeholder="Reply to the team…"
                    className="min-h-[40px] flex-1 resize-none bg-transparent px-1 py-2 text-[13px] outline-none"
                  />
                  <button
                    onClick={handleSendReply}
                    disabled={!reply.trim()}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#0e0a1f] px-4 py-2.5 text-[12px] font-bold text-white transition hover:bg-[#2c1d57] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Send className="h-3.5 w-3.5" /> Send
                  </button>
                </div>
                <p className="mt-2 px-1 text-[10.5px] text-[#8a8a92]">
                  Tip: include screenshots and the post / payout ID so we can fix it faster.
                </p>
              </footer>
            </>
          )}
        </article>
      </section>

      {/* New ticket modal */}
      {showNew && (
        <NewTicketModal
          onClose={() => setShowNew(false)}
          onSubmit={handleCreate}
        />
      )}
    </div>
  );
}

function NewTicketModal({
  onClose,
  onSubmit,
}: {
  onClose: () => void;
  onSubmit: (data: {
    subject: string;
    category: string;
    priority: TicketPriority;
    body: string;
  }) => void;
}) {
  const [subject, setSubject] = useState("");
  const [category, setCategory] = useState(categories[0].label);
  const [priority, setPriority] = useState<TicketPriority>("normal");
  const [body, setBody] = useState("");

  const valid = subject.trim().length > 3 && body.trim().length > 5;

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center bg-black/55 p-0 backdrop-blur-sm sm:items-center sm:p-6">
      <div className="relative w-full max-w-xl overflow-hidden rounded-t-[28px] bg-white shadow-2xl sm:rounded-[24px]">
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-black/[0.05] text-[#0e0a1f] hover:bg-black/[0.1]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="bg-gradient-to-br from-[#0e0a1f] via-[#1a1140] to-[#2c1d57] p-6 text-white">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#ffb076]">
            <LifeBuoy className="h-3 w-3" /> New ticket
          </span>
          <h3
            className="mt-3 text-[20px] font-extrabold leading-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Tell us what&apos;s going on.
          </h3>
          <p className="mt-1 text-[12px] text-white/70">
            The more detail you give, the faster we can fix it.
          </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!valid) return;
            onSubmit({ subject: subject.trim(), category, priority, body: body.trim() });
          }}
          className="space-y-4 p-6"
        >
          <div>
            <label className="text-[11.5px] font-bold uppercase tracking-wider text-[#5b5b62]">
              Subject
            </label>
            <input
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Short summary, e.g. ‘Payout missing for last week’"
              className="mt-1.5 h-11 w-full rounded-xl border border-black/[0.07] bg-[#fbf9f7] px-3.5 text-[13px] outline-none transition focus:border-[#7B3FE4]/30 focus:ring-2 focus:ring-[#7B3FE4]/10"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="text-[11.5px] font-bold uppercase tracking-wider text-[#5b5b62]">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-1.5 h-11 w-full rounded-xl border border-black/[0.07] bg-[#fbf9f7] px-3 text-[13px] outline-none focus:border-[#7B3FE4]/30 focus:ring-2 focus:ring-[#7B3FE4]/10"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.label}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-[11.5px] font-bold uppercase tracking-wider text-[#5b5b62]">
                Priority
              </label>
              <div className="mt-1.5 grid grid-cols-4 gap-1 rounded-xl border border-black/[0.07] bg-[#fbf9f7] p-1">
                {(["low", "normal", "high", "urgent"] as TicketPriority[]).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPriority(p)}
                    className={`rounded-lg py-2 text-[11px] font-semibold capitalize transition ${
                      priority === p
                        ? "bg-[#0e0a1f] text-white"
                        : "text-[#5b5b62] hover:text-[#0e0a1f]"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className="text-[11.5px] font-bold uppercase tracking-wider text-[#5b5b62]">
              What happened?
            </label>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={5}
              placeholder="Walk us through it — what you tried, when it happened, post or payout IDs."
              className="mt-1.5 w-full resize-none rounded-xl border border-black/[0.07] bg-[#fbf9f7] p-3 text-[13px] leading-relaxed outline-none transition focus:border-[#7B3FE4]/30 focus:ring-2 focus:ring-[#7B3FE4]/10"
            />
          </div>

          <button
            type="button"
            className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-black/[0.12] bg-white py-2.5 text-[12px] font-semibold text-[#5b5b62] transition hover:border-[#7B3FE4]/40 hover:text-[#0e0a1f]"
          >
            <Paperclip className="h-3.5 w-3.5" /> Attach screenshots (optional)
          </button>

          <div className="flex items-center justify-between gap-3 pt-2">
            <p className="text-[11px] text-[#8a8a92]">
              Average reply time:{" "}
              <b className="text-[#0e0a1f]">under 4 hours</b>
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-black/[0.07] bg-white px-4 py-2 text-[12px] font-semibold text-[#3a3a40] hover:bg-black/[0.04]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!valid}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#ff7a2a] px-5 py-2.5 text-[12px] font-bold text-white transition hover:bg-[#ff5b00] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Send className="h-3.5 w-3.5" /> Send ticket
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
