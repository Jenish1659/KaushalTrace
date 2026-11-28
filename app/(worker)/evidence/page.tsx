"use client";

import React, { useState, useRef } from "react";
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
  Layers 
} from "lucide-react";
import { toast } from "sonner";

export default function MyEvidencePage() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [activeTab, setActiveTab] = useState("all");
  const [linkFilter, setLinkFilter] = useState("all");
  const [carouselIndex, setCarouselIndex] = useState(0);

  // Group 1: Dining Table Assembly
  const [group1Items, setGroup1Items] = useState([
    {
      id: "ev-101",
      name: "dining_table_final.jpg",
      type: "photo",
      date: "Jun 27, 2025",
      thumb: "/images/carpenter/ev_dining_final.png",
      previewLarge: "/images/carpenter/dt_hero_large.png",
      verified: true,
      size: "2.8 MB",
      resolution: "4032 x 2268",
      format: "JPG",
      workRecord: "Dining Table Assembly (WR-0017)",
    },
    {
      id: "ev-102",
      name: "table_assembly_process.mp4",
      type: "video",
      date: "Jun 27, 2025",
      thumb: "/images/carpenter/ev_table_proc.png",
      previewLarge: "/images/carpenter/ev_table_proc.png",
      duration: "02:36",
      verified: true,
      size: "18.4 MB",
      resolution: "1920 x 1080",
      format: "MP4",
      workRecord: "Dining Table Assembly (WR-0017)",
    },
    {
      id: "ev-103",
      name: "Material_List.pdf",
      type: "document",
      date: "Jun 27, 2025",
      thumb: "/images/carpenter/ev_mat_list.png",
      previewLarge: "/images/carpenter/ev_mat_list.png",
      verified: true,
      size: "420 KB",
      format: "PDF",
      workRecord: "Dining Table Assembly (WR-0017)",
    },
    {
      id: "ev-104",
      name: "assembly_notes.mp3",
      type: "audio",
      date: "Jun 27, 2025",
      thumb: "/images/carpenter/ev_notes_audio.png",
      previewLarge: "/images/carpenter/ev_notes_audio.png",
      duration: "00:48",
      verified: true,
      size: "1.2 MB",
      format: "MP3",
      workRecord: "Dining Table Assembly (WR-0017)",
    },
    {
      id: "ev-105",
      name: "joint_detail.jpg",
      type: "photo",
      date: "Jun 27, 2025",
      thumb: "/images/carpenter/ev_joint_detail.png",
      previewLarge: "/images/carpenter/ev_joint_detail.png",
      verified: true,
      size: "3.1 MB",
      resolution: "4032 x 2268",
      format: "JPG",
      workRecord: "Dining Table Assembly (WR-0017)",
    },
  ]);

  // Group 2: Chair Repair
  const [group2Items, setGroup2Items] = useState([
    {
      id: "ev-201",
      name: "chair_before.jpg",
      tag: "Before",
      type: "photo",
      date: "Jul 02, 2025",
      thumb: "/images/carpenter/ev_chair_before.png",
      previewLarge: "/images/carpenter/ev_chair_before.png",
      verified: true,
      size: "2.4 MB",
      resolution: "4032 x 2268",
      format: "JPG",
      workRecord: "Chair Repair (WR-0019)",
    },
    {
      id: "ev-202",
      name: "chair_repair_process.jpg",
      type: "photo",
      date: "Jul 02, 2025",
      thumb: "/images/carpenter/ev_chair_process.png",
      previewLarge: "/images/carpenter/ev_chair_process.png",
      verified: true,
      size: "3.5 MB",
      resolution: "4032 x 2268",
      format: "JPG",
      workRecord: "Chair Repair (WR-0019)",
    },
    {
      id: "ev-203",
      name: "chair_repair_video.mp4",
      type: "video",
      date: "Jul 02, 2025",
      thumb: "/images/carpenter/ev_chair_video.png",
      previewLarge: "/images/carpenter/ev_chair_video.png",
      duration: "01:52",
      verified: true,
      size: "14.2 MB",
      resolution: "1920 x 1080",
      format: "MP4",
      workRecord: "Chair Repair (WR-0019)",
    },
    {
      id: "ev-204",
      name: "chair_after.jpg",
      tag: "After",
      type: "photo",
      date: "Jul 02, 2025",
      thumb: "/images/carpenter/ev_chair_after.png",
      previewLarge: "/images/carpenter/ev_chair_after.png",
      verified: true,
      size: "2.9 MB",
      resolution: "4032 x 2268",
      format: "JPG",
      workRecord: "Chair Repair (WR-0019)",
    },
  ]);

  const [selectedItem, setSelectedItem] = useState(group1Items[0]);

  // Handle Real File Upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const newItems = Array.from(files).map((file, idx) => {
        const url = URL.createObjectURL(file);
        const type = file.type.startsWith("video") ? "video" : file.type.startsWith("audio") ? "audio" : file.type.includes("pdf") ? "document" : "photo";
        return {
          id: `ev-new-${Date.now()}-${idx}`,
          name: file.name,
          type: type,
          date: "Just now",
          thumb: url,
          previewLarge: url,
          verified: false,
          size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
          format: file.name.split(".").pop()?.toUpperCase() || "FILE",
          workRecord: "Dining Table Assembly (WR-0017)",
        };
      });

      setGroup1Items((prev) => [...newItems, ...prev]);
      setSelectedItem(newItems[0]);
      toast.success(`Successfully uploaded ${newItems.length} file(s) into your library!`);
    }
  };

  const carouselItems = group1Items;

  const nextCarousel = () => {
    const nextIdx = (carouselIndex + 1) % carouselItems.length;
    setCarouselIndex(nextIdx);
    setSelectedItem(carouselItems[nextIdx]);
  };

  const prevCarousel = () => {
    const prevIdx = (carouselIndex - 1 + carouselItems.length) % carouselItems.length;
    setCarouselIndex(prevIdx);
    setSelectedItem(carouselItems[prevIdx]);
  };

  const handleDeleteSelected = () => {
    if (!confirm(`Delete "${selectedItem.name}" from your evidence library?`)) return;
    setGroup1Items((prev) => prev.filter((i) => i.id !== selectedItem.id));
    setGroup2Items((prev) => prev.filter((i) => i.id !== selectedItem.id));
    toast.success(`Deleted "${selectedItem.name}"`);
    if (group1Items.length > 1) {
      setSelectedItem(group1Items[1]);
    }
  };

  return (
    <div className="space-y-6 max-w-[1520px] mx-auto pb-12">
      {/* Hidden File Input for Real Evidence Upload */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/*,video/*,application/pdf,audio/*"
        className="hidden"
        onChange={handleFileUpload}
      />

      {/* 1. Header Banner matching carpernter UI 8.png */}
      <section className="relative overflow-hidden rounded-3xl bg-linear-to-r from-[#FAF5ED] via-[#F8F1E7] to-[#E9DCB8] border border-[#E8DEC8] shadow-xs min-h-[145px] p-6 sm:p-7 flex flex-col justify-center">
        <div className="relative z-10 max-w-[520px] space-y-2">
          <h1 className="text-2xl sm:text-3xl font-serif text-[#103B24] tracking-tight">
            My <span className="text-[#C56317] font-semibold">Evidence</span>
          </h1>
          <p className="text-xs sm:text-sm text-[#103B24]/80 font-normal leading-relaxed">
            Your work proof library — photos, videos, documents and voice notes linked to your work records.
          </p>
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#103B24] hover:bg-[#0c2e1c] text-white font-bold text-xs transition-all shadow-sm cursor-pointer active:scale-98"
            >
              <UploadCloud className="w-3.5 h-3.5 text-[#CDE447]" />
              <span>Add Evidence ∨</span>
            </button>
            <button
              type="button"
              onClick={() => toast.info("Select evidence to link with work records")}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-[#FAF5ED] text-[#103B24] border border-[#103B24]/30 font-semibold text-xs transition-all cursor-pointer shadow-2xs active:scale-98"
            >
              <LinkIcon className="w-3.5 h-3.5 text-[#103B24]" />
              <span>Link to Record</span>
            </button>
            <button
              type="button"
              onClick={handleDeleteSelected}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-[#FAF5ED] text-[#B84A29] border border-[#B84A29]/30 font-semibold text-xs transition-all cursor-pointer shadow-2xs active:scale-98"
            >
              <Trash2 className="w-3.5 h-3.5 text-[#B84A29]" />
              <span>Delete</span>
            </button>
          </div>
        </div>

        {/* Right Curved Carpenter Photo with Green Swoop */}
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

      {/* 2. Drag & Drop Upload Zone matching carpernter UI 8.png */}
      <section
        onClick={() => fileInputRef.current?.click()}
        className="p-5 sm:p-6 rounded-3xl bg-[#FAF5ED] border-2 border-dashed border-[#E8DEC8] hover:border-[#103B24] transition-colors flex flex-col md:flex-row items-center justify-between gap-4 cursor-pointer group shadow-2xs"
      >
        <div className="flex items-center gap-4 text-center md:text-left">
          <div className="w-12 h-12 rounded-2xl bg-white border border-[#E8DEC8] text-[#103B24] flex items-center justify-center shrink-0 shadow-2xs group-hover:scale-105 transition-transform">
            <UploadCloud className="w-6 h-6 text-[#103B24]" />
          </div>
          <div>
            <h4 className="font-bold text-sm text-[#103B24]">Upload Evidence</h4>
            <p className="text-xs text-[#103B24]/70">
              Drag and drop files here or click Add Evidence
            </p>
          </div>
        </div>

        {/* Format Badges */}
        <div className="flex flex-wrap items-center justify-center md:justify-end gap-3 text-xs font-medium text-[#103B24]">
          <span className="flex items-center gap-1">
            <Check className="w-3.5 h-3.5 text-[#166534] stroke-3" />
            Photos (JPG, PNG)
          </span>
          <span className="flex items-center gap-1">
            <Check className="w-3.5 h-3.5 text-[#166534] stroke-3" />
            Videos (MP4)
          </span>
          <span className="flex items-center gap-1">
            <Check className="w-3.5 h-3.5 text-[#166534] stroke-3" />
            Documents (PDF)
          </span>
          <span className="flex items-center gap-1">
            <Check className="w-3.5 h-3.5 text-[#166534] stroke-3" />
            Voice Notes (MP3, WAV)
          </span>
        </div>
      </section>

      {/* 3. Filter Pills matching carpernter UI 8.png */}
      <section className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        {/* Left Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setActiveTab("all")}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
              activeTab === "all"
                ? "bg-[#103B24] text-white shadow-xs"
                : "bg-white text-[#103B24] border border-[#E8DEC8] hover:bg-[#FAF5ED]"
            }`}
          >
            All (28)
          </button>
          <button
            onClick={() => setActiveTab("photos")}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
              activeTab === "photos"
                ? "bg-[#103B24] text-white shadow-xs"
                : "bg-white text-[#103B24] border border-[#E8DEC8] hover:bg-[#FAF5ED]"
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Photos (12)</span>
          </button>
          <button
            onClick={() => setActiveTab("videos")}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
              activeTab === "videos"
                ? "bg-[#103B24] text-white shadow-xs"
                : "bg-white text-[#103B24] border border-[#E8DEC8] hover:bg-[#FAF5ED]"
            }`}
          >
            <Video className="w-3.5 h-3.5" />
            <span>Videos (6)</span>
          </button>
          <button
            onClick={() => setActiveTab("documents")}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
              activeTab === "documents"
                ? "bg-[#103B24] text-white shadow-xs"
                : "bg-white text-[#103B24] border border-[#E8DEC8] hover:bg-[#FAF5ED]"
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Documents (5)</span>
          </button>
          <button
            onClick={() => setActiveTab("voice")}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
              activeTab === "voice"
                ? "bg-[#103B24] text-white shadow-xs"
                : "bg-white text-[#103B24] border border-[#E8DEC8] hover:bg-[#FAF5ED]"
            }`}
          >
            <Mic className="w-3.5 h-3.5" />
            <span>Voice Notes (5)</span>
          </button>
        </div>

        {/* Right Secondary Filters */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setLinkFilter("linked")}
            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
              linkFilter === "linked"
                ? "bg-[#103B24] text-white"
                : "bg-white text-[#103B24] border border-[#E8DEC8]"
            }`}
          >
            Linked (22)
          </button>
          <button
            onClick={() => setLinkFilter("unlinked")}
            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
              linkFilter === "unlinked"
                ? "bg-[#103B24] text-white"
                : "bg-white text-[#103B24] border border-[#E8DEC8]"
            }`}
          >
            Unlinked (6)
          </button>
          <span className="text-xs font-bold text-[#103B24] bg-white px-3 py-1.5 rounded-full border border-[#E8DEC8] flex items-center gap-1 cursor-pointer">
            Latest First ∨
          </span>
        </div>
      </section>

      {/* 4. Main Section: Grouped Evidence Cards & Right Preview Sidebar matching carpernter UI 8.png */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left Section: 2 Groups of Work Records (8 cols) */}
        <div className="lg:col-span-8 space-y-5">
          {/* Group 1: Dining Table Assembly */}
          <div className="p-5 sm:p-6 rounded-3xl bg-white border border-[#E8DEC8] shadow-xs space-y-4">
            {/* Header: Title, Linked badge, Count, Chevron */}
            <div className="flex items-center justify-between pb-2 border-b border-[#E8DEC8]/80">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#FAF5ED] text-[#103B24] flex items-center justify-center shrink-0">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-sm text-[#103B24]">Dining Table Assembly</h3>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#E8F5D8] text-[#166534] font-bold text-[10px]">
                      <LinkIcon className="w-2.5 h-2.5" /> Linked
                    </span>
                  </div>
                  <p className="text-[11px] text-[#103B24]/70 pt-0.5">
                    Work Record: #WR-0017 • Date: Jun 27, 2025 • Location: Jaipur, Rajasthan
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#103B24] bg-[#FAF5ED] px-2.5 py-1 rounded-full border border-[#E8DEC8]">
                  5 Evidences
                </span>
                <ChevronUp className="w-4 h-4 text-[#103B24]/60" />
              </div>
            </div>

            {/* 5 Cards Row */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {group1Items.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setSelectedItem(item)}
                  className={`rounded-2xl overflow-hidden border shadow-2xs cursor-pointer transition-all hover:scale-[1.02] flex flex-col justify-between ${
                    selectedItem.id === item.id
                      ? "border-[#103B24] ring-2 ring-[#103B24]/20"
                      : "border-[#E8DEC8] bg-[#FAF5ED]"
                  }`}
                >
                  <div className="relative h-24 sm:h-28 w-full bg-white">
                    <Image src={item.thumb} alt={item.name} fill className="object-cover" />
                    {item.type === "video" && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                        <div className="w-7 h-7 rounded-full bg-black/60 text-white flex items-center justify-center">
                          <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                        </div>
                      </div>
                    )}
                    {item.duration && (
                      <span className="absolute right-1.5 bottom-1.5 bg-black/70 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-md">
                        {item.duration}
                      </span>
                    )}
                  </div>

                  <div className="p-2 bg-white space-y-1">
                    <span className="inline-flex items-center gap-1 text-[9px] font-bold text-[#166534]">
                      <Check className="w-2.5 h-2.5 stroke-3" /> Verified
                    </span>
                    <h5 className="font-bold text-[10px] text-[#103B24] truncate">{item.name}</h5>
                    <span className="text-[9px] text-[#103B24]/60 block">{item.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Group 2: Chair Repair */}
          <div className="p-5 sm:p-6 rounded-3xl bg-white border border-[#E8DEC8] shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-[#E8DEC8]/80">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#FAF5ED] text-[#103B24] flex items-center justify-center shrink-0">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-sm text-[#103B24]">Chair Repair</h3>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#E8F5D8] text-[#166534] font-bold text-[10px]">
                      <LinkIcon className="w-2.5 h-2.5" /> Linked
                    </span>
                  </div>
                  <p className="text-[11px] text-[#103B24]/70 pt-0.5">
                    Work Record: #WR-0019 • Date: Jul 02, 2025 • Location: Sanganer, Jaipur
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#103B24] bg-[#FAF5ED] px-2.5 py-1 rounded-full border border-[#E8DEC8]">
                  4 Evidences
                </span>
                <ChevronUp className="w-4 h-4 text-[#103B24]/60" />
              </div>
            </div>

            {/* 4 Cards Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {group2Items.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setSelectedItem(item)}
                  className={`rounded-2xl overflow-hidden border shadow-2xs cursor-pointer transition-all hover:scale-[1.02] flex flex-col justify-between ${
                    selectedItem.id === item.id
                      ? "border-[#103B24] ring-2 ring-[#103B24]/20"
                      : "border-[#E8DEC8] bg-[#FAF5ED]"
                  }`}
                >
                  <div className="relative h-24 sm:h-28 w-full bg-white">
                    <Image src={item.thumb} alt={item.name} fill className="object-cover" />
                    {item.tag && (
                      <span className="absolute right-1.5 top-1.5 bg-[#FAF5ED] text-[#103B24] text-[9px] font-bold px-1.5 py-0.5 rounded-md border border-[#E8DEC8]">
                        {item.tag}
                      </span>
                    )}
                    {item.type === "video" && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                        <div className="w-7 h-7 rounded-full bg-black/60 text-white flex items-center justify-center">
                          <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                        </div>
                      </div>
                    )}
                    {item.duration && (
                      <span className="absolute right-1.5 bottom-1.5 bg-black/70 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-md">
                        {item.duration}
                      </span>
                    )}
                  </div>

                  <div className="p-2 bg-white space-y-1">
                    <span className="inline-flex items-center gap-1 text-[9px] font-bold text-[#166534]">
                      <Check className="w-2.5 h-2.5 stroke-3" /> Verified
                    </span>
                    <h5 className="font-bold text-[10px] text-[#103B24] truncate">{item.name}</h5>
                    <span className="text-[9px] text-[#103B24]/60 block">{item.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Preview Sidebar matching carpernter UI 8.png (4 cols) */}
        <div className="lg:col-span-4 p-5 sm:p-6 rounded-3xl bg-white border border-[#E8DEC8] shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4 text-[#103B24]" />
                <h3 className="font-bold text-sm text-[#103B24]">Evidence Preview</h3>
              </div>
              <span className="text-xs text-[#103B24]/60 font-medium">1 item selected</span>
            </div>

            {/* Large Preview with Carousel Controls */}
            <div className="relative h-56 rounded-2xl overflow-hidden border border-[#E8DEC8] bg-[#FAF5ED] shadow-2xs group">
              <Image
                src={selectedItem.previewLarge || selectedItem.thumb}
                alt={selectedItem.name}
                fill
                className="object-cover"
                priority
              />

              {/* Prev / Next Arrows */}
              <button
                type="button"
                onClick={prevCarousel}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 hover:bg-white text-[#103B24] flex items-center justify-center shadow-md cursor-pointer transition-transform group-hover:scale-105"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={nextCarousel}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 hover:bg-white text-[#103B24] flex items-center justify-center shadow-md cursor-pointer transition-transform group-hover:scale-105"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              {/* Counter */}
              <span className="absolute right-2.5 bottom-2.5 bg-black/70 text-white text-[10px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1">
                <Eye className="w-3 h-3" /> {carouselIndex + 1}/5
              </span>
            </div>

            {/* Selected Item Details */}
            <div className="space-y-3">
              <div>
                <h4 className="font-bold text-sm text-[#103B24]">{selectedItem.name}</h4>
                <div className="flex items-center justify-between pt-1">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#166534]">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Verified Evidence
                  </span>
                  <span className="text-[11px] text-[#103B24]/60 font-medium">{selectedItem.date}</span>
                </div>
              </div>

              <div className="space-y-2 border-t border-[#E8DEC8]/80 pt-3 text-xs">
                {/* Linked to Record */}
                <div className="p-2.5 rounded-xl bg-[#FAF5ED] border border-[#E8DEC8]/80 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <LinkIcon className="w-4 h-4 text-[#103B24]" />
                    <div>
                      <span className="text-[10px] text-[#103B24]/60 block font-medium">Linked to Record</span>
                      <span className="font-bold text-xs text-[#103B24]">{selectedItem.workRecord}</span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#103B24]/40" />
                </div>

                {/* Verification */}
                <div className="p-2.5 rounded-xl bg-[#FAF5ED] border border-[#E8DEC8]/80 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#166534]" />
                    <div>
                      <span className="text-[10px] text-[#103B24]/60 block font-medium">Verification</span>
                      <span className="font-bold text-xs text-[#103B24]">Verified by KaushalTrace</span>
                    </div>
                  </div>
                  <Check className="w-4 h-4 text-[#166534] stroke-3" />
                </div>

                {/* File Details */}
                <div className="p-2.5 rounded-xl bg-[#FAF5ED] border border-[#E8DEC8]/80 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#103B24]" />
                  <div>
                    <span className="text-[10px] text-[#103B24]/60 block font-medium">File Details</span>
                    <span className="font-bold text-xs text-[#103B24]">
                      {selectedItem.format} • {selectedItem.size} {selectedItem.resolution ? `• ${selectedItem.resolution}` : ""}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => toast.success(`Record link confirmed for: ${selectedItem.name}`)}
              className="grow py-2.5 px-4 rounded-full bg-[#103B24] hover:bg-[#0c2e1c] text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-sm active:scale-98 cursor-pointer"
            >
              <LinkIcon className="w-3.5 h-3.5 text-[#CDE447]" />
              <span>Link to Record</span>
            </button>
            <button
              type="button"
              onClick={handleDeleteSelected}
              className="py-2.5 px-4 rounded-full bg-white hover:bg-[#FAF5ED] text-[#B84A29] border border-[#B84A29]/30 font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-2xs active:scale-98 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5 text-[#B84A29]" />
              <span>Delete</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
