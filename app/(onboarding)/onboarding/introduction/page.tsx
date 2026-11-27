"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Mic, Square, Sparkles, CheckCircle2, ArrowRight, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

export default function OnboardingIntroductionPage() {
  const router = useRouter();
  const [recording, setRecording] = useState(false);
  const [transcribedText, setTranscribedText] = useState("");
  const [processing, setProcessing] = useState(false);

  const toggleRecording = () => {
    if (!recording) {
      setRecording(true);
      setTranscribedText("");
      toast.info("Listening... Speak about your recent woodwork!");
      
      // Simulate real-time stream speech
      setTimeout(() => {
        setTranscribedText("I have 8 years experience in carpentry. I make custom teak dining tables, door frames, and dovetail joints using chisels and hand planers.");
      }, 2000);
    } else {
      setRecording(false);
      setProcessing(true);
      setTimeout(() => {
        setProcessing(false);
        toast.success("Voice sample transcribed and verified!");
      }, 1000);
    }
  };

  const handleNext = () => {
    router.push("/onboarding/complete");
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2 text-center sm:text-left">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#103B24]/10 text-[#103B24] text-xs font-semibold">
          <Mic className="w-3.5 h-3.5 text-[#C56317]" />
          Step 3: Try Your Voice Input
        </div>
        <h1 className="text-2xl sm:text-3xl font-serif text-[#103B24]">
          Tell us briefly about your craft
        </h1>
        <p className="text-xs sm:text-sm text-[#103B24]/70">
          Press the microphone button and say 1-2 sentences about what furniture or wood projects you build.
        </p>
      </div>

      {/* Voice Recording Interactive Sandbox */}
      <div className="p-8 rounded-2xl bg-[#FAF5ED] border border-[#E4D5BC] flex flex-col items-center justify-center text-center space-y-6">
        <div className="relative">
          {recording && (
            <div className="absolute -inset-3 rounded-full bg-[#C56317]/20 animate-ping" />
          )}
          <button
            type="button"
            onClick={toggleRecording}
            className={`w-20 h-20 rounded-full flex items-center justify-center transition-all shadow-xl cursor-pointer ${
              recording
                ? "bg-rose-600 text-white scale-110"
                : "bg-[#103B24] hover:bg-[#103B24]/90 text-[#CDE447]"
            }`}
          >
            {recording ? <Square className="w-8 h-8 fill-current" /> : <Mic className="w-9 h-9" />}
          </button>
        </div>

        <div className="space-y-1">
          <p className="text-sm font-semibold text-[#103B24]">
            {recording ? "Recording... (tap to finish)" : "Tap microphone to speak"}
          </p>
          <p className="text-xs text-[#103B24]/60">
            e.g., "I made a 6-seater solid wood table with mortise and tenon joints."
          </p>
        </div>

        {/* Live Audio Waveform Simulation */}
        {recording && (
          <div className="flex items-center gap-1.5 h-8">
            {[40, 70, 30, 90, 60, 100, 45, 80, 55, 95, 30, 75].map((height, i) => (
              <div
                key={i}
                className="w-1.5 bg-[#C56317] rounded-full animate-pulse"
                style={{ height: `${height}%`, animationDelay: `${i * 80}ms` }}
              />
            ))}
          </div>
        )}

        {/* Transcription output */}
        {transcribedText && (
          <div className="w-full text-left p-4 rounded-xl bg-white border border-[#E4D5BC] space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Recognized Speech ({processing ? "Processing AI entities..." : "AI Analyzed"}):
            </div>
            <p className="text-xs text-[#103B24]/85 italic">
              "{transcribedText}"
            </p>
            <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#E4D5BC]/60">
              <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-semibold">
                ✓ Trade: Furniture Making
              </span>
              <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-semibold">
                ✓ Material: Teak Wood
              </span>
              <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[10px] font-semibold">
                ✓ Skill: Dovetail Joints
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="pt-4 flex items-center justify-between">
        <button
          onClick={() => router.push("/onboarding/occupation")}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#103B24]/70 hover:text-[#103B24] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
        <button
          onClick={handleNext}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#103B24] hover:bg-[#103B24]/90 text-white font-medium text-xs sm:text-sm transition-all shadow-md cursor-pointer"
        >
          Complete Setup
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
