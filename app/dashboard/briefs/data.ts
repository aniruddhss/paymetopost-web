// ─────────────────────────────────────────────────────────────────────────────
// Shared mock brief data — used by both the briefs list and the detail page.
// In production this would come from an API.
// ─────────────────────────────────────────────────────────────────────────────

import type { Rank } from "../../lib/ranks";

export type BriefType = "Post a video";
export type BriefPlatform = "TikTok" | "Instagram";

// Bonus rule: e.g. "50,000 likes within 10 hours = +$50"
export type BonusRule = {
  metric: "likes" | "views";
  threshold: number;
  withinHours: number;
  amount: number; // USD
};

export type Brief = {
  id: number;
  slug: string;
  title: string;
  type: BriefType;
  platform: BriefPlatform;
  pay: string;
  payNote: string;
  cap: string;
  match: number;
  duration: string;
  cover: string;
  accent: string;
  badge: { label: string; color: string };

  /** Minimum creator rank required to take this task. Defaults to "bronze". */
  minRank?: Rank;

  // Detail fields
  brand: string;
  brandTagline: string;
  postedAt: string;
  niches: string[];
  followersMin: string;
  videosNeeded: number;
  videosClaimed: number;
  totalBudget: string;
  payoutWindow: string;
  summary: string;
  requirements: string[];
  doList: string[];
  dontList: string[];
  examples: { id: string; src: string; likes: string; creator: string }[];
  hashtags: string[];
  hooks: string[];
  audio?: string;
  faq: { q: string; a: string }[];

  // Pay breakdown — used by detail page to show transparent earnings.
  perLikeRate?: number; // USD per like
  perViewRate?: number; // USD per view
  capAmount?: number;   // USD max per video (per-like style only)
  bonus?: BonusRule;
  // Sample projection used to render the calculator.
  projection?: { likes: number; views: number };
};

