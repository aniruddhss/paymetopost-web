import type { Metadata } from "next";
import { AdminShell } from "./components/AdminShell";

export const metadata: Metadata = {
  title: "Admin · Paymetopost",
  description:
    "Internal admin tools for posting tasks, reviewing posts and paying creators.",
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AdminShell>{children}</AdminShell>;
}
