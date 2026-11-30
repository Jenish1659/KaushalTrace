import { AdminSidebar } from "@/components/layout/admin-sidebar";
import { AdminHeader } from "@/components/layout/admin-header";
import { requireAdminPage } from "@/lib/services/admin-access";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdminPage();

  return (
    <div className="min-h-screen bg-[#FAF7F2] relative overflow-hidden flex antialiased text-[#1A2E22]">
      {/* Ambient background refraction orbs for rich glassmorphism depth */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Soft amber glow at top left */}
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-linear-to-br from-[#D45B28]/10 via-[#F5A623]/8 to-transparent blur-3xl" />
        {/* Soft emerald glow in center-right */}
        <div className="absolute top-1/4 -right-40 w-[30rem] h-[30rem] rounded-full bg-linear-to-bl from-[#103B24]/8 via-[#CDE447]/6 to-transparent blur-3xl" />
        {/* Soft cedar craft glow at bottom */}
        <div className="absolute -bottom-32 left-1/3 w-[28rem] h-[28rem] rounded-full bg-linear-to-tr from-[#D45B28]/6 via-[#B45309]/5 to-transparent blur-3xl" />
      </div>

      {/* Static/Fixed Glassmorphic Admin Sidebar */}
      <AdminSidebar />

      {/* Main Content Pane with left margin offset (ml-64) for static fixed sidebar */}
      <div className="grow flex flex-col min-w-0 relative z-10 ml-64 min-h-screen overflow-x-hidden">
        <AdminHeader />
        <main className="p-4 md:p-6 grow space-y-6 max-w-[1600px] w-full mx-auto min-w-0">
          {children}
        </main>
      </div>
    </div>
  );
}

