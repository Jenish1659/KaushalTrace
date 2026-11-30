"use client";

import React, { useState, useRef, useEffect } from "react";
import { Mic, MicOff, Loader2 } from "lucide-react";
import { useLanguage } from "@/lib/i18n/language-context";
import { toast } from "sonner";
import { configureDictation } from "@/lib/voice-recognition";

interface VoiceInputButtonProps {
  onTranscript: (text: string) => void;
  className?: string;
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  title?: string;
  ariaLabel?: string;
  promptQuestion?: string;
  targetField?: string;
}

export function VoiceInputButton({
  onTranscript,
  className = "",
  size = "md",
  disabled = false,
  title = "Click to speak / બોલીને લખાવો",
  ariaLabel,
  promptQuestion,
  targetField,
}: VoiceInputButtonProps) {
  const { speechLang, currentMeta } = useLanguage();
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);
  const stopRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      stopRef.current?.();
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {}
      }
    };
  }, []);

  const toggleListening = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (disabled) return;

    if (isListening) {
      stopRef.current?.();
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {}
      }
      setIsListening(false);
      return;
    }

    if (typeof window === "undefined") return;

    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      toast.error("Speech recognition is not supported in this browser. Please use Chrome, Edge, or Safari.");
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = speechLang;

      recognition.onstart = () => {
        setIsListening(true);
        toast.info(`Listening in ${currentMeta.nativeName}... Speak now`, {
          duration: 3000,
        });
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results?.[0]?.[0]?.transcript;
        if (transcript && transcript.trim()) {
          onTranscript(transcript.trim());
          toast.success("Voice transcribed successfully!", { duration: 2000 });
        }
      };

      recognition.onerror = (event: any) => {
        console.warn("Speech recognition error:", event.error);
        if (event.error === "not-allowed" || event.error === "service-not-allowed") {
          toast.error("Microphone access denied. Please allow microphone permissions in your browser.");
        } else if (event.error !== "no-speech") {
          toast.error(`Speech recognition: ${event.error}`);
        }
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      stopRef.current = configureDictation(recognition, onTranscript, () => setIsListening(false));
      const handleError = recognition.onerror;
      recognition.onerror = (event: any) => {
        stopRef.current?.();
        handleError(event);
      };
      recognitionRef.current = recognition;
      recognition.start();
    } catch (err: any) {
      console.warn("Failed to initialize speech recognition:", err);
      setIsListening(false);
    }
  };

  const sizeClasses =
    size === "sm"
      ? "w-6 h-6 p-1 text-xs"
      : size === "lg"
      ? "w-9 h-9 p-2 text-sm"
      : "w-7 h-7 p-1.5 text-xs";

  return (
    <button
      type="button"
      onClick={toggleListening}
      disabled={disabled}
      title={isListening ? "Stop listening" : title}
      aria-label={isListening ? "Stop listening" : title}
      className={`relative inline-flex items-center justify-center rounded-lg transition-all cursor-pointer ${sizeClasses} ${
        isListening
          ? "bg-rose-500 text-white animate-pulse shadow-md ring-2 ring-rose-300"
          : "bg-[#FAF5ED] hover:bg-[#103B24] text-[#103B24]/70 hover:text-white border border-[#E8DEC8]"
      } ${disabled ? "opacity-40 cursor-not-allowed" : ""} ${className}`}
    >
      {isListening ? (
        <MicOff className="w-full h-full fill-current" />
      ) : (
        <Mic className="w-full h-full" />
      )}

      {isListening && (
        <span className="absolute -top-1 -right-1 flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-600" />
        </span>
      )}
    </button>
  );
}
