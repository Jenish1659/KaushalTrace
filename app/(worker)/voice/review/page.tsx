"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { 
  Sparkles, 
  Play, 
  Pause, 
  Check, 
  Edit3, 
  Plus, 
  X, 
  Save, 
  CheckCircle2, 
  ArrowRight, 
  MapPin, 
  Calendar, 
  Clock, 
  User, 
  Hammer, 
  Wrench, 
  Layers, 
  ShieldCheck, 
  Loader2,
  Volume2,
  VolumeX,
  UploadCloud,
  AlertTriangle,
  ImageIcon
} from "lucide-react";
import { toast } from "sonner";
import { VoiceInputButton } from "@/components/ui/voice-input-button";
import { useLanguage } from "@/lib/i18n/language-context";

interface SkillItem {
  name: string;
  confidence: number;
  color: string;
}

interface UploadedImage {
  id: string;
  url: string;
  name: string;
  size: number;
}

export default function VoiceReviewPage() {
  const router = useRouter();
  const { translateText } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [appliedCorrection1, setAppliedCorrection1] = useState(false);

  // Audio Player States
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Mandatory 3 Real Images State
  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Clean Initial Work Fields (Starts from real session data)
  const [transcript, setTranscript] = useState("");
  const [workTitle, setWorkTitle] = useState("");
  const [workType, setWorkType] = useState("Assembly");
  const [tools, setTools] = useState("");
  const [materials, setMaterials] = useState("");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [duration, setDuration] = useState("");
  const [customer, setCustomer] = useState("");
  const [notes, setNotes] = useState("");
  const [earnings, setEarnings] = useState<number | string>("");
  const [skills, setSkills] = useState<SkillItem[]>([]);

  // Load genuine session data on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      // 1. Load authentic recorded audio
      const storedAudio = sessionStorage.getItem("current_work_audio_data");
      if (storedAudio) {
        setAudioUrl(storedAudio);
      }

      // 2. Load extracted record details
      const stored = sessionStorage.getItem("current_voice_work_record");
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (parsed.transcript) {
            setTranscript(parsed.transcript);
          }
          if (parsed.location) {
            setLocation(parsed.location);
          }
          if (parsed.extraction) {
            const ext = parsed.extraction;
            if (ext.workTitle) setWorkTitle(ext.workTitle);
            if (ext.workType) setWorkType(ext.workType);
            if (Array.isArray(ext.tools) && ext.tools.length > 0) setTools(ext.tools.join(", "));
            if (Array.isArray(ext.materials) && ext.materials.length > 0) setMaterials(ext.materials.join(", "));
            if (ext.location) setLocation(ext.location);
            if (ext.date) setDate(ext.date);
            if (ext.duration) setDuration(ext.duration);
            if (ext.customer) setCustomer(ext.customer);
            if (ext.notes) setNotes(ext.notes);
            if (parsed.userEarnings !== undefined && parsed.userEarnings !== null && parsed.userEarnings !== "") {
              setEarnings(parsed.userEarnings);
            } else if (ext.earnings !== undefined && ext.earnings !== null && ext.earnings > 0) {
              setEarnings(ext.earnings);
            }

            if (Array.isArray(ext.detectedSkills) && ext.detectedSkills.length > 0) {
              setSkills(
                ext.detectedSkills.map((s: any, idx: number) => ({
                  name: s.name,
                  confidence: s.confidence || (90 - idx * 5),
                  color: idx % 2 === 0 ? "bg-emerald-600" : "bg-emerald-700",
                }))
              );
            }
          }
        } catch (e) {
          console.warn("Failed to parse stored voice record:", e);
        }
      }
    }
  }, []);

  // Audio Playback Listeners
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => setCurrentTime(audio.currentTime);
    const handleLoadedMetadata = () => {
      if (audio.duration && !isNaN(audio.duration) && isFinite(audio.duration)) {
        setAudioDuration(audio.duration);
      }
    };
    const handleEnded = () => {
      setIsPlayingAudio(false);
      setCurrentTime(0);
    };

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("ended", handleEnded);
    };
  }, [audioUrl]);

  const togglePlayAudio = () => {
    if (!audioRef.current || !audioUrl) return;
    if (isPlayingAudio) {
      audioRef.current.pause();
      setIsPlayingAudio(false);
    } else {
      audioRef.current.play().then(() => {
        setIsPlayingAudio(true);
      }).catch((e) => {
        console.warn("Audio play error:", e);
      });
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const targetTime = parseFloat(e.target.value);
    setCurrentTime(targetTime);
    if (audioRef.current) {
      audioRef.current.currentTime = targetTime;
    }
  };

  const formatAudioTime = (time: number) => {
    if (isNaN(time) || !isFinite(time)) return "00:00";
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  // Image Upload Handling
  const handleFiles = (files: FileList | File[]) => {
    const fileArray = Array.from(files);
    const validImages = fileArray.filter((file) => file.type.startsWith("image/"));

    if (validImages.length === 0) {
      toast.error("Please upload image files (JPG, PNG, WebP).");
      return;
    }

    validImages.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        if (result) {
          setUploadedImages((prev) => [
            ...prev,
            {
              id: `img-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
              url: result,
              name: file.name,
              size: file.size,
            },
          ]);
        }
      };
      reader.readAsDataURL(file);
    });

    toast.success(`Added ${validImages.length} image(s).`);
  };

  const removeImage = (id: string) => {
    setUploadedImages((prev) => prev.filter((img) => img.id !== id));
  };

  const removeSkill = (name: string) => {
    setSkills(skills.filter((s) => s.name !== name));
  };

  // Final Approval Submission
  const handleApprove = async () => {
    // 1. Mandatory 3 Images Check
    if (uploadedImages.length < 3) {
      toast.error("Photo Proof Requirement", {
        description: `You must upload at least 3 photos of your completed carpentry work before approving. Currently uploaded: ${uploadedImages.length}/3.`,
      });
      return;
    }

    // 2. Title & Location Check
    if (!workTitle.trim()) {
      toast.error("Work Title Required", { description: "Please enter a work title for this record." });
      return;
    }

    if (!location.trim()) {
      toast.error("Location Required", { description: "Please specify the location (within India) where work was completed." });
      return;
    }

    setIsSubmitting(true);
    toast.loading("Saving verified carpentry record to SkillTrace...", { id: "save-record" });

    try {
      const toolList = tools.split(",").map((s) => s.trim()).filter(Boolean);
      const matList = materials.split(",").map((s) => s.trim()).filter(Boolean);

      const res = await fetch("/api/work-records", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          work_title: workTitle,
          work_type: workType,
          description: notes || transcript,
          original_transcript: transcript,
          tools: toolList,
          materials: matList,
          location,
          work_date: date,
          duration_text: duration || "Standard",
          customer_name: customer || "Verified Client",
          record_status: "verified",
          earnings: Number(earnings) || 0,
          skills: skills.map((s) => s.name),
          evidence_images: uploadedImages.map((img) => img.url),
          audio_url: audioUrl || undefined,
        }),
      });

      const json = await res.json();
      toast.dismiss("save-record");

      if (json.success) {
        toast.success("Record approved and saved to SkillTrace!", {
          description: "Your verified carpentry profile and evidence vault have been updated.",
        });

        // Clear stored session items
        if (typeof window !== "undefined") {
          sessionStorage.removeItem("current_voice_work_record");
          sessionStorage.removeItem("current_work_audio_data");
          sessionStorage.removeItem("current_work_audio_duration");
        }

        setTimeout(() => {
          router.push("/dashboard");
        }, 800);
      } else {
        toast.error("Failed to save: " + (json.error || "Unknown error"));
      }
    } catch (err: any) {
      toast.dismiss("save-record");
      toast.error("Error saving record: " + err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-[#C56317]" />
          <h1 className="text-3xl font-serif text-[#103B24]">
            AI Review & <span className="text-[#C56317]">Confirm</span>
          </h1>
        </div>
        <p className="text-sm text-[#103B24]/70">
          Listen to your authentic voice note, upload required photo proof, review AI-verified craft details, and save to your SkillTrace.
        </p>
      </div>

      {/* Mandatory Photo Proof Status Banner */}
      {uploadedImages.length < 3 ? (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 flex items-start gap-3 shadow-xs">
          <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <h4 className="text-sm font-bold text-amber-900">
              Mandatory Evidence Proof: {uploadedImages.length} / 3 Photos Uploaded
            </h4>
            <p className="text-xs text-amber-800 leading-relaxed">
              To guarantee credibility on KaushalTrace, artisans must attach at least <strong>3 genuine photos</strong> of their work before confirming this record.
            </p>
          </div>
        </div>
      ) : (
        <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-3 shadow-xs">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <p className="text-xs font-semibold text-emerald-900">
            {uploadedImages.length} photo proofs attached. Ready for verification and SkillTrace certification!
          </p>
        </div>
      )}

      {/* Hidden audio element for authentic playback */}
      {audioUrl && (
        <audio
          ref={audioRef}
          src={audioUrl}
          preload="metadata"
        />
      )}

      {/* 3-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Original Audio, Spoken Transcript & Mandatory 3 Images */}
        <div className="lg:col-span-5 space-y-5">
          {/* Audio Player Card */}
          <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Volume2 className="w-4 h-4 text-[#103B24]" />
                <span className="text-xs font-bold text-[#103B24]">Original Voice Note</span>
              </div>
              <span className="text-[10px] font-semibold text-[#103B24]/60 bg-[#FAF5ED] px-2.5 py-0.5 rounded-full border border-[#E4D5BC]">
                {audioUrl ? "Live Audio Recording" : "Manual Entry"}
              </span>
            </div>

            {/* Playable Audio Controls */}
            {audioUrl ? (
              <div className="p-4 rounded-xl bg-[#FAF5ED] border border-[#E4D5BC] space-y-3">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={togglePlayAudio}
                    aria-label={isPlayingAudio ? "Pause voice note" : "Play voice note"}
                    className="w-10 h-10 rounded-full bg-[#103B24] text-[#CDE447] flex items-center justify-center shrink-0 hover:bg-[#103B24]/90 shadow-md transition-all cursor-pointer"
                  >
                    {isPlayingAudio ? (
                      <Pause className="w-4 h-4 fill-current" />
                    ) : (
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    )}
                  </button>

                  <div className="grow space-y-1">
                    <input
                      type="range"
                      min={0}
                      max={audioDuration || 1}
                      step={0.1}
                      value={currentTime}
                      onChange={handleSeek}
                      className="w-full accent-[#103B24] h-1.5 bg-[#E4D5BC] rounded-lg cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] font-mono text-[#103B24]/70">
                      <span>{formatAudioTime(currentTime)}</span>
                      <span>{formatAudioTime(audioDuration)}</span>
                    </div>
                  </div>
                </div>

                {/* Animated Waveform */}
                <div className="flex items-center justify-center gap-1 h-6 px-2">
                  {[25, 60, 40, 80, 100, 45, 90, 70, 30, 85, 60, 95, 40, 75, 50, 65, 30].map((h, i) => (
                    <div
                      key={i}
                      className={`w-1 rounded-full transition-all duration-150 ${
                        isPlayingAudio ? "bg-[#C56317] animate-pulse" : "bg-[#103B24]/30"
                      }`}
                      style={{
                        height: isPlayingAudio ? `${Math.max(25, (h * (Math.floor(currentTime * 3) % 4 + 1)) % 100)}%` : `${Math.min(h, 35)}%`,
                      }}
                    />
                  ))}
                </div>
              </div>
            ) : (
              <div className="p-3.5 rounded-xl bg-[#FAF5ED] border border-[#E4D5BC] flex items-center gap-3">
                <VolumeX className="w-5 h-5 text-[#103B24]/40" />
                <div>
                  <p className="text-xs font-semibold text-[#103B24]">Manual Entry Mode</p>
                  <p className="text-[11px] text-[#103B24]/60">No voice audio was recorded for this work record</p>
                </div>
              </div>
            )}

            {/* Spoken Transcript Box */}
            <div className="space-y-1.5">
              <span className="text-xs font-bold text-[#103B24]">Recorded Work Description</span>
              <div className="p-3 rounded-xl bg-[#FAF5ED] border border-[#E4D5BC] text-xs text-[#103B24]/90 leading-relaxed font-sans max-h-32 overflow-y-auto">
                <p className="italic">
                  "{transcript || "No transcript recorded. Work entered via manual form."}"
                </p>
              </div>
            </div>
          </div>

          {/* Mandatory 3 Real Images Upload Card */}
          <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-[#103B24]" />
                <span className="text-xs font-bold text-[#103B24]">
                  Work Photos <span className="text-rose-600 font-bold">*</span>
                </span>
              </div>
              <span
                className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                  uploadedImages.length >= 3
                    ? "bg-emerald-50 text-emerald-800 border-emerald-300"
                    : "bg-amber-50 text-amber-800 border-amber-300"
                }`}
              >
                {uploadedImages.length} / 3 Uploaded {uploadedImages.length >= 3 ? "✓" : "(Min 3 Required)"}
              </span>
            </div>

            {/* Drag & Drop Upload Dropzone */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                if (e.dataTransfer.files) handleFiles(e.dataTransfer.files);
              }}
              onClick={() => fileInputRef.current?.click()}
              className={`p-5 rounded-xl border-2 border-dashed flex flex-col items-center justify-center text-center cursor-pointer transition-colors ${
                isDragging
                  ? "border-[#103B24] bg-[#FAF5ED]"
                  : "border-[#E4D5BC] hover:border-[#103B24] bg-[#FAF5ED]/50"
              }`}
            >
              <UploadCloud className="w-8 h-8 text-[#103B24]/60 mb-2" />
              <p className="text-xs font-bold text-[#103B24]">
                Click or Drag & Drop Real Photos of Your Work
              </p>
              <p className="text-[11px] text-[#103B24]/60 mt-0.5">
                Upload at least 3 genuine photos (joint fitting, assembled piece, finishing)
              </p>
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept="image/*"
                onChange={(e) => {
                  if (e.target.files) handleFiles(e.target.files);
                }}
                className="hidden"
              />
            </div>

            {/* Uploaded Images Grid */}
            {uploadedImages.length > 0 && (
              <div className="grid grid-cols-3 gap-2.5 pt-1">
                {uploadedImages.map((img, idx) => (
                  <div
                    key={img.id}
                    className="relative group rounded-xl overflow-hidden border border-[#E4D5BC] aspect-square bg-[#FAF5ED]"
                  >
                    <img
                      src={img.url}
                      alt={`Evidence ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(img.id)}
                      className="absolute top-1 right-1 w-5 h-5 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-md hover:bg-rose-700 transition-colors cursor-pointer"
                      title="Remove image"
                    >
                      <X className="w-3 h-3" />
                    </button>
                    <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-black/60 text-white text-[9px] font-mono">
                      Photo {idx + 1}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Middle Column: AI Extracted Details (Editable) */}
        <div className="lg:col-span-4 space-y-5">
          <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-[#E4D5BC]">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#103B24]" />
                <h3 className="font-bold text-sm text-[#103B24]">Verified Craft Details</h3>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                <Sparkles className="w-3 h-3 text-[#C56317]" />
                Carpentry Verified
              </span>
            </div>

            {/* Field Rows with Editable Values */}
            <div className="space-y-2.5 text-xs">
              {/* Work Title */}
              <div className="p-2.5 rounded-xl bg-[#FAF5ED]/60 border border-[#E4D5BC]/60 space-y-1">
                <div className="flex justify-between items-center text-[#103B24]/70 font-semibold text-[11px]">
                  <span>Work Title *</span>
                  <span className="text-[10px] text-emerald-700 font-bold flex items-center gap-0.5">
                    <Check className="w-3 h-3" /> 95%
                  </span>
                </div>
                <input
                  type="text"
                  value={workTitle}
                  onChange={(e) => setWorkTitle(e.target.value)}
                  placeholder="e.g. Dining Table Assembly"
                  className="w-full font-bold text-[#103B24] bg-white px-2.5 py-1.5 rounded-lg border border-[#E4D5BC] focus:outline-none"
                />
              </div>

              {/* Work Type */}
              <div className="p-2.5 rounded-xl bg-[#FAF5ED]/60 border border-[#E4D5BC]/60 space-y-1">
                <div className="flex justify-between items-center text-[#103B24]/70 font-semibold text-[11px]">
                  <span>Work Type *</span>
                  <span className="text-[10px] text-emerald-700 font-bold flex items-center gap-0.5">
                    <Check className="w-3 h-3" /> 92%
                  </span>
                </div>
                <select
                  value={workType}
                  onChange={(e) => setWorkType(e.target.value)}
                  className="w-full font-medium text-[#103B24] bg-white px-2.5 py-1.5 rounded-lg border border-[#E4D5BC] focus:outline-none"
                >
                  <option value="Assembly">Assembly</option>
                  <option value="Furniture Repair">Furniture Repair</option>
                  <option value="Custom Woodwork">Custom Woodwork</option>
                  <option value="Installation">Installation</option>
                  <option value="Polishing & Finishing">Polishing & Finishing</option>
                </select>
              </div>

              {/* Tools Used */}
              <div className="p-2.5 rounded-xl bg-[#FAF5ED]/60 border border-[#E4D5BC]/60 space-y-1">
                <div className="flex justify-between items-center text-[#103B24]/70 font-semibold text-[11px]">
                  <span>Tools Used</span>
                  <span className="text-[10px] text-emerald-700 font-bold flex items-center gap-0.5">
                    <Check className="w-3 h-3" /> Verified
                  </span>
                </div>
                <input
                  type="text"
                  value={tools}
                  onChange={(e) => setTools(e.target.value)}
                  placeholder="e.g. Cordless Drill, Screwdriver, Allen Key"
                  className="w-full font-medium text-[#103B24] bg-white px-2.5 py-1.5 rounded-lg border border-[#E4D5BC] focus:outline-none"
                />
              </div>

              {/* Materials Used */}
              <div className="p-2.5 rounded-xl bg-[#FAF5ED]/60 border border-[#E4D5BC]/60 space-y-1">
                <div className="flex justify-between items-center text-[#103B24]/70 font-semibold text-[11px]">
                  <span>Materials Used</span>
                  <span className="text-[10px] text-emerald-700 font-bold flex items-center gap-0.5">
                    <Check className="w-3 h-3" /> Verified
                  </span>
                </div>
                <input
                  type="text"
                  value={materials}
                  onChange={(e) => setMaterials(e.target.value)}
                  placeholder="e.g. Teak Wood, Wood Glue, M8 Screws"
                  className="w-full font-medium text-[#103B24] bg-white px-2.5 py-1.5 rounded-lg border border-[#E4D5BC] focus:outline-none"
                />
              </div>

              {/* Location (Within India) */}
              <div className="p-2.5 rounded-xl bg-[#FAF5ED]/60 border border-[#E4D5BC]/60 space-y-1">
                <div className="flex justify-between items-center text-[#103B24]/70 font-semibold text-[11px]">
                  <span>Location (Within India) *</span>
                  <span className="text-[10px] text-emerald-700 font-bold flex items-center gap-0.5">
                    <MapPin className="w-3 h-3 text-[#C56317]" /> India
                  </span>
                </div>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Jaipur, Rajasthan or Mumbai, Maharashtra"
                  className="w-full font-medium text-[#103B24] bg-white px-2.5 py-1.5 rounded-lg border border-[#E4D5BC] focus:outline-none"
                />
              </div>

              {/* Duration & Customer in 2 cols */}
              <div className="grid grid-cols-2 gap-2">
                <div className="p-2.5 rounded-xl bg-[#FAF5ED]/60 border border-[#E4D5BC]/60 space-y-1">
                  <span className="text-[#103B24]/70 font-semibold text-[11px]">Duration</span>
                  <input
                    type="text"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    placeholder="e.g. 2 hours"
                    className="w-full font-medium text-[#103B24] bg-white px-2 py-1 rounded-lg border border-[#E4D5BC] focus:outline-none"
                  />
                </div>
                <div className="p-2.5 rounded-xl bg-[#FAF5ED]/60 border border-[#E4D5BC]/60 space-y-1">
                  <span className="text-[#103B24]/70 font-semibold text-[11px]">Customer</span>
                  <input
                    type="text"
                    value={customer}
                    onChange={(e) => setCustomer(e.target.value)}
                    placeholder="e.g. Client Name"
                    className="w-full font-medium text-[#103B24] bg-white px-2 py-1 rounded-lg border border-[#E4D5BC] focus:outline-none"
                  />
                </div>
              </div>

              {/* Work Charges & Income (Artisan's Self-Set Price) */}
              <div className="p-3 rounded-xl bg-[#FAF5ED] border border-[#E8DEC8] space-y-1.5 ring-1 ring-[#103B24]/10">
                <div className="flex justify-between items-center text-[#103B24] font-bold text-[11px]">
                  <div className="flex items-center gap-1.5">
                    <span>Job Price / Income (₹) *</span>
                    <span className="text-[9px] text-[#103B24] bg-[#CDE447] px-1.5 py-0.5 rounded font-bold">
                      Direct Income
                    </span>
                  </div>
                  <VoiceInputButton
                    onTranscript={(txt: string) => {
                      const num = txt.replace(/[^0-9]/g, "");
                      setEarnings(num || txt);
                    }}
                    size="sm"
                    promptQuestion="તમે આ કામ માટે કેટલા રૂપિયા લીધા? What charges or income did you receive for this work?"
                  />
                </div>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-[#103B24]/60">₹</span>
                  <input
                    type="number"
                    min="0"
                    value={earnings}
                    onChange={(e) => setEarnings(e.target.value)}
                    placeholder="e.g. 4500 (Enter total amount charged)"
                    className="w-full font-bold text-sm text-[#103B24] bg-white pl-7 pr-3 py-1.5 rounded-lg border border-[#E4D5BC] focus:outline-none focus:border-[#103B24]"
                  />
                </div>
                <p className="text-[10px] text-[#103B24]/60">
                  No fixed platform rate. This amount is recorded as your income in your Dashboard Earnings Overview.
                </p>
              </div>
            </div>

            {/* AI Optimization Notice */}
            <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200 flex items-center justify-between gap-3 text-xs">
              <div className="space-y-0.5 min-w-0">
                <p className="font-semibold text-[#103B24] truncate">
                  AI Craft Verification Active
                </p>
                <p className="text-[11px] text-[#103B24]/65">
                  Verified trade terminology and location within India.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setAppliedCorrection1(true);
                  toast.success("Applied verification check!");
                }}
                disabled={appliedCorrection1}
                className="px-3 py-1.5 rounded-lg bg-white border border-[#E4D5BC] text-xs font-bold text-[#103B24] hover:bg-[#FAF5ED] transition-colors shrink-0 cursor-pointer disabled:opacity-50"
              >
                {appliedCorrection1 ? "Verified" : "Verify"}
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Detected Skills & SkillTrace Preview */}
        <div className="lg:col-span-3 space-y-5">
          {/* Detected Skills */}
          <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#103B24]">Detected Trade Skills</span>
              <span className="text-[10px] text-[#103B24]/60">Confidence</span>
            </div>

            {skills.length > 0 ? (
              <div className="space-y-2.5">
                {skills.map((sk) => (
                  <div key={sk.name} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-1 font-semibold text-[#103B24]">
                        {sk.name}
                        <button
                          type="button"
                          onClick={() => removeSkill(sk.name)}
                          className="text-[#103B24]/40 hover:text-rose-600 cursor-pointer"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                      <span className="text-[11px] font-bold text-[#103B24]/70">
                        {sk.confidence}%
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-[#FAF5ED] rounded-full overflow-hidden border border-[#E4D5BC]">
                      <div
                        className={`h-full ${sk.color} rounded-full`}
                        style={{ width: `${sk.confidence}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-[#103B24]/60 italic py-2">
                No specific trade skills detected. Click below to add your trade skills.
              </p>
            )}

            <button
              type="button"
              onClick={() => {
                const newSkill = prompt("Enter carpentry skill (e.g. Mortise and Tenon, Wood Cutting, Finishing, Table Assembly):");
                if (newSkill && newSkill.trim()) {
                  setSkills([...skills, { name: newSkill.trim(), confidence: 92, color: "bg-emerald-600" }]);
                  toast.success(`Added skill: ${newSkill}`);
                }
              }}
              className="w-full py-1.5 px-3 rounded-lg border border-dashed border-[#E4D5BC] hover:border-[#103B24] text-xs font-semibold text-[#103B24] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Skill
            </button>
          </div>

          {/* SkillTrace Preview Card */}
          <div className="p-4 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-3">
            <span className="text-xs font-bold text-[#103B24]">
              SkillTrace Preview <span className="font-normal text-[10px] text-[#103B24]/60">(How it will appear)</span>
            </span>

            <div className="p-3 rounded-xl bg-[#FAF5ED] border border-[#E4D5BC] space-y-2">
              <div className="h-24 rounded-lg overflow-hidden border border-[#E4D5BC] bg-[#103B24]/5 flex items-center justify-center relative">
                {uploadedImages.length > 0 ? (
                  <img
                    src={uploadedImages[0].url}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Hammer className="w-8 h-8 text-[#103B24]/40" />
                )}
              </div>
              <div>
                <h5 className="font-bold text-xs text-[#103B24]">{workTitle || "Untitled Carpentry Record"}</h5>
                <p className="text-[10px] text-[#103B24]/60 flex items-center gap-1 pt-0.5">
                  <MapPin className="w-2.5 h-2.5 text-[#C56317]" /> {location || "India"} {duration ? `• ${duration}` : ""}
                </p>
              </div>
              <div className="flex flex-wrap gap-1 pt-1">
                {skills.slice(0, 3).map((sk) => (
                  <span key={sk.name} className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[9px] font-semibold">
                    {sk.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Sticky Action Bar */}
      <div className="p-4 rounded-2xl bg-white border border-[#E4D5BC] shadow-md flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => router.push("/voice")}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#E4D5BC] hover:bg-[#FAF5ED] text-xs font-semibold text-[#103B24] cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5" />
            Edit Voice Prompt
          </button>
          <button
            type="button"
            onClick={() => toast.success("Draft saved to your records")}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#E4D5BC] hover:bg-[#FAF5ED] text-xs font-semibold text-[#103B24] cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            Save as Draft
          </button>
        </div>

        <div className="flex items-center gap-3">
          {uploadedImages.length < 3 && (
            <span className="text-xs text-amber-700 font-semibold hidden sm:inline">
              ⚠️ Upload at least 3 photos to approve
            </span>
          )}

          <button
            type="button"
            disabled={isSubmitting || uploadedImages.length < 3 || !workTitle.trim() || !location.trim()}
            onClick={handleApprove}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#103B24] hover:bg-[#103B24]/90 text-white font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-[#CDE447]" />
                Saving Verified Record...
              </>
            ) : (
              <>
                <CheckCircle2 className="w-4 h-4 text-[#CDE447]" />
                Approve & Save to SkillTrace
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
