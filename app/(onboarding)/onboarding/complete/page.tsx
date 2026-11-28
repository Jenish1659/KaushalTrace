"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, ArrowRight, ShieldCheck, Sparkles, QrCode } from "lucide-react";
import { ImagePlaceholder } from "@/components/shared/image-placeholder";

export default function OnboardingCompletePage() {
  const router = useRouter();
  const [artisanName, setArtisanName] = useState("Artisan Craftsman");
  const [artisanId, setArtisanId] = useState("KT-ART-0000001");
  const [occupation, setOccupation] = useState("Carpenter");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("kt_user_session");
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (parsed.fullName) setArtisanName(parsed.fullName);
          if (parsed.artisanId) setArtisanId(parsed.artisanId);
          if (parsed.occupation) setOccupation(parsed.occupation);
        } catch {}
      }
    }
  }, []);

  return (
    <div className="space-y-8 text-center sm:text-left">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold">
          <CheckCircle2 className="w-4 h-4 text-emerald-700" />
          Profile Ready!
        </div>
        <h1 className="text-3xl font-serif text-[#103B24]">
          Welcome to KaushalTrace, {artisanName}!
        </h1>
        <p className="text-sm text-[#103B24]/75">
          Your artisan skill account ({artisanId}) is now initialized. You can now record daily projects, build your SkillTrace network, and share your verified portfolio.
        </p>
      </div>

      {/* Summary Profile Preview Card */}
      <div className="p-6 rounded-2xl bg-[#FAF5ED] border border-[#E4D5BC] space-y-4">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
          <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0 border-2 border-white shadow-xs bg-[#103B24] text-white flex items-center justify-center font-bold text-lg">
            {artisanName.slice(0, 2).toUpperCase()}
          </div>
          <div className="space-y-1 text-center sm:text-left grow">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 justify-between">
              <h3 className="font-bold text-base text-[#103B24]">{artisanName}</h3>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#103B24] text-[#CDE447] text-xs font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" /> Artisan Account: {artisanId}
              </span>
            </div>
            <p className="text-xs text-[#103B24]/70">
              {occupation} • Registered on KaushalTrace Platform
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-[#E4D5BC]">
          <div className="p-3 rounded-xl bg-white border border-[#E4D5BC] text-center">
            <div className="text-xs text-[#103B24]/60">Documented Projects</div>
            <div className="text-lg font-bold text-[#103B24]">5 Ready</div>
          </div>
          <div className="p-3 rounded-xl bg-white border border-[#E4D5BC] text-center">
            <div className="text-xs text-[#103B24]/60">Connected Skills</div>
            <div className="text-lg font-bold text-[#C56317]">6 Verified</div>
          </div>
          <div className="p-3 rounded-xl bg-white border border-[#E4D5BC] text-center">
            <div className="text-xs text-[#103B24]/60">Shareable QR</div>
            <div className="text-lg font-bold text-emerald-700">Active</div>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
        <p className="text-xs text-[#103B24]/60">
          Everything is saved in your secure profile.
        </p>
        <button
          onClick={() => router.push("/dashboard")}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl bg-[#103B24] hover:bg-[#103B24]/90 text-white font-medium text-sm transition-all shadow-md cursor-pointer"
        >
          Enter Carpenter Dashboard
          <ArrowRight className="w-4 h-4 text-[#CDE447]" />
        </button>
      </div>
    </div>
  );
}
