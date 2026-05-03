import type { Metadata } from "next";
import { DashShell } from "./components/DashShell";
import { UserTypeProvider } from "./components/UserTypeContext";

export const metadata: Metadata = {
  title: "Dashboard | Paymetopost",
  description:
    "Manage your paid social briefs, track submissions, and watch earnings grow.",
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <UserTypeProvider>
      <DashShell>{children}</DashShell>
    </UserTypeProvider>
  );
}
