import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return <div className="min-h-screen bg-[#fbf9f7] text-[#0c0c0d]">{children}</div>;
}
