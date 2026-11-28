"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Users, 
  Layers, 
  ShieldCheck, 
  Image as ImageIcon, 
  BookOpen, 
  Share2, 
  BarChart3, 
  Settings, 
  LogOut 
} from "lucide-react";
import { Logo } from "@/components/branding/logo";

export function AdminSidebar() {
  const pathname = usePathname();

  const navItems = [
    { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { label: "Workers", href: "/admin/workers", icon: Users },
    { label: "Work Records", href: "/admin/records", icon: Layers },
    { label: "Verification", href: "/admin/verification", icon: ShieldCheck },
    { label: "Evidence", href: "/admin/evidence", icon: ImageIcon },
    { label: "Skill Catalogue", href: "/admin/skills", icon: BookOpen },
    { label: "Shares", href: "/admin/shares", icon: Share2 },
    { label: "Analytics", href: "/admin/analytics", icon: BarChart3 },
    { label: "Settings", href: "/admin/settings", icon: Settings },
  ];

  return (
    <aside className="w-64 shrink-0 bg-[#FAF5ED] border-r border-[#E4D5BC] min-h-screen flex flex-col justify-between p-4 select-none">
      <div className="space-y-6">
        {/* Brand Logo */}
        <div className="px-3 py-2">
          <Logo variant="dark" />
        </div>

        {/* Navigation Items */}
        <nav className="space-y-1">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/admin" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? "bg-[#103B24] text-white shadow-sm"
                    : "text-[#103B24]/75 hover:text-[#103B24] hover:bg-white"
                }`}
              >
                <item.icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? "text-[#CDE447]" : "text-[#103B24]/60"
                  }`}
                />
                <span className={isActive ? "text-white font-bold" : "text-[#103B24]/80 font-medium"}>
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="pt-6 border-t border-[#E4D5BC] space-y-2">
        <Link
          href="/dashboard"
          className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs text-[#103B24]/70 hover:text-[#103B24] hover:bg-white transition-colors"
        >
          <span>Switch to Worker Portal →</span>
        </Link>
        <Link
          href="/login"
          className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs text-rose-700 hover:bg-rose-50 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Admin Logout</span>
        </Link>
      </div>
    </aside>
  );
}
