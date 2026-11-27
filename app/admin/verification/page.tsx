"use client";

import React, { useState } from "react";
import Image from "next/image";
import { 
  Hourglass, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  Check, 
  X, 
  Search, 
  Filter, 
  FileText, 
  Layers, 
  ShieldCheck, 
  ExternalLink,
  Inbox
} from "lucide-react";
import { toast } from "sonner";

export default function AdminVerificationPage() {
  const [requests, setRequests] = useState<any[]>([]);

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="space-y-1">
        <h1 className="text-3xl font-serif text-[#103B24]">
          Verification <span className="text-[#C56317]">Center</span>
        </h1>
        <p className="text-sm text-[#103B24]/70">
          Review skill verifications, evaluate evidence, and manage real approval decisions.
        </p>
      </div>

      {/* 4 Metric Cards - All start strictly from 0 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-[#C56317] flex items-center justify-center shrink-0">
            <Hourglass className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-[#103B24]">0</div>
            <div className="text-xs text-[#103B24]/70">Pending Verifications</div>
            <div className="text-[11px] text-[#103B24]/50">Queue is clear</div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-[#103B24]">0</div>
            <div className="text-xs text-[#103B24]/70">Approved Verifications</div>
            <div className="text-[11px] text-[#103B24]/50">Verified skills</div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-700 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-[#103B24]">0</div>
            <div className="text-xs text-[#103B24]/70">Flagged Requests</div>
            <div className="text-[11px] text-[#103B24]/50">0 discrepancies</div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#103B24]/10 text-[#103B24] flex items-center justify-center shrink-0">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-[#103B24]">0 hrs</div>
            <div className="text-xs text-[#103B24]/70">Average Turnaround</div>
            <div className="text-[11px] text-[#103B24]/50">Response time</div>
          </div>
        </div>
      </div>

      {/* Empty State */}
      <div className="p-12 rounded-2xl bg-white border border-dashed border-[#E4D5BC] flex flex-col items-center justify-center text-center space-y-3">
        <div className="w-12 h-12 rounded-2xl bg-[#FAF5ED] text-[#103B24] flex items-center justify-center">
          <Inbox className="w-6 h-6 text-[#103B24]/50" />
        </div>
        <div className="space-y-1">
          <h3 className="font-serif text-lg font-bold text-[#103B24]">No verification requests pending</h3>
          <p className="text-xs text-[#103B24]/60 max-w-md">
            When craftsmen request formal skill accreditation for their furniture repair, table assembly, or custom woodwork, requests will queue here for assessment.
          </p>
        </div>
      </div>
    </div>
  );
}
