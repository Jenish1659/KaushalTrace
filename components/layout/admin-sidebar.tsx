"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { 
  LayoutDashboard, 
  Users, 
  Layers, 
  ShieldCheck, 
  Image as ImageIcon, 
  BookOpen, 
  Share2, 
  BarChart2, 
  Settings,
  LogOut,
} from "lucide-react";
import { Logo } from "@/components/branding/logo";
import { toast } from "sonner";

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const navItems = [
    { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { label: "Workers", href: "/admin/workers", icon: Users },
    { label: "Work Records", href: "/admin/records", icon: Layers },
    { label: "Verification", href: "/admin/verification", icon: ShieldCheck },
    { label: "Evidence", href: "/admin/evidence", icon: ImageIcon },
    { label: "Skill Catalogue", href: "/admin/skills", icon: BookOpen },
    { label: "Shares", href: "/admin/shares", icon: Share2 },
    { label: "Analytics", href: "/admin/analytics", icon: BarChart2 },
    { label: "Settings", href: "/admin/settings", icon: Settings },
  ];

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/auth", { method: "DELETE" });
      toast.success("Signed out of Admin Console.");
      router.push("/admin/login");
      router.refresh();
    } catch {
      router.push("/admin/login");
    }
  };

  return (
    <aside 
      className="fixed left-0 top-0 bottom-0 w-64 bg-white/70 backdrop-blur-2xl backdrop-saturate-150 border-r border-white/60 shadow-[4px_0_32px_0_rgba(16,59,36,0.04)] h-screen flex flex-col justify-between select-none z-40 overflow-hidden"
    >
      {/* Top Header & Navigation Links */}
      <div className="p-4 space-y-4 relative z-10 overflow-y-auto">
        {/* Brand Logo in Glass Pill */}
        <div className="px-2.5 py-1.5 rounded-xl bg-white/50 border border-white/70 shadow-2xs backdrop-blur-md">
          <Logo variant="dark" />
        </div>

        {/* Navigation Items */}
        <nav className="space-y-1 pt-1">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/admin" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3.5 px-3.5 py-2.5 rounded-xl text-[13px] font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-linear-to-r from-[#103B24] to-[#154E30] text-white shadow-[0_4px_16px_0_rgba(16,59,36,0.25)] border border-white/20 backdrop-blur-md"
                    : "text-[#2D3F33] hover:text-[#103B24] hover:bg-white/70 hover:backdrop-blur-md hover:border hover:border-white/60 hover:shadow-2xs"
                }`}
              >
                <item.icon
                  className={`w-4 h-4 shrink-0 transition-transform ${
                    isActive ? "text-white scale-105" : "text-[#2D3F33]/80"
                  }`}
                />
                <span className={isActive ? "font-bold text-white tracking-wide" : "font-medium"}>
                  {item.label}
                </span>
              </Link>
            );
          })}

          {/* Sign Out Action Button */}
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-3.5 px-3.5 py-2.5 rounded-xl text-[13px] font-semibold text-rose-700 hover:text-rose-800 hover:bg-rose-50/80 hover:border hover:border-rose-200 transition-all cursor-pointer mt-2"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>Sign Out</span>
          </button>
        </nav>
      </div>

      {/* Bottom Artisan Wood Planer Illustration - Full Width, Proper Aspect Ratio, Soft Gradient Fade */}
      <div className="relative mt-auto w-full pointer-events-none select-none shrink-0 overflow-hidden">
        <div className="relative w-full h-56 sm:h-64 [mask-image:linear-gradient(to_bottom,transparent_0%,black_20%,black_100%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,black_20%,black_100%)]">
          <Image
            src="/images/admin/sidebar_artisan_clean.png"
            alt="Hand plane artisan craft art"
            fill
            className="object-cover object-bottom"
            priority
          />
        </div>
      </div>
    </aside>
  );
}
