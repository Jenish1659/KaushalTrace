"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Hammer, Check, ArrowRight, ArrowLeft, Lock } from "lucide-react";
import { toast } from "sonner";

export default function OnboardingOccupationPage() {
  const router = useRouter();
  const [selectedTrade, setSelectedTrade] = useState("carpenter");

  const trades = [
    {
      id: "carpenter",
      title: "Carpenter / Woodworking Artisan",
      native: "बढ़ई / સુથાર",
      desc: "Furniture making, wooden joint carving, modular installation, door fitting, and restoration.",
      skills: ["Joinery", "Hand Planing", "Table Assembly", "Teak Finishing"],
      active: true,
    },
    {
      id: "plumber",
      title: "Plumber & Sanitary Specialist",
      native: "प्लंबर / પ્લમ્બર",
      desc: "Pipe routing, drainage systems, pressure testing, and sanitary fixtures.",
      skills: ["PPR Welding", "Fixture Mount", "Drainage"],
      active: false,
    },
    {
      id: "electrician",
      title: "Electrician & Wireman",
      native: "इलेक्ट्रीशियन / ઇલેક્ટ્રિશિયન",
      desc: "Circuit design, conduit laying, distribution boxes, and safety grounding.",
      skills: ["Conduit Wiring", "MCB Setup", "Earthing"],
      active: false,
    },
  ];

  const handleNext = () => {
    toast.success("Trade confirmed: Carpenter");
    router.push("/onboarding/introduction");
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2 text-center sm:text-left">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#103B24]/10 text-[#103B24] text-xs font-semibold">
          <Hammer className="w-3.5 h-3.5 text-[#C56317]" />
          Step 2: Choose Your Skilled Trade
        </div>
        <h1 className="text-2xl sm:text-3xl font-serif text-[#103B24]">
          What is your primary craft?
        </h1>
        <p className="text-xs sm:text-sm text-[#103B24]/70">
          KaushalTrace is fully specialized for Carpenters in Phase 1 with automated tool & joint recognition.
        </p>
      </div>

      <div className="space-y-3.5">
        {trades.map((trade) => {
          const isSelected = selectedTrade === trade.id;
          return (
            <div
              key={trade.id}
              onClick={() => {
                if (trade.active) {
                  setSelectedTrade(trade.id);
                } else {
                  toast.info(`${trade.title} is coming in Phase 2!`);
                }
              }}
              className={`p-5 rounded-2xl border-2 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                trade.active
                  ? isSelected
                    ? "bg-[#103B24]/5 border-[#103B24] shadow-sm cursor-pointer"
                    : "bg-white border-[#E4D5BC] hover:border-[#103B24]/40 cursor-pointer"
                  : "bg-gray-50/70 border-gray-200 opacity-60 cursor-not-allowed"
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="text-base font-bold text-[#103B24]">
                    {trade.title}
                  </span>
                  <span className="text-xs text-[#C56317] font-medium">
                    ({trade.native})
                  </span>
                  {!trade.active && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-gray-200 text-gray-700 text-[10px] font-semibold">
                      <Lock className="w-2.5 h-2.5" /> Coming Soon
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#103B24]/75 max-w-xl">{trade.desc}</p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {trade.skills.map((sk) => (
                    <span
                      key={sk}
                      className="px-2 py-0.5 rounded-md bg-[#FAF5ED] text-[#103B24] text-[10px] font-medium border border-[#E4D5BC]"
                    >
                      {sk}
                    </span>
                  ))}
                </div>
              </div>

              {trade.active && (
                <div
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 self-end sm:self-center ${
                    isSelected
                      ? "border-[#103B24] bg-[#103B24]"
                      : "border-[#E4D5BC] bg-white"
                  }`}
                >
                  {isSelected && <Check className="w-3.5 h-3.5 text-[#CDE447] stroke-3" />}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="pt-4 flex items-center justify-between">
        <button
          onClick={() => router.push("/onboarding/language")}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#103B24]/70 hover:text-[#103B24] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
        <button
          onClick={handleNext}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#103B24] hover:bg-[#103B24]/90 text-white font-medium text-xs sm:text-sm transition-all shadow-md cursor-pointer"
        >
          Next: Voice Test
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
