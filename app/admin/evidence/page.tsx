"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  ImageIcon, 
  Layers, 
  FileText, 
  AlertTriangle, 
  Filter, 
  Grid, 
  List, 
  CheckCircle2, 
  Clock, 
  ChevronLeft, 
  ChevronRight, 
  Maximize2, 
  Check, 
  Flag, 
  RotateCcw, 
  Upload, 
  ExternalLink,
  TrendingUp,
  TrendingDown,
  User,
  ShieldCheck
} from "lucide-react";
import { toast } from "sonner";
import { AdminBanner } from "@/components/admin/admin-banner";
import { AdminService, AdminEvidenceItem } from "@/lib/services/admin.service";

export default function AdminEvidencePage() {
  const [evidenceItems, setEvidenceItems] = useState<AdminEvidenceItem[]>(AdminService.evidenceItems);
  const [selectedId, setSelectedId] = useState<string>("EV-01");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedFileType, setSelectedFileType] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");

  const selectedItem = evidenceItems.find((e) => e.id === selectedId) || evidenceItems[0];

  const filteredItems = evidenceItems.filter((e) => {
    const matchesType = selectedFileType === "All" || (selectedFileType === "Images" ? e.type === "image" : e.type === "pdf");
    const matchesStatus = selectedStatus === "All" || e.status === selectedStatus;
    return matchesType && matchesStatus;
  });

  const handleUpdateStatus = (status: AdminEvidenceItem["status"]) => {
    AdminService.updateEvidence(selectedItem.id, { status });
    setEvidenceItems([...AdminService.evidenceItems]);
    if (status === "Approved") toast.success(`Evidence ${selectedItem.title} approved!`);
    else if (status === "Flagged") toast.warning(`Evidence ${selectedItem.title} flagged for review.`);
    else toast.info(`Update requested for ${selectedItem.title}.`);
  };

  const handleUploadNewEvidence = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const isImg = file.type.startsWith("image/");
      const fakeUrl = URL.createObjectURL(file);
      const newItem: AdminEvidenceItem = {
        id: `EV-${Date.now().toString().slice(-4)}`,
        title: file.name.replace(/\.[^/.]+$/, ""),
        recordId: "WR-10459",
        type: isImg ? "image" : "pdf",
        fileTypeLabel: `${isImg ? "Image" : "Document"} (${(file.size / (1024 * 1024)).toFixed(1)} MB)`,
        imageSrc: isImg ? fakeUrl : "/images/admin/ev_work_report.png",
        submittedDate: "Just now",
        status: "Under Review",
        uploadedBy: "Ramesh Yadav",
        workerId: "W-3284",
        description: "Newly uploaded evidence asset awaiting verification.",
        source: "Admin Direct Upload",
        visibility: "Verified Users (Admin, Verifiers, Supervisors)",
      };
      AdminService.addEvidence(newItem);
      setEvidenceItems([...AdminService.evidenceItems]);
      setSelectedId(newItem.id);
      toast.success("New evidence item uploaded successfully!");
    }
  };

  return (
    <div className="space-y-6 min-w-0">
      {/* Top Banner */}
      <AdminBanner
        titleDark="Evidence"
        titleOrange="Library"
        subtitle="Browse, review, and manage evidence (photos, documents, and certificates) linked to work records."
      />

      {/* 4 Metric Summary Cards matching Admin ui 5.png */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        {/* Total Evidence Items */}
        <div className="p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-[#4D6354]">Total Evidence Items</span>
            <div className="text-3xl font-extrabold text-[#112419]">9,736</div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="w-11 h-11 rounded-xl bg-[#E8F2EC] text-[#103B24] flex items-center justify-center shrink-0">
              <ImageIcon className="w-5 h-5 text-[#103B24]" />
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#103B24] bg-[#E8F2EC] px-2 py-0.5 rounded-full">
              <TrendingUp className="w-3 h-3 text-[#103B24]" />
              +9.4%
            </span>
          </div>
        </div>

        {/* Images */}
        <div className="p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-[#4D6354]">Images</span>
            <div className="text-3xl font-extrabold text-[#112419]">7,861</div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="w-11 h-11 rounded-xl bg-[#FBEFEA] text-[#D45B28] flex items-center justify-center shrink-0">
              <Layers className="w-5 h-5 text-[#D45B28]" />
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#D45B28] bg-[#FBEFEA] px-2 py-0.5 rounded-full">
              <TrendingUp className="w-3 h-3 text-[#D45B28]" />
              +10.8%
            </span>
          </div>
        </div>

        {/* Documents */}
        <div className="p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-[#4D6354]">Documents</span>
            <div className="text-3xl font-extrabold text-[#112419]">1,645</div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="w-11 h-11 rounded-xl bg-[#F4F3E8] text-[#5A681B] flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5 text-[#5A681B]" />
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#5A681B] bg-[#F4F3E8] px-2 py-0.5 rounded-full">
              <TrendingUp className="w-3 h-3 text-[#5A681B]" />
              +4.2%
            </span>
          </div>
        </div>

        {/* Flagged Uploads */}
        <div className="p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-[#4D6354]">Flagged Uploads</span>
            <div className="text-3xl font-extrabold text-[#112419]">186</div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="w-11 h-11 rounded-xl bg-[#FDF0ED] text-[#D45B28] flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5 text-[#D45B28]" />
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#D45B28] bg-[#FDF0ED] px-2 py-0.5 rounded-full">
              <TrendingUp className="w-3 h-3 text-[#D45B28]" />
              +12.1%
            </span>
          </div>
        </div>
      </div>

      {/* Filter Row matching Admin ui 5.png */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2 flex-wrap text-xs">
          <span className="font-semibold text-[#112419] flex items-center gap-1">
            <Filter className="w-3.5 h-3.5 text-[#103B24]" />
            Filters:
          </span>

          <select
            value={selectedFileType}
            onChange={(e) => setSelectedFileType(e.target.value)}
            className="py-1.5 px-3 rounded-xl border border-[#E8DEC8] bg-white font-medium text-[#112419] cursor-pointer"
          >
            <option value="All">All File Types ∨</option>
            <option value="Images">Images</option>
            <option value="Documents">Documents</option>
          </select>

          <select className="py-1.5 px-3 rounded-xl border border-[#E8DEC8] bg-white font-medium text-[#112419] cursor-pointer">
            <option>All Dates ∨</option>
          </select>

          <select className="py-1.5 px-3 rounded-xl border border-[#E8DEC8] bg-white font-medium text-[#112419] cursor-pointer">
            <option>All Workers ∨</option>
          </select>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="py-1.5 px-3 rounded-xl border border-[#E8DEC8] bg-white font-medium text-[#112419] cursor-pointer"
          >
            <option value="All">All Statuses ∨</option>
            <option value="Approved">Approved</option>
            <option value="Under Review">Under Review</option>
            <option value="Flagged">Flagged</option>
          </select>
        </div>

        <div className="flex items-center gap-3">
          {/* Upload New Evidence Button */}
          <label className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#103B24] hover:bg-[#154E30] text-white text-xs font-bold transition-colors shadow-2xs cursor-pointer">
            <Upload className="w-3.5 h-3.5 text-[#CDE447]" />
            <span>Upload Evidence</span>
            <input type="file" onChange={handleUploadNewEvidence} className="hidden" />
          </label>

          {/* Grid / List View Toggle */}
          <div className="flex items-center rounded-xl border border-[#E8DEC8] bg-white p-0.5">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                viewMode === "grid" ? "bg-[#103B24] text-white" : "text-[#4D6354] hover:text-[#112419]"
              }`}
            >
              <Grid className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                viewMode === "list" ? "bg-[#103B24] text-white" : "text-[#4D6354] hover:text-[#112419]"
              }`}
            >
              <List className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main 2-Column Layout matching Admin ui 5.png */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Column: 12 Evidence Cards Grid (8 cols) */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3">
          {filteredItems.map((item) => {
            const isSelected = selectedId === item.id;
            return (
              <div
                key={item.id}
                onClick={() => setSelectedId(item.id)}
                className={`p-2.5 rounded-2xl bg-white border transition-all cursor-pointer flex flex-col justify-between space-y-2.5 ${
                  isSelected
                    ? "border-[#103B24] ring-2 ring-[#103B24]/20 shadow-md"
                    : "border-[#E8DEC8] hover:border-[#103B24]/40 hover:shadow-xs"
                }`}
              >
                {/* Thumbnail Card */}
                <div className="relative h-28 w-full rounded-xl overflow-hidden border border-[#E8DEC8]/80 bg-[#FAF7F2]">
                  <Image
                    src={item.imageSrc}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                  {/* Top Checkmark Badge if selected */}
                  {isSelected && (
                    <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[#103B24] text-white flex items-center justify-center text-xs font-bold shadow-xs">
                      ✓
                    </div>
                  )}
                  {/* Type icon top left */}
                  <div className="absolute top-2 left-2 p-1 rounded-md bg-black/40 text-white backdrop-blur-xs">
                    {item.type === "image" ? <ImageIcon className="w-3 h-3" /> : <FileText className="w-3 h-3" />}
                  </div>
                </div>

                {/* Card Info */}
                <div className="space-y-1">
                  <h4 className="font-bold text-xs text-[#112419] truncate leading-tight">
                    {item.title}
                  </h4>
                  <div className="text-[10px] text-[#4D6354] font-medium flex items-center gap-1">
                    <span>🔗</span> {item.recordId}
                  </div>
                  <div className="flex items-center justify-between text-[10px] pt-0.5">
                    <span className="text-[#4D6354]">{item.submittedDate}</span>
                    {item.status === "Approved" && (
                      <span className="px-1.5 py-0.5 rounded-md bg-[#EDF5F0] text-[#103B24] font-semibold text-[9px]">
                        Approved
                      </span>
                    )}
                    {item.status === "Under Review" && (
                      <span className="px-1.5 py-0.5 rounded-md bg-[#FDF6ED] text-[#D45B28] font-semibold text-[9px]">
                        Under Review
                      </span>
                    )}
                    {item.status === "Flagged" && (
                      <span className="px-1.5 py-0.5 rounded-md bg-[#FDF0ED] text-[#D45B28] font-semibold text-[9px]">
                        Flagged
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Evidence Detail Panel (4 cols) matching Admin ui 5.png */}
        <div className="lg:col-span-4 p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-[#E8DEC8]/80 pb-3">
            <div>
              <div className="flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-[#103B24]" />
                <h3 className="font-bold text-sm text-[#112419]">{selectedItem.title}</h3>
              </div>
              <p className="text-[11px] text-[#4D6354]">
                {selectedItem.recordId} • Evidence Item
              </p>
            </div>
            <span className="text-[11px] font-bold text-[#103B24] bg-[#EDF5F0] px-2.5 py-0.5 rounded-full flex items-center gap-1">
              ✓ {selectedItem.status}
            </span>
          </div>

          {/* Large Preview Carousel Box */}
          <div className="relative h-48 w-full rounded-xl overflow-hidden border border-[#E8DEC8] bg-[#FAF7F2]">
            <Image
              src={selectedItem.imageSrc}
              alt={selectedItem.title}
              fill
              className="object-cover"
            />
            {/* Carousel Navigation Arrows */}
            <button
              type="button"
              className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white/80 hover:bg-white text-[#112419] flex items-center justify-center shadow-xs cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white/80 hover:bg-white text-[#112419] flex items-center justify-center shadow-xs cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              className="absolute right-2 bottom-2 p-1.5 rounded-lg bg-black/50 text-white hover:bg-black/70 cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* 4 Photo Strip below */}
          <div className="grid grid-cols-4 gap-2">
            {evidenceItems.slice(0, 4).map((thumb) => (
              <div
                key={thumb.id}
                onClick={() => setSelectedId(thumb.id)}
                className={`relative h-14 rounded-lg overflow-hidden border cursor-pointer ${
                  selectedId === thumb.id ? "border-[#103B24] ring-1 ring-[#103B24]" : "border-[#E8DEC8]"
                }`}
              >
                <Image src={thumb.imageSrc} alt={thumb.title} fill className="object-cover" />
              </div>
            ))}
          </div>

          {/* Metadata Table matching Admin ui 5.png */}
          <div className="space-y-2 text-xs border-t border-[#E8DEC8]/80 pt-3">
            <div className="flex justify-between items-center text-[#4D6354]">
              <span className="font-semibold text-[#112419]">File Type</span>
              <span>{selectedItem.fileTypeLabel}</span>
            </div>

            <div className="flex justify-between items-center text-[#4D6354]">
              <span className="font-semibold text-[#112419]">Uploaded By</span>
              <span className="flex items-center gap-1 font-semibold text-[#112419]">
                <User className="w-3 h-3 text-[#103B24]" />
                {selectedItem.uploadedBy} ({selectedItem.workerId})
              </span>
            </div>

            <div className="flex justify-between items-center text-[#4D6354]">
              <span className="font-semibold text-[#112419]">Linked Work Record</span>
              <Link href={`/admin/records?id=${selectedItem.recordId}`} className="font-semibold text-[#103B24] hover:underline flex items-center gap-1">
                <span>{selectedItem.recordId}</span>
                <ExternalLink className="w-3 h-3" />
              </Link>
            </div>

            <div className="space-y-1 pt-1">
              <span className="font-semibold text-[#112419]">Description</span>
              <p className="text-[11px] text-[#4D6354] leading-relaxed">
                {selectedItem.description}
              </p>
            </div>

            <div className="flex justify-between items-center text-[#4D6354] pt-1">
              <span className="font-semibold text-[#112419]">Source</span>
              <span>{selectedItem.source}</span>
            </div>

            <div className="flex justify-between items-center text-[#4D6354] pt-1">
              <span className="font-semibold text-[#112419]">Visibility</span>
              <select className="border border-[#E8DEC8] rounded-lg px-2 py-1 bg-[#FAF7F2] text-[11px] font-semibold text-[#103B24]">
                <option>{selectedItem.visibility}</option>
                <option>Public</option>
                <option>Private</option>
              </select>
            </div>
          </div>

          {/* Moderation Actions matching Admin ui 5.png */}
          <div className="space-y-2 pt-2 border-t border-[#E8DEC8]/80">
            <h5 className="font-bold text-xs text-[#112419]">Moderation Actions</h5>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleUpdateStatus("Approved")}
                className="py-2 px-2 rounded-xl bg-[#103B24] hover:bg-[#154E30] text-white font-bold text-xs flex items-center justify-center gap-1 shadow-2xs transition-colors cursor-pointer"
              >
                <Check className="w-3.5 h-3.5 text-[#CDE447]" />
                <span>Approve</span>
              </button>

              <button
                type="button"
                onClick={() => handleUpdateStatus("Flagged")}
                className="py-2 px-2 rounded-xl bg-white border border-[#E8DEC8] hover:bg-[#FAF7F2] text-[#D45B28] font-bold text-xs flex items-center justify-center gap-1 transition-colors cursor-pointer"
              >
                <Flag className="w-3.5 h-3.5 text-[#D45B28]" />
                <span>Flag</span>
              </button>

              <button
                type="button"
                onClick={() => handleUpdateStatus("Under Review")}
                className="py-2 px-2 rounded-xl bg-white border border-[#E8DEC8] hover:bg-[#FAF7F2] text-[#112419] font-bold text-xs flex items-center justify-center gap-1 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#103B24]" />
                <span>Request Update</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
