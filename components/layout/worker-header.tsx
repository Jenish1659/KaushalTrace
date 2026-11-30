"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  LayoutGrid, 
  Bell, 
  ChevronDown, 
  ShieldCheck 
} from "lucide-react";
import { LanguageSwitcher } from "@/components/shared/language-switcher";
import { useLanguage } from "@/lib/i18n/language-context";

interface WorkerHeaderProps {
  title?: string;
  artisan?: {
    fullName: string;
    occupation: string;
    artisanId: string;
    avatarUrl: string;
    isVerified: boolean;
  };
}

const guestArtisan = {
  fullName: "Artisan Craftsman",
  occupation: "Carpenter",
  artisanId: "KT-ART-0000001",
  avatarUrl: "",
  isVerified: false,
};

export function WorkerHeader({ title = "Carpenter Dashboard", artisan = guestArtisan }: WorkerHeaderProps) {
  const { translateText } = useLanguage();
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header className="mx-6 mt-4 mb-2 h-14 px-5 bg-white/95 backdrop-blur-md rounded-2xl border border-[#E8DEC8] shadow-xs flex items-center justify-between sticky top-3 z-30">
      {/* Title with Grid Icon */}
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-[#FAF5ED] border border-[#E8DEC8] flex items-center justify-center text-[#103B24]">
          <LayoutGrid className="w-4 h-4" />
        </div>
        <h1 className="text-base font-bold text-[#103B24] tracking-tight">{translateText(title)}</h1>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3 sm:gap-4">
        {/* Language selector */}
        <LanguageSwitcher />

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-full hover:bg-[#FAF5ED] text-[#103B24] transition-colors cursor-pointer"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#C56317] ring-2 ring-white" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-72 rounded-xl bg-white border border-[#E8DEC8] shadow-lg p-3 z-50 space-y-2">
              <div className="text-xs font-bold text-[#103B24] border-b border-[#E8DEC8] pb-1.5">
                {translateText("Artisan Notifications")}
              </div>
              <div className="text-xs text-[#103B24]/80 p-2.5 rounded-lg bg-[#FAF5ED] space-y-1">
                <p className="font-semibold text-[#103B24] flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#103B24]" />
                  <span>{translateText("Account Active")}: {artisan.artisanId}</span>
                </p>
                <p className="text-[11px] text-[#103B24]/70">
                  {artisan.isVerified 
                    ? "Your artisan profile and craft skills are verified!" 
                    : "Artisan profile verification in progress with Admin."}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Worker Profile Chip with Real Artisan Data */}
        <Link
          href="/profile"
          className="flex items-center gap-2 p-1 pr-2 rounded-full hover:bg-[#FAF5ED] transition-colors group"
        >
          <div className="w-8 h-8 rounded-full overflow-hidden border border-[#E8DEC8] bg-[#FAF5ED] shrink-0 shadow-xs relative flex items-center justify-center text-xs font-bold text-[#103B24]">
            {artisan.avatarUrl ? (
              <Image
                src={artisan.avatarUrl}
                alt={artisan.fullName}
                width={32}
                height={32}
                className="w-full h-full object-cover"
                unoptimized
              />
            ) : (
              <span>{artisan.fullName.slice(0, 2).toUpperCase()}</span>
            )}
          </div>
          <div className="text-left hidden sm:block">
            <div className="text-xs font-bold text-[#103B24] leading-tight">
              {artisan.fullName}
            </div>
            <div className="text-[10px] text-[#103B24]/60 font-medium leading-tight">
              {artisan.occupation} • {artisan.artisanId}
            </div>
          </div>
          <ChevronDown className="w-3.5 h-3.5 text-[#103B24]/40 group-hover:text-[#103B24]" />
        </Link>
      </div>
    </header>
  );
}
