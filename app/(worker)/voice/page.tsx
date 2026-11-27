"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  Mic, 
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
  Image as ImageIcon 
} from "lucide-react";
import { ImagePlaceholder } from "@/components/shared/image-placeholder";
import { toast } from "sonner";

export default function AddWorkVoicePage() {
  const router = useRouter();
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [timer, setTimer] = useState("00:48 / 05:00");
  const [transcription, setTranscription] = useState(
    "Today I repaired a dining table at the customer's home. I fixed the loose legs, tightened the joints, and polished the surface. It took around 2 hours and I used wood glue, screws, and sandpaper."
  );
  const [isEditingTranscript, setIsEditingTranscript] = useState(false);

  // Manual Form States
  const [workTitle, setWorkTitle] = useState("Dining Table Repair");
  const [workType, setWorkType] = useState("Furniture Repair");
  const [customerName, setCustomerName] = useState("Mr. Suresh Sharma");
  const [location, setLocation] = useState("Jaipur, Rajasthan");
  const [date, setDate] = useState("2025-06-27");
  const [duration, setDuration] = useState("2 Hours");
  const [materials, setMaterials] = useState(["Wood Glue", "Screws", "Sandpaper"]);
  const [newMaterial, setNewMaterial] = useState("");
  const [notes, setNotes] = useState(
    "Fixed loose table legs, tightened all joints and polished the surface."
  );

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

  const handleSendToReview = () => {
    toast.success("Work description processed by AI!", {
      description: "Redirecting to AI Review & Confirm...",
    });
    router.push("/voice/review");
  };

  const handleSaveDraft = () => {
    toast.success("Draft saved successfully!");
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

              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-[#E4D5BC] bg-[#FAF5ED] text-xs font-semibold text-[#103B24]">
                <Globe className="w-3.5 h-3.5 text-[#C56317]" />
                English
              </div>
            </div>

            {/* Waveform Visualization & Mic Center */}
            <div className="py-6 flex flex-col items-center justify-center space-y-4">
              <div className="w-full flex items-center justify-center gap-1.5 h-14 px-4">
                {[15, 25, 45, 60, 35, 75, 90, 50, 80, 100, 70, 45, 30, 65, 85, 40, 20].map((h, i) => (
                  <div
                    key={i}
                    className="w-1.5 bg-[#C56317] rounded-full transition-all duration-200"
                    style={{ height: `${h}%` }}
                  />
                ))}
                {/* Central Mic Button */}
                <button
                  type="button"
                  onClick={() => setIsRecording(!isRecording)}
                  className={`w-14 h-14 rounded-full mx-2 flex items-center justify-center shadow-lg transition-transform hover:scale-105 cursor-pointer ${
                    isRecording
                      ? "bg-rose-600 text-white"
                      : "bg-[#103B24] text-[#CDE447] ring-4 ring-[#CDE447]/30"
                  }`}
                >
                  <Mic className="w-6 h-6" />
                </button>
                {[20, 40, 85, 65, 30, 45, 70, 100, 80, 50, 90, 75, 35, 60, 45, 25, 15].map((h, i) => (
                  <div
                    key={i}
                    className="w-1.5 bg-[#C56317] rounded-full transition-all duration-200"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>

              <div className="text-xs font-mono font-bold text-[#103B24]">{timer}</div>

              {/* Pause & Stop Buttons */}
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsPaused(!isPaused)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#E4D5BC] bg-white hover:bg-[#FAF5ED] text-xs font-semibold text-[#103B24] cursor-pointer"
                >
                  <Pause className="w-3.5 h-3.5 fill-current" />
                  {isPaused ? "Resume" : "Pause"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsRecording(false);
                    toast.info("Recording stopped");
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-xs font-semibold text-rose-700 cursor-pointer"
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
                  <div className="font-bold text-xs text-[#103B24]">Live Transcription</div>
                  <span className="inline-flex items-center gap-1 text-[10px] text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                    Transcribing...
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsEditingTranscript(!isEditingTranscript)}
                  className="text-[#103B24]/50 hover:text-[#103B24] transition-colors"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
              </div>

              {isEditingTranscript ? (
                <textarea
                  value={transcription}
                  onChange={(e) => setTranscription(e.target.value)}
                  className="w-full text-xs text-[#103B24] bg-white border border-[#E4D5BC] p-2.5 rounded-lg focus:outline-none focus:border-[#103B24]"
                  rows={3}
                />
              ) : (
                <p className="text-xs text-[#103B24]/80 leading-relaxed italic">
                  "{transcription}"
                </p>
              )}
            </div>

            {/* Suggested Skills */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#103B24]">Suggested Skills</span>
                <span className="text-[10px] text-[#103B24]/50">Based on your work description</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  "Furniture Repair",
                  "Table Assembly",
                  "Wood Cutting",
                  "Installation",
                ].map((sk) => (
                  <span
                    key={sk}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#103B24]/5 border border-[#103B24]/20 text-[#103B24] text-xs font-semibold"
                  >
                    <Check className="w-3.5 h-3.5 text-emerald-600 stroke-3" />
                    {sk}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Example Work Templates */}
          <div className="p-6 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-bold text-xs text-[#103B24]">Recent Example Work Templates</h4>
                <p className="text-[11px] text-[#103B24]/60">Use a template to quickly add similar work</p>
              </div>
              <span className="text-[11px] font-bold text-[#103B24] hover:underline cursor-pointer">
                View All →
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                {
                  title: "Dining Table Repair",
                  sub: "Repair, joint fixing and polishing",
                },
                {
                  title: "Wardrobe Installation",
                  sub: "Installation and alignment",
                },
                {
                  title: "Chair Assembly",
                  sub: "Assembly and finishing",
                },
              ].map((tpl) => (
                <div
                  key={tpl.title}
                  className="p-3 rounded-xl bg-[#FAF5ED] border border-[#E4D5BC]/70 space-y-2 flex flex-col justify-between"
                >
                  <div className="h-16 rounded-lg overflow-hidden border border-[#E4D5BC]">
                    <ImagePlaceholder label="Template Work" className="w-full h-full text-[8px]" />
                  </div>
                  <div>
                    <h5 className="font-bold text-xs text-[#103B24] truncate">{tpl.title}</h5>
                    <p className="text-[10px] text-[#103B24]/60 line-clamp-1">{tpl.sub}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setWorkTitle(tpl.title);
                      toast.info(`Applied template: ${tpl.title}`);
                    }}
                    className="text-[10px] font-bold text-[#C56317] hover:underline text-left cursor-pointer"
                  >
                    Use Template →
                  </button>
                </div>
              ))}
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
                <option>Furniture Repair</option>
                <option>Table Assembly</option>
                <option>Wood Cutting</option>
                <option>Installation</option>
                <option>Custom Wood Work</option>
              </select>
            </div>

            {/* Customer Name */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#103B24]">Customer Name *</label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white border border-[#E4D5BC] text-xs text-[#103B24] focus:outline-none focus:border-[#103B24]"
              />
            </div>

            {/* Location */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#103B24]">Location *</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white border border-[#E4D5BC] text-xs text-[#103B24] focus:outline-none focus:border-[#103B24]"
              />
            </div>

            {/* Date */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#103B24]">Date *</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white border border-[#E4D5BC] text-xs text-[#103B24] focus:outline-none focus:border-[#103B24]"
              />
            </div>

            {/* Duration */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#103B24]">Duration *</label>
              <input
                type="text"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white border border-[#E4D5BC] text-xs text-[#103B24] focus:outline-none focus:border-[#103B24]"
              />
            </div>
          </div>

          {/* Materials Used Tags */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#103B24]">Materials Used</label>
            <div className="flex flex-wrap items-center gap-1.5 p-2 rounded-xl border border-[#E4D5BC] bg-white">
              {materials.map((m) => (
                <span
                  key={m}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-medium"
                >
                  {m}
                  <button
                    type="button"
                    onClick={() => removeMaterial(m)}
                    className="hover:text-emerald-950"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
              <input
                type="text"
                value={newMaterial}
                onChange={(e) => setNewMaterial(e.target.value)}
                onKeyDown={addMaterial}
                placeholder="Add material and press Enter..."
                className="text-xs text-[#103B24] placeholder:text-[#103B24]/40 grow focus:outline-none px-2 py-1"
              />
            </div>
          </div>

          {/* Notes */}
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-[#103B24]">Notes</label>
              <span className="text-[10px] text-[#103B24]/40">{notes.length} / 300</span>
            </div>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full p-2.5 rounded-xl bg-white border border-[#E4D5BC] text-xs text-[#103B24] focus:outline-none focus:border-[#103B24]"
            />
          </div>

          {/* Upload Photos Section */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-[#103B24]">Upload Photos</label>
              <span className="text-[10px] text-[#103B24]/50">Max 5 photos as evidence</span>
            </div>

            <div className="grid grid-cols-4 gap-2.5">
              {[1, 2, 3].map((num) => (
                <div
                  key={num}
                  className="relative rounded-xl overflow-hidden border border-[#E4D5BC] aspect-square group"
                >
                  <ImagePlaceholder label={`Proof ${num}`} className="w-full h-full text-[8px]" />
                  <button
                    type="button"
                    className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => toast.info("Opening photo picker...")}
                className="rounded-xl border-2 border-dashed border-[#E4D5BC] hover:border-[#103B24] text-[#103B24]/50 hover:text-[#103B24] flex flex-col items-center justify-center text-center p-2 transition-colors cursor-pointer aspect-square"
              >
                <Plus className="w-4 h-4" />
                <span className="text-[10px] font-semibold mt-1">Add Photo</span>
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between pt-3 border-t border-[#E4D5BC]">
            <button
              type="button"
              onClick={handleSaveDraft}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#E4D5BC] bg-white hover:bg-[#FAF5ED] text-xs font-semibold text-[#103B24] transition-colors cursor-pointer"
            >
              <Save className="w-4 h-4" />
              Save Draft
            </button>

            <button
              type="button"
              onClick={handleSendToReview}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#103B24] hover:bg-[#103B24]/90 text-white text-xs font-bold transition-all shadow-sm cursor-pointer"
            >
              <Send className="w-3.5 h-3.5 text-[#CDE447]" />
              Send for AI Review
              <span>→</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
