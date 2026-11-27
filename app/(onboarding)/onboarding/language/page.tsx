"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Languages, Volume2, ArrowRight } from "lucide-react";
import { toast } from "sonner";

export default function OnboardingLanguagePage() {
  const router = useRouter();
  const [selectedLanguage, setSelectedLanguage] = useState("hi");

  const languages = [
    {
      code: "en",
      name: "English",
      native: "English",
      desc: "For general English documentation and global clients",
      sample: "Hello, I make wooden cabinets and furniture.",
    },
    {
      code: "hi",
      name: "Hindi",
      native: "हिन्दी",
      desc: "बोली जाने वाली हिंदी में अपने काम का विवरण दें",
      sample: "नमस्ते, मैंने सागौन की लकड़ी की एक डाइनिंग टेबल बनाई।",
    },
    {
      code: "gu",
      name: "Gujarati",
      native: "ગુજરાતી",
      desc: "ગુજરાતી બોલીમાં તમારા સુથારી કામની વિગતો આપો",
      sample: "નમસ્તે, મેં સાગના લાકડાનું ટેબલ અને કબાટ બનાવ્યું.",
    },
  ];

  const handleNext = () => {
    toast.success("Language preference saved");
    router.push("/onboarding/occupation");
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2 text-center sm:text-left">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#103B24]/10 text-[#103B24] text-xs font-semibold">
          <Languages className="w-3.5 h-3.5 text-[#C56317]" />
          Step 1: Choose Your Primary Language
        </div>
        <h1 className="text-2xl sm:text-3xl font-serif text-[#103B24]">
          In which language do you prefer to speak?
        </h1>
        <p className="text-xs sm:text-sm text-[#103B24]/70">
          You can always switch languages anytime or speak naturally in your chosen dialect.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3.5">
        {languages.map((lang) => {
          const isSelected = selectedLanguage === lang.code;
          return (
            <div
              key={lang.code}
              onClick={() => setSelectedLanguage(lang.code)}
              className={`p-4 sm:p-5 rounded-2xl border-2 cursor-pointer transition-all flex items-start justify-between gap-4 ${
                isSelected
                  ? "bg-[#103B24]/5 border-[#103B24] shadow-sm"
                  : "bg-white border-[#E4D5BC] hover:border-[#103B24]/40"
              }`}
            >
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <span className="text-lg font-bold text-[#103B24]">
                    {lang.name}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FAF5ED] text-[#C56317] text-xs font-semibold">
                    {lang.native}
                  </span>
                </div>
                <p className="text-xs text-[#103B24]/70">{lang.desc}</p>
                <div className="text-[11px] italic text-[#103B24]/50 pt-1 flex items-center gap-1.5">
                  <Volume2 className="w-3 h-3 text-[#103B24]/40" />
                  "{lang.sample}"
                </div>
              </div>

              <div
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 mt-1 transition-all ${
                  isSelected
                    ? "border-[#103B24] bg-[#103B24]"
                    : "border-[#E4D5BC] bg-white"
                }`}
              >
                {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-[#CDE447]" />}
              </div>
            </div>
          );
        })}
      </div>

      <div className="pt-4 flex items-center justify-between">
        <span className="text-xs text-[#103B24]/60">
          Default voice recognition will use this selection.
        </span>
        <button
          onClick={handleNext}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#103B24] hover:bg-[#103B24]/90 text-white font-medium text-xs sm:text-sm transition-all shadow-md cursor-pointer"
        >
          Next: Select Trade
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
