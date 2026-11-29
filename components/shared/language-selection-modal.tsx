"use client";

import React, { useState } from "react";
import { useLanguage } from "@/lib/i18n/language-context";
import { SUPPORTED_LANGUAGES, SupportedLanguage } from "@/lib/i18n/translations";
import { Languages, Volume2, Check, Sparkles, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { Logo } from "@/components/branding/logo";

export function LanguageSelectionModal() {
  const { language, setLanguage, hasSelectedLanguage } = useLanguage();
  const [selected, setSelected] = useState<SupportedLanguage>(language);

  // If language has already been selected and stored in cookie, do not render modal
  if (hasSelectedLanguage) {
    return null;
  }

  const handlePreviewAudio = (sample: string, speechCode: string) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(sample);
      utterance.lang = speechCode;
      utterance.rate = 0.95;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleConfirm = () => {
    setLanguage(selected);
    const chosenMeta = SUPPORTED_LANGUAGES.find((l) => l.code === selected);
    toast.success(
      chosenMeta?.code === "gu"
        ? "ભાષા પસંદ કરવામાં આવી: ગુજરાતી"
        : chosenMeta?.code === "hi"
        ? "भाषा चुनी गई: हिन्दी"
        : chosenMeta?.code === "mr"
        ? "भाषा निवडली: मराठी"
        : chosenMeta?.code === "bn"
        ? "ভাষা সংরক্ষিত: বাংলা"
        : "Language preference saved: English",
      {
        description: "Your language choice is permanently saved across KaushalTrace.",
      }
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-300">
      <div className="relative w-full max-w-xl p-6 sm:p-8 rounded-3xl bg-[#FAF7F2] border border-[#E8DEC8] shadow-2xl space-y-6">
        {/* Modal Header */}
        <div className="space-y-3 text-center flex flex-col items-center">
          <div className="px-3 py-1.5 rounded-xl bg-white/90 border border-white/80 shadow-2xs">
            <Logo variant="dark" />
          </div>

          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#103B24]/10 text-[#103B24] text-xs font-bold">
              <Languages className="w-3.5 h-3.5 text-[#C56317]" />
              Choose Your Preferred Language • તમારી ભાષા પસંદ કરો
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif text-[#103B24] font-bold">
              Welcome to KaushalTrace
            </h2>
            <p className="text-xs sm:text-sm text-[#103B24]/75 max-w-md mx-auto">
              Select your primary language. All pages, forms, and the AI Voice Assistant will speak and transcribe in your chosen language.
            </p>
          </div>
        </div>

        {/* Language Options Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[50vh] overflow-y-auto p-1">
          {SUPPORTED_LANGUAGES.map((lang) => {
            const isSelected = selected === lang.code;
            return (
              <div
                key={lang.code}
                onClick={() => setSelected(lang.code)}
                className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between gap-2.5 ${
                  isSelected
                    ? "bg-[#103B24]/5 border-[#103B24] shadow-md ring-2 ring-[#103B24]/20"
                    : "bg-white border-[#E8DEC8] hover:border-[#103B24]/40"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xl font-bold text-[#103B24]">
                        {lang.nativeName}
                      </span>
                      <span className="text-xs text-[#103B24]/60 font-medium">
                        ({lang.name})
                      </span>
                    </div>
                    <p className="text-[11px] text-[#103B24]/70 leading-snug line-clamp-2">
                      {lang.greetingSample}
                    </p>
                  </div>

                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${
                      isSelected
                        ? "border-[#103B24] bg-[#103B24] text-white"
                        : "border-[#E8DEC8] bg-white"
                    }`}
                  >
                    {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1 border-t border-[#FAF5ED]">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePreviewAudio(lang.greetingSample, lang.speechCode);
                    }}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#C56317] hover:text-[#9e4609] transition-colors"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Listen Sample</span>
                  </button>
                  <span className="text-[10px] font-mono text-[#103B24]/40 uppercase">
                    {lang.speechCode}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Confirm Action Button */}
        <div className="pt-2">
          <button
            type="button"
            onClick={handleConfirm}
            className="w-full py-3.5 px-5 rounded-2xl bg-[#103B24] hover:bg-[#0c2f1c] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-[#CDE447]" />
            <span>Continue in Selected Language • પસંદગી સાચવો</span>
            <ArrowRight className="w-4 h-4 text-[#CDE447]" />
          </button>
          <p className="text-center text-[10px] text-[#103B24]/50 mt-2">
            You can change this anytime from your dashboard or profile settings.
          </p>
        </div>
      </div>
    </div>
  );
}
