"use client";

import React, { useState } from "react";
import Image from "next/image";
import { 
  ImageIcon, 
  Search, 
  Filter, 
  CheckCircle2, 
  AlertTriangle, 
  Eye, 
  Download, 
  ArrowRight, 
  Check, 
  X,
  Inbox
} from "lucide-react";
import { toast } from "sonner";

export default function AdminEvidencePage() {
  const [evidenceList, setEvidenceList] = useState<any[]>([]);

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="space-y-1">
        <h1 className="text-3xl font-serif text-[#103B24]">
          Evidence <span className="text-[#C56317]">Library</span>
        </h1>
        <p className="text-sm text-[#103B24]/70">
          Browse, review, and manage evidence (photos, documents, and certificates) linked to real work records.
        </p>
      </div>

      {/* 4 Metric Summary Cards - All start strictly from 0 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center shrink-0">
            <ImageIcon className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-[#103B24]">0</div>
            <div className="text-xs text-[#103B24]/70">Total Evidence Items</div>
            <div className="text-[11px] text-[#103B24]/50">0 uploaded</div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-[#C56317] flex items-center justify-center shrink-0">
            <ImageIcon className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-[#103B24]">0</div>
            <div className="text-xs text-[#103B24]/70">Photos</div>
            <div className="text-[11px] text-[#103B24]/50">Work proof photos</div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#103B24]/10 text-[#103B24] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-[#103B24]">0</div>
            <div className="text-xs text-[#103B24]/70">Verified Evidence</div>
            <div className="text-[11px] text-[#103B24]/50">Validated by reviewer</div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-700 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-[#103B24]">0</div>
            <div className="text-xs text-[#103B24]/70">Flagged Evidence</div>
            <div className="text-[11px] text-[#103B24]/50">0 issues flagged</div>
          </div>
        </div>
      </div>

      {/* Empty State */}
      <div className="p-12 rounded-2xl bg-white border border-dashed border-[#E4D5BC] flex flex-col items-center justify-center text-center space-y-3">
        <div className="w-12 h-12 rounded-2xl bg-[#FAF5ED] text-[#103B24] flex items-center justify-center">
          <Inbox className="w-6 h-6 text-[#103B24]/50" />
        </div>
        <div className="space-y-1">
          <h3 className="font-serif text-lg font-bold text-[#103B24]">No evidence items in library</h3>
          <p className="text-xs text-[#103B24]/60 max-w-md">
            As workers upload photos, videos, and documents to substantiate their carpentry records, all media will be indexed here for administration and quality review.
          </p>
        </div>
      </div>
    </div>
  );
}
