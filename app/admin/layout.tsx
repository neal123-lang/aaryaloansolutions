
import type { ReactNode } from "react";
import AdminSidebar from "@/components/layout/AdminSidebar";
import AppHeader from "@/components/layout/AppHeader";

export default function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#F5F7FB]">
      <AdminSidebar />

      {/* Main content offset matches the expanded sidebar width */}
      <div className="flex min-h-screen min-w-0 flex-col lg:pl-[280px]">
        <AppHeader />

        <main className="min-w-0 flex-1 p-4 sm:p-6 xl:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
