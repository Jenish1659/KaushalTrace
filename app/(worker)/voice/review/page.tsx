"use client";

import React, { useState } from "react";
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
  Network 
} from "lucide-react";
import { ImagePlaceholder } from "@/components/shared/image-placeholder";
import { toast } from "sonner";

export default function VoiceReviewPage() {
  const router = useRouter();
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [appliedCorrection1, setAppliedCorrection1] = useState(false);
  const [appliedCorrection2, setAppliedCorrection2] = useState(false);

  const [skills, setSkills] = useState([
    { name: "Furniture Repair", confidence: 86, color: "bg-emerald-600" },
    { name: "Table Assembly", confidence: 98, color: "bg-emerald-700" },
    { name: "Wood Cutting", confidence: 72, color: "bg-amber-600" },
    { name: "Installation", confidence: 95, color: "bg-emerald-600" },
    { name: "Finishing", confidence: 93, color: "bg-emerald-600" },
  ]);

  const removeSkill = (name: string) => {
    setSkills(skills.filter((s) => s.name !== name));
  };

  const handleApprove = () => {
    toast.success("Record approved and saved to SkillTrace!", {
      description: "Updating your verified skills...",
    });
    setTimeout(() => {
      router.push("/records");
    }, 700);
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

            {/* Color-Coded Entity Transcript */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-[#103B24]">
                Carpenter's Work Description (Transcript)
              </div>
              <div className="p-3.5 rounded-xl bg-[#FAF5ED] border border-[#E4D5BC] text-xs text-[#103B24]/90 leading-relaxed space-y-1">
                <p>
                  "Today I completed a{" "}
                  <mark className="bg-emerald-100 text-emerald-900 px-1 py-0.5 rounded font-semibold">
                    dining table assembly
                  </mark>{" "}
                  at a customer's home in{" "}
                  <mark className="bg-amber-100 text-amber-900 px-1 py-0.5 rounded font-semibold">
                    Jaipur
                  </mark>
                  . I received a{" "}
                  <mark className="bg-orange-100 text-orange-900 px-1 py-0.5 rounded font-semibold">
                    ready-made table set
                  </mark>{" "}
                  with{" "}
                  <mark className="bg-orange-100 text-orange-900 px-1 py-0.5 rounded font-semibold">
                    four chairs
                  </mark>{" "}
                  and assembled it{" "}
                  <mark className="bg-emerald-100 text-emerald-900 px-1 py-0.5 rounded font-semibold">
                    on-site
                  </mark>
                  . I used a{" "}
                  <mark className="bg-yellow-100 text-yellow-900 px-1 py-0.5 rounded font-semibold">
                    screwdriver, Allen key and measuring tape
                  </mark>{" "}
                  for the fitting. The{" "}
                  <mark className="bg-orange-100 text-orange-900 px-1 py-0.5 rounded font-semibold">
                    installation took about 2 hours
                  </mark>
                  . I also{" "}
                  <mark className="bg-emerald-100 text-emerald-900 px-1 py-0.5 rounded font-semibold">
                    checked the finishing
                  </mark>
                  , tightened all joints, and made sure the table and chairs are stable and ready to use."
                </p>
              </div>
            </div>

            {/* Attached Evidence Thumbnails */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#103B24]">Attached Evidence (Optional)</span>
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
                AI Confidence: 92%
              </span>
            </div>

            {/* Field Rows */}
            <div className="space-y-2 text-xs">
              {[
                { label: "Work Title", val: "Dining Table Assembly", conf: "98%" },
                { label: "Work Type", val: "Installation", conf: "93%" },
                { label: "Tools Used", val: "Screwdriver, Allen Key, Measuring Tape", conf: "95%" },
                { label: "Materials", val: "Ready-made Table Set (1 Table, 4 Chairs)", conf: "94%" },
                { label: "Location", val: "Jaipur, Rajasthan", conf: "99%" },
                { label: "Date", val: "Jun 27, 2025", conf: "96%" },
                { label: "Duration", val: "2 hours", conf: "97%" },
                { label: "Customer", val: "Home Customer", conf: "87%" },
                {
                  label: "Notes",
                  val: "Assembled dining table and 4 chairs, checked finishing, tightened joints, and ensured stability.",
                  conf: "91%",
                },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between p-2 rounded-lg bg-[#FAF5ED]/60 border border-[#E4D5BC]/50 gap-2"
                >
                  <div className="w-24 font-semibold text-[#103B24]/70 shrink-0">
                    {row.label}
                  </div>
                  <div className="grow font-medium text-[#103B24] truncate">
                    {row.val}
                  </div>
                  <span className="text-[10px] font-bold text-emerald-700 shrink-0 flex items-center gap-0.5">
                    <Check className="w-3 h-3" />
                    {row.conf}
                  </span>
                </div>
              ))}
            </div>

            {/* Suggested Corrections */}
            <div className="space-y-2.5 pt-2 border-t border-[#E4D5BC]">
              <div className="text-xs font-bold text-[#103B24]">Suggested Corrections</div>

              {/* Suggestion 1 */}
              <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200 flex items-center justify-between gap-3 text-xs">
                <div className="space-y-0.5 min-w-0">
                  <p className="font-semibold text-[#103B24] truncate">
                    "Customer" is not clearly mentioned.
                  </p>
                  <p className="text-[11px] text-[#103B24]/65">
                    Suggested: Home Customer (or add customer name if available)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setAppliedCorrection1(true);
                    toast.success("Applied customer suggestion!");
                  }}
                  disabled={appliedCorrection1}
                  className="px-3 py-1.5 rounded-lg bg-white border border-[#E4D5BC] text-xs font-bold text-[#103B24] hover:bg-[#FAF5ED] transition-colors shrink-0 cursor-pointer disabled:opacity-50"
                >
                  {appliedCorrection1 ? "Applied" : "Apply"}
                </button>
              </div>

              {/* Suggestion 2 */}
              <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200 flex items-center justify-between gap-3 text-xs">
                <div className="space-y-0.5 min-w-0">
                  <p className="font-semibold text-[#103B24] truncate">
                    "Materials" could be more specific.
                  </p>
                  <p className="text-[11px] text-[#103B24]/65">
                    Suggested: Ready-made Dining Table Set (1 Table, 4 Chairs)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setAppliedCorrection2(true);
                    toast.success("Applied materials suggestion!");
                  }}
                  disabled={appliedCorrection2}
                  className="px-3 py-1.5 rounded-lg bg-white border border-[#E4D5BC] text-xs font-bold text-[#103B24] hover:bg-[#FAF5ED] transition-colors shrink-0 cursor-pointer disabled:opacity-50"
                >
                  {appliedCorrection2 ? "Applied" : "Apply"}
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
                        className="text-[#103B24]/40 hover:text-rose-600"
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
              onClick={() => toast.info("Select additional skills from taxonomy")}
              className="w-full py-1.5 px-3 rounded-lg border border-dashed border-[#E4D5BC] hover:border-[#103B24] text-xs font-semibold text-[#103B24] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Skill
            </button>
          </div>

          {/* Work-to-Skill Mapping Summary */}
          <div className="p-4 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-3">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#103B24]">
              <Network className="w-4 h-4 text-[#C56317]" />
              Work-to-Skill Mapping Summary
            </div>

            <div className="p-3 rounded-xl bg-[#FAF5ED] border border-[#E4D5BC] space-y-2">
              <div className="text-center pb-2 border-b border-[#E4D5BC]">
                <span className="text-xs font-bold text-[#103B24]">Dining Table Assembly</span>
              </div>
              <div className="grid grid-cols-2 gap-1 text-[10px] text-[#103B24]/80">
                <span className="flex items-center gap-1 font-semibold">
                  <Check className="w-3 h-3 text-emerald-600" /> Table Assembly
                </span>
                <span className="flex items-center gap-1 font-semibold">
                  <Check className="w-3 h-3 text-emerald-600" /> Installation
                </span>
                <span className="flex items-center gap-1 font-semibold">
                  <Check className="w-3 h-3 text-emerald-600" /> Furniture Repair
                </span>
                <span className="flex items-center gap-1 font-semibold">
                  <Check className="w-3 h-3 text-emerald-600" /> Finishing
                </span>
              </div>
            </div>
          </div>

          {/* SkillTrace Preview Card */}
          <div className="p-4 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-3">
            <span className="text-xs font-bold text-[#103B24]">
              SkillTrace Preview <span className="font-normal text-[10px] text-[#103B24]/60">(How this appears)</span>
            </span>

            <div className="p-3 rounded-xl bg-[#FAF5ED] border border-[#E4D5BC] space-y-2">
              <div className="h-20 rounded-lg overflow-hidden border border-[#E4D5BC]">
                <ImagePlaceholder label="Table Assembly" className="w-full h-full text-[8px]" />
              </div>
              <div>
                <h5 className="font-bold text-xs text-[#103B24]">Dining Table Assembly</h5>
                <p className="text-[10px] text-[#103B24]/60 flex items-center gap-1 pt-0.5">
                  <MapPin className="w-2.5 h-2.5" /> Jaipur • 2 hours
                </p>
              </div>
              <div className="flex flex-wrap gap-1 pt-1">
                <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[9px] font-semibold">
                  Furniture Repair
                </span>
                <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 text-[9px] font-semibold">
                  Table Assembly
                </span>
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
            Edit Details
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
          onClick={handleApprove}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#103B24] hover:bg-[#103B24]/90 text-white font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer"
        >
          <CheckCircle2 className="w-4 h-4 text-[#CDE447]" />
          Approve & Save Record
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
