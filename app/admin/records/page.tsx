"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { 
  Layers, 
  CheckCircle2, 
  AlertTriangle, 
  FileText, 
  Check, 
  X, 
  Search, 
  Filter, 
  MapPin, 
  Calendar, 
  Clock, 
  Wrench, 
  Hammer,
  Inbox
} from "lucide-react";
import { toast } from "sonner";
import { WorkRecord } from "@/types/database";

export default function AdminRecordsReviewPage() {
  const [records, setRecords] = useState<WorkRecord[]>([]);
  const [selectedRecord, setSelectedRecord] = useState<WorkRecord | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadRecords() {
      try {
        const res = await fetch("/api/work-records");
        if (res.ok) {
          const json = await res.json();
          if (json.success && json.data) {
            setRecords(json.data);
            if (json.data.length > 0) {
              setSelectedRecord(json.data[0]);
            }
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

  const pendingCount = records.filter((r) => r.record_status === "needs_review").length;
  const approvedCount = records.filter((r) => r.record_status === "verified").length;
  const flaggedCount = records.filter((r) => r.risk_flag === "High" || r.risk_flag === "Medium").length;
  const draftCount = records.filter((r) => r.record_status === "draft").length;

  const handleUpdateStatus = async (id: string, newStatus: "verified" | "rejected") => {
    try {
      setRecords((prev) =>
        prev.map((r) => (r.id === id ? { ...r, record_status: newStatus } : r))
      );
      if (selectedRecord && selectedRecord.id === id) {
        setSelectedRecord({ ...selectedRecord, record_status: newStatus });
      }
      toast.success(`Record ${id} marked as ${newStatus}`);
    } catch {
      toast.error("Failed to update status");
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="space-y-1">
        <h1 className="text-3xl font-serif text-[#103B24]">
          Work Records <span className="text-[#C56317]">Review</span>
        </h1>
        <p className="text-sm text-[#103B24]/70">
          Review, verify, and take action on real submitted work records.
        </p>
      </div>

      {/* 4 Metrics - All start strictly from 0 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-[#C56317] flex items-center justify-center shrink-0">
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-[#103B24]">{pendingCount}</div>
            <div className="text-xs text-[#103B24]/70">Pending Reviews</div>
            <div className="text-[11px] text-[#103B24]/50">{pendingCount === 0 ? "Queue is empty" : "Needs review"}</div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-[#103B24]">{approvedCount}</div>
            <div className="text-xs text-[#103B24]/70">Approved Records</div>
            <div className="text-[11px] text-[#103B24]/50">{approvedCount === 0 ? "None approved yet" : "Verified skills"}</div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-700 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-[#103B24]">{flaggedCount}</div>
            <div className="text-xs text-[#103B24]/70">Flagged Records</div>
            <div className="text-[11px] text-[#103B24]/50">{flaggedCount === 0 ? "0 flagged" : "Flagged for check"}</div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gray-100 text-gray-700 flex items-center justify-center shrink-0">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-[#103B24]">{draftCount}</div>
            <div className="text-xs text-[#103B24]/70">Draft Records</div>
            <div className="text-[11px] text-[#103B24]/50">{draftCount === 0 ? "0 in draft" : "Unsubmitted drafts"}</div>
          </div>
        </div>
      </div>

      {records.length === 0 ? (
        <div className="p-12 rounded-2xl bg-white border border-dashed border-[#E4D5BC] flex flex-col items-center justify-center text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#FAF5ED] text-[#103B24] flex items-center justify-center">
            <Inbox className="w-6 h-6 text-[#103B24]/50" />
          </div>
          <div className="space-y-1">
            <h3 className="font-serif text-lg font-bold text-[#103B24]">No work records submitted yet</h3>
            <p className="text-xs text-[#103B24]/60 max-w-md">
              When carpenters document their carpentry jobs, their evidence and records will appear here in the review queue.
            </p>
          </div>
        </div>
      ) : (
        /* Main Grid: Review Queue Table (7 cols) + Record Inspector (5 cols) */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Table (7 cols) */}
          <div className="lg:col-span-7 p-6 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-[#E4D5BC]">
              <h3 className="font-bold text-sm text-[#103B24]">Review Queue</h3>
              <span className="text-xs text-[#103B24]/60">{records.length} records submitted</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#FAF5ED] border-b border-[#E4D5BC] text-[#103B24]/70 font-semibold text-[10px] uppercase">
                  <tr>
                    <th className="py-2.5 px-3">Record ID</th>
                    <th className="py-2.5 px-3">Title</th>
                    <th className="py-2.5 px-3">Date</th>
                    <th className="py-2.5 px-3">Status</th>
                    <th className="py-2.5 px-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4D5BC]/60">
                  {records.map((r) => (
                    <tr
                      key={r.id}
                      onClick={() => setSelectedRecord(r)}
                      className={`hover:bg-[#FAF5ED]/60 cursor-pointer transition-colors ${
                        selectedRecord?.id === r.id ? "bg-[#FAF5ED]" : ""
                      }`}
                    >
                      <td className="py-3 px-3 font-mono font-bold text-[#103B24]">{r.id.slice(-8)}</td>
                      <td className="py-3 px-3 font-semibold text-[#103B24]">{r.work_title}</td>
                      <td className="py-3 px-3 text-[#103B24]/70">{r.work_date || "Today"}</td>
                      <td className="py-3 px-3">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FAF5ED] border border-[#E4D5BC]">
                          {r.record_status}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-right">
                        <button
                          type="button"
                          className="px-2.5 py-1 rounded-lg bg-[#103B24] text-white text-[10px] font-bold"
                        >
                          Review →
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right Inspector: Record Details (5 cols) */}
          {selectedRecord && (
            <div className="lg:col-span-5 p-6 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-[#E4D5BC]">
                <span className="font-bold text-xs text-[#103B24]">Record: {selectedRecord.id.slice(-8)}</span>
                <span className="px-2 py-0.5 rounded-full bg-amber-50 text-[#C56317] text-[10px] font-bold">
                  {selectedRecord.record_status}
                </span>
              </div>

              <div className="space-y-2">
                <h4 className="font-serif text-base font-bold text-[#103B24]">{selectedRecord.work_title}</h4>
                <p className="text-xs text-[#103B24]/75 leading-relaxed">{selectedRecord.description || "No description provided."}</p>
                <div className="text-[11px] text-[#103B24]/60">
                  Client: <span className="font-bold text-[#103B24]">{selectedRecord.customer_name || "Direct Client"}</span>
                </div>
              </div>

              {selectedRecord.tasks && selectedRecord.tasks.length > 0 && (
                <div className="space-y-1.5 p-3 rounded-xl bg-[#FAF5ED] border border-[#E4D5BC] text-xs">
                  <span className="font-bold text-[11px] text-[#103B24] block">Tasks ({selectedRecord.tasks.length})</span>
                  <div className="space-y-1 text-[#103B24]/80 text-[11px]">
                    {selectedRecord.tasks.map((t, idx) => (
                      <div key={idx}>✓ {t}</div>
                    ))}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="pt-2 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleUpdateStatus(selectedRecord.id, "verified")}
                  className="grow py-2 px-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs transition-colors cursor-pointer"
                >
                  ✓ Approve
                </button>
                <button
                  type="button"
                  onClick={() => handleUpdateStatus(selectedRecord.id, "rejected")}
                  className="py-2 px-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 font-bold text-xs hover:bg-rose-100 transition-colors cursor-pointer"
                >
                  ✕ Reject
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
