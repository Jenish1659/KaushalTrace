import React from "react";
import { WorkerSidebar } from "@/components/layout/worker-sidebar";
import { WorkerHeader } from "@/components/layout/worker-header";

export default function WorkerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#F8F1E7] flex">
      {/* Fixed Left Sidebar */}
      <WorkerSidebar />

      {/* Main Content Pane */}
      <div className="grow flex flex-col min-w-0">
        <WorkerHeader />
        <main className="p-6 md:p-8 grow space-y-6">
          {children}
        </main>
      </div>
    </div>
  );
}
