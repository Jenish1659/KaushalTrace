import React from "react";
import { WorkerSidebar } from "@/components/layout/worker-sidebar";
import { WorkerHeader } from "@/components/layout/worker-header";

export default function WorkerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#F8F1E7]">
      {/* 100% Fixed Left Stationary Sidebar (Does NOT move with scroll) */}
      <WorkerSidebar />

      {/* Main Content Pane offset by fixed sidebar width (ml-64) */}
      <div className="ml-64 min-h-screen flex flex-col min-w-0 overflow-x-hidden">
        <WorkerHeader />
        <main className="p-6 md:p-8 grow space-y-6">
          {children}
        </main>
      </div>
    </div>
  );
}
