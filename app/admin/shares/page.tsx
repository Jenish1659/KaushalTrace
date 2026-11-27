"use client";

import React, { useState } from "react";
import Image from "next/image";
import { 
  Share2, 
  Clock, 
  ShieldAlert, 
  Eye, 
  Copy, 
  ExternalLink, 
  Check, 
  X, 
  Search, 
  Filter, 
  RefreshCw,
  Inbox
} from "lucide-react";
import { toast } from "sonner";

export default function AdminSharesPage() {
  const [shares, setShares] = useState<any[]>([]);

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="space-y-1">
        <h1 className="text-3xl font-serif text-[#103B24]">
          Public Profiles & <span className="text-[#C56317]">Share Links</span>
        </h1>
        <p className="text-sm text-[#103B24]/70">
          Create and manage public profiles that showcase workers' verified skills, work records, and evidence.
        </p>
      </div>

      {/* 4 Metric Summary Cards - All start strictly from 0 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center shrink-0">
            <Share2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-[#103B24]">0</div>
            <div className="text-xs text-[#103B24]/70">Active Shares</div>
            <div className="text-[11px] text-[#103B24]/50">0 public links</div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-[#C56317] flex items-center justify-center shrink-0">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-[#103B24]">0</div>
            <div className="text-xs text-[#103B24]/70">Expiring Links</div>
            <div className="text-[11px] text-[#103B24]/50">0 expiring soon</div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-700 flex items-center justify-center shrink-0">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-[#103B24]">0</div>
            <div className="text-xs text-[#103B24]/70">Inactive Links</div>
            <div className="text-[11px] text-[#103B24]/50">0 revoked</div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#103B24]/10 text-[#103B24] flex items-center justify-center shrink-0">
            <Eye className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-[#103B24]">0</div>
            <div className="text-xs text-[#103B24]/70">Total Profile Views</div>
            <div className="text-[11px] text-[#103B24]/50">0 client views</div>
          </div>
        </div>
      </div>

      {/* Empty State */}
      <div className="p-12 rounded-2xl bg-white border border-dashed border-[#E4D5BC] flex flex-col items-center justify-center text-center space-y-3">
        <div className="w-12 h-12 rounded-2xl bg-[#FAF5ED] text-[#103B24] flex items-center justify-center">
          <Inbox className="w-6 h-6 text-[#103B24]/50" />
        </div>
        <div className="space-y-1">
          <h3 className="font-serif text-lg font-bold text-[#103B24]">No public share links generated</h3>
          <p className="text-xs text-[#103B24]/60 max-w-md">
            When carpenters share their verified portfolios via QR codes or WhatsApp links, the active links and client analytics will be monitored here.
          </p>
        </div>
      </div>
    </div>
  );
}
