"use client";

import React, { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AdminSidebar } from "@/components/layout/admin-sidebar";
import { AdminHeader } from "@/components/layout/admin-header";
import { Loader2, ShieldCheck } from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  const isLoginPage = pathname === "/admin/login";

  useEffect(() => {
    // If on the login page itself, do not enforce auth check
    if (isLoginPage) {
      setIsAuthenticated(true);
      return;
    }

    async function checkAuth() {
      try {
        const res = await fetch("/api/admin/auth");
        const data = await res.json();

        if (data.authenticated) {
          setIsAuthenticated(true);
        } else {
          setIsAuthenticated(false);
          router.replace("/admin/login");
        }
      } catch (err) {
        setIsAuthenticated(false);
        router.replace("/admin/login");
      }
    }

    checkAuth();
  }, [pathname, isLoginPage, router]);

  // If on login page, render clean layout without sidebar/header
  if (isLoginPage) {
    return <>{children}</>;
  }

  // Loading state while checking authentication
  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen bg-[#FAF7F2] flex flex-col items-center justify-center p-4 antialiased">
        <div className="flex flex-col items-center gap-3 p-6 rounded-3xl bg-white/70 backdrop-blur-xl border border-white/80 shadow-md">
          <div className="w-10 h-10 rounded-2xl bg-[#103B24]/10 flex items-center justify-center text-[#103B24]">
            <ShieldCheck className="w-5 h-5 text-[#C56317]" />
          </div>
          <div className="flex items-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin text-[#103B24]" />
            <span className="text-xs font-bold text-[#103B24]">
              Verifying Administrator Authorization...
            </span>
          </div>
        </div>
      </div>
    );
  }

  // If unauthenticated, return null while router redirects
  if (!isAuthenticated) {
    return null;
  }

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
