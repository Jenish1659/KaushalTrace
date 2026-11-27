"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Mic, 
  Layers, 
  Hammer, 
  Network, 
  Image as ImageIcon, 
  User, 
  QrCode, 
  Settings, 
  HelpCircle, 
  LogOut, 
  Sparkles, 
  ArrowRight 
} from "lucide-react";
import { Logo } from "@/components/branding/logo";

export function WorkerSidebar() {
  const pathname = usePathname();

  const navItems = [
    { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { label: "Add Work", href: "/voice", icon: Mic },
    { label: "My Work", href: "/records", icon: Layers },
    { label: "My Skills", href: "/skills", icon: Hammer },
    { label: "SkillTrace", href: "/skilltrace", icon: Network },
    { label: "My Evidence", href: "/evidence", icon: ImageIcon },
    { label: "My Profile", href: "/profile", icon: User },
    { label: "Share Profile", href: "/share", icon: QrCode },
    { label: "Settings", href: "/settings", icon: Settings },
    { label: "Help", href: "/help", icon: HelpCircle },
  ];

  return (
    <aside className="w-64 shrink-0 bg-[#103B24] text-white min-h-screen flex flex-col justify-between p-4 border-r border-[#103B24]/40 select-none">
      <div className="space-y-6">
        {/* Brand Logo */}
        <div className="px-3 py-2">
          <Link href="/dashboard" className="block">
            <Logo variant="light" />
          </Link>
        </div>

        {/* Navigation Items */}
        <nav className="space-y-1">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/dashboard" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all ${
                  isActive
                    ? "bg-[#CDE447] text-[#103B24] font-bold shadow-sm"
                    : "text-white/80 hover:text-white hover:bg-white/10"
                }`}
              >
                <item.icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? "text-[#103B24]" : "text-white/70"
                  }`}
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="space-y-4 pt-6">
        {/* Grow Your Carpenter Profile Banner */}
        <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-xs border border-white/15 space-y-2.5">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#CDE447]" />
            <h4 className="font-semibold text-xs text-white">
              Grow Your Carpenter Profile
            </h4>
          </div>
          <p className="text-[11px] text-white/70 leading-relaxed">
            Add more work records and showcase your skills to get noticed.
          </p>
          <Link
            href="/voice"
            className="w-full py-2 px-3 rounded-lg bg-[#C56317] hover:bg-[#d86d1b] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-xs"
          >
            Add Work Now
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Logout button */}
        <Link
          href="/login"
          className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs text-white/70 hover:text-white hover:bg-white/5 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </Link>
      </div>
    </aside>
  );
}