export const briefs: Brief[] = [
  {
    id: 1,
    slug: "funny-pet-voiceover",
    title: "Funny pet voiceover trend",
    type: "Post a video",
    platform: "TikTok",
    pay: "$0.04",
    payNote: "per like",
    cap: "$650 max",
    match: 92,
    duration: "36 hours",
    cover:
      "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=1400&q=80&auto=format&fit=crop",
    accent: "from-[#ff7a9c] to-[#ff4f7d]",
    badge: { label: "Popular", color: "text-[#ff4f7d] bg-[#ff4f7d]/10" },
    minRank: "bronze",
    brand: "Pet Comedy Task",
    brandTagline: "Posted by the admin team · great for pet creators",
    postedAt: "Posted 4 hours ago",
    niches: ["Pets", "Comedy", "Lifestyle"],
    followersMin: "10k+ on TikTok",
    videosNeeded: 24,
    videosClaimed: 9,
    totalBudget: "$650",
    payoutWindow: "Pay sent within 7 days after the 48-hour like count ends",
    summary:
      "Make a short, fun video where you give your pet a funny voiceover. Aim for a strong first second and a quick punchline at the end.",
    requirements: [
      "Vertical video, 12–24 seconds long",
      "Clean audio — no background noise. Music is optional",
      "Show the main hook in the first 1.2 seconds (use a text overlay)",
      "Caption must include #petparade and tag @petparade.co",
      "Post between 6pm and 9pm in your local time",
      "Keep the video up for at least 14 days",
    ],
    doList: [
      "Use a real pet (yours or a friend's) — no AI animals",
      "Make the voiceover sound natural, not read out",
      "Add a small twist or joke in the last 3 seconds",
    ],
    dontList: [
      "No paid ads or boosted posts",
      "No reposting old videos",
      "Do not mention any other brand in the caption or video",
    ],
    examples: [
      {
        id: "e1",
        src: "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=400&q=80&auto=format&fit=crop",
        likes: "1.2M",
        creator: "@thedoglife",
      },
      {
        id: "e2",
        src: "https://images.unsplash.com/photo-1568572933382-74d440642117?w=400&q=80&auto=format&fit=crop",
        likes: "812k",
        creator: "@bigcatenergy",
      },
      {
        id: "e3",
        src: "https://images.unsplash.com/photo-1561948955-570b270e7c36?w=400&q=80&auto=format&fit=crop",
        likes: "640k",
        creator: "@catsofnyc",
      },
    ],
    hashtags: ["#petparade", "#petsoftiktok", "#funnyanimals", "#voiceover"],
    hooks: [
      "My dog finally tells me what he really thinks…",
      "If cats had a customer support line",
      "I asked my pet to rate her day out of 10",
    ],
    audio: "Original — please use your own voice",
    faq: [
      {
        q: "When do I get paid?",
        a: "We count likes 48 hours after you post. Pay is sent within 7 days at $0.04 per like, up to a max of $650.",
      },
      {
        q: "Can I post the same video on Instagram?",
        a: "Yes, but you only get paid for the platform listed on the task (TikTok). Posting on other platforms is fine for extra reach.",
      },
      {
        q: "What if my video doesn't get many likes?",
        a: "No problem. You get paid per like, so even a few hundred likes still earn you money.",
      },
    ],
    perLikeRate: 0.04,
    perViewRate: 0.005,
    capAmount: 650,
    bonus: {
      metric: "likes",
      threshold: 50000,
      withinHours: 10,
      amount: 50,
    },
    projection: { likes: 12000, views: 240000 },
  },
  {
    id: 3,
    slug: "aesthetic-grwm",
    title: "Get-ready short video",
    type: "Post a video",
    platform: "Instagram",
    pay: "$0.05",
    payNote: "per like",
    cap: "$1.2k max",
    match: 95,
    duration: "48 hours",
    cover:
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=1400&q=80&auto=format&fit=crop",
    accent: "from-[#ffc15c] to-[#ff7a2a]",
    badge: { label: "Best for you", color: "text-[#1f9a4d] bg-[#1f9a4d]/10" },
    minRank: "silver",
    brand: "Soft Beauty Task",
    brandTagline: "Posted by the admin team · clean, calm beauty look",
    postedAt: "Posted 2 hours ago",
    niches: ["Beauty", "Lifestyle"],
    followersMin: "5k+ on Instagram",
    videosNeeded: 18,
    videosClaimed: 4,
    totalBudget: "$1,200",
    payoutWindow: "Pay sent within 5 days after the 48-hour like count ends",
    summary:
      "Film a 30–45 second 'get ready with me' Reel using the SoftGlow product (we ship it free). Soft, slow shots with warm light and a calm voice.",
    requirements: [
      "Vertical Reel, 30–45 seconds",
      "Show the product in at least 3 different shots",
      "Use soft natural light only — no ring lights",
      "Voiceover or captions explaining 1 clear benefit",
      "Tag @softstudio.co and use #softstudioGRWM",
    ],
    doList: [
      "Ask for the product to be shipped before filming (free)",
      "Show the product texture and how you apply it up close",
      "Use a calm, slow editing pace",
    ],
    dontList: [
      "No other beauty products in the shot",
      "No filters that change your skin tone",
      "Do not call this an 'ad' — it is a creator task",
    ],
    examples: [
      {
        id: "e1",
        src: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&q=80&auto=format&fit=crop",
        likes: "320k",
        creator: "@softgirldiary",
      },
      {
        id: "e2",
        src: "https://images.unsplash.com/photo-1522335789203-aaa2c0a0b29e?w=400&q=80&auto=format&fit=crop",
        likes: "210k",
        creator: "@morningritual",
      },
    ],
    hashtags: ["#softstudioGRWM", "#cleanlook", "#getready"],
    hooks: [
      "Get ready with me for a slow Sunday ☕",
      "The 3-step routine that replaced my whole shelf",
    ],
    faq: [
      {
        q: "Do I have to buy the product?",
        a: "No — we ship it for free once you take the task. You keep it after.",
      },
    ],
    perLikeRate: 0.05,
    perViewRate: 0.004,
    capAmount: 1200,
    bonus: {
      metric: "likes",
      threshold: 30000,
      withinHours: 12,
      amount: 60,
    },
    projection: { likes: 18000, views: 320000 },
  },
  {
    id: 4,
    slug: "pov-reaction",
    title: "Reaction to popular video",
    type: "Post a video",
    platform: "TikTok",
    pay: "$0.03",
    payNote: "per like",
    cap: "$420 max",
    match: 70,
    duration: "24 hours",
    cover:
      "https://images.unsplash.com/photo-1496449903678-68ddcb189a24?w=1400&q=80&auto=format&fit=crop",
    accent: "from-[#6cc6ff] to-[#41abff]",
    badge: { label: "New", color: "text-[#41abff] bg-[#41abff]/10" },
    minRank: "bronze",
    brand: "Daily Reaction Task",
    brandTagline: "Posted by the admin team · react to a popular clip",
    postedAt: "Posted 30 minutes ago",
    niches: ["Reaction", "Comedy"],
    followersMin: "Any size",
    videosNeeded: 14,
    videosClaimed: 2,
    totalBudget: "$420",
    payoutWindow: "Pay sent within 7 days",
    summary:
      "Stitch or duet the popular clip we share with a real reaction. We are testing 4 different clips this week — pick one.",
    requirements: [
      "Use TikTok Stitch or Duet",
      "Reaction must be at least 8 seconds and at most 30 seconds",
      "Say 'I found this on ClipFeed' in your video",
      "Post within 24 hours of taking the task",
    ],
    doList: ["Be real — fake big reactions don't do as well"],
    dontList: ["No fake laugh tracks", "No screen recording edits"],
    examples: [
      {
        id: "e1",
        src: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=400&q=80&auto=format&fit=crop",
        likes: "98k",
        creator: "@reactqueen",
      },
    ],
    hashtags: ["#clipfeed", "#reaction"],
    hooks: ["Wait for it…", "I had to react to this"],
    faq: [],
    perLikeRate: 0.03,
    perViewRate: 0.003,
    capAmount: 420,
    bonus: {
      metric: "likes",
      threshold: 20000,
      withinHours: 8,
      amount: 25,
    },
    projection: { likes: 8000, views: 180000 },
  },
  {
    id: 5,
    slug: "cooking-dupe-60s",
    title: "Cook a copycat dish in 60 seconds",
    type: "Post a video",
    platform: "Instagram",
    pay: "$0.06",
    payNote: "per like",
    cap: "$900 max",
    match: 81,
    duration: "72 hours",
    cover:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1400&q=80&auto=format&fit=crop",
    accent: "from-[#9bdc63] to-[#1f9a4d]",
    badge: { label: "Hot", color: "text-[#ff7a2a] bg-[#ff7a2a]/10" },
    minRank: "silver",
    brand: "Quick Recipe Task",
    brandTagline: "Posted by the admin team · fast home cooking",
    postedAt: "Posted 6 hours ago",
    niches: ["Food", "Tutorial"],
    followersMin: "3k+",
    videosNeeded: 15,
    videosClaimed: 3,
    totalBudget: "$900",
    payoutWindow: "Pay sent within 7 days",
    summary:
      "Copy a popular restaurant dish at home in 60 seconds or less. We share 5 dish ideas each week — pick one and film it your way.",
    requirements: [
      "60 seconds max, vertical video",
      "Show every ingredient on screen at the start",
      "Add clear text overlays for each step",
      "Tag @pantryhacks and add code PANTRY10 in caption",
    ],
    doList: ["Speed up boring chopping parts", "Show the final plated dish for at least 2 seconds"],
    dontList: ["No raw or unsafe food handling"],
    examples: [
      {
        id: "e1",
        src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80&auto=format&fit=crop",
        likes: "440k",
        creator: "@quickrecipes",
      },
    ],
    hashtags: ["#pantryhacks", "#copycatrecipe", "#recipe"],
    hooks: ["I made a $24 restaurant dish for $4", "Stop ordering this — make it"],
    faq: [],
    perLikeRate: 0.06,
    perViewRate: 0.005,
    capAmount: 900,
    bonus: {
      metric: "likes",
      threshold: 40000,
      withinHours: 24,
      amount: 75,
    },
    projection: { likes: 11000, views: 200000 },
  },
  {
    id: 6,
    slug: "skincare-routine",
    title: "Skincare routine reel",
    type: "Post a video",
    platform: "Instagram",
    pay: "$0.04",
    payNote: "per like",
    cap: "$560 max",
    match: 88,
    duration: "36 hours",
    cover:
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=1400&q=80&auto=format&fit=crop",
    accent: "from-[#ff9bb3] to-[#ff4f7d]",
    badge: { label: "Popular", color: "text-[#ff4f7d] bg-[#ff4f7d]/10" },
    minRank: "gold",
    brand: "Skincare Routine Task",
    brandTagline: "Posted by the admin team · sensitive skin routine",
    postedAt: "Posted 8 hours ago",
    niches: ["Beauty", "Skincare"],
    followersMin: "5k+",
    videosNeeded: 12,
    videosClaimed: 5,
    totalBudget: "$560",
    payoutWindow: "Pay sent within 7 days",
    summary: "Show your real morning skincare routine using the 3-step pack we send you.",
    requirements: ["30 second reel", "Show how you apply each product clearly"],
    doList: ["Be honest about how it works for you"],
    dontList: ["No before/after edits"],
    examples: [],
    hashtags: ["#glowlab"],
    hooks: ["3 products, 30 seconds"],
    faq: [],
    perLikeRate: 0.04,
    perViewRate: 0.0035,
    capAmount: 560,
    bonus: {
      metric: "likes",
      threshold: 25000,
      withinHours: 12,
      amount: 40,
    },
    projection: { likes: 9000, views: 160000 },
  },
  {
    id: 8,
    slug: "indie-game-launch",
    title: "React to a new indie game",
    type: "Post a video",
    platform: "TikTok",
    pay: "$0.05",
    payNote: "per like",
    cap: "$800 max",
    match: 74,
    duration: "48 hours",
    cover:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1400&q=80&auto=format&fit=crop",
    accent: "from-[#ffd166] to-[#ff7a2a]",
    badge: { label: "Best for you", color: "text-[#1f9a4d] bg-[#1f9a4d]/10" },
    minRank: "gold",
    brand: "Indie Game Reaction",
    brandTagline: "Posted by the admin team · first look at a new game",
    postedAt: "Posted 5 hours ago",
    niches: ["Gaming"],
    followersMin: "2k+",
    videosNeeded: 16,
    videosClaimed: 1,
    totalBudget: "$800",
    payoutWindow: "Pay sent within 7 days",
    summary: "Show your first reaction playing the new indie game. We send you a free game key.",
    requirements: ["First-look reaction", "Show at least 60 seconds of gameplay"],
    doList: [],
    dontList: [],
    examples: [],
    hashtags: ["#indiegame"],
    hooks: [],
    faq: [],
    perLikeRate: 0.05,
    perViewRate: 0.0045,
    capAmount: 800,
    bonus: {
      metric: "views",
      threshold: 350000,
      withinHours: 12,
      amount: 50,
    },
    projection: { likes: 10000, views: 220000 },
  },
];

export function getBrief(id: string | number) {
  const n = typeof id === "string" ? parseInt(id, 10) : id;
  return briefs.find((b) => b.id === n);
}
