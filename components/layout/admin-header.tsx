"use client";

import React from "react";
import Link from "next/link";
import { Search, Bell, Calendar, ChevronDown, User } from "lucide-react";
import { ImagePlaceholder } from "@/components/shared/image-placeholder";

export function AdminHeader() {
  return (
    <header className="h-16 px-6 bg-white/80 backdrop-blur-md border-b border-[#E4D5BC] flex items-center justify-between sticky top-0 z-30">
      {/* Universal Search Bar */}
      <div className="relative w-80 sm:w-96">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#103B24]/40">
          <Search className="w-4 h-4" />
        </div>
        <input
          type="text"
          placeholder="Search workers, records, skills, or IDs..."
          className="w-full pl-9 pr-4 py-1.5 rounded-xl bg-[#FAF5ED]/50 border border-[#E4D5BC] text-xs text-[#103B24] placeholder:text-[#103B24]/40 focus:outline-none focus:border-[#103B24]"
        />
      </div>

      {/* Right Controls: Notification, Date Picker, Admin Profile */}
      <div className="flex items-center gap-4">
        {/* Bell Notification */}
        <button
          type="button"
          className="relative p-2 rounded-full hover:bg-[#FAF5ED] text-[#103B24] transition-colors cursor-pointer"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#C56317] ring-2 ring-white" />
        </button>

        {/* Date Filter Range */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl border border-[#E4D5BC] bg-[#FAF5ED] text-xs font-semibold text-[#103B24]">
          <Calendar className="w-3.5 h-3.5 text-[#C56317]" />
          <span>Jan 1, 2025 – Jan 31, 2025</span>
          <ChevronDown className="w-3.5 h-3.5 text-[#103B24]/40" />
        </div>

        {/* Admin Profile */}
        <div className="flex items-center gap-2.5 p-1 pr-2 rounded-full hover:bg-[#FAF5ED] transition-colors cursor-pointer">
          <div className="w-8 h-8 rounded-full overflow-hidden border border-[#E4D5BC] bg-emerald-100 flex items-center justify-center font-bold text-xs text-[#103B24]">
            AD
          </div>
          <span className="text-xs font-bold text-[#103B24] hidden sm:inline">Admin</span>
          <ChevronDown className="w-3.5 h-3.5 text-[#103B24]/40" />
        </div>
      </div>
    </header>
  );
}
