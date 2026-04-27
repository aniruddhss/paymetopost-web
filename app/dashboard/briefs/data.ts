// ─────────────────────────────────────────────────────────────────────────────
// Shared mock brief data — used by both the briefs list and the detail page.
// In production this would come from an API.
// ─────────────────────────────────────────────────────────────────────────────

export type BriefType = "Posting" | "Account mgmt";
export type BriefPlatform = "TikTok" | "Instagram";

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
};

export const briefs: Brief[] = [
  {
    id: 1,
    slug: "funny-pet-voiceover",
    title: "Funny pet voiceover trend",
    type: "Posting",
    platform: "TikTok",
    pay: "$0.04",
    payNote: "per like",
    cap: "$650 cap",
    match: 92,
    duration: "36h",
    cover:
      "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=1400&q=80&auto=format&fit=crop",
    accent: "from-[#ff7a9c] to-[#ff4f7d]",
    badge: { label: "Trending", color: "text-[#ff4f7d] bg-[#ff4f7d]/10" },
    brand: "PetParade Co.",
    brandTagline: "DTC pet supplements · 240k IG followers",
    postedAt: "Posted 4h ago",
    niches: ["Pets", "Comedy", "Lifestyle"],
    followersMin: "10k+ on TikTok",
    videosNeeded: 24,
    videosClaimed: 9,
    totalBudget: "$650",
    payoutWindow: "Within 7 days of 48h like-window closing",
    summary:
      "We want short, snappy POV-style videos where you give your pet a funny inner-monologue voiceover. Goal is to hit the FYP — bias towards punchy hooks and a relatable punchline.",
    requirements: [
      "Vertical 9:16, 12–24 seconds long",
      "Clean audio — no background noise, music optional",
      "Hook visible in first 1.2 seconds (text overlay required)",
      "Caption must include: #petparade and tag @petparade.co",
      "Post between 6pm–9pm local time",
      "Do NOT delete the video for at least 14 days",
    ],
    doList: [
      "Use a real pet (yours or a friend's) — no AI generated animals",
      "Make the voiceover sound conversational, not scripted",
      "Add a punchline / twist in the last 3 seconds",
    ],
    dontList: [
      "No paid ads / boosted posts",
      "No reposts of older content",
      "No competitor brand mentions in caption or video",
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
      "POV: my dog finally tells me what he really thinks…",
      "If cats had a customer support line",
      "I asked my pet to rate her day out of 10",
    ],
    audio: "Original — please use your own voice",
    faq: [
      {
        q: "When do I get paid?",
        a: "We measure likes 48h after your post goes live, then payout drops within 7 days at $0.04/like up to the $650 cap.",
      },
      {
        q: "Can I post the same video to Instagram?",
        a: "Yes, but you'll only be paid for the platform listed on the brief (TikTok). Cross-posting is encouraged for reach.",
      },
      {
        q: "What if my video underperforms?",
        a: "No penalty. You're paid per like — even a few hundred likes count toward your earnings.",
      },
    ],
  },
  {
    id: 2,
    slug: "edm-clip-channel",
    title: "EDM clip channel — fresh account",
    type: "Account mgmt",
    platform: "TikTok",
    pay: "$240",
    payNote: "per month",
    cap: "Recurring",
    match: 78,
    duration: "Ongoing",
    cover:
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1400&q=80&auto=format&fit=crop",
    accent: "from-[#b07bff] to-[#7B3FE4]",
    badge: { label: "Recurring", color: "text-[#7B3FE4] bg-[#7B3FE4]/10" },
    brand: "Bassline Records",
    brandTagline: "Indie EDM label · viral-clip strategy",
    postedAt: "Posted 1d ago",
    niches: ["Music", "EDM", "Visualizer"],
    followersMin: "Brand new account required",
    videosNeeded: 30,
    videosClaimed: 6,
    totalBudget: "$240 / month",
    payoutWindow: "Paid on the 1st of every month",
    summary:
      "Run a brand new TikTok account from scratch posting short visualizer-style clips of EDM tracks from our label. Our team supplies the audio + clip pack weekly — you handle posting cadence and captioning.",
    requirements: [
      "Create a new TikTok account (we provide naming guidelines)",
      "Post 1 clip per day, 7 days a week",
      "Use only audio supplied in the weekly drop folder",
      "Reply to top 5 comments within 24h",
      "Account must remain active for 90 days minimum",
    ],
    doList: [
      "Use trending text overlays from our weekly brief",
      "Cross-link our Spotify in bio (we provide the link)",
      "Maintain a consistent visual aesthetic (preset pack supplied)",
    ],
    dontList: [
      "No personal posts on the managed account",
      "No off-label music",
      "No follow-for-follow growth tactics",
    ],
    examples: [
      {
        id: "e1",
        src: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&q=80&auto=format&fit=crop",
        likes: "—",
        creator: "Reference channel A",
      },
      {
        id: "e2",
        src: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&q=80&auto=format&fit=crop",
        likes: "—",
        creator: "Reference channel B",
      },
    ],
    hashtags: ["#edm", "#newmusic", "#basslinerecords"],
    hooks: ["Drop me your favorite EDM track ↓", "This bass made my speaker shake"],
    faq: [
      {
        q: "Do I need any followers to start?",
        a: "No — this is specifically for brand-new accounts. We don't want carryover audience.",
      },
      {
        q: "What if a clip goes viral?",
        a: "You earn a $50 bonus per clip that crosses 100k likes, on top of the monthly retainer.",
      },
    ],
  },
  {
    id: 3,
    slug: "aesthetic-grwm",
    title: "Aesthetic GRWM short",
    type: "Posting",
    platform: "Instagram",
    pay: "$0.05",
    payNote: "per like",
    cap: "$1.2k cap",
    match: 95,
    duration: "48h",
    cover:
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=1400&q=80&auto=format&fit=crop",
    accent: "from-[#ffc15c] to-[#ff7a2a]",
    badge: { label: "Best match", color: "text-[#1f9a4d] bg-[#1f9a4d]/10" },
    brand: "Soft Studio",
    brandTagline: "Minimal beauty brand · clean girl aesthetic",
    postedAt: "Posted 2h ago",
    niches: ["Beauty", "Lifestyle", "Aesthetic"],
    followersMin: "5k+ on Instagram",
    videosNeeded: 18,
    videosClaimed: 4,
    totalBudget: "$1,200",
    payoutWindow: "Within 5 days after 48h like window",
    summary:
      "Film a 30-45s 'get ready with me' reel using our SoftGlow product (we ship it). Aesthetic, slow-pan, warm-tone vibes — think morning sunlight, neutral textures, ASMR-quiet voiceover.",
    requirements: [
      "9:16 vertical Reel, 30–45 seconds",
      "Product visible in at least 3 distinct shots",
      "Soft natural lighting only — no ring lights",
      "Voiceover or captions explaining 1 specific benefit",
      "Tag @softstudio.co and use #softstudioGRWM",
    ],
    doList: [
      "Apply for the product ship before filming (free of charge)",
      "Show the texture / application up close",
      "Use a calm, slow editing pace",
    ],
    dontList: [
      "No competitor brand products in frame",
      "No filters that change skin tone",
      "Do not call this an 'ad' — it's a creator collaboration",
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
    hashtags: ["#softstudioGRWM", "#cleanGirl", "#GRWM", "#aestheticReels"],
    hooks: [
      "GRWM for a slow Sunday ☕",
      "The 3-step routine that replaced my entire shelf",
    ],
    faq: [
      {
        q: "Do I have to buy the product?",
        a: "No — we ship it free once you accept the brief. You keep it after.",
      },
    ],
  },
  {
    id: 4,
    slug: "pov-reaction",
    title: "POV reaction to viral clip",
    type: "Posting",
    platform: "TikTok",
    pay: "$0.03",
    payNote: "per like",
    cap: "$420 cap",
    match: 70,
    duration: "24h",
    cover:
      "https://images.unsplash.com/photo-1496449903678-68ddcb189a24?w=1400&q=80&auto=format&fit=crop",
    accent: "from-[#6cc6ff] to-[#41abff]",
    badge: { label: "New", color: "text-[#41abff] bg-[#41abff]/10" },
    brand: "ClipFeed",
    brandTagline: "Daily viral video aggregator app",
    postedAt: "Posted 30m ago",
    niches: ["Reaction", "Comedy", "Tech"],
    followersMin: "Any size",
    videosNeeded: 14,
    videosClaimed: 2,
    totalBudget: "$420",
    payoutWindow: "Within 7 days",
    summary:
      "Stitch / duet our supplied viral clip with a genuine reaction. We're testing 4 different clips this week, you choose one.",
    requirements: [
      "Use Stitch or Duet feature on TikTok",
      "Reaction must be at least 8 seconds, max 30",
      "Mention 'I found this on ClipFeed'",
      "Post within 24h of accepting brief",
    ],
    doList: ["Be authentic — exaggerated fake reactions perform worse"],
    dontList: ["Don't add fake laugh tracks", "No screen recording editing"],
    examples: [
      {
        id: "e1",
        src: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=400&q=80&auto=format&fit=crop",
        likes: "98k",
        creator: "@reactqueen",
      },
    ],
    hashtags: ["#clipfeed", "#reaction", "#viral"],
    hooks: ["Wait for it…", "I had to stitch this"],
    faq: [],
  },
  {
    id: 5,
    slug: "cooking-dupe-60s",
    title: "Cooking dupe in 60 seconds",
    type: "Posting",
    platform: "Instagram",
    pay: "$0.06",
    payNote: "per like",
    cap: "$900 cap",
    match: 81,
    duration: "72h",
    cover:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1400&q=80&auto=format&fit=crop",
    accent: "from-[#9bdc63] to-[#1f9a4d]",
    badge: { label: "Hot", color: "text-[#ff7a2a] bg-[#ff7a2a]/10" },
    brand: "Pantry Hacks",
    brandTagline: "Recipe app · 1.4M monthly users",
    postedAt: "Posted 6h ago",
    niches: ["Food", "Tutorial", "Lifestyle"],
    followersMin: "3k+",
    videosNeeded: 15,
    videosClaimed: 3,
    totalBudget: "$900",
    payoutWindow: "Within 7 days",
    summary:
      "Recreate a popular restaurant dish at home in 60 seconds or less. We supply 5 dish ideas weekly — pick one, film it your way.",
    requirements: [
      "60 seconds maximum, vertical 9:16",
      "Show every ingredient on-screen at start",
      "Clear text overlays for steps",
      "Tag @pantryhacks and use code PANTRY10 in caption",
    ],
    doList: ["Speed-ramp boring chopping segments", "Show the final plated shot for 2+ seconds"],
    dontList: ["No raw / unsafe food handling"],
    examples: [
      {
        id: "e1",
        src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80&auto=format&fit=crop",
        likes: "440k",
        creator: "@quickrecipes",
      },
    ],
    hashtags: ["#pantryhacks", "#dupes", "#recipe"],
    hooks: ["I made a $24 restaurant dish for $4", "Stop ordering this — make it"],
    faq: [],
  },
  {
    id: 6,
    slug: "skincare-routine",
    title: "Skincare routine reel",
    type: "Posting",
    platform: "Instagram",
    pay: "$0.04",
    payNote: "per like",
    cap: "$560 cap",
    match: 88,
    duration: "36h",
    cover:
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=1400&q=80&auto=format&fit=crop",
    accent: "from-[#ff9bb3] to-[#ff4f7d]",
    badge: { label: "Trending", color: "text-[#ff4f7d] bg-[#ff4f7d]/10" },
    brand: "Glow Lab",
    brandTagline: "Sensitive-skin skincare brand",
    postedAt: "Posted 8h ago",
    niches: ["Beauty", "Skincare"],
    followersMin: "5k+",
    videosNeeded: 12,
    videosClaimed: 5,
    totalBudget: "$560",
    payoutWindow: "Within 7 days",
    summary: "Show your real morning skincare routine using our supplied 3-step pack.",
    requirements: ["30s reel", "Show product application clearly"],
    doList: ["Be honest about results"],
    dontList: ["No before/after edits"],
    examples: [],
    hashtags: ["#glowlab"],
    hooks: ["3 products, 30 seconds"],
    faq: [],
  },
  {
    id: 7,
    slug: "indie-music-page",
    title: "Indie music page — growth",
    type: "Account mgmt",
    platform: "TikTok",
    pay: "$320",
    payNote: "per month",
    cap: "Recurring",
    match: 65,
    duration: "Ongoing",
    cover:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1400&q=80&auto=format&fit=crop",
    accent: "from-[#7e8cff] to-[#3a4dff]",
    badge: { label: "Recurring", color: "text-[#7B3FE4] bg-[#7B3FE4]/10" },
    brand: "Lowercase Music",
    brandTagline: "Indie label discovery account",
    postedAt: "Posted 3d ago",
    niches: ["Music", "Indie"],
    followersMin: "Brand new account",
    videosNeeded: 30,
    videosClaimed: 12,
    totalBudget: "$320 / month",
    payoutWindow: "1st of each month",
    summary: "Manage a fresh TikTok account spotlighting indie tracks from our label.",
    requirements: ["Daily posts", "Use only supplied audio"],
    doList: [],
    dontList: [],
    examples: [],
    hashtags: ["#indiemusic"],
    hooks: [],
    faq: [],
  },
  {
    id: 8,
    slug: "indie-game-launch",
    title: "Reaction to indie game launch",
    type: "Posting",
    platform: "TikTok",
    pay: "$0.05",
    payNote: "per like",
    cap: "$800 cap",
    match: 74,
    duration: "48h",
    cover:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1400&q=80&auto=format&fit=crop",
    accent: "from-[#ffd166] to-[#ff7a2a]",
    badge: { label: "Best match", color: "text-[#1f9a4d] bg-[#1f9a4d]/10" },
    brand: "Pixel Forge",
    brandTagline: "Indie game studio",
    postedAt: "Posted 5h ago",
    niches: ["Gaming", "Tech"],
    followersMin: "2k+",
    videosNeeded: 16,
    videosClaimed: 1,
    totalBudget: "$800",
    payoutWindow: "Within 7 days",
    summary: "Show your first reaction playing the new indie title we'll send you a key for.",
    requirements: ["First-look reaction", "Show 60s of gameplay minimum"],
    doList: [],
    dontList: [],
    examples: [],
    hashtags: ["#indiegame"],
    hooks: [],
    faq: [],
  },
];

export function getBrief(id: string | number) {
  const n = typeof id === "string" ? parseInt(id, 10) : id;
  return briefs.find((b) => b.id === n);
}
