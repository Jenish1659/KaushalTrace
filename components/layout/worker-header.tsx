"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  LayoutGrid, 
  Globe, 
  Bell, 
  ChevronDown, 
  User, 
  Check, 
  ShieldCheck 
} from "lucide-react";
import { ImagePlaceholder } from "@/components/shared/image-placeholder";

interface WorkerHeaderProps {
  title?: string;
}

export function WorkerHeader({ title = "Carpenter Dashboard" }: WorkerHeaderProps) {
  const [currentLang, setCurrentLang] = useState("English");
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header className="h-16 px-6 bg-white/80 backdrop-blur-md border-b border-[#E4D5BC] flex items-center justify-between sticky top-0 z-30">
      {/* Title */}
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-[#FAF5ED] border border-[#E4D5BC] flex items-center justify-center text-[#103B24]">
          <LayoutGrid className="w-4 h-4" />
        </div>
        <h1 className="text-base font-bold text-[#103B24]">{title}</h1>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-4">
        {/* Language selector */}
        <div className="relative">
          <button
            onClick={() => setShowLangMenu(!showLangMenu)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E4D5BC] text-xs font-semibold text-[#103B24] hover:bg-[#FAF5ED] transition-colors cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-[#C56317]" />
            <span>{currentLang}</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#103B24]/40" />
          </button>

          {showLangMenu && (
            <div className="absolute right-0 mt-2 w-36 rounded-xl bg-white border border-[#E4D5BC] shadow-lg py-1 z-50">
              {["English", "हिन्दी (Hindi)", "ગુજરાતી (Gujarati)"].map((l) => (
                <button
                  key={l}
                  onClick={() => {
                    setCurrentLang(l.split(" ")[0]);
                    setShowLangMenu(false);
                  }}
                  className="w-full text-left px-3 py-1.5 text-xs text-[#103B24] hover:bg-[#FAF5ED] transition-colors flex items-center justify-between"
                >
                  {l}
                  {currentLang === l.split(" ")[0] && (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-full hover:bg-[#FAF5ED] text-[#103B24] transition-colors cursor-pointer"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#C56317] ring-2 ring-white" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-72 rounded-xl bg-white border border-[#E4D5BC] shadow-lg p-3 z-50 space-y-2">
              <div className="text-xs font-bold text-[#103B24] border-b border-[#E4D5BC] pb-1.5">
                Notifications
              </div>
              <div className="text-xs text-[#103B24]/80 p-2 rounded-lg bg-[#FAF5ED]">
                <p className="font-semibold text-emerald-700">Work Record Verified</p>
                <p className="text-[11px] text-[#103B24]/60">
                  Your "Dining Table Assembly" has been verified by the supervisor.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Worker Profile Chip */}
        <Link
          href="/profile"
          className="flex items-center gap-2.5 p-1 pr-3 rounded-full hover:bg-[#FAF5ED] transition-colors"
        >
          <div className="w-8 h-8 rounded-full overflow-hidden border border-[#E4D5BC] bg-amber-50">
            <ImagePlaceholder label="Avatar" className="w-full h-full text-[8px]" />
          </div>
          <div className="text-left hidden sm:block">
            <div className="text-xs font-bold text-[#103B24] leading-tight">
              Ramesh Kumar
            </div>
            <div className="text-[10px] text-[#C56317] font-medium leading-tight">
              Carpenter
            </div>
          </div>
          <ChevronDown className="w-3.5 h-3.5 text-[#103B24]/40" />
        </Link>
      </div>
    </header>
  );
}
