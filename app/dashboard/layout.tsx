import type { Metadata } from "next";
import { DashSidebar } from "./components/DashSidebar";
import { DashTopbar } from "./components/DashTopbar";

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
    <div className="min-h-screen bg-[#fbf9f7] text-[#0c0c0d]">
      <div className="flex min-h-screen w-full">
        <DashSidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <DashTopbar />
          <main className="flex-1 overflow-x-hidden px-6 pb-12 pt-6 md:px-10">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
