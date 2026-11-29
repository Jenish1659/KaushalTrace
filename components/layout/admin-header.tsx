"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { 
  Search, 
  Bell, 
  Calendar, 
  ChevronDown, 
  Check, 
  LogOut, 
  ShieldCheck, 
  Settings,
  User
} from "lucide-react";
import { toast } from "sonner";
import { LanguageSwitcher } from "@/components/shared/language-switcher";
import { VoiceInputButton } from "@/components/ui/voice-input-button";

export function AdminHeader() {
  const router = useRouter();
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [selectedRange, setSelectedRange] = useState("Jan 1, 2025 – Jan 31, 2025");
  const [searchQuery, setSearchQuery] = useState("");

  const ranges = [
    "Jan 1, 2025 – Jan 31, 2025",
    "Last 30 Days",
    "Last 90 Days",
    "Year to Date (2025)",
  ];

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/auth", { method: "DELETE" });
      toast.success("Signed out of Admin Console.");
      router.push("/admin/login");
      router.refresh();
    } catch (e) {
      router.push("/admin/login");
    }
  };

  return (
    <header className="h-16 px-6 bg-white/70 backdrop-blur-2xl backdrop-saturate-150 border-b border-white/60 shadow-[0_4px_24px_0_rgba(16,59,36,0.03)] flex items-center justify-between sticky top-0 z-30 transition-all">
      {/* Universal Search Bar */}
      <div className="relative w-72 sm:w-80 md:w-96 shrink-0">
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#103B24]/40">
          <Search className="w-4 h-4" />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search workers, records, skills, or IDs..."
          className="w-full pl-10 pr-9 py-2 rounded-xl bg-white/80 backdrop-blur-md border border-white/80 text-xs text-[#103B24] placeholder:text-[#103B24]/45 focus:outline-none focus:ring-2 focus:ring-[#103B24]/20 focus:bg-white focus:border-[#103B24] transition-all shadow-2xs"
        />
        <div className="absolute right-1.5 top-1/2 -translate-y-1/2">
          <VoiceInputButton
            onTranscript={(txt) => setSearchQuery(txt)}
            size="sm"
            ariaLabel="Voice search"
          />
        </div>
      </div>

      {/* Right Controls: Notification, Date Picker, Admin Profile */}
      <div className="flex items-center gap-3.5 shrink-0">
        <LanguageSwitcher />

        {/* Bell Notification */}
        <button
          type="button"
          aria-label="Admin Notifications"
          className="relative p-2 rounded-xl bg-white/80 backdrop-blur-md border border-white/70 hover:bg-white text-[#103B24] transition-all cursor-pointer shadow-2xs"
        >
          <Bell className="w-4 h-4 text-[#103B24]/80" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#D45B28] ring-2 ring-white" />
        </button>

        {/* Date Filter Range */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowDatePicker(!showDatePicker)}
            className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl border border-white/70 bg-white/80 backdrop-blur-md text-xs font-semibold text-[#103B24] hover:bg-white transition-all cursor-pointer shadow-2xs whitespace-nowrap"
          >
            <Calendar className="w-3.5 h-3.5 text-[#103B24]/70 shrink-0" />
            <span className="whitespace-nowrap">{selectedRange}</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#103B24]/50 shrink-0" />
          </button>

          {showDatePicker && (
            <div className="absolute right-0 mt-2 w-56 rounded-xl bg-white/95 backdrop-blur-xl border border-[#E8DEC8] shadow-lg py-1 z-50 animate-in fade-in slide-in-from-top-1">
              {ranges.map((range) => (
                <button
                  key={range}
                  type="button"
                  onClick={() => {
                    setSelectedRange(range);
                    setShowDatePicker(false);
                  }}
                  className="w-full text-left px-3.5 py-2 text-xs text-[#103B24] hover:bg-[#FAF7F2] flex items-center justify-between cursor-pointer"
                >
                  <span>{range}</span>
                  {selectedRange === range && <Check className="w-3.5 h-3.5 text-[#103B24]" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Divider Bar */}
        <div className="hidden sm:block h-6 w-px bg-[#E8DEC8]/80" />

        {/* Admin Profile & Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center gap-2 p-1 pr-2 rounded-xl bg-white/60 border border-white/60 hover:bg-white transition-all cursor-pointer shadow-2xs"
          >
            <div className="relative w-8 h-8 rounded-full overflow-hidden border border-[#E8DEC8] bg-emerald-100 shrink-0">
              <Image
                src="/images/admin/admin_avatar.png"
                alt="Admin Profile"
                fill
                className="object-cover"
              />
            </div>
            <div className="hidden sm:flex flex-col text-left leading-tight">
              <span className="text-xs font-bold text-[#103B24]">Admin</span>
              <span className="text-[10px] text-[#C56317] font-semibold">Superuser</span>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-[#103B24]/50" />
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-white/95 backdrop-blur-xl border border-[#E8DEC8] shadow-xl p-2 z-50 animate-in fade-in slide-in-from-top-1 space-y-1">
              <div className="px-3 py-2 border-b border-[#FAF5ED]">
                <p className="text-xs font-bold text-[#103B24]">Administrator</p>
                <p className="text-[11px] font-mono text-[#103B24]/60 truncate">admin@kaushaltrace.org</p>
              </div>

              <Link
                href="/admin/settings"
                onClick={() => setShowProfileMenu(false)}
                className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-[#103B24] hover:bg-[#FAF7F2] transition-colors"
              >
                <Settings className="w-3.5 h-3.5 text-[#C56317]" />
                Admin Settings
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-rose-700 hover:bg-rose-50 transition-colors cursor-pointer text-left"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
