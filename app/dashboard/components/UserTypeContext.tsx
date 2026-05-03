"use client";

// ─────────────────────────────────────────────────────────────────────────────
// User type context
// Two creator types share one frontend:
//   • "existing"  — connected their own Instagram/TikTok. Can browse all tasks.
//   • "invited"   — admin-assigned, only does the tasks they were invited to.
// In production this would come from /me API. Here we use localStorage so the
// demo can flip between the two UX modes without a backend.
// ─────────────────────────────────────────────────────────────────────────────

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { Rank } from "../../lib/ranks";

export type UserType = "existing" | "invited";
export type CreatorCategory =
  | "Tech Creator"
  | "Fitness"
  | "Finance"
  | "Beauty"
  | "Pets"
  | "Music"
  | "Food"
  | "Gaming"
  | "Travel"
  | "Comedy";

export type User = {
  name: string;
  initials: string;
  userType: UserType;
  /** Cumulative trust score (0–100). Drives the creator's rank. */
  trustScore: number;
  /** Convenience copy of the rank. Always derived from `trustScore` server-side. */
  rank: Rank;
  category: CreatorCategory;
  platform: "Instagram" | "TikTok" | "Both";
};

const DEFAULT_USER: User = {
  name: "Lassy Chester",
  initials: "LC",
  userType: "existing",
  trustScore: 58,
  rank: "silver",
  category: "Pets",
  platform: "Both",
};

const STORAGE_KEY = "pmp.user.v1";

type Ctx = {
  user: User;
  setUserType: (t: UserType) => void;
  setUser: (u: Partial<User>) => void;
};

const UserTypeCtx = createContext<Ctx | null>(null);

export function UserTypeProvider({ children }: { children: React.ReactNode }) {
  const [user, setUserState] = useState<User>(DEFAULT_USER);

  // hydrate from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setUserState({ ...DEFAULT_USER, ...JSON.parse(raw) });
    } catch {
      // ignore
    }
  }, []);

  const persist = useCallback((u: User) => {
    setUserState(u);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
    } catch {
      // ignore
    }
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      user,
      setUserType: (t) => persist({ ...user, userType: t }),
      setUser: (u) => persist({ ...user, ...u }),
    }),
    [user, persist],
  );

  return <UserTypeCtx.Provider value={value}>{children}</UserTypeCtx.Provider>;
}

export function useUser() {
  const ctx = useContext(UserTypeCtx);
  if (!ctx) {
    // graceful fallback for components rendered outside provider
    return {
      user: DEFAULT_USER,
      setUserType: () => undefined,
      setUser: () => undefined,
    } as Ctx;
  }
  return ctx;
}
