"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  UploadCloud, 
  Trash2, 
  Link as LinkIcon, 
  CheckCircle2, 
  Search, 
  FileText, 
  Play, 
  Video, 
  Mic, 
  Calendar, 
  ChevronDown, 
  ChevronUp, 
  ChevronLeft, 
  ChevronRight, 
  Eye, 
  ExternalLink, 
  MoreHorizontal, 
  Check, 
  Sparkles, 
  File, 
  Layers,
  PlusCircle,
  ImageIcon,
  X
} from "lucide-react";
import { toast } from "sonner";
import { VoiceInputButton } from "@/components/ui/voice-input-button";
import { useLanguage } from "@/lib/i18n/language-context";

export interface EvidenceItem {
  id: string;
  name: string;
  type: "photo" | "video" | "document" | "audio";
  date: string;
  thumb: string;
  previewLarge: string;
  verified: boolean;
  size: string;
  format: string;
  workRecord: string;
}

export default function MyEvidencePage() {
  const { translateText } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [activeTab, setActiveTab] = useState<"all" | "photo" | "video" | "document" | "audio">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [evidenceItems, setEvidenceItems] = useState<EvidenceItem[]>([]);
  const [selectedPreview, setSelectedPreview] = useState<EvidenceItem | null>(null);

  // Load real records on mount and map any associated evidence photos
  useEffect(() => {
    async function loadEvidence() {
      try {
        const res = await fetch("/api/work-records");
        const json = await res.json();
        if (json.success && Array.isArray(json.data)) {
          const loaded: EvidenceItem[] = [];
          json.data.forEach((r: any) => {
            const formattedDate = r.created_at ? new Date(r.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric" }) : "Recent";
            const jobTitle = r.work_title || "Carpentry Work";

            // If multiple real evidence images were uploaded
            if (Array.isArray(r.evidence_images) && r.evidence_images.length > 0) {
              r.evidence_images.forEach((imgUrl: string, idx: number) => {
                loaded.push({
                  id: `ev-${r.id}-img-${idx}`,
                  name: `${jobTitle.toLowerCase().replace(/\s+/g, "_")}_photo_${idx + 1}.jpg`,
                  type: "photo",
                  date: formattedDate,
                  thumb: imgUrl,
                  previewLarge: imgUrl,
                  verified: r.record_status === "verified",
                  size: "2.1 MB",
                  format: "JPG",
                  workRecord: `${jobTitle} (${r.id})`,
                });
              });
            } else if (r.thumbnail || r.imageSrc) {
              loaded.push({
                id: `ev-${r.id}`,
                name: `${jobTitle.toLowerCase().replace(/\s+/g, "_")}_proof.jpg`,
                type: "photo",
                date: formattedDate,
                thumb: r.thumbnail || r.imageSrc || "/images/carpenter/thumb_dining_table.png",
                previewLarge: r.thumbnail || r.imageSrc || "/images/carpenter/dt_hero_large.png",
                verified: r.record_status === "verified",
                size: "2.4 MB",
                format: "JPG",
                workRecord: `${jobTitle} (${r.id})`,
              });
            }

            // If authentic audio was recorded and saved
            if (r.audio_url) {
              loaded.push({
                id: `ev-${r.id}-audio`,
                name: `${jobTitle.toLowerCase().replace(/\s+/g, "_")}_voice_note.webm`,
                type: "audio",
                date: formattedDate,
                thumb: "/images/carpenter/thumb_dining_table.png",
                previewLarge: r.audio_url,
                verified: r.record_status === "verified",
                size: "650 KB",
                format: "WEBM",
                workRecord: `${jobTitle} (${r.id})`,
              });
            }
          });
          setEvidenceItems(loaded);
        }
      } catch (err) {
        console.error("Failed to load evidence:", err);
      }
    }
    loadEvidence();
  }, []);

  // Handle direct file upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const isImg = file.type.startsWith("image/");
      const isVid = file.type.startsWith("video/");
      const isAud = file.type.startsWith("audio/");
      const type: EvidenceItem["type"] = isImg ? "photo" : isVid ? "video" : isAud ? "audio" : "document";
      const fileUrl = URL.createObjectURL(file);
      const sizeStr = `${(file.size / (1024 * 1024)).toFixed(1)} MB`;
      const formatStr = file.name.split(".").pop()?.toUpperCase() || (isImg ? "JPG" : "PDF");

      const newItem: EvidenceItem = {
        id: `ev-${Date.now()}`,
        name: file.name,
        type,
        date: "Today",
        thumb: isImg ? fileUrl : "/images/admin/ev_work_report.png",
        previewLarge: isImg ? fileUrl : "/images/admin/ev_work_report.png",
        verified: false,
        size: sizeStr,
        format: formatStr,
        workRecord: "Direct Upload / General Evidence",
      };

      setEvidenceItems((prev) => [newItem, ...prev]);

      // Sync with Admin evidence endpoint
      fetch("/api/admin/data", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resource: "evidence",
          item: {
            id: `EV-${Date.now().toString().slice(-4)}`,
            title: file.name.replace(/\.[^/.]+$/, ""),
            recordId: "Direct Upload",
            type: isImg ? "image" : "pdf",
            fileTypeLabel: `${isImg ? "Image" : "Document"} (${sizeStr})`,
            imageSrc: isImg ? fileUrl : "/images/admin/ev_work_report.png",
            submittedDate: "Just now",
            status: "Under Review",
            uploadedBy: "Artisan Craftsman",
            workerId: "KT-ART-0000001",
            description: "Direct proof file uploaded from Artisan Evidence Vault.",
            source: "Worker Vault Upload",
            visibility: "Verified Users",
          },
        }),
      }).catch(() => {});

      toast.success(`Uploaded "${file.name}" successfully!`);
    }
  };

  const handleDeleteItem = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setEvidenceItems((prev) => prev.filter((item) => item.id !== id));
    toast.info("Evidence item removed.");
  };

  const filteredItems = evidenceItems.filter((item) => {
    const matchesTab = activeTab === "all" || item.type === activeTab;
    const matchesQuery = !searchQuery || item.name.toLowerCase().includes(searchQuery.toLowerCase()) || item.workRecord.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesQuery;
  });

  const totalCount = evidenceItems.length;
  const photoCount = evidenceItems.filter((i) => i.type === "photo").length;
  const videoCount = evidenceItems.filter((i) => i.type === "video").length;
  const docCount = evidenceItems.filter((i) => i.type === "document").length;
  const audioCount = evidenceItems.filter((i) => i.type === "audio").length;
  const verifiedCount = evidenceItems.filter((i) => i.verified).length;

  // Group filtered items by work record
  const groupedByRecord: Record<string, EvidenceItem[]> = {};
  filteredItems.forEach((item) => {
    if (!groupedByRecord[item.workRecord]) {
      groupedByRecord[item.workRecord] = [];
    }
    groupedByRecord[item.workRecord].push(item);
  });

  return (
    <div className="space-y-6 max-w-[1520px] mx-auto pb-12">
      {/* 1. Header Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-linear-to-r from-[#FAF5ED] via-[#F8F1E7] to-[#E9DCB8] border border-[#E8DEC8] shadow-xs min-h-[145px] p-6 sm:p-7 flex flex-col justify-center">
        <div className="relative z-10 max-w-[500px] space-y-2">
          <h1 className="text-2xl sm:text-3xl font-serif text-[#103B24] tracking-tight">{translateText("My Evidence Vault")}</h1>
          <p className="text-xs sm:text-sm text-[#103B24]/80 font-normal leading-relaxed">
            {translateText("Photos, videos, audio notes, and documents that verify your craftsmanship.")}
          </p>
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#103B24] hover:bg-[#154E30] text-white font-bold text-xs shadow-sm transition-colors cursor-pointer"
            >
              <UploadCloud className="w-4 h-4 text-[#CDE447]" />
              <span>{translateText("Upload Proof File")}</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              onChange={handleFileUpload}
              className="hidden"
              accept="image/*,.pdf,video/*,audio/*"
            />
            <Link
              href="/voice"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-[#FAF5ED] text-[#103B24] border border-[#103B24]/30 font-semibold text-xs transition-colors"
            >
              <PlusCircle className="w-3.5 h-3.5 text-[#103B24]" />
              <span>{translateText("Record Work with Photos")}</span>
            </Link>
          </div>
        </div>

        {/* Right Graphic */}
        <div className="absolute right-0 top-0 bottom-0 pointer-events-none hidden md:flex items-center justify-end overflow-hidden">
          <Image
            src="/images/dashboard/carpenter-banner-transparent.png"
            alt="Master Carpenter at Work Bench"
            width={715}
            height={199}
            className="h-full w-auto object-contain object-right"
            priority
          />
        </div>
      </section>

      {/* 2. Metric Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
        <div className="p-4 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs space-y-1">
          <span className="text-[11px] font-semibold text-[#103B24]/70">Total Files</span>
          <div className="text-2xl font-extrabold text-[#103B24]">{totalCount}</div>
        </div>
        <div className="p-4 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs space-y-1">
          <span className="text-[11px] font-semibold text-[#103B24]/70">Photos</span>
          <div className="text-2xl font-extrabold text-[#C56317]">{photoCount}</div>
        </div>
        <div className="p-4 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs space-y-1">
          <span className="text-[11px] font-semibold text-[#103B24]/70">Videos</span>
          <div className="text-2xl font-extrabold text-[#103B24]">{videoCount}</div>
        </div>
        <div className="p-4 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs space-y-1">
          <span className="text-[11px] font-semibold text-[#103B24]/70">Documents</span>
          <div className="text-2xl font-extrabold text-[#103B24]">{docCount}</div>
        </div>
        <div className="p-4 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs space-y-1">
          <span className="text-[11px] font-semibold text-[#103B24]/70">Audio Notes</span>
          <div className="text-2xl font-extrabold text-[#103B24]">{audioCount}</div>
        </div>
        <div className="p-4 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs space-y-1">
          <span className="text-[11px] font-semibold text-[#166534]">Verified Proof</span>
          <div className="text-2xl font-extrabold text-[#166534]">{verifiedCount}</div>
        </div>
      </div>

      {/* 3. Filter Pills & Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-[#E8DEC8] shadow-xs">
        <div className="flex items-center gap-1.5 flex-wrap text-xs">
          {[
            { label: `All Files (${totalCount})`, key: "all" },
            { label: `Photos (${photoCount})`, key: "photo" },
            { label: `Videos (${videoCount})`, key: "video" },
            { label: `Documents (${docCount})`, key: "document" },
            { label: `Audio (${audioCount})`, key: "audio" },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key as any)}
              className={`px-3.5 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
                activeTab === tab.key
                  ? "bg-[#103B24] text-white shadow-xs"
                  : "bg-[#FAF5ED] text-[#103B24]/80 hover:bg-[#F2ECE1]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-[#103B24]/40 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search evidence files..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-9 py-1.5 rounded-xl border border-[#E8DEC8] bg-[#FAF5ED]/50 text-xs text-[#103B24] placeholder-[#103B24]/40 focus:bg-white focus:outline-none"
          />
          <div className="absolute right-1.5 top-1/2 -translate-y-1/2">
            <VoiceInputButton
              onTranscript={(txt) => setSearchQuery(txt)}
              size="sm"
              ariaLabel="Voice search evidence"
            />
          </div>
        </div>
      </div>

      {/* 4. Evidence Content (Zero-Baseline or Grouped Grid) */}
      {totalCount === 0 ? (
        /* Zero-Baseline Empty Vault State */
        <div className="p-12 text-center rounded-3xl bg-white border border-[#E8DEC8] shadow-xs space-y-4">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#FAF5ED] border-2 border-[#103B24] flex items-center justify-center text-[#103B24]">
            <UploadCloud className="w-8 h-8 text-[#103B24]" />
          </div>
          <div className="space-y-1.5 max-w-md mx-auto">
            <h3 className="font-bold text-lg text-[#103B24]">Your Evidence Vault is Ready</h3>
            <p className="text-xs text-[#103B24]/70 leading-relaxed">
              No evidence files or photos uploaded yet. When you record woodworking jobs via voice or upload photos here, your evidence will automatically group by project and verify your skills.
            </p>
          </div>
          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#103B24] hover:bg-[#154E30] text-white font-bold text-xs shadow-sm transition-colors cursor-pointer"
            >
              <UploadCloud className="w-4 h-4 text-[#CDE447]" />
              <span>Upload Photo or Receipt</span>
            </button>
            <Link
              href="/voice"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#FAF5ED] hover:bg-[#F2ECE1] text-[#103B24] border border-[#E8DEC8] font-bold text-xs transition-colors"
            >
              <PlusCircle className="w-4 h-4 text-[#103B24]" />
              <span>Record Job via Voice</span>
            </Link>
          </div>
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="p-10 text-center rounded-2xl bg-white border border-[#E8DEC8]">
          <p className="text-xs text-[#103B24]/70">No evidence matches your current filter or search query.</p>
        </div>
      ) : (
        /* Populated Groups by Work Record */
        <div className="space-y-6">
          {Object.entries(groupedByRecord).map(([recordTitle, items]) => (
            <div key={recordTitle} className="p-5 rounded-3xl bg-white border border-[#E8DEC8] shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-[#E8DEC8]/80 pb-3">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#103B24]" />
                  <h3 className="font-bold text-sm text-[#103B24]">{recordTitle}</h3>
                  <span className="text-[11px] font-semibold text-[#103B24]/60">({items.length} files)</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setSelectedPreview(item)}
                    className="p-2.5 rounded-2xl border border-[#E8DEC8] hover:border-[#103B24] transition-all bg-[#FAF5ED]/30 hover:bg-white hover:shadow-xs cursor-pointer flex flex-col justify-between space-y-2 group"
                  >
                    <div className="relative h-36 w-full rounded-xl overflow-hidden bg-[#FAF5ED] border border-[#E8DEC8]">
                      {item.type === "photo" ? (
                        <Image src={item.thumb} alt={item.name} fill className="object-cover group-hover:scale-105 transition-transform" />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-3 text-center space-y-1">
                          <FileText className="w-8 h-8 text-[#103B24]" />
                          <span className="text-[10px] font-bold text-[#103B24] uppercase">{item.format}</span>
                        </div>
                      )}
                      {item.verified && (
                        <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-[#103B24] text-[#CDE447] text-[9px] font-bold shadow-xs">
                          ✓ Verified
                        </span>
                      )}
                    </div>

                    <div className="space-y-1">
                      <h4 className="font-bold text-xs text-[#103B24] truncate">{item.name}</h4>
                      <div className="flex items-center justify-between text-[10px] text-[#103B24]/60">
                        <span>{item.date} • {item.size}</span>
                        <button
                          type="button"
                          onClick={(e) => handleDeleteItem(item.id, e)}
                          className="hover:text-rose-600 p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 5. Lightbox Modal */}
      {selectedPreview && (
        <div
          onClick={() => setSelectedPreview(null)}
          className="fixed inset-0 bg-black/70 backdrop-blur-xs z-50 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-lg w-full overflow-hidden border border-[#E8DEC8] shadow-2xl space-y-4 p-5"
          >
            <div className="flex items-center justify-between border-b border-[#E8DEC8] pb-3">
              <div>
                <h3 className="font-bold text-sm text-[#103B24]">{selectedPreview.name}</h3>
                <p className="text-[11px] text-[#103B24]/60">{selectedPreview.workRecord}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPreview(null)}
                className="w-8 h-8 rounded-full bg-[#FAF5ED] hover:bg-[#F2ECE1] flex items-center justify-center text-[#103B24] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative h-64 w-full rounded-2xl overflow-hidden bg-[#FAF5ED] border border-[#E8DEC8]">
              {selectedPreview.type === "photo" ? (
                <Image src={selectedPreview.previewLarge} alt={selectedPreview.name} fill className="object-contain" />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-center space-y-2">
                  <FileText className="w-12 h-12 text-[#103B24]" />
                  <span className="font-bold text-xs text-[#103B24]">{selectedPreview.name}</span>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between text-xs text-[#103B24]/70 pt-1">
              <span>Format: {selectedPreview.format} ({selectedPreview.size})</span>
              <span>Added: {selectedPreview.date}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
