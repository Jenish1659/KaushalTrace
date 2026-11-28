"use client";

import React, { useState, useEffect } from "react";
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
  Inbox,
  RefreshCw,
  Hammer
} from "lucide-react";
import { toast } from "sonner";

interface VerificationItem {
  id: string;
  type: "worker" | "record";
  workerName: string;
  trade: string;
  skill: string;
  status: "pending" | "approved" | "flagged";
  location: string;
  submittedAt: string;
  notes: string;
  targetId: string;
}

export default function AdminVerificationPage() {
  const [requests, setRequests] = useState<VerificationItem[]>([]);
  const [stats, setStats] = useState({
    pending: 0,
    approved: 0,
    flagged: 0,
    avgTurnaround: "1.2 hrs",
  });
  const [loading, setLoading] = useState(true);

  const loadRequests = async () => {
    try {
      const res = await fetch("/api/admin/verification");
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          setRequests(json.data.requests || []);
          if (json.data.stats) {
            setStats(json.data.stats);
          }
        }
      }
    } catch (err) {
      console.warn("Failed to load verification requests:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const handleAction = async (id: string, action: "approve" | "flag" | "reject") => {
    try {
      const res = await fetch("/api/admin/verification", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, action }),
      });
      const json = await res.json();
      if (json.success) {
        if (action === "approve") {
          toast.success("Verification approved! Worker accredited.");
        } else if (action === "flag") {
          toast.warning("Request flagged for secondary audit.");
        } else {
          toast.info("Request rejected from queue.");
        }
        loadRequests();
      } else {
        toast.error("Action failed: " + json.error);
      }
    } catch (err) {
      toast.error("Failed to update verification item");
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-serif text-[#103B24]">
            Verification <span className="text-[#C56317]">Center</span>
          </h1>
          <p className="text-sm text-[#103B24]/70">
            Review skill verifications, evaluate evidence, and manage real approval decisions.
          </p>
        </div>
        <button
          type="button"
          onClick={loadRequests}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#E4D5BC] bg-white hover:bg-[#FAF5ED] text-xs font-semibold text-[#103B24] cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5 text-[#C56317]" />
          Refresh Queue
        </button>
      </div>

      {/* 4 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-[#C56317] flex items-center justify-center shrink-0">
            <Hourglass className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-[#103B24]">{stats.pending}</div>
            <div className="text-xs text-[#103B24]/70">Pending Verifications</div>
            <div className="text-[11px] text-[#103B24]/50">{stats.pending === 0 ? "Queue is clear" : "Awaiting review"}</div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-[#103B24]">{stats.approved}</div>
            <div className="text-xs text-[#103B24]/70">Approved Verifications</div>
            <div className="text-[11px] text-[#103B24]/50">Accredited skills</div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-700 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-[#103B24]">{stats.flagged}</div>
            <div className="text-xs text-[#103B24]/70">Flagged Requests</div>
            <div className="text-[11px] text-[#103B24]/50">Need secondary check</div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#103B24]/10 text-[#103B24] flex items-center justify-center shrink-0">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-[#103B24]">{stats.avgTurnaround}</div>
            <div className="text-xs text-[#103B24]/70">Average Turnaround</div>
            <div className="text-[11px] text-[#103B24]/50">Supervised processing</div>
          </div>
        </div>
      </div>

      {/* Verification Queue Table / List */}
      {requests.length === 0 ? (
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
      ) : (
        <div className="p-6 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-[#E4D5BC]">
            <h3 className="font-bold text-sm text-[#103B24]">Pending Verification Queue</h3>
            <span className="text-xs text-[#103B24]/60">{requests.length} total in queue</span>
          </div>

          <div className="space-y-3">
            {requests.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-xl bg-[#FAF5ED] border border-[#E4D5BC] flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 grow">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-xs text-[#103B24]">{item.workerName}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-white border border-[#E4D5BC] font-semibold text-[#103B24]/70">
                      {item.trade}
                    </span>
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                        item.status === "approved"
                          ? "bg-emerald-100 text-emerald-800"
                          : item.status === "flagged"
                          ? "bg-rose-100 text-rose-800"
                          : "bg-amber-100 text-[#C56317]"
                      }`}
                    >
                      {item.status.toUpperCase()}
                    </span>
                  </div>

                  <h4 className="font-bold text-sm text-[#103B24] flex items-center gap-1.5">
                    <Hammer className="w-4 h-4 text-[#C56317]" />
                    {item.skill}
                  </h4>

                  <p className="text-xs text-[#103B24]/75 max-w-2xl leading-relaxed">
                    {item.notes}
                  </p>

                  <div className="text-[10px] text-[#103B24]/50 flex items-center gap-3 pt-1">
                    <span>Location: {item.location}</span>
                    <span>•</span>
                    <span>Submitted: {item.submittedAt}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {item.status !== "approved" ? (
                    <>
                      <button
                        type="button"
                        onClick={() => handleAction(item.id, "approve")}
                        className="px-3.5 py-2 rounded-xl bg-[#103B24] hover:bg-[#103B24]/90 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer"
                      >
                        <ShieldCheck className="w-3.5 h-3.5 text-[#CDE447]" />
                        Approve
                      </button>
                      <button
                        type="button"
                        onClick={() => handleAction(item.id, "flag")}
                        className="px-3 py-2 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 text-xs font-bold text-[#C56317] flex items-center gap-1 cursor-pointer"
                      >
                        <AlertTriangle className="w-3.5 h-3.5" />
                        Flag
                      </button>
                    </>
                  ) : (
                    <span className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 font-bold text-xs flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      Approved
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => handleAction(item.id, "reject")}
                    className="p-2 rounded-xl border border-[#E4D5BC] hover:bg-white text-[#103B24]/50 hover:text-rose-600 transition-colors cursor-pointer"
                    title="Dismiss"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
