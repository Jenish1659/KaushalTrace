"use client";

import React, { useState, useEffect } from "react";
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
  TreePine, 
  Layers, 
  ShieldCheck, 
  Network,
  Loader2
} from "lucide-react";
import { ImagePlaceholder } from "@/components/shared/image-placeholder";
import { toast } from "sonner";

interface SkillItem {
  name: string;
  confidence: number;
  color: string;
}

export default function VoiceReviewPage() {
  const router = useRouter();
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [appliedCorrection1, setAppliedCorrection1] = useState(false);
  const [appliedCorrection2, setAppliedCorrection2] = useState(false);

  // Editable work fields
  const [transcript, setTranscript] = useState(
    "Today I completed a dining table assembly at a customer's home in Jaipur. I received a ready-made table set with four chairs and assembled it on-site. I used a screwdriver, Allen key and measuring tape for the fitting. The installation took about 2 hours. I also checked the finishing, tightened all joints, and made sure the table and chairs are stable and ready to use."
  );
  const [workTitle, setWorkTitle] = useState("Dining Table Assembly");
  const [workType, setWorkType] = useState("Assembly");
  const [tools, setTools] = useState("Screwdriver, Allen Key, Measuring Tape");
  const [materials, setMaterials] = useState("Ready-made Table Set (1 Table, 4 Chairs)");
  const [location, setLocation] = useState("Jaipur, Rajasthan");
  const [date, setDate] = useState("Jun 27, 2025");
  const [duration, setDuration] = useState("2 hours");
  const [customer, setCustomer] = useState("Mr. Suresh Sharma");
  const [notes, setNotes] = useState(
    "Assembled dining table and 4 chairs, checked finishing, tightened joints, and ensured complete stability."
  );

  const [skills, setSkills] = useState<SkillItem[]>([
    { name: "Furniture Repair", confidence: 86, color: "bg-emerald-600" },
    { name: "Table Assembly", confidence: 98, color: "bg-emerald-700" },
    { name: "Wood Cutting", confidence: 72, color: "bg-amber-600" },
    { name: "Installation", confidence: 95, color: "bg-emerald-600" },
    { name: "Finishing", confidence: 93, color: "bg-emerald-600" },
  ]);

  // Load from sessionStorage if available
  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = sessionStorage.getItem("current_voice_work_record");
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (parsed.transcript) {
            setTranscript(parsed.transcript);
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

  const removeSkill = (name: string) => {
    setSkills(skills.filter((s) => s.name !== name));
  };

  const handleApprove = async () => {
    setIsSubmitting(true);
    toast.loading("Saving verified record to SkillTrace...", { id: "save-record" });

    try {
      const toolList = tools.split(",").map((s) => s.trim()).filter(Boolean);
      const matList = materials.split(",").map((s) => s.trim()).filter(Boolean);

      const res = await fetch("/api/work-records", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          work_title: workTitle,
          work_type: workType,
          description: notes,
          original_transcript: transcript,
          tools: toolList,
          materials: matList,
          location,
          work_date: date,
          duration_text: duration,
          customer_name: customer,
          record_status: "verified",
          earnings: 4500,
          skills: skills.map((s) => s.name),
        }),
      });

      const json = await res.json();
      toast.dismiss("save-record");

      if (json.success) {
        toast.success("Record approved and saved to SkillTrace!", {
          description: "Your verified carpentry profile has been updated.",
        });
        // Clear session item
        if (typeof window !== "undefined") {
          sessionStorage.removeItem("current_voice_work_record");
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
          Review the AI-extracted details from your work description, make corrections if needed, and save the record to your SkillTrace.
        </p>
      </div>

      {/* 3-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Original Transcript & Audio & Evidence */}
        <div className="lg:col-span-4 space-y-5">
          {/* Audio Transcript Card */}
          <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#103B24]">Original Transcript</span>
              </div>
              <span className="text-[10px] font-semibold text-[#103B24]/60 bg-[#FAF5ED] px-2.5 py-0.5 rounded-full border border-[#E4D5BC]">
                Voice Recording • 02:18
              </span>
            </div>

            {/* Audio Waveform Player */}
            <div className="p-3 rounded-xl bg-[#FAF5ED] border border-[#E4D5BC] flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                className="w-8 h-8 rounded-full bg-[#103B24] text-white flex items-center justify-center shrink-0 hover:bg-[#103B24]/90 transition-colors cursor-pointer"
              >
                {isPlayingAudio ? (
                  <Pause className="w-3.5 h-3.5 fill-current" />
                ) : (
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                )}
              </button>
              <div className="flex items-center gap-1 grow h-6">
                {[40, 70, 30, 90, 60, 100, 45, 80, 55, 95, 30, 75, 50, 85, 40, 60].map((h, i) => (
                  <div
                    key={i}
                    className={`w-1 rounded-full ${
                      isPlayingAudio ? "bg-[#C56317] animate-pulse" : "bg-[#103B24]/40"
                    }`}
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
              <span className="text-[10px] font-mono text-[#103B24]/70">02:18</span>
            </div>

            {/* Entity Transcript */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-[#103B24]">
                Carpenter's Spoken Description
              </div>
              <div className="p-3.5 rounded-xl bg-[#FAF5ED] border border-[#E4D5BC] text-xs text-[#103B24]/90 leading-relaxed space-y-1">
                <p className="italic">
                  "{transcript}"
                </p>
              </div>
            </div>

            {/* Attached Evidence Thumbnails */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#103B24]">Attached Evidence (Photo Proof)</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {[1, 2, 3].map((num) => (
                  <div
                    key={num}
                    className="relative rounded-xl overflow-hidden border border-[#E4D5BC] aspect-square"
                  >
                    <ImagePlaceholder label={`Photo ${num}`} className="w-full h-full text-[8px]" />
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => toast.info("Add evidence dialog")}
                  className="rounded-xl border border-dashed border-[#E4D5BC] hover:border-[#103B24] flex flex-col items-center justify-center text-center p-1 text-[#103B24]/60 hover:text-[#103B24] transition-colors cursor-pointer aspect-square"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span className="text-[9px] font-semibold mt-0.5">Add More</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Column: AI Extracted Details & Suggestions */}
        <div className="lg:col-span-5 space-y-5">
          {/* Extracted Details Card */}
          <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-[#E4D5BC]">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#103B24]" />
                <h3 className="font-bold text-sm text-[#103B24]">AI Extracted Details</h3>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                <Sparkles className="w-3 h-3 text-[#C56317]" />
                AI Confidence: 94%
              </span>
            </div>

            {/* Field Rows with Editable Values */}
            <div className="space-y-2.5 text-xs">
              <div className="flex items-center justify-between p-2 rounded-lg bg-[#FAF5ED]/60 border border-[#E4D5BC]/50 gap-2">
                <span className="w-24 font-semibold text-[#103B24]/70 shrink-0">Work Title</span>
                <input
                  type="text"
                  value={workTitle}
                  onChange={(e) => setWorkTitle(e.target.value)}
                  className="grow font-bold text-[#103B24] bg-white px-2 py-1 rounded border border-[#E4D5BC] focus:outline-none"
                />
                <span className="text-[10px] font-bold text-emerald-700 shrink-0 flex items-center gap-0.5">
                  <Check className="w-3 h-3" /> 98%
                </span>
              </div>

              <div className="flex items-center justify-between p-2 rounded-lg bg-[#FAF5ED]/60 border border-[#E4D5BC]/50 gap-2">
                <span className="w-24 font-semibold text-[#103B24]/70 shrink-0">Work Type</span>
                <input
                  type="text"
                  value={workType}
                  onChange={(e) => setWorkType(e.target.value)}
                  className="grow font-medium text-[#103B24] bg-white px-2 py-1 rounded border border-[#E4D5BC] focus:outline-none"
                />
                <span className="text-[10px] font-bold text-emerald-700 shrink-0 flex items-center gap-0.5">
                  <Check className="w-3 h-3" /> 95%
                </span>
              </div>

              <div className="flex items-center justify-between p-2 rounded-lg bg-[#FAF5ED]/60 border border-[#E4D5BC]/50 gap-2">
                <span className="w-24 font-semibold text-[#103B24]/70 shrink-0">Tools Used</span>
                <input
                  type="text"
                  value={tools}
                  onChange={(e) => setTools(e.target.value)}
                  className="grow font-medium text-[#103B24] bg-white px-2 py-1 rounded border border-[#E4D5BC] focus:outline-none"
                />
                <span className="text-[10px] font-bold text-emerald-700 shrink-0 flex items-center gap-0.5">
                  <Check className="w-3 h-3" /> 94%
                </span>
              </div>

              <div className="flex items-center justify-between p-2 rounded-lg bg-[#FAF5ED]/60 border border-[#E4D5BC]/50 gap-2">
                <span className="w-24 font-semibold text-[#103B24]/70 shrink-0">Materials</span>
                <input
                  type="text"
                  value={materials}
                  onChange={(e) => setMaterials(e.target.value)}
                  className="grow font-medium text-[#103B24] bg-white px-2 py-1 rounded border border-[#E4D5BC] focus:outline-none"
                />
                <span className="text-[10px] font-bold text-emerald-700 shrink-0 flex items-center gap-0.5">
                  <Check className="w-3 h-3" /> 93%
                </span>
              </div>

              <div className="flex items-center justify-between p-2 rounded-lg bg-[#FAF5ED]/60 border border-[#E4D5BC]/50 gap-2">
                <span className="w-24 font-semibold text-[#103B24]/70 shrink-0">Location</span>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="grow font-medium text-[#103B24] bg-white px-2 py-1 rounded border border-[#E4D5BC] focus:outline-none"
                />
                <span className="text-[10px] font-bold text-emerald-700 shrink-0 flex items-center gap-0.5">
                  <Check className="w-3 h-3" /> 99%
                </span>
              </div>

              <div className="flex items-center justify-between p-2 rounded-lg bg-[#FAF5ED]/60 border border-[#E4D5BC]/50 gap-2">
                <span className="w-24 font-semibold text-[#103B24]/70 shrink-0">Duration</span>
                <input
                  type="text"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="grow font-medium text-[#103B24] bg-white px-2 py-1 rounded border border-[#E4D5BC] focus:outline-none"
                />
                <span className="text-[10px] font-bold text-emerald-700 shrink-0 flex items-center gap-0.5">
                  <Check className="w-3 h-3" /> 97%
                </span>
              </div>

              <div className="flex items-center justify-between p-2 rounded-lg bg-[#FAF5ED]/60 border border-[#E4D5BC]/50 gap-2">
                <span className="w-24 font-semibold text-[#103B24]/70 shrink-0">Customer</span>
                <input
                  type="text"
                  value={customer}
                  onChange={(e) => setCustomer(e.target.value)}
                  className="grow font-medium text-[#103B24] bg-white px-2 py-1 rounded border border-[#E4D5BC] focus:outline-none"
                />
                <span className="text-[10px] font-bold text-emerald-700 shrink-0 flex items-center gap-0.5">
                  <Check className="w-3 h-3" /> 91%
                </span>
              </div>
            </div>

            {/* Suggested Corrections */}
            <div className="space-y-2.5 pt-2 border-t border-[#E4D5BC]">
              <div className="text-xs font-bold text-[#103B24]">Suggested AI Optimizations</div>

              <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200 flex items-center justify-between gap-3 text-xs">
                <div className="space-y-0.5 min-w-0">
                  <p className="font-semibold text-[#103B24] truncate">
                    Client Details Detected
                  </p>
                  <p className="text-[11px] text-[#103B24]/65">
                    Customer verified as {customer}. Add to client network.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setAppliedCorrection1(true);
                    toast.success("Applied client suggestion!");
                  }}
                  disabled={appliedCorrection1}
                  className="px-3 py-1.5 rounded-lg bg-white border border-[#E4D5BC] text-xs font-bold text-[#103B24] hover:bg-[#FAF5ED] transition-colors shrink-0 cursor-pointer disabled:opacity-50"
                >
                  {appliedCorrection1 ? "Applied" : "Apply"}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Detected Skills, Mapping & SkillTrace Preview */}
        <div className="lg:col-span-3 space-y-5">
          {/* Detected Skills (Editable) */}
          <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#103B24]">Detected Skills (Editable)</span>
              <span className="text-[10px] text-[#103B24]/60">Confidence</span>
            </div>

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

            <button
              type="button"
              onClick={() => {
                const newSkill = prompt("Enter additional carpentry skill (e.g. Mortise and Tenon, Veneering, CNC Cutting):");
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
              SkillTrace Preview <span className="font-normal text-[10px] text-[#103B24]/60">(How this appears)</span>
            </span>

            <div className="p-3 rounded-xl bg-[#FAF5ED] border border-[#E4D5BC] space-y-2">
              <div className="h-20 rounded-lg overflow-hidden border border-[#E4D5BC] bg-[#103B24]/5 flex items-center justify-center">
                <Hammer className="w-8 h-8 text-[#103B24]/40" />
              </div>
              <div>
                <h5 className="font-bold text-xs text-[#103B24]">{workTitle}</h5>
                <p className="text-[10px] text-[#103B24]/60 flex items-center gap-1 pt-0.5">
                  <MapPin className="w-2.5 h-2.5" /> {location} • {duration}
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

        <button
          type="button"
          disabled={isSubmitting}
          onClick={handleApprove}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#103B24] hover:bg-[#103B24]/90 text-white font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer disabled:opacity-70"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-[#CDE447]" />
              Saving Record...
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
  );
}
