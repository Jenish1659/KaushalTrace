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
  AlertTriangle,
  Info,
  ShieldAlert
} from "lucide-react";
import { toast } from "sonner";
import { useLanguage } from "@/lib/i18n/language-context";
import { useVoiceFormAssistant, FormFieldStep } from "@/lib/hooks/use-voice-form-assistant";
import dynamic from "next/dynamic";
import { configureDictation } from "@/lib/voice-recognition";
import { VoiceInputButton } from "@/components/ui/voice-input-button";

const VoiceFormAssistantHUD = dynamic(() =>
  import("@/components/ui/voice-form-assistant-hud").then((module) => module.VoiceFormAssistantHUD)
);

export default function AddWorkVoicePage() {
  const router = useRouter();
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [speechSupported, setSpeechSupported] = useState(true);
  const { t, questions, speechLang, currentMeta, translateText, language } = useLanguage();
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const RECORDING_DIALECTS = [
    { code: "gu-IN", label: "ગુજરાતી", flag: "🇮🇳" },
    { code: "hi-IN", label: "हिन्दी", flag: "🇮🇳" },
    { code: "en-IN", label: "English", flag: "🇬🇧" },
    { code: "mr-IN", label: "मराठी", flag: "🇮🇳" },
    { code: "bn-IN", label: "বাংলা", flag: "🇮🇳" },
  ];

  const [recordingLang, setRecordingLang] = useState<string>(speechLang || "gu-IN");

  useEffect(() => {
    if (speechLang) {
      setRecordingLang(speechLang);
    }
  }, [speechLang]);
  
  // Clean Slate: Zero initial mock/dummy data
  const [transcription, setTranscription] = useState("");
  const [translatedPreview, setTranslatedPreview] = useState("");
  const [isEditingTranscript, setIsEditingTranscript] = useState(false);
  const [micPermissionDenied, setMicPermissionDenied] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  // Manual Form States (Clean initial states)
  const [workTitle, setWorkTitle] = useState("");
  const [workType, setWorkType] = useState("Assembly");
  const [customerName, setCustomerName] = useState("");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [duration, setDuration] = useState("");
  const [earnings, setEarnings] = useState("");
  const [materials, setMaterials] = useState<string[]>([]);
  const [newMaterial, setNewMaterial] = useState("");
  const [notes, setNotes] = useState("");

  const manualAssistant = useVoiceFormAssistant();

  const manualWorkVoiceSteps: FormFieldStep[] = [
    {
      id: "manual-work-title",
      label: t("lblWorkTitle"),
      question: questions.workTitle,
      value: workTitle,
      onValueRecorded: (val) => setWorkTitle(val),
    },
    {
      id: "manual-customer-name",
      label: t("lblCustomerName"),
      question: questions.customerName,
      value: customerName,
      onValueRecorded: (val) => setCustomerName(val),
    },
    {
      id: "manual-earnings",
      label: translateText("Work Charges / Income (₹)"),
      question: "તમે આ કામ માટે કેટલા રૂપિયા લીધા? What charges or income did you receive for this work?",
      value: earnings,
      onValueRecorded: (val) => {
        const num = val.replace(/[^0-9]/g, "");
        setEarnings(num || val);
      },
    },
    {
      id: "manual-location",
      label: t("lblLocation"),
      question: questions.location,
      value: location,
      onValueRecorded: (val) => setLocation(val),
    },
    {
      id: "manual-duration",
      label: t("lblDuration"),
      question: questions.duration,
      value: duration,
      onValueRecorded: (val) => setDuration(val),
    },
    {
      id: "manual-material-input",
      label: t("lblMaterials"),
      question: questions.materials,
      value: newMaterial,
      onValueRecorded: (val) => {
        if (!materials.includes(val)) {
          setMaterials((prev) => [...prev, val]);
        }
      },
    },
    {
      id: "manual-notes",
      label: t("lblWorkNotes"),
      question: questions.notes,
      value: notes,
      onValueRecorded: (val) => setNotes((prev) => (prev ? `${prev} ${val}` : val)),
    },
  ];

  const recognitionRef = useRef<any>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const stopDictationRef = useRef<((notify?: boolean) => void) | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize Web Speech API for real-time live transcription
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
        recognition.lang = speechLang;

        recognition.onresult = (event: any) => {
          let currentTranscript = "";
          for (let i = 0; i < event.results.length; i++) {
            currentTranscript += event.results[i][0].transcript + " ";
          }
          if (currentTranscript.trim()) {
            setTranscription(currentTranscript.trim());
            setValidationError(null);
          }
        };

        recognition.onerror = (event: any) => {
          console.warn("Speech recognition error:", event.error);
          if (event.error === "not-allowed" || event.error === "service-not-allowed") {
            setMicPermissionDenied(true);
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
      stopDictationRef.current?.(false);
      if (timerRef.current) clearInterval(timerRef.current);
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {}
      }
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach(t => t.stop());
      }
    };
  }, [speechLang]);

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

  // True Microphone Audio Recording with MediaRecorder
  const startRecording = async () => {
    setValidationError(null);
    setMicPermissionDenied(false);

    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error("Microphone API is not supported in this browser environment.");
      }

      // Request authentic user microphone permission
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;

      // Setup raw audio capture with MediaRecorder
      audioChunksRef.current = [];
      const mimeType = MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
        ? "audio/webm;codecs=opus"
        : MediaRecorder.isTypeSupported("audio/webm")
        ? "audio/webm"
        : "audio/mp4";

      const mediaRecorder = new MediaRecorder(stream, { mimeType });
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: mimeType });
        // Persist real audio blob data url in sessionStorage for the review player
        const reader = new FileReader();
        reader.readAsDataURL(audioBlob);
        reader.onloadend = () => {
          const base64Audio = reader.result as string;
          if (typeof window !== "undefined") {
            sessionStorage.setItem("current_work_audio_data", base64Audio);
            sessionStorage.setItem("current_work_audio_duration", String(seconds));
          }
        };
      };

      mediaRecorder.start(250); // Record chunks every 250ms

      // Start live Speech Recognition if supported
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

      if (SpeechRecognition) {
        if (recognitionRef.current) {
          try {
            recognitionRef.current.abort();
          } catch {}
        }
        const rec = new SpeechRecognition();
        rec.continuous = true;
        rec.interimResults = true;
        rec.lang = recordingLang;

        rec.onresult = (event: any) => {
          let currentTranscript = "";
          for (let i = 0; i < event.results.length; i++) {
            currentTranscript += event.results[i][0].transcript + " ";
          }
          if (currentTranscript.trim()) {
            setTranscription(currentTranscript.trim());
            setValidationError(null);
          }
        };

        rec.onerror = (event: any) => {
          console.warn("Speech recognition error:", event.error);
          if (event.error === "not-allowed" || event.error === "service-not-allowed") {
            setMicPermissionDenied(true);
            toast.error("Microphone access was denied. Please allow microphone permissions in your browser.");
            stopRecording();
          }
        };

        rec.onend = () => {
          if (isRecording && !isPaused) {
            try {
              rec.start();
            } catch {}
          }
        };

        recognitionRef.current = rec;
        stopDictationRef.current = configureDictation(rec, (text) => {
          setTranscription(text);
          setValidationError(null);
        }, () => stopRecording());
        setTranscription("");
        setTranslatedPreview("");
        setSeconds(0);
        try {
          rec.start();
        } catch {}
      }

      setIsRecording(true);
      setIsPaused(false);
      toast.success("Recording started! Describe your carpentry work clearly.");
    } catch (err: any) {
      console.warn("Microphone access failed or denied:", err);
      // Strictly HALT on permission denial - DO NOT SIMULATE!
      setIsRecording(false);
      setIsPaused(false);
      setMicPermissionDenied(true);
      toast.error("Microphone permission was denied or unavailable. Please enable microphone permissions in your browser or enter details manually below.");
    }
  };

  const stopRecording = () => {
    stopDictationRef.current?.();
    setIsRecording(false);
    setIsPaused(false);

    // Stop MediaRecorder and finalize raw audio
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      try {
        mediaRecorderRef.current.stop();
      } catch {}
    }

    // Stop media tracks
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }

    // Stop speech recognition
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {}
    }

    toast.info("Recording complete. Please review the transcription or edit if needed.");
  };

  const togglePause = () => {
    if (isPaused) {
      setIsPaused(false);
      if (mediaRecorderRef.current && mediaRecorderRef.current.state === "paused") {
        mediaRecorderRef.current.resume();
      }
      if (recognitionRef.current) {
        try {
          stopDictationRef.current = configureDictation(recognitionRef.current, setTranscription, () => stopRecording(), transcription);
          recognitionRef.current.start();
        } catch {}
      }
      toast.info("Recording resumed");
    } else {
      stopDictationRef.current?.(false);
      setIsPaused(true);
      if (mediaRecorderRef.current && mediaRecorderRef.current.state === "recording") {
        mediaRecorderRef.current.pause();
      }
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
    return `${String(mins).padStart(2, "0")}:${String(remainingSecs).padStart(2, "0")}`;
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

  // AI Validation & Extraction submission
  const handleSendToReview = async (textToValidate?: string, customLocation?: string) => {
    const descriptionText = (textToValidate || transcription).trim();
    const locText = (customLocation !== undefined ? customLocation : location).trim();

    if (!descriptionText) {
      toast.error("Please record voice or enter a description of your carpentry work first.");
      return;
    }

    setIsAnalyzing(true);
    setValidationError(null);
    toast.loading("AI is validating carpentry craft & location...", { id: "ai-extract" });

    try {
      const res = await fetch("/api/ai/extract-work", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          transcript: descriptionText,
          location: locText,
          targetLanguage: language,
          spokenLanguage: recordingLang
        }),
      });

      const json = await res.json();
      toast.dismiss("ai-extract");

      // Check if validation failed (HTTP 422: Unrelated to carpentry OR Outside India)
      if (!json.success || res.status === 422) {
        const errorMsg = json.error || "Validation failed: Please ensure the work is related to carpentry and located in India.";
        setValidationError(errorMsg);
        toast.error("Submission Blocked: " + errorMsg, { duration: 6000 });
        return; // STRICTLY BLOCK - DO NOT REDIRECT
      }

      if (json.data) {
        if (json.data.translatedTranscript) {
          setTranslatedPreview(json.data.translatedTranscript);
        }
        toast.success("Carpentry work verified! Proceeding to review...");
        if (typeof window !== "undefined") {
          const resolvedEarnings = earnings ? Number(earnings) : (json.data.earnings || 0);
          sessionStorage.setItem(
            "current_voice_work_record",
            JSON.stringify({
              transcript: descriptionText,
              translatedTranscript: json.data.translatedTranscript || descriptionText,
              location: locText || json.data.location,
              extraction: {
                ...json.data,
                earnings: resolvedEarnings,
              },
              userEarnings: resolvedEarnings,
            })
          );
        }
        router.push("/voice/review");
      }
    } catch (err: any) {
      toast.dismiss("ai-extract");
      toast.error("Failed to connect to AI validation service. Please try again.");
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
          Record your authentic carpentry work by speaking into your microphone or enter details manually.
        </p>
      </div>

      {/* Mic Permission Denied Alert Banner */}
      {micPermissionDenied && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 flex items-start gap-3 shadow-xs">
          <ShieldAlert className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-rose-900">Microphone Permission Denied</h4>
            <p className="text-xs text-rose-800 leading-relaxed">
              Your browser blocked microphone access. To record your voice:
              click the <strong>Camera/Microphone lock icon</strong> in your browser address bar, set Microphone to <strong>"Allow"</strong>, and reload. Alternatively, you can use the <strong>Add Manually</strong> form on the right.
            </p>
          </div>
        </div>
      )}

      {/* AI Validation Error Alert Banner */}
      {validationError && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 flex items-start gap-3 shadow-xs">
          <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-amber-900">Submission Blocked by AI Gatekeeper</h4>
            <p className="text-xs text-amber-800 leading-relaxed">
              {validationError}
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Voice to Skill */}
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
                  <p className="text-[11px] text-[#103B24]/60">Speak clearly about the carpentry work you completed</p>
                </div>
              </div>

              {/* Language Indicator */}
              <div className="flex items-center gap-1.5">
                <div
                  className="flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#E4D5BC] bg-[#FAF5ED] text-xs font-semibold text-[#103B24]"
                >
                  <Globe className="w-3.5 h-3.5 text-[#C56317]" />
                  <span>{currentMeta.nativeName} ({currentMeta.name})</span>
                </div>
              </div>
            </div>

            {/* On-Card Voice Input Dialect Switcher */}
            <div className="p-3 rounded-xl bg-[#FAF5ED]/80 border border-[#E4D5BC] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#103B24] flex items-center gap-1.5">
                  <Mic className="w-3.5 h-3.5 text-[#C56317]" />
                  <span>{translateText("Voice Input Language")}</span>
                </span>
                <span className="text-[10px] text-[#103B24]/70 font-semibold">
                  NLP translates into {currentMeta.nativeName}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {RECORDING_DIALECTS.map((d) => (
                  <button
                    key={d.code}
                    type="button"
                    disabled={isRecording}
                    onClick={() => {
                      setRecordingLang(d.code);
                      toast.info(`Voice dialect set to ${d.label} (${d.code})`);
                    }}
                    className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      recordingLang === d.code
                        ? "bg-[#103B24] text-white shadow-xs scale-105 ring-2 ring-[#CDE447]/50"
                        : "bg-white border border-[#E4D5BC] text-[#103B24] hover:bg-[#FAF7F2]"
                    } ${isRecording ? "opacity-60 cursor-not-allowed" : ""}`}
                  >
                    <span className="mr-1">{d.flag}</span>
                    {d.label}
                  </button>
                ))}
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
                    {isPaused ? "Paused" : "Recording Audio..."}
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

            {/* Live Transcription Box */}
            <div className="p-4 rounded-xl bg-[#FAF5ED] border border-[#E4D5BC] space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="font-bold text-xs text-[#103B24]">Voice Transcription</div>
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
                  onChange={(e) => {
                    setTranscription(e.target.value);
                    setValidationError(null);
                  }}
                  placeholder="Speak into microphone or type your carpentry work description here..."
                  className="w-full text-xs text-[#103B24] bg-white border border-[#E4D5BC] p-3 rounded-lg focus:outline-none focus:border-[#103B24] leading-relaxed"
                  rows={4}
                />
              ) : (
                <div className="space-y-2">
                  <p className="text-xs text-[#103B24]/90 leading-relaxed font-sans bg-white/60 p-3 rounded-lg border border-[#E4D5BC]/60 min-h-[60px]">
                    {transcription || "No voice recorded yet. Tap the green microphone above to start speaking, or click the edit icon to type."}
                  </p>
                  {translatedPreview && (
                    <div className="p-3 rounded-xl bg-emerald-50/80 border border-emerald-300 text-xs text-emerald-950 space-y-1 shadow-xs animate-in fade-in">
                      <div className="font-bold flex items-center gap-1.5 text-[11px] text-emerald-800">
                        <Sparkles className="w-3.5 h-3.5 text-[#C56317]" />
                        <span>NLP Translated to {currentMeta.nativeName} ({currentMeta.name}):</span>
                      </div>
                      <p className="leading-relaxed font-medium">{translatedPreview}</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Voice Mode Optional Custom Charges Input */}
            <div className="p-3.5 rounded-xl bg-white/80 border border-[#E4D5BC] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div>
                <div className="text-xs font-bold text-[#103B24] flex items-center gap-1.5">
                  <span>{translateText("Work Charges / Income (₹)")}</span>
                  <span className="text-[10px] text-[#C56317] font-semibold bg-[#FAF5ED] px-1.5 py-0.5 rounded-md border border-[#E4D5BC]">
                    {translateText("User-Set Rate")}
                  </span>
                </div>
                <p className="text-[11px] text-[#103B24]/60">
                  {translateText("Enter your custom price or speak it in your voice recording. Feeds your Earnings Overview.")}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <input
                  type="number"
                  min="0"
                  placeholder="₹ 0"
                  value={earnings}
                  onChange={(e) => setEarnings(e.target.value)}
                  className="w-28 px-2.5 py-1.5 rounded-lg border border-[#E4D5BC] bg-white text-xs font-bold text-[#103B24] text-right focus:outline-none focus:border-[#103B24]"
                />
                <VoiceInputButton
                  onTranscript={(txt) => {
                    const num = txt.replace(/[^0-9]/g, "");
                    setEarnings(num || txt);
                  }}
                  size="sm"
                  promptQuestion="તમે આ કામ માટે કેટલા રૂપિયા લીધા? What charges or income did you receive for this work?"
                />
              </div>
            </div>

            {/* AI Action Submit Button */}
            <div className="pt-2">
              <button
                type="button"
                disabled={isAnalyzing || !transcription.trim()}
                onClick={() => handleSendToReview()}
                className="w-full py-3 px-4 rounded-xl bg-[#103B24] hover:bg-[#103B24]/90 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-[#CDE447]" />
                    <span>Verifying Carpentry Craft & Location...</span>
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
          <div className="space-y-0.5 border-b border-[#E4D5BC] pb-3 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-sm text-[#103B24]">Add Manually</h3>
              <p className="text-[11px] text-[#103B24]/60">
                Enter your carpentry work details directly or fill using voice
              </p>
            </div>
            <button
              type="button"
              onClick={() => manualAssistant.startAssistant(manualWorkVoiceSteps)}
              className="px-3 py-1.5 rounded-xl bg-[#103B24] hover:bg-[#0c2f1c] text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#CDE447]" />
              <span>Voice Assistant 🎙️</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Work Title */}
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-[#103B24]">Work Title *</label>
                <VoiceInputButton onTranscript={(txt) => setWorkTitle(txt)} size="sm" />
              </div>
              <input
                id="manual-work-title"
                type="text"
                placeholder="e.g. Teak Wood Dining Table Assembly"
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
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-[#103B24]">Customer / Client Name</label>
                <VoiceInputButton onTranscript={(txt) => setCustomerName(txt)} size="sm" />
              </div>
              <input
                id="manual-customer-name"
                type="text"
                placeholder="e.g. Mr. Rajesh Sharma"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white border border-[#E4D5BC] text-xs text-[#103B24] focus:outline-none focus:border-[#103B24]"
              />
            </div>

            {/* Location (Within India) */}
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-[#103B24]">Location (Must be in India) *</label>
                <VoiceInputButton onTranscript={(txt) => {
                  setLocation(txt);
                  setValidationError(null);
                }} size="sm" />
              </div>
              <input
                id="manual-location"
                type="text"
                placeholder="e.g. Jaipur, Rajasthan or Mumbai"
                value={location}
                onChange={(e) => {
                  setLocation(e.target.value);
                  setValidationError(null);
                }}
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
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-[#103B24]">Time Spent</label>
                <VoiceInputButton onTranscript={(txt) => setDuration(txt)} size="sm" />
              </div>
              <input
                id="manual-duration"
                type="text"
                placeholder="e.g. 3 hours or 1 day"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white border border-[#E4D5BC] text-xs text-[#103B24] focus:outline-none focus:border-[#103B24]"
              />
            </div>

            {/* Work Charges / Income (₹) */}
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-[#103B24]">
                  {translateText("Work Charges / Income (₹)")}
                </label>
                <VoiceInputButton 
                  onTranscript={(txt) => {
                    const num = txt.replace(/[^0-9]/g, "");
                    setEarnings(num || txt);
                  }} 
                  size="sm"
                  promptQuestion="તમે આ કામ માટે કેટલા રૂપિયા લીધા? What charges or income did you receive for this work?"
                />
              </div>
              <input
                id="manual-earnings"
                type="number"
                min="0"
                placeholder="e.g. 4500 (Your self-set rate)"
                value={earnings}
                onChange={(e) => setEarnings(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white border border-[#E4D5BC] text-xs text-[#103B24] focus:outline-none focus:border-[#103B24]"
              />
            </div>
          </div>

          {/* Materials Tag Input */}
          <div className="space-y-1.5 pt-2">
            <label className="text-xs font-semibold text-[#103B24]">Materials Used (Press Enter to add)</label>
            <div className="flex flex-wrap gap-1.5 p-2 rounded-xl border border-[#E4D5BC] bg-[#FAF5ED]/50 min-h-[42px] items-center">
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
                id="manual-material-input"
                type="text"
                placeholder="Type material (e.g. Teak Wood, Fevicol, Screws) and press Enter..."
                value={newMaterial}
                onChange={(e) => setNewMaterial(e.target.value)}
                onKeyDown={addMaterial}
                className="grow bg-transparent text-xs text-[#103B24] focus:outline-none min-w-[200px] px-1"
              />
              <VoiceInputButton
                onTranscript={(txt) => {
                  if (!materials.includes(txt.trim())) {
                    setMaterials([...materials, txt.trim()]);
                  }
                }}
                size="sm"
                title="Speak material to add"
              />
            </div>
          </div>

          {/* Notes */}
          <div className="space-y-1 pt-1">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-[#103B24]">Detailed Work Description</label>
              <VoiceInputButton onTranscript={(txt) => setNotes(notes ? `${notes} ${txt}` : txt)} size="sm" />
            </div>
            <textarea
              id="manual-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Describe the carpentry tasks performed, tools used, joinery techniques, and finishing details..."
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
              disabled={isAnalyzing || (!workTitle.trim() && !notes.trim())}
              onClick={() => {
                const combinedDesc = `${workTitle ? workTitle + '. ' : ''}${notes ? notes + '. ' : ''}${materials.length > 0 ? 'Materials: ' + materials.join(', ') + '. ' : ''}${duration ? 'Duration: ' + duration + '. ' : ''}${earnings ? 'Charges: ₹' + earnings + '. ' : ''}${location ? 'Location: ' + location + '.' : ''}`;
                handleSendToReview(combinedDesc, location);
              }}
              className="px-5 py-2.5 rounded-xl bg-[#103B24] hover:bg-[#103B24]/90 text-white font-bold text-xs flex items-center gap-1.5 transition-colors shadow-xs cursor-pointer disabled:opacity-50"
            >
              Process with AI
              <Sparkles className="w-3.5 h-3.5 text-[#CDE447]" />
            </button>
          </div>
        </div>
      </div>

      {/* Floating Voice Form Assistant HUD */}
      {manualAssistant.isActive && <VoiceFormAssistantHUD {...manualAssistant} />}
    </div>
  );
}
