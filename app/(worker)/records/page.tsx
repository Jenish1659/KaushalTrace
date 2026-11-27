"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Calendar, 
  Layers, 
  Hammer, 
  Hourglass, 
  Search, 
  Filter, 
  Download, 
  Share2, 
  ArrowRight, 
  Clock, 
  MapPin, 
  Plus,
  Inbox
} from "lucide-react";
import { toast } from "sonner";
import { WorkRecord } from "@/types/database";

export default function WorkRecordsPage() {
  const [records, setRecords] = useState<WorkRecord[]>([]);
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadRecords() {
      try {
        const res = await fetch("/api/work-records");
        if (res.ok) {
          const json = await res.json();
          if (json.success && Array.isArray(json.data)) {
            setRecords(json.data);
          }
        }
      } catch (err) {
        console.warn("Failed to load records:", err);
      } finally {
        setLoading(false);
      }
    }
    loadRecords();
  }, []);

  const totalRecords = records.length;
  const verifiedCount = records.filter((r) => r.record_status === "verified").length;
  const underReviewCount = records.filter((r) => r.record_status === "needs_review").length;
  const draftCount = records.filter((r) => r.record_status === "draft").length;

  const filteredRecords = records.filter((r) => {
    const matchesTab =
      activeTab === "all" ||
      (activeTab === "verified" && r.record_status === "verified") ||
      (activeTab === "review" && r.record_status === "needs_review") ||
      (activeTab === "draft" && r.record_status === "draft") ||
      (activeTab === "rejected" && r.record_status === "rejected");

    const matchesSearch =
      r.work_title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (r.description && r.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (r.location && r.location.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesTab && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-[#C56317]" />
            <h1 className="text-3xl font-serif text-[#103B24]">
              My Work <span className="text-[#C56317]">Records</span>
            </h1>
          </div>
          <p className="text-sm text-[#103B24]/70">
            Manage, search, and track all your authentic carpentry work records in one place.
          </p>
        </div>

        <Link
          href="/voice"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#103B24] hover:bg-[#103B24]/90 text-white font-medium text-xs sm:text-sm shadow-sm transition-all self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4 text-[#CDE447]" />
          Record New Work
        </Link>
      </div>

      {/* 4 Metric Cards - All start strictly from 0 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#103B24]/10 text-[#103B24] flex items-center justify-center shrink-0">
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-[#103B24]">{totalRecords}</div>
            <div className="text-xs text-[#103B24]/70">Total Records</div>
            <div className="text-[11px] text-[#103B24]/50">{totalRecords === 0 ? "No records yet" : "Documented work"}</div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
            <Hammer className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-[#103B24]">{verifiedCount}</div>
            <div className="text-xs text-[#103B24]/70">Verified Records</div>
            <div className="text-[11px] text-[#103B24]/50">{verifiedCount === 0 ? "0 verified" : "Supervised evidence"}</div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-[#C56317] flex items-center justify-center shrink-0">
            <Hourglass className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-[#103B24]">{underReviewCount}</div>
            <div className="text-xs text-[#103B24]/70">Under Review</div>
            <div className="text-[11px] text-[#103B24]/50">{underReviewCount === 0 ? "0 in review" : "Awaiting supervisor"}</div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-[#103B24]">{draftCount}</div>
            <div className="text-xs text-[#103B24]/70">Draft Records</div>
            <div className="text-[11px] text-[#103B24]/50">{draftCount === 0 ? "0 drafts" : "Unsubmitted"}</div>
          </div>
        </div>
      </div>

      {/* Search & Tabs */}
      <div className="p-4 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-96">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#103B24]/40">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search work records (e.g., table, wardrobe, repair...)"
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#FAF5ED]/50 border border-[#E4D5BC] text-xs text-[#103B24] placeholder:text-[#103B24]/40 focus:outline-none focus:border-[#103B24]"
            />
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            <span className="text-xs text-[#103B24]/60">Showing: {filteredRecords.length} records</span>
          </div>
        </div>

        {/* Status Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 pt-1 border-t border-[#E4D5BC]/60">
          {[
            { id: "all", label: "All Records", count: totalRecords },
            { id: "verified", label: "Verified", count: verifiedCount },
            { id: "review", label: "Under Review", count: underReviewCount },
            { id: "draft", label: "Drafts", count: draftCount },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? "bg-[#103B24] text-white"
                  : "bg-[#FAF5ED] text-[#103B24]/70 hover:bg-[#E4D5BC]/40"
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>
      </div>

      {/* Record List or Empty State */}
      {records.length === 0 ? (
        <div className="p-12 rounded-2xl bg-white border border-dashed border-[#E4D5BC] flex flex-col items-center justify-center text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#FAF5ED] text-[#103B24] flex items-center justify-center">
            <Inbox className="w-6 h-6 text-[#103B24]/50" />
          </div>
          <div className="space-y-1">
            <h3 className="font-serif text-lg font-bold text-[#103B24]">No work records yet</h3>
            <p className="text-xs text-[#103B24]/60 max-w-md">
              Start building your verifiable skill profile! Use voice to speak in Hindi or your preferred language, and AI will extract your tasks, tools, and materials.
            </p>
          </div>
          <Link
            href="/voice"
            className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#103B24] hover:bg-[#103B24]/90 text-white font-medium text-xs shadow-sm transition-all"
          >
            <Plus className="w-4 h-4 text-[#CDE447]" />
            Record Your First Work
          </Link>
        </div>
      ) : filteredRecords.length === 0 ? (
        <div className="p-8 rounded-2xl bg-white border border-[#E4D5BC] text-center text-xs text-[#103B24]/60">
          No records match your search query or selected filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredRecords.map((r) => (
            <div
              key={r.id}
              className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-3 hover:border-[#103B24]/40 transition-colors flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-[#103B24]/50">
                    {r.id.slice(-8)}
                  </span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    r.record_status === "verified"
                      ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                      : r.record_status === "needs_review"
                      ? "bg-amber-50 text-[#C56317] border border-amber-200"
                      : "bg-gray-100 text-gray-700"
                  }`}>
                    {r.record_status}
                  </span>
                </div>

                <h3 className="font-serif text-base font-bold text-[#103B24]">{r.work_title}</h3>
                <p className="text-xs text-[#103B24]/70 line-clamp-2">{r.description || "No description."}</p>
              </div>

              <div className="pt-2 border-t border-[#E4D5BC]/60 flex items-center justify-between text-[11px] text-[#103B24]/60">
                <span>{r.work_date || "Today"}</span>
                <Link
                  href={`/records/${r.id}`}
                  className="font-bold text-[#103B24] hover:text-[#C56317] flex items-center gap-1"
                >
                  View Details →
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
