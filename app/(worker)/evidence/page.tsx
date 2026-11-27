"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  ImageIcon, 
  UploadCloud, 
  Trash2, 
  Link as LinkIcon, 
  CheckCircle2, 
  Hourglass, 
  FolderPlus, 
  FileText, 
  Mic, 
  Calendar, 
  ExternalLink, 
  Eye, 
  Download,
  Inbox
} from "lucide-react";
import { toast } from "sonner";

export default function MyEvidencePage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [items, setItems] = useState<any[]>([]);

  return (
    <div className="space-y-6">
      {/* Top Banner & Main Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <ImageIcon className="w-5 h-5 text-[#C56317]" />
            <h1 className="text-3xl font-serif text-[#103B24]">
              My <span className="text-[#C56317]">Evidence</span>
            </h1>
          </div>
          <p className="text-sm text-[#103B24]/70">
            Your work proof library — photos, videos, documents, and voice notes linked to your work records.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => toast.info("Select file to upload evidence")}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#103B24] text-white hover:bg-[#103B24]/90 text-xs font-semibold shadow-xs cursor-pointer"
          >
            <UploadCloud className="w-4 h-4 text-[#CDE447]" />
            Add Evidence
          </button>
        </div>
      </div>

      {/* Upload Drag & Drop Box */}
      <div className="p-6 rounded-2xl bg-[#FAF5ED] border-2 border-dashed border-[#E4D5BC] hover:border-[#103B24] transition-colors flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4 text-center sm:text-left">
          <div className="w-12 h-12 rounded-2xl bg-white border border-[#E4D5BC] text-[#103B24] flex items-center justify-center shrink-0 shadow-2xs">
            <UploadCloud className="w-6 h-6 text-[#C56317]" />
          </div>
          <div>
            <h4 className="font-bold text-sm text-[#103B24]">Upload Evidence</h4>
            <p className="text-xs text-[#103B24]/60">
              Drag and drop work photos, videos, or invoices here
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-[#103B24]/70">
          <span>✓ Photos (JPG, PNG)</span>
          <span>✓ Videos (MP4)</span>
          <span>✓ Documents (PDF)</span>
          <span>✓ Voice Notes (MP3)</span>
        </div>
      </div>

      {/* Filter Tabs - Real Counts Starting at 0 */}
      <div className="flex flex-wrap items-center gap-2">
        {[
          { id: "all", label: `All (${items.length})` },
          { id: "photos", label: "Photos (0)" },
          { id: "videos", label: "Videos (0)" },
          { id: "docs", label: "Documents (0)" },
          { id: "voice", label: "Voice Notes (0)" },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveFilter(tab.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              activeFilter === tab.id
                ? "bg-[#103B24] text-white"
                : "bg-white border border-[#E4D5BC] text-[#103B24]/70 hover:bg-[#FAF5ED]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Zero State */}
      {items.length === 0 && (
        <div className="p-12 rounded-2xl bg-white border border-dashed border-[#E4D5BC] flex flex-col items-center justify-center text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#FAF5ED] text-[#103B24] flex items-center justify-center">
            <Inbox className="w-6 h-6 text-[#103B24]/50" />
          </div>
          <div className="space-y-1">
            <h3 className="font-serif text-lg font-bold text-[#103B24]">No evidence uploaded yet</h3>
            <p className="text-xs text-[#103B24]/60 max-w-md">
              Attach photos of your finished carpentry pieces, workshop progress pictures, or voice notes when documenting your work records.
            </p>
          </div>
          <Link
            href="/voice"
            className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#103B24] text-white text-xs font-medium"
          >
            Record Work with Photos
          </Link>
        </div>
      )}
    </div>
  );
}
