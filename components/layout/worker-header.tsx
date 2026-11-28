"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  LayoutGrid, 
  Globe, 
  Bell, 
  ChevronDown, 
  Check,
  User,
  ShieldCheck
} from "lucide-react";

interface WorkerHeaderProps {
  title?: string;
}

export function WorkerHeader({ title = "Carpenter Dashboard" }: WorkerHeaderProps) {
  const [currentLang, setCurrentLang] = useState("English");
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [artisan, setArtisan] = useState<{
    fullName: string;
    occupation: string;
    artisanId: string;
    avatarUrl: string;
    isVerified: boolean;
  }>({
    fullName: "Artisan Craftsman",
    occupation: "Carpenter",
    artisanId: "KT-ART-0000001",
    avatarUrl: "",
    isVerified: false,
  });

  useEffect(() => {
    // 1. Try local session first for instantaneous load
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("kt_user_session");
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          setArtisan((prev) => ({
            ...prev,
            fullName: parsed.fullName || parsed.display_name || prev.fullName,
            occupation: parsed.occupation || prev.occupation,
            artisanId: parsed.artisanId || prev.artisanId,
            isVerified: !!parsed.isVerified,
            avatarUrl: parsed.avatarUrl || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(parsed.fullName || "Artisan")}`,
          }));
        } catch {}
      }
    }

    // 2. Fetch live profile from backend
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.user) {
          setArtisan({
            fullName: data.user.fullName || "Artisan Craftsman",
            occupation: data.user.occupation || "Carpenter",
            artisanId: data.user.artisanId || "KT-ART-0000001",
            isVerified: !!data.user.isVerified,
            avatarUrl: data.user.avatarUrl || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(data.user.fullName)}`,
          });
        }
      })
      .catch(() => {});
  }, []);

  return (
    <header className="mx-6 mt-4 mb-2 h-14 px-5 bg-white/95 backdrop-blur-md rounded-2xl border border-[#E8DEC8] shadow-xs flex items-center justify-between sticky top-3 z-30">
      {/* Title with Grid Icon */}
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-[#FAF5ED] border border-[#E8DEC8] flex items-center justify-center text-[#103B24]">
          <LayoutGrid className="w-4 h-4" />
        </div>
        <h1 className="text-base font-bold text-[#103B24] tracking-tight">{title}</h1>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3 sm:gap-4">
        {/* Language selector */}
        <div className="relative">
          <button
            onClick={() => setShowLangMenu(!showLangMenu)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF5ED] border border-[#E8DEC8] text-xs font-semibold text-[#103B24] hover:bg-white transition-colors cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-[#103B24]" />
            <span>{currentLang}</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#103B24]/50" />
          </button>

          {showLangMenu && (
            <div className="absolute right-0 mt-2 w-36 rounded-xl bg-white border border-[#E8DEC8] shadow-lg py-1 z-50">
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
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#C56317] ring-2 ring-white" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-72 rounded-xl bg-white border border-[#E8DEC8] shadow-lg p-3 z-50 space-y-2">
              <div className="text-xs font-bold text-[#103B24] border-b border-[#E8DEC8] pb-1.5">
                Artisan Notifications
              </div>
              <div className="text-xs text-[#103B24]/80 p-2.5 rounded-lg bg-[#FAF5ED] space-y-1">
                <p className="font-semibold text-[#103B24] flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#103B24]" />
                  <span>Account Active: {artisan.artisanId}</span>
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
