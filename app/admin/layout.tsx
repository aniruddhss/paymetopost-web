import type { Metadata } from "next";
import { AdminShell } from "./components/AdminShell";

export const metadata: Metadata = {
  title: "Admin · Paymetopost",
  description:
    "Internal admin console for posting briefs, reviewing submissions, and managing payouts.",
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AdminShell>{children}</AdminShell>;
}
