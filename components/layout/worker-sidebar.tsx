"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Home, 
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
import { useLanguage } from "@/lib/i18n/language-context";
import { lookupPhrase } from "@/lib/i18n/phrase-dictionary";

export function WorkerSidebar() {
  const pathname = usePathname();
  const langContext = useLanguage();
  const translateText = (text: string) => {
    if (typeof langContext?.translateText === "function") {
      return langContext.translateText(text);
    }
    return lookupPhrase(text, langContext?.language || "en");
  };
  const translate = translateText;

  const navItems = [
    { label: translateText("Dashboard"), href: "/dashboard", icon: Home },
    { label: translate("Add Work"), href: "/voice", icon: Mic },
    { label: translate("My Work"), href: "/records", icon: Layers },
    { label: translate("My Skills"), href: "/skills", icon: Hammer },
    { label: translate("SkillTrace"), href: "/skilltrace", icon: Network },
    { label: translate("My Evidence"), href: "/evidence", icon: ImageIcon },
    { label: translate("My Profile"), href: "/profile", icon: User },
    { label: translate("Share Profile"), href: "/share", icon: QrCode },
    { label: translate("Settings"), href: "/settings", icon: Settings },
    { label: translate("Help"), href: "/help", icon: HelpCircle },
  ];

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-64 h-screen z-40 bg-[#103B24] text-white flex flex-col justify-between p-4 border-r border-[#103B24]/40 select-none overflow-y-auto">
      <div className="space-y-6">
        {/* Brand Logo */}
        <div className="px-3 py-2">
          <Logo variant="light" />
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
              {translateText("Grow Your Carpenter Profile")}
            </h4>
          </div>
          <p className="text-[11px] text-white/70 leading-relaxed">
            {translateText("Add more work records and showcase your skills to get noticed.")}
          </p>
          <Link
            href="/voice"
            className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#E06714] to-[#C5530E] hover:from-[#eb701b] hover:to-[#d45c15] text-white text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-md active:scale-98 cursor-pointer"
          >
            <span>{translateText("Add Work Now")}</span>
            <ArrowRight className="w-4 h-4 text-white" />
          </Link>
        </div>

        {/* Logout button */}
        <button
          onClick={async () => {
            try {
              await fetch("/api/auth/logout", { method: "POST" });
            } catch {}
            if (typeof window !== "undefined") {
              sessionStorage.removeItem("kt_user_session");
              localStorage.removeItem("kt_user_session");
              document.cookie = "kt_artisan_session=; path=/; max-age=0;";
              document.cookie = "kt_user_id=; path=/; max-age=0;";
              window.location.href = "/login";
            }
          }}
          className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs text-white/70 hover:text-white hover:bg-white/5 transition-colors cursor-pointer text-left"
        >
          <LogOut className="w-4 h-4" />
          <span>{translateText("Logout")}</span>
        </button>
      </div>
    </aside>
  );
}
