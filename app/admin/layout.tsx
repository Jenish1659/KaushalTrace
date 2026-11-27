import React from "react";
import { AdminSidebar } from "@/components/layout/admin-sidebar";
import { AdminHeader } from "@/components/layout/admin-header";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#F8F1E7] flex">
      {/* Admin Sidebar */}
      <AdminSidebar />

      {/* Main Content Pane */}
      <div className="grow flex flex-col min-w-0">
        <AdminHeader />
        <main className="p-6 md:p-8 grow space-y-6">
          {children}
        </main>
      </div>
    </div>
  );
}
