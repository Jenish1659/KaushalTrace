"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Layers, 
  ShieldCheck, 
  AlertTriangle, 
  FileText, 
  Check, 
  X, 
  Search, 
  Filter, 
  Hourglass, 
  CheckCircle2, 
  Clock, 
  ExternalLink, 
  ArrowRight, 
  MoreVertical, 
  Wrench, 
  Image as ImageIcon,
  User,
  Calendar,
  AlertCircle,
  TrendingUp,
  TrendingDown
} from "lucide-react";
import { toast } from "sonner";
import { AdminBanner } from "@/components/admin/admin-banner";
import { AdminService, AdminRecord } from "@/lib/services/admin.service";
import { VoiceInputButton } from "@/components/ui/voice-input-button";

export default function AdminRecordsReviewPage() {
  const [records, setRecords] = useState<AdminRecord[]>(AdminService.records);
  const [selectedRecordId, setSelectedRecordId] = useState<string>("");
  const [activeTab, setActiveTab] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    async function loadRecords() {
      try {
        const res = await fetch("/api/admin/data?resource=records");
        if (res.ok) {
          const json = await res.json();
          if (json.success && Array.isArray(json.data)) {
            setRecords(json.data);
            if (json.data.length > 0 && !selectedRecordId) {
              setSelectedRecordId(json.data[0].id);
            }
          }
        }
      } catch (err) {
        console.warn("Failed to load live admin records:", err);
      }
    }
    loadRecords();
  }, []);

  const selectedRecord = records.find((r) => r.id === selectedRecordId) || records[0];

  const underReviewCount = records.filter((r) => r.status === "Under Review").length;
  const approvedCount = records.filter((r) => r.status === "Approved").length;
  const flaggedCount = records.filter((r) => r.status === "Flagged").length;
  const rejectedCount = records.filter((r) => r.status === "Rejected").length;
  const draftCount = records.filter((r) => r.status === "Draft").length;

  // Filtering tabs
  const filteredRecords = records.filter((r) => {
    const matchesSearch =
      r.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.workerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.skillCategory.toLowerCase().includes(searchQuery.toLowerCase());

    if (activeTab === "Under Review") return matchesSearch && r.status === "Under Review";
    if (activeTab === "Approved") return matchesSearch && r.status === "Approved";
    if (activeTab === "Flagged") return matchesSearch && r.status === "Flagged";
    if (activeTab === "Rejected") return matchesSearch && r.status === "Rejected";

    return matchesSearch;
  });

  const handleUpdateStatus = async (id: string, newStatus: AdminRecord["status"]) => {
    try {
      await fetch("/api/admin/data", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resource: "record",
          id,
          updates: { status: newStatus },
        }),
      });
      setRecords((prev) =>
        prev.map((r) => (r.id === id ? { ...r, status: newStatus } : r))
      );
      if (newStatus === "Approved") {
        toast.success(`Record ${id} successfully approved!`);
      } else if (newStatus === "Rejected") {
        toast.error(`Record ${id} rejected.`);
      } else {
        toast.warning(`Record ${id} status changed to ${newStatus}.`);
      }
    } catch {
      toast.error("Failed to update record status");
    }
  };

  return (
    <div className="space-y-6 min-w-0">
      {/* Top Banner */}
      <AdminBanner
        titleDark="Work Records"
        titleOrange="Review"
        subtitle="Review, verify, and take action on submitted work records."
      />

      {/* 4 Metric Summary Cards matching Admin ui 3.png */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        {/* Pending Reviews */}
        <div className="p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-[#4D6354]">Pending Reviews</span>
            <div className="text-3xl font-extrabold text-[#112419]">{underReviewCount}</div>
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

        {/* Approved Today */}
        <div className="p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-[#4D6354]">Approved Today</span>
            <div className="text-3xl font-extrabold text-[#112419]">{approvedCount}</div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="w-11 h-11 rounded-xl bg-[#E8F2EC] text-[#103B24] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-[#103B24]" />
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#103B24] bg-[#E8F2EC] px-2 py-0.5 rounded-full">
              <TrendingUp className="w-3 h-3 text-[#103B24]" />
              +23.4%
            </span>
          </div>
        </div>

        {/* Flagged Records */}
        <div className="p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-[#4D6354]">Flagged Records</span>
            <div className="text-3xl font-extrabold text-[#112419]">{flaggedCount}</div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="w-11 h-11 rounded-xl bg-[#FDF0ED] text-[#D45B28] flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5 text-[#D45B28]" />
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#D45B28] bg-[#FDF0ED] px-2 py-0.5 rounded-full">
              <TrendingUp className="w-3 h-3 text-[#D45B28]" />
              +8.0%
            </span>
          </div>
        </div>

        {/* Draft Records */}
        <div className="p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-[#4D6354]">Draft / Rejected</span>
            <div className="text-3xl font-extrabold text-[#112419]">{rejectedCount || draftCount}</div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="w-11 h-11 rounded-xl bg-[#F4F3E8] text-[#5A681B] flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5 text-[#5A681B]" />
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#5A681B] bg-[#F4F3E8] px-2 py-0.5 rounded-full">
              <TrendingDown className="w-3 h-3 text-[#5A681B]" />
              -11.4%
            </span>
          </div>
        </div>
      </div>

      {/* Filter Tabs matching Admin ui 3.png */}
      <div className="flex items-center gap-2 flex-wrap">
        <button
          type="button"
          onClick={() => setActiveTab("All")}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
            activeTab === "All"
              ? "bg-[#103B24] text-white shadow-xs"
              : "bg-white border border-[#E8DEC8] text-[#4D6354] hover:bg-[#FAF7F2]"
          }`}
        >
          <Check className="w-3.5 h-3.5" />
          <span>All ({records.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("Under Review")}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
            activeTab === "Under Review"
              ? "bg-[#103B24] text-white shadow-xs"
              : "bg-white border border-[#E8DEC8] text-[#4D6354] hover:bg-[#FAF7F2]"
          }`}
        >
          <Hourglass className="w-3.5 h-3.5" />
          <span>Under Review ({underReviewCount})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("Approved")}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
            activeTab === "Approved"
              ? "bg-[#103B24] text-white shadow-xs"
              : "bg-white border border-[#E8DEC8] text-[#4D6354] hover:bg-[#FAF7F2]"
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Approved ({approvedCount})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("Flagged")}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
            activeTab === "Flagged"
              ? "bg-[#103B24] text-white shadow-xs"
              : "bg-white border border-[#E8DEC8] text-[#4D6354] hover:bg-[#FAF7F2]"
          }`}
        >
          <AlertTriangle className="w-3.5 h-3.5" />
          <span>Flagged ({flaggedCount})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("Rejected")}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
            activeTab === "Rejected"
              ? "bg-[#103B24] text-white shadow-xs"
              : "bg-white border border-[#E8DEC8] text-[#4D6354] hover:bg-[#FAF7F2]"
          }`}
        >
          <X className="w-3.5 h-3.5" />
          <span>Rejected ({rejectedCount})</span>
        </button>
      </div>

      {/* Main 2-Column Review Section matching Admin ui 3.png */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Column: Review Queue (7 cols) */}
        <div className="lg:col-span-7 p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#103B24]" />
                <h3 className="font-bold text-sm text-[#112419]">Review Queue</h3>
              </div>
              <p className="text-[11px] text-[#4D6354]">Work records submitted by workers for skill verification.</p>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-[#4D6354]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search records..."
                  className="pl-8 pr-8 py-1.5 rounded-xl border border-[#E8DEC8] bg-[#FAF7F2] text-xs text-[#112419] w-36 sm:w-52 focus:outline-none focus:border-[#103B24]"
                />
                <div className="absolute right-1 top-1/2 -translate-y-1/2">
                  <VoiceInputButton
                    onTranscript={(txt) => setSearchQuery(txt)}
                    size="sm"
                    ariaLabel="Voice search records"
                  />
                </div>
              </div>
              <button
                type="button"
                className="py-1.5 px-2.5 rounded-xl border border-[#E8DEC8] bg-white text-xs font-semibold text-[#112419] flex items-center gap-1 cursor-pointer"
              >
                <Filter className="w-3 h-3" />
                <span>Filters ∨</span>
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF7F2] border-b border-[#E8DEC8] text-[#4D6354] font-semibold text-[11px]">
                <tr>
                  <th className="py-2.5 px-2.5">Record ID</th>
                  <th className="py-2.5 px-2.5">Worker</th>
                  <th className="py-2.5 px-2.5">Skill Category</th>
                  <th className="py-2.5 px-2.5">Reported Charges</th>
                  <th className="py-2.5 px-2.5">Submitted On</th>
                  <th className="py-2.5 px-2 text-center">Evidence Count</th>
                  <th className="py-2.5 px-2.5">Status</th>
                  <th className="py-2.5 px-2.5">Risk Flag</th>
                  <th className="py-2.5 px-2.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8DEC8]/60">
                {filteredRecords.length > 0 ? (
                  filteredRecords.map((r) => {
                  const isSelected = selectedRecord?.id === r.id;
                  return (
                    <tr
                      key={r.id}
                      onClick={() => setSelectedRecordId(r.id)}
                      className={`cursor-pointer transition-colors ${
                        isSelected ? "bg-[#FAF5ED]" : "hover:bg-[#FAF7F2]/50"
                      }`}
                    >
                      <td className="py-3 px-2.5 font-semibold text-[#112419]">{r.id}</td>

                      <td className="py-3 px-2.5">
                        <div className="flex items-center gap-2">
                          <div className="relative w-6 h-6 rounded-full overflow-hidden border border-[#E8DEC8] shrink-0">
                            <Image
                              src={r.workerAvatar}
                              alt={r.workerName}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <span className="font-semibold text-[#112419]">{r.workerName}</span>
                        </div>
                      </td>

                      <td className="py-3 px-2.5">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#EDF5F0] text-[#103B24] font-medium text-[11px]">
                          {r.skillCategory}
                        </span>
                      </td>

                      <td className="py-3 px-2.5">
                        <div className="flex flex-col">
                          <span className="font-bold text-[#112419]">
                            {r.earnings !== undefined && r.earnings > 0
                              ? `₹ ${r.earnings.toLocaleString("en-IN")}`
                              : "₹ 0"}
                          </span>
                          <span className="text-[9px] text-[#C56317] font-semibold">
                            User-Defined
                          </span>
                        </div>
                      </td>

                      <td className="py-3 px-2.5 text-[#4D6354] text-[11px] whitespace-nowrap">
                        {r.submittedOn}
                      </td>

                      <td className="py-3 px-2 text-center">
                        <span className="inline-flex items-center gap-1 text-[#4D6354] font-medium text-[11px]">
                          <ImageIcon className="w-3 h-3 text-[#103B24]" />
                          {r.evidenceCount}
                        </span>
                      </td>

                      <td className="py-3 px-2.5">
                        {r.status === "Under Review" && (
                          <span className="px-2 py-0.5 rounded-md bg-[#FDF6ED] text-[#D45B28] font-semibold text-[10px]">
                            Under Review
                          </span>
                        )}
                        {r.status === "Approved" && (
                          <span className="px-2 py-0.5 rounded-md bg-[#EDF5F0] text-[#103B24] font-semibold text-[10px]">
                            Approved
                          </span>
                        )}
                        {r.status === "Flagged" && (
                          <span className="px-2 py-0.5 rounded-md bg-[#FDF0ED] text-[#D45B28] font-semibold text-[10px]">
                            Flagged
                          </span>
                        )}
                        {r.status === "Rejected" && (
                          <span className="px-2 py-0.5 rounded-md bg-rose-50 text-rose-700 font-semibold text-[10px]">
                            Rejected
                          </span>
                        )}
                      </td>

                      <td className="py-3 px-2.5">
                        {r.riskFlag === "Low" && (
                          <span className="inline-flex items-center gap-1 text-[#103B24] text-[11px] font-semibold">
                            <ShieldCheck className="w-3 h-3 text-[#103B24]" /> Low
                          </span>
                        )}
                        {r.riskFlag === "Medium" && (
                          <span className="inline-flex items-center gap-1 text-[#D45B28] text-[11px] font-semibold">
                            <AlertTriangle className="w-3 h-3 text-[#D45B28]" /> Medium
                          </span>
                        )}
                        {r.riskFlag === "High" && (
                          <span className="inline-flex items-center gap-1 text-rose-600 text-[11px] font-semibold">
                            <AlertCircle className="w-3 h-3 text-rose-600" /> High
                          </span>
                        )}
                      </td>

                      <td className="py-3 px-2.5 text-right">
                        <button
                          type="button"
                          className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-[#103B24] hover:bg-[#154E30] text-white font-bold text-[11px] transition-colors cursor-pointer"
                        >
                          <span>Review</span>
                          <ArrowRight className="w-3 h-3 text-[#CDE447]" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={9} className="py-8 text-center text-xs text-[#4D6354]">
                    No work records found. When artisans log work, records will arrive here for review.
                  </td>
                </tr>
              )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between text-xs text-[#4D6354] pt-2 border-t border-[#E8DEC8]/80">
            <span>Showing 1–10 of 282 records</span>
            <div className="flex items-center gap-1">
              <button className="px-2 py-1 rounded-md border border-[#E8DEC8] hover:bg-[#FAF7F2]">‹</button>
              <button className="px-2 py-1 rounded-md bg-[#103B24] text-white font-bold">1</button>
              <button className="px-2 py-1 rounded-md border border-[#E8DEC8] hover:bg-[#FAF7F2]">2</button>
              <button className="px-2 py-1 rounded-md border border-[#E8DEC8] hover:bg-[#FAF7F2]">3</button>
              <button className="px-2 py-1 rounded-md border border-[#E8DEC8] hover:bg-[#FAF7F2]">4</button>
              <button className="px-2 py-1 rounded-md border border-[#E8DEC8] hover:bg-[#FAF7F2]">5</button>
              <span className="px-1">...</span>
              <button className="px-2 py-1 rounded-md border border-[#E8DEC8] hover:bg-[#FAF7F2]">29</button>
              <button className="px-2 py-1 rounded-md border border-[#E8DEC8] hover:bg-[#FAF7F2]">›</button>
            </div>
            <div className="flex items-center gap-1">
              <span>Rows per page:</span>
              <select className="border border-[#E8DEC8] rounded-md px-1 py-0.5 bg-white text-xs">
                <option>10</option>
                <option>25</option>
              </select>
            </div>
          </div>
        </div>

        {/* Right Column: Work Record Detail Panel (5 cols) matching Admin ui 3.png */}
        {selectedRecord ? (
          <div className="lg:col-span-5 p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-[#E8DEC8]/80 pb-3">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#103B24]" />
              <h3 className="font-bold text-sm text-[#112419]">
                Work Record: {selectedRecord.id}
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold text-[#D45B28] bg-[#FDF6ED] px-2.5 py-0.5 rounded-full">
                {selectedRecord.status}
              </span>
              <button className="p-1 text-[#4D6354] hover:text-[#112419]">
                <MoreVertical className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Record Showcase & Info Card */}
          <div className="flex items-start gap-3 p-3 rounded-xl bg-[#FAF7F2] border border-[#E8DEC8]">
            <div className="relative w-28 h-24 rounded-lg overflow-hidden border border-[#E8DEC8] shrink-0 bg-white">
              <Image
                src={selectedRecord.mainImage}
                alt={selectedRecord.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-xs text-[#112419] leading-tight">
                {selectedRecord.title}
              </h4>
              <p className="text-[11px] text-[#4D6354] line-clamp-2">
                {selectedRecord.description}
              </p>
              <div className="flex items-center gap-3 text-[10px] text-[#4D6354] pt-1 flex-wrap">
                <span className="flex items-center gap-1 font-semibold text-[#112419]">
                  <User className="w-3 h-3 text-[#103B24]" />
                  {selectedRecord.workerName}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-[#D45B28]" />
                  {selectedRecord.submittedOn}
                </span>
                <span className="flex items-center gap-1">
                  <ImageIcon className="w-3 h-3 text-[#103B24]" />
                  {selectedRecord.evidenceCount} items
                </span>
              </div>
            </div>
          </div>

          {/* Worker-Reported Pricing (No Fixed Platform Rates) */}
          <div className="p-3.5 rounded-xl bg-white border border-[#E8DEC8] flex items-center justify-between">
            <div className="space-y-0.5">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold text-[#112419]">Reported Charges / Revenue:</span>
                <span className="text-[10px] font-bold text-[#C56317] bg-[#FAF5ED] px-2 py-0.5 rounded-full border border-[#E8DEC8]">
                  User-Defined Rate
                </span>
              </div>
              <p className="text-[10px] text-[#4D6354]">
                Artisan's self-entered income. Zero platform-fixed rates.
              </p>
            </div>
            <div className="text-right">
              <div className="text-base font-extrabold text-[#103B24]">
                {selectedRecord.earnings !== undefined && selectedRecord.earnings > 0
                  ? `₹ ${selectedRecord.earnings.toLocaleString("en-IN")}`
                  : "₹ 0"}
              </div>
              <span className="text-[9px] text-[#4D6354]">Direct Artisan Income</span>
            </div>
          </div>

          {/* Extracted Tasks (5) matching Admin ui 3.png */}
          <div className="space-y-2">
            <h5 className="font-bold text-xs text-[#112419] flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#103B24]" />
              Extracted Tasks ({selectedRecord.extractedTasks.length})
            </h5>
            <div className="space-y-1.5 pl-1">
              {selectedRecord.extractedTasks.map((t, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-[#112419]">
                  <span className="text-[#103B24] font-bold">✓</span>
                  <span>{t}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tools & Materials Used */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <h5 className="font-bold text-xs text-[#112419]">Tools Used ({selectedRecord.toolsUsed.length})</h5>
              <div className="flex items-center gap-1 flex-wrap">
                {selectedRecord.toolsUsed.map((tool, idx) => (
                  <span key={idx} className="text-[10px] font-semibold text-[#112419] bg-[#FAF7F2] border border-[#E8DEC8] px-2 py-0.5 rounded-md">
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <h5 className="font-bold text-xs text-[#112419]">Materials Used ({selectedRecord.materialsUsed.length})</h5>
              <div className="flex items-center gap-1 flex-wrap">
                {selectedRecord.materialsUsed.map((mat, idx) => (
                  <span key={idx} className="text-[10px] font-semibold text-[#112419] bg-[#FAF7F2] border border-[#E8DEC8] px-2 py-0.5 rounded-md">
                    {mat}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Suggested Skills matching Admin ui 3.png */}
          <div className="space-y-1.5">
            <h5 className="font-bold text-xs text-[#112419]">Suggested Skills ({selectedRecord.suggestedSkills.length})</h5>
            <div className="flex items-center gap-2 flex-wrap">
              {selectedRecord.suggestedSkills.map((sk, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#EDF5F0] border border-[#D5EADB] text-[#103B24] text-xs font-semibold"
                >
                  <Wrench className="w-3 h-3 text-[#103B24]" />
                  <span>{sk.name}</span>
                  <span className="w-3.5 h-3.5 rounded-full bg-[#103B24] text-white text-[9px] flex items-center justify-center">✓</span>
                </span>
              ))}
            </div>
          </div>

          {/* Attached Evidence matching Admin ui 3.png */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h5 className="font-bold text-xs text-[#112419] flex items-center gap-1.5">
                <ImageIcon className="w-3.5 h-3.5 text-[#103B24]" />
                Attached Evidence ({selectedRecord.evidenceThumbnails.length})
              </h5>
              <Link href="/admin/evidence" className="text-[11px] font-semibold text-[#103B24] hover:underline flex items-center gap-0.5">
                <span>View All</span>
                <ExternalLink className="w-3 h-3" />
              </Link>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {selectedRecord.evidenceThumbnails.map((thumb, idx) => (
                <div key={idx} className="relative h-18 rounded-lg overflow-hidden border border-[#E8DEC8] bg-[#FAF7F2]">
                  <Image src={thumb} alt={`Evidence ${idx + 1}`} fill className="object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Decision Action Buttons */}
          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#E8DEC8]/80">
            <button
              type="button"
              onClick={() => handleUpdateStatus(selectedRecord.id, "Approved")}
              className="py-2 px-2.5 rounded-xl bg-[#103B24] hover:bg-[#154E30] text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-2xs transition-colors cursor-pointer"
            >
              <Check className="w-3.5 h-3.5 text-[#CDE447]" />
              <span>Approve</span>
            </button>

            <button
              type="button"
              onClick={() => handleUpdateStatus(selectedRecord.id, "Under Review")}
              className="py-2 px-2.5 rounded-xl bg-white border border-[#E8DEC8] hover:bg-[#FAF7F2] text-[#112419] font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>Request Changes</span>
            </button>

            <button
              type="button"
              onClick={() => handleUpdateStatus(selectedRecord.id, "Rejected")}
              className="py-2 px-2.5 rounded-xl bg-white border border-rose-200 hover:bg-rose-50 text-rose-700 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5 text-rose-600" />
              <span>Reject</span>
            </button>
          </div>
        </div>
        ) : (
          <div className="lg:col-span-5 p-8 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex flex-col items-center justify-center text-center space-y-3 min-h-[350px]">
            <div className="w-12 h-12 rounded-2xl bg-[#FAF7F2] text-[#103B24] flex items-center justify-center border border-[#E8DEC8]">
              <Layers className="w-6 h-6 opacity-60" />
            </div>
            <div className="space-y-1 max-w-xs">
              <h4 className="font-bold text-sm text-[#112419]">No Record Selected</h4>
              <p className="text-[11px] text-[#4D6354]">Select a work record from the queue to inspect artisan evidence, verify skills, and take action.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
