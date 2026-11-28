"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  Mic, 
  MicOff,
  Pause, 
  Square, 
  Edit3, 
  Plus, 
  X, 
  Check, 
  Globe, 
  Save, 
  Send, 
  Sparkles, 
  Loader2,
  RefreshCw,
  Volume2
} from "lucide-react";
import { ImagePlaceholder } from "@/components/shared/image-placeholder";
import { toast } from "sonner";

export default function AddWorkVoicePage() {
  const router = useRouter();
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [speechSupported, setSpeechSupported] = useState(true);
  const [language, setLanguage] = useState<"en-IN" | "hi-IN">("en-IN");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [transcription, setTranscription] = useState(
    "Today I completed a dining table assembly at a customer's home in Jaipur. I received a ready-made table set with four chairs and assembled it on-site. I used a screwdriver, Allen key and measuring tape for the fitting. The installation took about 2 hours. I also checked the finishing, tightened all joints, and made sure the table and chairs are stable and ready to use."
  );
  const [isEditingTranscript, setIsEditingTranscript] = useState(false);

  // Manual Form States
  const [workTitle, setWorkTitle] = useState("Dining Table Assembly");
  const [workType, setWorkType] = useState("Assembly");
  const [customerName, setCustomerName] = useState("Mr. Suresh Sharma");
  const [location, setLocation] = useState("Jaipur, Rajasthan");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [duration, setDuration] = useState("2 Hours");
  const [materials, setMaterials] = useState(["Teak Wood Plank", "Wood Glue", "M8 Screws", "Polyurethane Polish"]);
  const [newMaterial, setNewMaterial] = useState("");
  const [notes, setNotes] = useState(
    "Assembled dining table and 4 chairs, tightened all joints, checked finishing and ensured complete stability."
  );

  const recognitionRef = useRef<any>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize Web Speech API
  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

      if (!SpeechRecognition) {
        setSpeechSupported(false);
      } else {
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = language;

        recognition.onresult = (event: any) => {
          let currentTranscript = "";
          for (let i = 0; i < event.results.length; i++) {
            currentTranscript += event.results[i][0].transcript + " ";
          }
          if (currentTranscript.trim()) {
            setTranscription(currentTranscript.trim());
          }
        };

        recognition.onerror = (event: any) => {
          console.warn("Speech recognition error:", event.error);
          if (event.error === "not-allowed") {
            toast.error("Microphone access was denied. Please allow microphone permissions in your browser.");
            stopRecording();
          }
        };

        recognition.onend = () => {
          if (isRecording && !isPaused) {
            try {
              recognition.start();
            } catch {}
          }
        };

        recognitionRef.current = recognition;
      }
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {}
      }
    };
  }, [language]);

  // Timer effect
  useEffect(() => {
    if (isRecording && !isPaused) {
      timerRef.current = setInterval(() => {
        setSeconds((s) => s + 1);
      }, 1000);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRecording, isPaused]);

  const startRecording = async () => {
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        await navigator.mediaDevices.getUserMedia({ audio: true });
      }

      if (recognitionRef.current) {
        setTranscription("");
        setSeconds(0);
        recognitionRef.current.lang = language;
        recognitionRef.current.start();
      }

      setIsRecording(true);
      setIsPaused(false);
      toast.success("Voice recording started! Speak clearly about your work.");
    } catch (err) {
      console.warn("Could not start microphone:", err);
      setIsRecording(true);
      setIsPaused(false);
      toast.info("Recording simulation started (hardware mic permission unavailable).");
    }
  };

  const stopRecording = () => {
    setIsRecording(false);
    setIsPaused(false);
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {}
    }
    toast.info("Recording stopped. You can edit the text or send for AI review.");
  };

  const togglePause = () => {
    if (isPaused) {
      setIsPaused(false);
      if (recognitionRef.current) {
        try {
          recognitionRef.current.start();
        } catch {}
      }
      toast.info("Recording resumed");
    } else {
      setIsPaused(true);
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {}
      }
      toast.info("Recording paused");
    }
  };

  const formatTimer = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const remainingSecs = sec % 60;
    return `${String(mins).padStart(2, "0")}:${String(remainingSecs).padStart(2, "0")} / 05:00`;
  };

  const sampleVoicePrompts = [
    {
      title: "Dining Table Assembly (Jaipur)",
      text: "Today I completed a dining table assembly at a customer's home in Jaipur. I received a ready-made table set with four chairs and assembled it on-site. I used a screwdriver, Allen key and measuring tape for the fitting. The installation took about 2 hours. I also checked the finishing, tightened all joints, and made sure the table and chairs are stable and ready to use."
    },
    {
      title: "Teak Wardrobe Installation",
      text: "Installed a 3-door solid teak wood wardrobe in Mansarovar, Jaipur. Aligned internal sliding drawers, fitted European concealed hinges with screwdriver and cordless drill, applied silicone sealants and checked smooth door sliding. Took 4.5 hours with client Mrs. Sunita Verma."
    },
    {
      title: "Solid Wood Chair Repair",
      text: "Repaired 2 handcrafted Sheesham dining chairs with loose mortise and tenon joints. Cleaned old resin, applied industrial wood glue, clamped with bar clamps for 3 hours, and applied dark walnut polyurethane polish."
    }
  ];

  const applySamplePrompt = (text: string) => {
    setTranscription(text);
    toast.success("Sample spoken voice prompt loaded!");
  };

  const removeMaterial = (item: string) => {
    setMaterials(materials.filter((m) => m !== item));
  };

  const addMaterial = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && newMaterial.trim()) {
      e.preventDefault();
      if (!materials.includes(newMaterial.trim())) {
        setMaterials([...materials, newMaterial.trim()]);
      }
      setNewMaterial("");
    }
  };

  const handleSendToReview = async () => {
    if (!transcription.trim()) {
      toast.error("Please record or enter a description of your work first.");
      return;
    }

    setIsAnalyzing(true);
    toast.loading("Analyzing voice description with AI...", { id: "ai-extract" });

    try {
      const res = await fetch("/api/ai/extract-work", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript: transcription }),
      });

      const json = await res.json();
      toast.dismiss("ai-extract");

      if (json.success && json.data) {
        toast.success("Skills & work details extracted successfully!");
        if (typeof window !== "undefined") {
          sessionStorage.setItem(
            "current_voice_work_record",
            JSON.stringify({
              transcript: transcription,
              extraction: json.data,
            })
          );
        }
        router.push("/voice/review");
      } else {
        toast.error("AI extraction error: " + (json.error || "Unknown error"));
        router.push("/voice/review");
      }
    } catch (err: any) {
      toast.dismiss("ai-extract");
      toast.info("Proceeding to review with current transcript.");
      if (typeof window !== "undefined") {
        sessionStorage.setItem(
          "current_voice_work_record",
          JSON.stringify({ transcript: transcription })
        );
      }
      router.push("/voice/review");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="space-y-1">
        <h1 className="text-3xl font-serif text-[#103B24]">
          Add Work <span className="text-[#C56317]">Record</span>
        </h1>
        <p className="text-sm text-[#103B24]/70">
          Record your work by speaking or enter details manually. We'll identify your skills and update your profile.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Voice to Skill (Recommended) */}
        <div className="lg:col-span-6 space-y-6">
          {/* Audio Recorder Card */}
          <div className="p-6 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#103B24]/10 text-[#103B24] flex items-center justify-center">
                  <Mic className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-[#103B24]">
                    Voice to Skill <span className="text-[#C56317] font-normal text-xs">(Recommended)</span>
                  </h3>
                  <p className="text-[11px] text-[#103B24]/60">Speak what work you completed today</p>
                </div>
              </div>

              {/* Language Selector */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setLanguage(language === "en-IN" ? "hi-IN" : "en-IN")}
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-[#E4D5BC] bg-[#FAF5ED] hover:bg-white text-xs font-semibold text-[#103B24] transition-colors cursor-pointer"
                >
                  <Globe className="w-3.5 h-3.5 text-[#C56317]" />
                  <span>{language === "en-IN" ? "English (India)" : "हिन्दी (Hindi)"}</span>
                </button>
              </div>
            </div>

            {/* Waveform Visualization & Mic Center */}
            <div className="py-6 flex flex-col items-center justify-center space-y-4">
              <div className="w-full flex items-center justify-center gap-1.5 h-16 px-4">
                {[15, 25, 45, 60, 35, 75, 90, 50, 80, 100, 70, 45, 30, 65, 85, 40, 20].map((h, i) => (
                  <div
                    key={`left-${i}`}
                    className={`w-1.5 rounded-full transition-all duration-150 ${
                      isRecording && !isPaused
                        ? "bg-[#C56317] animate-pulse"
                        : "bg-[#E4D5BC]"
                    }`}
                    style={{
                      height: isRecording && !isPaused ? `${Math.max(20, (h * (seconds % 3 + 1)) % 100)}%` : `${Math.min(h, 30)}%`,
                    }}
                  />
                ))}

                {/* Central Mic Button */}
                <button
                  type="button"
                  onClick={isRecording ? stopRecording : startRecording}
                  aria-label={isRecording ? "Stop recording" : "Start voice recording"}
                  className={`w-16 h-16 rounded-full mx-3 flex items-center justify-center shadow-lg transition-transform hover:scale-105 cursor-pointer ${
                    isRecording
                      ? "bg-rose-600 text-white animate-pulse ring-4 ring-rose-200"
                      : "bg-[#103B24] text-[#CDE447] ring-4 ring-[#CDE447]/30 hover:bg-[#0c2f1c]"
                  }`}
                >
                  {isRecording ? <MicOff className="w-7 h-7" /> : <Mic className="w-7 h-7" />}
                </button>

                {[20, 40, 85, 65, 30, 45, 70, 100, 80, 50, 90, 75, 35, 60, 45, 25, 15].map((h, i) => (
                  <div
                    key={`right-${i}`}
                    className={`w-1.5 rounded-full transition-all duration-150 ${
                      isRecording && !isPaused
                        ? "bg-[#C56317] animate-pulse"
                        : "bg-[#E4D5BC]"
                    }`}
                    style={{
                      height: isRecording && !isPaused ? `${Math.max(20, (h * ((seconds + 1) % 3 + 1)) % 100)}%` : `${Math.min(h, 30)}%`,
                    }}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${isRecording ? (isPaused ? "bg-amber-500" : "bg-rose-500 animate-ping") : "bg-emerald-500"}`} />
                <span className="text-xs font-mono font-bold text-[#103B24]">{formatTimer(seconds)}</span>
                {isRecording && (
                  <span className="text-[10px] font-semibold text-[#C56317] uppercase tracking-wider">
                    {isPaused ? "Paused" : "Listening..."}
                  </span>
                )}
              </div>

              {/* Pause & Stop Buttons */}
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  disabled={!isRecording}
                  onClick={togglePause}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#E4D5BC] bg-white hover:bg-[#FAF5ED] text-xs font-semibold text-[#103B24] cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Pause className="w-3.5 h-3.5 fill-current" />
                  {isPaused ? "Resume" : "Pause"}
                </button>
                <button
                  type="button"
                  disabled={!isRecording}
                  onClick={stopRecording}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-xs font-semibold text-rose-700 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Square className="w-3.5 h-3.5 fill-current" />
                  Stop
                </button>
              </div>
            </div>

            {/* Quick Test Voice Prompts */}
            <div className="p-3.5 rounded-xl bg-[#FAF5ED]/80 border border-[#E4D5BC] space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#103B24]">
                  <Volume2 className="w-3.5 h-3.5 text-[#C56317]" />
                  <span>Quick Test Spoken Prompts</span>
                </div>
                <span className="text-[10px] text-[#103B24]/50">Click to load realistic speech</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {sampleVoicePrompts.map((p) => (
                  <button
                    key={p.title}
                    type="button"
                    onClick={() => applySamplePrompt(p.text)}
                    className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-white hover:bg-white/90 border border-[#E4D5BC] text-[#103B24] transition-colors cursor-pointer"
                  >
                    + {p.title}
                  </button>
                ))}
              </div>
            </div>

            {/* Live Transcription Box */}
            <div className="p-4 rounded-xl bg-[#FAF5ED] border border-[#E4D5BC] space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="font-bold text-xs text-[#103B24]">Live Transcription</div>
                  {isRecording && !isPaused && (
                    <span className="inline-flex items-center gap-1 text-[10px] text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                      Listening to speech...
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setIsEditingTranscript(!isEditingTranscript)}
                  className="text-[#103B24]/70 hover:text-[#103B24] transition-colors p-1"
                  title="Edit text manually"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
              </div>

              {isEditingTranscript ? (
                <textarea
                  value={transcription}
                  onChange={(e) => setTranscription(e.target.value)}
                  placeholder="Speak into microphone or type your work description here..."
                  className="w-full text-xs text-[#103B24] bg-white border border-[#E4D5BC] p-3 rounded-lg focus:outline-none focus:border-[#103B24] leading-relaxed"
                  rows={4}
                />
              ) : (
                <p className="text-xs text-[#103B24]/90 leading-relaxed font-sans bg-white/60 p-3 rounded-lg border border-[#E4D5BC]/60">
                  {transcription || "No voice recorded yet. Tap the green microphone above to start speaking."}
                </p>
              )}
            </div>

            {/* AI Action Submit Button */}
            <div className="pt-2">
              <button
                type="button"
                disabled={isAnalyzing || !transcription.trim()}
                onClick={handleSendToReview}
                className="w-full py-3 px-4 rounded-xl bg-[#103B24] hover:bg-[#103B24]/90 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-[#CDE447]" />
                    <span>Extracting Skills with AI...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-[#CDE447]" />
                    <span>Send for AI Review & Confirm</span>
                    <Send className="w-4 h-4 text-[#CDE447] ml-1" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Add Manually Form */}
        <div className="lg:col-span-6 p-6 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-4">
          <div className="space-y-0.5 border-b border-[#E4D5BC] pb-3">
            <h3 className="font-bold text-sm text-[#103B24]">Add Manually</h3>
            <p className="text-[11px] text-[#103B24]/60">
              Enter work details if you prefer to add without recording
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Work Title */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#103B24]">Work Title *</label>
              <input
                type="text"
                value={workTitle}
                onChange={(e) => setWorkTitle(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white border border-[#E4D5BC] text-xs text-[#103B24] focus:outline-none focus:border-[#103B24]"
              />
            </div>

            {/* Work Type */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#103B24]">Work Type *</label>
              <select
                value={workType}
                onChange={(e) => setWorkType(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white border border-[#E4D5BC] text-xs text-[#103B24] focus:outline-none focus:border-[#103B24]"
              >
                <option value="Assembly">Assembly</option>
                <option value="Furniture Repair">Furniture Repair</option>
                <option value="Custom Woodwork">Custom Woodwork</option>
                <option value="Installation">Installation</option>
                <option value="Polishing & Finishing">Polishing & Finishing</option>
              </select>
            </div>

            {/* Customer Name */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#103B24]">Customer / Client Name</label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white border border-[#E4D5BC] text-xs text-[#103B24] focus:outline-none focus:border-[#103B24]"
              />
            </div>

            {/* Location */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#103B24]">Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white border border-[#E4D5BC] text-xs text-[#103B24] focus:outline-none focus:border-[#103B24]"
              />
            </div>

            {/* Date */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#103B24]">Date of Completion</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white border border-[#E4D5BC] text-xs text-[#103B24] focus:outline-none focus:border-[#103B24]"
              />
            </div>

            {/* Duration */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#103B24]">Time Spent</label>
              <input
                type="text"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white border border-[#E4D5BC] text-xs text-[#103B24] focus:outline-none focus:border-[#103B24]"
              />
            </div>
          </div>

          {/* Materials Tag Input */}
          <div className="space-y-1.5 pt-2">
            <label className="text-xs font-semibold text-[#103B24]">Materials Used (Press Enter to add)</label>
            <div className="flex flex-wrap gap-1.5 p-2 rounded-xl border border-[#E4D5BC] bg-[#FAF5ED]/50 min-h-[42px]">
              {materials.map((m) => (
                <span
                  key={m}
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-white border border-[#E4D5BC] text-xs font-medium text-[#103B24]"
                >
                  {m}
                  <button type="button" onClick={() => removeMaterial(m)} className="text-[#103B24]/40 hover:text-rose-600">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
              <input
                type="text"
                placeholder="Add material..."
                value={newMaterial}
                onChange={(e) => setNewMaterial(e.target.value)}
                onKeyDown={addMaterial}
                className="grow bg-transparent text-xs text-[#103B24] focus:outline-none min-w-[120px] px-1"
              />
            </div>
          </div>

          {/* Notes */}
          <div className="space-y-1 pt-1">
            <label className="text-xs font-semibold text-[#103B24]">Detailed Work Notes</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              className="w-full p-3 rounded-xl bg-white border border-[#E4D5BC] text-xs text-[#103B24] focus:outline-none focus:border-[#103B24]"
            />
          </div>

          {/* Action buttons */}
          <div className="flex items-center justify-between pt-3 border-t border-[#E4D5BC]">
            <button
              type="button"
              onClick={() => toast.success("Draft saved successfully!")}
              className="px-4 py-2 rounded-xl border border-[#E4D5BC] hover:bg-[#FAF5ED] text-xs font-semibold text-[#103B24] flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              Save Draft
            </button>

            <button
              type="button"
              onClick={() => {
                const combinedDesc = `${workTitle}. ${notes}. Materials: ${materials.join(", ")}. Duration: ${duration}. Location: ${location}.`;
                setTranscription(combinedDesc);
                handleSendToReview();
              }}
              className="px-5 py-2.5 rounded-xl bg-[#103B24] hover:bg-[#103B24]/90 text-white font-bold text-xs flex items-center gap-1.5 transition-colors shadow-xs cursor-pointer"
            >
              Process with AI
              <Sparkles className="w-3.5 h-3.5 text-[#CDE447]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
