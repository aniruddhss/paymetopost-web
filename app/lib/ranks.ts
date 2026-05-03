// ─────────────────────────────────────────────────────────────────────────────
// Creator Ranking System — Bronze / Silver / Gold / Platinum
//
// A creator's rank reflects their cumulative trust score and historical
// performance on the platform. Higher ranks unlock premium tasks, better
// payouts and direct admin invites — creating a retention loop that makes
// the platform more valuable to the creator over time.
// ─────────────────────────────────────────────────────────────────────────────

export type Rank = "bronze" | "silver" | "gold" | "platinum";

export type RankInfo = {
  id: Rank;
  level: 1 | 2 | 3 | 4;
  label: string;
  // Trust-score window (cumulative 0–100) that places a creator in this rank.
  minScore: number;
  maxScore: number;
  // Visual theme
  gradient: string; // tailwind gradient classes (`from-… to-…`)
  solid: string; // a single accent hex
  ring: string; // tailwind ring colour (e.g. ring-[#ff…])
  chip: string; // chip background+text classes
  swatch: string; // small badge background
  textOn: "light" | "dark"; // text colour on top of `gradient`
  // Shown to creators
  perks: string[];
  blurb: string;
};

export const RANKS: RankInfo[] = [
  {
    id: "bronze",
    level: 1,
    label: "Bronze",
    minScore: 0,
    maxScore: 39,
    gradient: "from-[#c98a4b] to-[#7a4a1f]",
    solid: "#a86a2c",
    ring: "ring-[#a86a2c]/30",
    chip: "bg-[#a86a2c]/12 text-[#7a4a1f] ring-1 ring-[#a86a2c]/25",
    swatch: "bg-gradient-to-br from-[#c98a4b] to-[#7a4a1f] text-white",
    textOn: "light",
    perks: [
      "Browse open Bronze tasks",
      "Standard pay per like / view",
      "Weekly creator tips",
    ],
    blurb: "Starting rank. Build a streak of approved posts to climb to Silver.",
  },
  {
    id: "silver",
    level: 2,
    label: "Silver",
    minScore: 40,
    maxScore: 69,
    gradient: "from-[#d6dbe3] to-[#7e8896]",
    solid: "#8a93a3",
    ring: "ring-[#8a93a3]/35",
    chip: "bg-[#8a93a3]/15 text-[#4d5666] ring-1 ring-[#8a93a3]/30",
    swatch: "bg-gradient-to-br from-[#d6dbe3] to-[#7e8896] text-[#1d2230]",
    textOn: "dark",
    perks: [
      "Unlocks Silver-tier tasks",
      "+10% pay-per-like on featured tasks",
      "Priority support replies",
    ],
    blurb: "Solid creator. You're getting featured slots and faster reviews.",
  },
  {
    id: "gold",
    level: 3,
    label: "Gold",
    minScore: 70,
    maxScore: 89,
    gradient: "from-[#ffd166] to-[#c8881b]",
    solid: "#e0a020",
    ring: "ring-[#e0a020]/35",
    chip: "bg-[#e0a020]/15 text-[#7a4a05] ring-1 ring-[#e0a020]/30",
    swatch: "bg-gradient-to-br from-[#ffd166] to-[#c8881b] text-[#3a2200]",
    textOn: "dark",
    perks: [
      "Unlocks Gold premium tasks",
      "+25% pay-per-like on featured tasks",
      "Direct admin invites for paid campaigns",
      "Bonus rules count from minute 1",
    ],
    blurb: "Top performer. Premium campaigns and faster payouts unlock here.",
  },
  {
    id: "platinum",
    level: 4,
    label: "Platinum",
    minScore: 90,
    maxScore: 100,
    gradient: "from-[#9bd6ff] via-[#b07bff] to-[#7B3FE4]",
    solid: "#7B3FE4",
    ring: "ring-[#7B3FE4]/35",
    chip: "bg-[#7B3FE4]/12 text-[#5e2bbd] ring-1 ring-[#7B3FE4]/30",
    swatch: "bg-gradient-to-br from-[#9bd6ff] via-[#b07bff] to-[#7B3FE4] text-white",
    textOn: "light",
    perks: [
      "All ranks’ tasks unlocked",
      "+40% pay-per-like on featured tasks",
      "Strategic / brand-name campaign access",
      "Dedicated account manager",
    ],
    blurb: "Strategic partner. You see every task before anyone else.",
  },
];

const BY_ID: Record<Rank, RankInfo> = {
  bronze: RANKS[0],
  silver: RANKS[1],
  gold: RANKS[2],
  platinum: RANKS[3],
};

export function getRank(rank: Rank): RankInfo {
  return BY_ID[rank];
}

/** Rank derived from a 0–100 cumulative trust score. */
export function rankFromScore(score: number): RankInfo {
  const s = Math.max(0, Math.min(100, score));
  return RANKS.slice().reverse().find((r) => s >= r.minScore) ?? RANKS[0];
}

/** Progress (0–100) toward the next rank from a trust score. */
export function progressToNext(score: number): {
  current: RankInfo;
  next: RankInfo | null;
  pct: number;
  pointsToNext: number;
} {
  const current = rankFromScore(score);
  if (current.level === 4) {
    return { current, next: null, pct: 100, pointsToNext: 0 };
  }
  const next = RANKS[current.level]; // level is 1-based, so next is at index = level
  const span = next.minScore - current.minScore || 1;
  const pct = Math.min(100, Math.max(0, ((score - current.minScore) / span) * 100));
  return {
    current,
    next,
    pct: Math.round(pct),
    pointsToNext: Math.max(0, next.minScore - score),
  };
}

/** True when a creator with `rank` can take a task that requires `min`. */
export function canAccess(rank: Rank, min: Rank): boolean {
  return BY_ID[rank].level >= BY_ID[min].level;
}

/** Order rank ids low → high. */
export const RANK_ORDER: Rank[] = ["bronze", "silver", "gold", "platinum"];
