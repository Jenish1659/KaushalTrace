"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Users, 
  Layers, 
  ShieldCheck, 
  Share2, 
  ArrowRight, 
  AlertTriangle, 
  Wrench, 
  Armchair, 
  PenTool,
  TrendingUp,
  TrendingDown,
  Sparkles,
  ChevronDown
} from "lucide-react";
import { AdminBanner } from "@/components/admin/admin-banner";
import { AdminService } from "@/lib/services/admin.service";

export default function AdminDashboardPage() {
  const [timeRange, setTimeRange] = useState("Last 6 Months");
  const [showTimeDropdown, setShowTimeDropdown] = useState(false);

  const workers = AdminService.workers;
  const records = AdminService.records;
  const verifications = AdminService.verificationRequests;

  const totalWorkersCount = workers.length;
  const pendingRecordReviewsCount = records.filter((r) => r.status === "Under Review").length;
  const pendingVerificationsCount = verifications.filter((v) => v.status === "Pending Review").length;
  const activePublicProfilesCount = workers.filter((w) => w.profileStatus === "Public").length;

  const approvedRecordsCount = records.filter((r) => r.status === "Approved").length;
  const flaggedRecordsCount = records.filter((r) => r.status === "Flagged").length;
  const draftRecordsCount = records.filter((r) => r.status === "Rejected" || r.status === "Draft").length;
  const totalRecordsCount = records.length;

  const approvedPct = totalRecordsCount > 0 ? ((approvedRecordsCount / totalRecordsCount) * 100).toFixed(1) : "0.0";
  const underReviewPct = totalRecordsCount > 0 ? ((pendingRecordReviewsCount / totalRecordsCount) * 100).toFixed(1) : "0.0";
  const flaggedPct = totalRecordsCount > 0 ? ((flaggedRecordsCount / totalRecordsCount) * 100).toFixed(1) : "0.0";
  const draftPct = totalRecordsCount > 0 ? ((draftRecordsCount / totalRecordsCount) * 100).toFixed(1) : "0.0";

  // Donut arc lengths (circumference 238.8)
  const approvedArc = totalRecordsCount > 0 ? ((approvedRecordsCount / totalRecordsCount) * 238.8).toFixed(1) : "0";
  const underReviewArc = totalRecordsCount > 0 ? ((pendingRecordReviewsCount / totalRecordsCount) * 238.8).toFixed(1) : "0";
  const flaggedArc = totalRecordsCount > 0 ? ((flaggedRecordsCount / totalRecordsCount) * 238.8).toFixed(1) : "0";
  const draftArc = totalRecordsCount > 0 ? ((draftRecordsCount / totalRecordsCount) * 238.8).toFixed(1) : "0";

  const underReviewOffset = `-${approvedArc}`;
  const flaggedOffset = `-${(parseFloat(approvedArc) + parseFloat(underReviewArc)).toFixed(1)}`;
  const draftOffset = `-${(parseFloat(approvedArc) + parseFloat(underReviewArc) + parseFloat(flaggedArc)).toFixed(1)}`;

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <AdminBanner
        titleDark="Admin"
        titleOrange="Dashboard"
        subtitle="Manage workers, records, and verification across KaushalTrace."
      />

      {/* 4 Metric Summary Cards matching Admin ui 1.png */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Workers */}
        <div className="p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-[#4D6354]">Total Workers</span>
            </div>
            <div className="text-3xl font-extrabold text-[#112419]">{totalWorkersCount}</div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="w-11 h-11 rounded-xl bg-[#E8F2EC] text-[#103B24] flex items-center justify-center shrink-0">
              <Users className="w-5 h-5 text-[#103B24]" />
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#103B24] bg-[#E8F2EC] px-2 py-0.5 rounded-full">
              <TrendingUp className="w-3 h-3 text-[#103B24]" />
              +6.8%
            </span>
          </div>
        </div>

        {/* Card 2: Pending Record Reviews */}
        <div className="p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-[#4D6354]">Pending Record Reviews</span>
            </div>
            <div className="text-3xl font-extrabold text-[#112419]">{pendingRecordReviewsCount}</div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="w-11 h-11 rounded-xl bg-[#FBEFEA] text-[#D45B28] flex items-center justify-center shrink-0">
              <Layers className="w-5 h-5 text-[#D45B28]" />
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#D45B28] bg-[#FBEFEA] px-2 py-0.5 rounded-full">
              <TrendingUp className="w-3 h-3 text-[#D45B28]" />
              +12.1%
            </span>
          </div>
        </div>

        {/* Card 3: Pending Verifications */}
        <div className="p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-[#4D6354]">Pending Verifications</span>
            </div>
            <div className="text-3xl font-extrabold text-[#112419]">{pendingVerificationsCount}</div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="w-11 h-11 rounded-xl bg-[#F4F3E8] text-[#5A681B] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-[#5A681B]" />
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#5A681B] bg-[#F4F3E8] px-2 py-0.5 rounded-full">
              <TrendingDown className="w-3 h-3 text-[#5A681B]" />
              -18.3%
            </span>
          </div>
        </div>

        {/* Card 4: Active Public Profiles */}
        <div className="p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-[#4D6354]">Active Public Profiles</span>
            </div>
            <div className="text-3xl font-extrabold text-[#112419]">{activePublicProfilesCount}</div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="w-11 h-11 rounded-xl bg-[#F2F7EA] text-[#3D7427] flex items-center justify-center shrink-0">
              <Share2 className="w-5 h-5 text-[#3D7427]" />
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#3D7427] bg-[#F2F7EA] px-2 py-0.5 rounded-full">
              <TrendingUp className="w-3 h-3 text-[#3D7427]" />
              +9.4%
            </span>
          </div>
        </div>
      </div>

      {/* Middle Row: Worker Growth, Record Status Donut, Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Worker Growth Line Chart (5 cols) */}
        <div className="lg:col-span-5 p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-sm text-[#112419]">Worker Growth</h3>
              <p className="text-[11px] text-[#4D6354]">Total registered workers over time</p>
            </div>
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowTimeDropdown(!showTimeDropdown)}
                className="text-xs font-semibold text-[#112419] px-2.5 py-1 rounded-lg border border-[#E8DEC8] bg-[#FAF7F2] hover:bg-[#F2ECE1] transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <span>{timeRange}</span>
                <ChevronDown className="w-3 h-3 text-[#4D6354]" />
              </button>
              {showTimeDropdown && (
                <div className="absolute right-0 mt-1 w-36 rounded-xl bg-white border border-[#E8DEC8] shadow-md py-1 z-30">
                  {["Last 3 Months", "Last 6 Months", "Last 12 Months"].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => {
                        setTimeRange(t);
                        setShowTimeDropdown(false);
                      }}
                      className="w-full text-left px-3 py-1.5 text-xs text-[#112419] hover:bg-[#FAF7F2]"
                    >
                      {t}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* SVG Line Chart matching Admin ui 1.png */}
          <div className="pt-4 pb-1">
            <div className="relative h-44 w-full">
              <svg viewBox="0 0 450 180" className="w-full h-full overflow-visible">
                <defs>
                  <linearGradient id="growthGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#CDE447" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#CDE447" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Y-axis gridlines & labels */}
                <line x1="45" y1="20" x2="430" y2="20" stroke="#F0ECE3" strokeDasharray="3 3" />
                <text x="35" y="24" fontSize="10" fill="#88988D" textAnchor="end">15</text>

                <line x1="45" y1="50" x2="430" y2="50" stroke="#F0ECE3" strokeDasharray="3 3" />
                <text x="35" y="54" fontSize="10" fill="#88988D" textAnchor="end">12</text>

                <line x1="45" y1="80" x2="430" y2="80" stroke="#F0ECE3" strokeDasharray="3 3" />
                <text x="35" y="84" fontSize="10" fill="#88988D" textAnchor="end">9</text>

                <line x1="45" y1="110" x2="430" y2="110" stroke="#F0ECE3" strokeDasharray="3 3" />
                <text x="35" y="114" fontSize="10" fill="#88988D" textAnchor="end">6</text>

                <line x1="45" y1="140" x2="430" y2="140" stroke="#F0ECE3" strokeDasharray="3 3" />
                <text x="35" y="144" fontSize="10" fill="#88988D" textAnchor="end">3</text>

                {/* Gradient area */}
                <path
                  d="M 50 155 L 120 140 L 195 125 L 270 108 L 345 92 L 420 52 L 420 160 L 50 160 Z"
                  fill="url(#growthGrad)"
                />

                {/* Smooth Growth Line */}
                <path
                  d="M 50 155 L 120 140 L 195 125 L 270 108 L 345 92 L 420 52"
                  fill="none"
                  stroke="#103B24"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Data Points */}
                <circle cx="50" cy="155" r="3.5" fill="#103B24" stroke="#FFF" strokeWidth="2" />
                <circle cx="120" cy="140" r="3.5" fill="#103B24" stroke="#FFF" strokeWidth="2" />
                <circle cx="195" cy="125" r="3.5" fill="#103B24" stroke="#FFF" strokeWidth="2" />
                <circle cx="270" cy="108" r="3.5" fill="#103B24" stroke="#FFF" strokeWidth="2" />
                <circle cx="345" cy="92" r="3.5" fill="#103B24" stroke="#FFF" strokeWidth="2" />
                <circle cx="420" cy="52" r="4.5" fill="#103B24" stroke="#CDE447" strokeWidth="2.5" />

                {/* X-axis labels */}
                <text x="50" y="174" fontSize="10" fill="#88988D" textAnchor="middle">Aug 2024</text>
                <text x="120" y="174" fontSize="10" fill="#88988D" textAnchor="middle">Sep 2024</text>
                <text x="195" y="174" fontSize="10" fill="#88988D" textAnchor="middle">Oct 2024</text>
                <text x="270" y="174" fontSize="10" fill="#88988D" textAnchor="middle">Nov 2024</text>
                <text x="345" y="174" fontSize="10" fill="#88988D" textAnchor="middle">Dec 2024</text>
                <text x="420" y="174" fontSize="10" fill="#88988D" textAnchor="middle">Jan 2025</text>
              </svg>

              {/* Highlight pill on top point */}
              <div className="absolute top-2 right-4 px-2 py-0.5 rounded-md bg-[#103B24] text-white text-[11px] font-bold shadow-xs">
                {totalWorkersCount}
              </div>
            </div>
          </div>
        </div>

        {/* Record Status Donut Chart (4 cols) */}
        <div className="lg:col-span-4 p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-sm text-[#112419]">Record Status</h3>
            <p className="text-[11px] text-[#4D6354]">All work records ({totalRecordsCount} total)</p>
          </div>

          <div className="py-2 flex items-center justify-between gap-4">
            {/* SVG Donut */}
            <div className="relative w-36 h-36 shrink-0">
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                {/* Background circle */}
                <circle cx="50" cy="50" r="38" fill="transparent" stroke="#E5E7EB" strokeWidth="16" />
                {/* Approved */}
                <circle
                  cx="50" cy="50" r="38"
                  fill="transparent"
                  stroke="#103B24"
                  strokeWidth="16"
                  strokeDasharray={`${approvedArc} 238.8`}
                  strokeDashoffset="0"
                />
                {/* Under Review */}
                <circle
                  cx="50" cy="50" r="38"
                  fill="transparent"
                  stroke="#CDE447"
                  strokeWidth="16"
                  strokeDasharray={`${underReviewArc} 238.8`}
                  strokeDashoffset={underReviewOffset}
                />
                {/* Flagged */}
                <circle
                  cx="50" cy="50" r="38"
                  fill="transparent"
                  stroke="#D45B28"
                  strokeWidth="16"
                  strokeDasharray={`${flaggedArc} 238.8`}
                  strokeDashoffset={flaggedOffset}
                />
                {/* Draft */}
                {parseFloat(draftArc) > 0 && (
                  <circle
                    cx="50" cy="50" r="38"
                    fill="transparent"
                    stroke="#9CA3AF"
                    strokeWidth="16"
                    strokeDasharray={`${draftArc} 238.8`}
                    strokeDashoffset={draftOffset}
                  />
                )}
              </svg>
              {/* Center text */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-base font-extrabold text-[#112419] leading-tight">{totalRecordsCount}</span>
                <span className="text-[10px] text-[#4D6354] font-semibold">Records</span>
              </div>
            </div>

            {/* Legend matching Admin ui 1.png with proper spacing */}
            <div className="space-y-2 text-xs font-medium text-[#112419] grow">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#103B24] shrink-0" />
                  <span>Approved</span>
                </div>
                <span className="font-bold text-[#112419]">{approvedPct}%</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#CDE447] shrink-0" />
                  <span>Under Review</span>
                </div>
                <span className="font-bold text-[#112419]">{underReviewPct}%</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#D45B28] shrink-0" />
                  <span>Flagged</span>
                </div>
                <span className="font-bold text-[#112419]">{flaggedPct}%</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#9CA3AF] shrink-0" />
                  <span>Draft</span>
                </div>
                <span className="font-bold text-[#112419]">{draftPct}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions (3 cols) */}
        <div className="lg:col-span-3 p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex flex-col justify-between">
          <div className="space-y-0.5">
            <div className="flex items-center gap-1.5 text-[#103B24]">
              <Sparkles className="w-4 h-4 text-[#D45B28]" />
              <h3 className="font-bold text-sm text-[#112419]">Quick Actions</h3>
            </div>
            <p className="text-[11px] text-[#4D6354]">Common admin tasks</p>
          </div>

          <div className="space-y-2.5 py-1">
            <Link
              href="/admin/records"
              className="w-full py-3 px-3.5 rounded-xl bg-[#103B24] hover:bg-[#154E30] text-white font-bold text-xs flex items-center justify-between transition-colors shadow-2xs group cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <Layers className="w-4 h-4 text-[#CDE447]" />
                <span className="text-white font-bold">Review New Records</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[#CDE447] group-hover:translate-x-0.5 transition-transform" />
            </Link>

            <Link
              href="/admin/verification"
              className="w-full py-3 px-3.5 rounded-xl bg-white border border-[#E8DEC8] hover:bg-[#FAF7F2] text-[#112419] font-bold text-xs flex items-center justify-between transition-colors shadow-2xs group cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#103B24]" />
                <span className="font-bold text-[#112419]">Approve Verifications</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[#103B24]/60 group-hover:translate-x-0.5 transition-transform" />
            </Link>

            <Link
              href="/admin/skills"
              className="w-full py-3 px-3.5 rounded-xl bg-white border border-[#E8DEC8] hover:bg-[#FAF7F2] text-[#112419] font-bold text-xs flex items-center justify-between transition-colors shadow-2xs group cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <Layers className="w-4 h-4 text-[#103B24]" />
                <span className="font-bold text-[#112419]">Manage Skills</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[#103B24]/60 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Row: Recent Flagged Submissions & Showcase Callout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Recent Flagged Submissions Table (9 cols) */}
        <div className="lg:col-span-9 p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2 text-[#D45B28]">
                <AlertTriangle className="w-4 h-4" />
                <h3 className="font-bold text-sm text-[#112419]">Recent Flagged Submissions</h3>
              </div>
              <p className="text-[11px] text-[#4D6354]">Work records that need your attention</p>
            </div>
            <Link
              href="/admin/records"
              className="text-xs font-bold text-[#103B24] hover:underline flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF7F2] border-b border-[#E8DEC8] text-[#4D6354] font-semibold text-[11px]">
                <tr>
                  <th className="py-2.5 px-3">Record ID</th>
                  <th className="py-2.5 px-3">Worker</th>
                  <th className="py-2.5 px-3">Skill</th>
                  <th className="py-2.5 px-3">Issue</th>
                  <th className="py-2.5 px-3">Submitted On</th>
                  <th className="py-2.5 px-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8DEC8]/60">
                {/* Row 1: Ramesh Yadav WR-10459 */}
                <tr className="hover:bg-[#FAF7F2]/60 transition-colors">
                  <td className="py-3 px-3 font-semibold text-[#112419]">WR-10459</td>
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-2.5">
                      <div className="relative w-7 h-7 rounded-full overflow-hidden border border-[#E8DEC8] shrink-0">
                        <Image
                          src="/images/admin/workers/ramesh_yadav.png"
                          alt="Ramesh Yadav"
                          fill
                          className="object-cover"
                        />
                      </div>
                      <span className="font-semibold text-[#112419]">Ramesh Yadav</span>
                    </div>
                  </td>
                  <td className="py-3 px-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#EDF5F0] text-[#103B24] text-[11px] font-semibold">
                      <Wrench className="w-3 h-3 text-[#103B24]" />
                      Carpentry
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <span className="px-2.5 py-1 rounded-md bg-[#FDF2ED] text-[#D45B28] font-semibold text-[11px]">
                      Unclear evidence
                    </span>
                  </td>
                  <td className="py-3 px-3 text-[#4D6354] text-[11px]">Jan 30, 2025, 4:12 PM</td>
                  <td className="py-3 px-3 text-right">
                    <Link
                      href="/admin/records?id=WR-10459"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#103B24] hover:bg-[#154E30] text-white font-bold text-[11px] transition-colors"
                    >
                      <span className="text-white font-bold">Review</span>
                      <ArrowRight className="w-3 h-3 text-[#CDE447]" />
                    </Link>
                  </td>
                </tr>

                {/* Row 2: Imran Sheikh WR-10447 */}
                <tr className="hover:bg-[#FAF7F2]/60 transition-colors">
                  <td className="py-3 px-3 font-semibold text-[#112419]">WR-10447</td>
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-2.5">
                      <div className="relative w-7 h-7 rounded-full overflow-hidden border border-[#E8DEC8] shrink-0">
                        <Image
                          src="/images/admin/workers/imran_sheikh.png"
                          alt="Imran Sheikh"
                          fill
                          className="object-cover"
                        />
                      </div>
                      <span className="font-semibold text-[#112419]">Imran Sheikh</span>
                    </div>
                  </td>
                  <td className="py-3 px-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#EDF5F0] text-[#103B24] text-[11px] font-semibold">
                      <Armchair className="w-3 h-3 text-[#103B24]" />
                      Furniture Making
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <span className="px-2.5 py-1 rounded-md bg-[#FDF2ED] text-[#D45B28] font-semibold text-[11px]">
                      Work detail mismatch
                    </span>
                  </td>
                  <td className="py-3 px-3 text-[#4D6354] text-[11px]">Jan 29, 2025, 11:03 AM</td>
                  <td className="py-3 px-3 text-right">
                    <Link
                      href="/admin/records?id=WR-10447"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#103B24] hover:bg-[#154E30] text-white font-bold text-[11px] transition-colors"
                    >
                      <span className="text-white font-bold">Review</span>
                      <ArrowRight className="w-3 h-3 text-[#CDE447]" />
                    </Link>
                  </td>
                </tr>

                {/* Row 3: Pooja Verma WR-10431 */}
                <tr className="hover:bg-[#FAF7F2]/60 transition-colors">
                  <td className="py-3 px-3 font-semibold text-[#112419]">WR-10431</td>
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-2.5">
                      <div className="relative w-7 h-7 rounded-full overflow-hidden border border-[#E8DEC8] shrink-0">
                        <Image
                          src="/images/admin/workers/pooja_verma.png"
                          alt="Pooja Verma"
                          fill
                          className="object-cover"
                        />
                      </div>
                      <span className="font-semibold text-[#112419]">Pooja Verma</span>
                    </div>
                  </td>
                  <td className="py-3 px-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#EDF5F0] text-[#103B24] text-[11px] font-semibold">
                      <PenTool className="w-3 h-3 text-[#103B24]" />
                      Wood Design
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <span className="px-2.5 py-1 rounded-md bg-[#FDF2ED] text-[#D45B28] font-semibold text-[11px]">
                      Insufficient evidence
                    </span>
                  </td>
                  <td className="py-3 px-3 text-[#4D6354] text-[11px]">Jan 28, 2025, 6:47 PM</td>
                  <td className="py-3 px-3 text-right">
                    <Link
                      href="/admin/records?id=WR-10431"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#103B24] hover:bg-[#154E30] text-white font-bold text-[11px] transition-colors"
                    >
                      <span className="text-white font-bold">Review</span>
                      <ArrowRight className="w-3 h-3 text-[#CDE447]" />
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Showcase Verified Skills Callout matching Admin ui 1.png (3 cols) */}
        <div className="lg:col-span-3 rounded-2xl overflow-hidden border border-[#E8DEC8] shadow-xs relative bg-[#261E1A] text-white flex flex-col justify-between p-5">
          <div className="space-y-1.5 z-10">
            <h3 className="font-serif text-lg font-bold leading-tight">
              Showcase<br />Verified Skills
            </h3>
            <p className="text-xs text-white/75 leading-relaxed max-w-[190px]">
              Help skilled workers get noticed with rich, verified work portfolios.
            </p>
          </div>

          <div className="absolute right-0 bottom-0 top-0 w-[55%] select-none pointer-events-none">
            <Image
              src="/images/admin/showcase_card.png"
              alt="Carved flower wood tile"
              fill
              className="object-cover object-right"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
