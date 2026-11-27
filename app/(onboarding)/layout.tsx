"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/branding/logo";
import { Check } from "lucide-react";

export default function OnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const steps = [
    { id: "language", label: "Language", path: "/onboarding/language", num: 1 },
    { id: "occupation", label: "Trade", path: "/onboarding/occupation", num: 2 },
    { id: "introduction", label: "Voice Setup", path: "/onboarding/introduction", num: 3 },
    { id: "complete", label: "Ready", path: "/onboarding/complete", num: 4 },
  ];

  const currentStepIndex = steps.findIndex((s) => pathname.includes(s.id));

  return (
    <div className="min-h-screen bg-[#F8F1E7] flex flex-col justify-between">
      {/* Top Header */}
      <header className="p-6 md:px-12 flex items-center justify-between border-b border-[#E4D5BC]/60 bg-white/40 backdrop-blur-xs">
        <Link href="/">
          <Logo />
        </Link>
        <span className="text-xs font-medium text-[#103B24]/70">
          Worker Onboarding Setup
        </span>
      </header>

      {/* Main Form Center */}
      <main className="grow flex flex-col items-center justify-center p-4 md:p-8 max-w-3xl mx-auto w-full">
        {/* Progress Stepper */}
        <div className="w-full mb-8">
          <div className="flex items-center justify-between relative">
            <div className="absolute top-1/2 -translate-y-1/2 left-4 right-4 h-0.5 bg-[#E4D5BC] -z-1" />
            <div
              className="absolute top-1/2 -translate-y-1/2 left-4 h-0.5 bg-[#103B24] -z-1 transition-all duration-300"
              style={{
                width: `${Math.max(0, (currentStepIndex / (steps.length - 1)) * 95)}%`,
              }}
            />

            {steps.map((st, idx) => {
              const isPast = idx < currentStepIndex;
              const isCurrent = idx === currentStepIndex;
              return (
                <div key={st.id} className="flex flex-col items-center gap-1.5">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all shadow-xs ${
                      isPast
                        ? "bg-[#103B24] text-white"
                        : isCurrent
                        ? "bg-[#CDE447] text-[#103B24] ring-4 ring-[#103B24]/20 scale-105"
                        : "bg-white border border-[#E4D5BC] text-[#103B24]/40"
                    }`}
                  >
                    {isPast ? <Check className="w-4 h-4 stroke-3" /> : st.num}
                  </div>
                  <span
                    className={`text-[11px] font-medium hidden sm:inline ${
                      isCurrent
                        ? "text-[#103B24] font-bold"
                        : isPast
                        ? "text-[#103B24]/80"
                        : "text-[#103B24]/40"
                    }`}
                  >
                    {st.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Card Content */}
        <div className="w-full rounded-3xl bg-white border border-[#E4D5BC] shadow-lg p-6 sm:p-10">
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="p-4 text-center text-xs text-[#103B24]/50">
        KaushalTrace Onboarding • Step {Math.max(1, currentStepIndex + 1)} of 4
      </footer>
    </div>
  );
}
