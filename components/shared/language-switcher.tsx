"use client";

import React, { useState, useRef, useEffect } from "react";
import { useLanguage } from "@/lib/i18n/language-context";
import { SUPPORTED_LANGUAGES, SupportedLanguage } from "@/lib/i18n/translations";
import { Globe, ChevronDown, Check } from "lucide-react";
import { toast } from "sonner";

export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { language, setLanguage, currentMeta } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (code: SupportedLanguage) => {
    setLanguage(code);
    setIsOpen(false);
    const chosen = SUPPORTED_LANGUAGES.find((l) => l.code === code);
    toast.success(`Language set to ${chosen?.nativeName} (${chosen?.name})`, {
      description: "Preferences saved in browser cookies.",
    });
  };

  return (
    <div ref={dropdownRef} className={`relative inline-block text-left ${className}`}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Change platform language"
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#E8DEC8] bg-white/80 hover:bg-white text-xs font-semibold text-[#103B24] shadow-2xs backdrop-blur-md transition-all cursor-pointer"
      >
        <Globe className="w-3.5 h-3.5 text-[#C56317] shrink-0" />
        <span className="font-bold text-[#103B24]">{currentMeta.nativeName}</span>
        <ChevronDown className="w-3 h-3 text-[#103B24]/50 shrink-0" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 rounded-2xl bg-white/95 backdrop-blur-xl border border-[#E8DEC8] shadow-xl py-1.5 z-50 animate-in fade-in slide-in-from-top-1">
          <div className="px-3 py-1 border-b border-[#FAF5ED] text-[10px] font-bold uppercase tracking-wider text-[#103B24]/50">
            Select Language • ભાષા
          </div>
          {SUPPORTED_LANGUAGES.map((l) => {
            const isSelected = language === l.code;
            return (
              <button
                key={l.code}
                type="button"
                onClick={() => handleSelect(l.code)}
                className="w-full px-3.5 py-2 text-xs flex items-center justify-between text-left hover:bg-[#FAF7F2] transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <span className="font-bold text-[#103B24]">{l.nativeName}</span>
                  <span className="text-[11px] text-[#103B24]/50">({l.name})</span>
                </div>
                {isSelected && <Check className="w-3.5 h-3.5 text-[#103B24]" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
