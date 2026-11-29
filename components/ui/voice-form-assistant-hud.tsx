"use client";

import React from "react";
import { 
  Volume2, 
  Mic, 
  Pause, 
  Play, 
  SkipForward, 
  RotateCcw, 
  X, 
  Sparkles,
  Lock
} from "lucide-react";
import { useLanguage } from "@/lib/i18n/language-context";

interface VoiceFormAssistantHUDProps {
  isActive: boolean;
  isPaused: boolean;
  isSpeaking: boolean;
  isListening: boolean;
  currentStepIndex: number;
  totalSteps: number;
  activeField?: {
    id: string;
    label: string;
    question: string;
    isPassword?: boolean;
  };
  currentTranscript?: string;
  onPause?: () => void;
  pause?: () => void;
  onResume?: () => void;
  resume?: () => void;
  onSkip?: () => void;
  skipStep?: () => void;
  onRepeat?: () => void;
  repeatQuestion?: () => void;
  onStop?: () => void;
  stopAssistant?: () => void;
}

export function VoiceFormAssistantHUD({
  isActive,
  isPaused,
  isSpeaking,
  isListening,
  currentStepIndex,
  totalSteps,
  activeField,
  currentTranscript,
  onPause,
  pause,
  onResume,
  resume,
  onSkip,
  skipStep,
  onRepeat,
  repeatQuestion,
  onStop,
  stopAssistant,
}: VoiceFormAssistantHUDProps) {
  const { currentMeta, t } = useLanguage();

  const handlePause = onPause || pause || (() => {});
  const handleResume = onResume || resume || (() => {});
  const handleSkip = onSkip || skipStep || (() => {});
  const handleRepeat = onRepeat || repeatQuestion || (() => {});
  const handleStop = onStop || stopAssistant || (() => {});

  if (!isActive || !activeField) {
    return null;
  }

  return (
    <aside
      aria-label="Voice Form Assistant HUD"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-xl animate-in slide-in-from-bottom-4 duration-300 pointer-events-auto"
    >
      <div className="p-4 rounded-2xl bg-white/95 backdrop-blur-2xl border-2 border-[#103B24] shadow-[0_12px_40px_0_rgba(16,59,36,0.22)] space-y-3">
        {/* Top Status & Controls Bar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#103B24] text-[#CDE447] flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-[#103B24] uppercase tracking-wider flex items-center gap-1.5">
                <span>{t("voiceAssistantTitle")}</span>
                <span className="px-1.5 py-0.2 rounded bg-[#FAF5ED] border border-[#E8DEC8] text-[9px] text-[#C56317]">
                  {currentMeta.nativeName}
                </span>
              </span>
              <p className="text-[10px] text-[#103B24]/60">
                Step {currentStepIndex + 1} of {totalSteps}: {activeField.label}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Pause / Resume */}
            <button
              type="button"
              onClick={isPaused ? handleResume : handlePause}
              className="p-1.5 rounded-lg border border-[#E8DEC8] hover:bg-[#FAF5ED] text-[#103B24] transition-colors cursor-pointer"
              title={isPaused ? "Resume" : "Pause"}
              aria-label={isPaused ? "Resume voice assistant" : "Pause voice assistant"}
            >
              {isPaused ? <Play className="w-3.5 h-3.5 fill-current" /> : <Pause className="w-3.5 h-3.5" />}
            </button>

            {/* Repeat Question */}
            <button
              type="button"
              onClick={handleRepeat}
              className="p-1.5 rounded-lg border border-[#E8DEC8] hover:bg-[#FAF5ED] text-[#103B24] transition-colors cursor-pointer"
              title="Repeat question"
              aria-label="Repeat current question"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>

            {/* Skip */}
            <button
              type="button"
              onClick={handleSkip}
              className="p-1.5 rounded-lg border border-[#E8DEC8] hover:bg-[#FAF5ED] text-[#103B24] transition-colors cursor-pointer"
              title="Skip question"
              aria-label="Skip to next question"
            >
              <SkipForward className="w-3.5 h-3.5" />
            </button>

            {/* Stop / Close */}
            <button
              type="button"
              onClick={handleStop}
              className="p-1.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 hover:bg-rose-100 transition-colors cursor-pointer ml-1"
              title="Close Voice Assistant"
              aria-label="Close Voice Assistant"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Spoken Question Box */}
        <div className="p-3 rounded-xl bg-[#FAF5ED] border border-[#E8DEC8] space-y-1.5">
          <div className="flex items-center justify-between text-xs font-bold text-[#103B24]">
            <span className="flex items-center gap-1.5">
              {activeField.isPassword ? (
                <Lock className="w-3.5 h-3.5 text-amber-600" />
              ) : isSpeaking ? (
                <Volume2 className="w-3.5 h-3.5 text-[#C56317] animate-pulse" />
              ) : isListening ? (
                <Mic className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
              ) : (
                <Sparkles className="w-3.5 h-3.5 text-[#103B24]/40" />
              )}
              <span>{activeField.label}</span>
            </span>

            <span className="text-[10px] font-semibold text-[#103B24]/60">
              {activeField.isPassword
                ? "Manual typing required"
                : isSpeaking
                ? "Asking aloud..."
                : isListening
                ? "Listening..."
                : isPaused
                ? "Paused"
                : "Waiting"}
            </span>
          </div>

          <p className="text-xs font-serif text-[#103B24] leading-relaxed">
            "{activeField.question}"
          </p>

          {/* Active Soundwave Visualizer */}
          <div className="flex items-center gap-1 h-3 pt-1">
            {[30, 60, 45, 90, 70, 100, 50, 80, 40, 65, 85, 35, 75, 55].map((h, i) => (
              <div
                key={i}
                className={`w-1 rounded-full transition-all duration-150 ${
                  isSpeaking
                    ? "bg-[#C56317] animate-pulse"
                    : isListening
                    ? "bg-emerald-600 animate-pulse"
                    : "bg-[#103B24]/20"
                }`}
                style={{
                  height: isSpeaking || isListening ? `${h}%` : "30%",
                }}
              />
            ))}
          </div>
        </div>

        {/* Live speech feedback if listening */}
        {isListening && currentTranscript && (
          <div className="px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 font-medium animate-in fade-in">
            <span>Heard: </span>
            <strong className="text-emerald-950">"{currentTranscript}"</strong>
          </div>
        )}

        {/* Password notice when on password field */}
        {activeField.isPassword && (
          <div className="px-3 py-1.5 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 font-semibold flex items-center justify-between">
            <span>Type your password on the keyboard, then click Next or Skip.</span>
            <button
              type="button"
              onClick={handleSkip}
              className="text-[11px] font-bold text-[#103B24] underline hover:text-black cursor-pointer"
            >
              Next Field →
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}
