import type { ReactNode } from "react";
import DashboardNav from "../ui/dashboard-nav";

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50 md:flex-row">
      <aside className="w-full border-b border-gray-200 bg-white p-6 md:min-h-screen md:w-64 md:border-b-0 md:border-r">
        <h1 className="mb-6 text-xl font-bold text-gray-900">
          My Dashboard
        </h1>

        <DashboardNav />
      </aside>

      <main className="flex-1 p-6 md:p-10">
        {children}
      </main>
    </div>
  );
}