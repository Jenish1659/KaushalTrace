"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Users, 
  UserPlus, 
  Share2, 
  ShieldAlert, 
  Search, 
  Filter, 
  CheckCircle2, 
  Hourglass, 
  Lock, 
  Globe, 
  Eye, 
  Phone, 
  ArrowRight, 
  Check, 
  X,
  Inbox,
  ShieldCheck,
  MapPin,
  Briefcase
} from "lucide-react";
import { toast } from "sonner";
import { WorkerProfile } from "@/types/database";

export default function AdminWorkersPage() {
  const [workers, setWorkers] = useState<WorkerProfile[]>([]);
  const [selectedWorker, setSelectedWorker] = useState<WorkerProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const loadWorkers = async () => {
    try {
      const res = await fetch("/api/admin/workers");
      if (res.ok) {
        const json = await res.json();
        if (json.success && Array.isArray(json.data)) {
          setWorkers(json.data);
          if (json.data.length > 0 && !selectedWorker) {
            setSelectedWorker(json.data[0]);
          }
        }
      }
    } catch (err) {
      console.warn("Failed to load workers:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWorkers();
  }, []);

  const handleVerifyWorker = async (id: string, isVerified: boolean) => {
    try {
      const res = await fetch("/api/admin/workers", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, is_verified: isVerified }),
      });
      const json = await res.json();
      if (json.success) {
        toast.success(isVerified ? "Worker verified & certified successfully!" : "Worker status updated");
        setWorkers((prev) =>
          prev.map((w) => (w.id === id ? { ...w, is_verified: isVerified } : w))
        );
        if (selectedWorker?.id === id) {
          setSelectedWorker({ ...selectedWorker, is_verified: isVerified });
        }
      } else {
        toast.error("Failed to update: " + json.error);
      }
    } catch (err: any) {
      toast.error("Error updating worker verification");
    }
  };

  const totalWorkers = workers.length;
  const publicProfilesCount = workers.filter((w) => w.profile_visibility).length;
  const verifiedWorkersCount = workers.filter((w) => w.is_verified).length;
  const filteredWorkers = workers.filter((w) =>
    w.display_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    w.occupation?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="space-y-1">
        <h1 className="text-3xl font-serif text-[#103B24]">
          Worker <span className="text-[#C56317]">Management</span>
        </h1>
        <p className="text-sm text-[#103B24]/70">
          Review carpenter registrations, evaluate verification credentials, and manage public visibility.
        </p>
      </div>

      {/* 4 Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center shrink-0">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-[#103B24]">{totalWorkers}</div>
            <div className="text-xs text-[#103B24]/70">Total Workers</div>
            <div className="text-[11px] text-[#103B24]/50">{totalWorkers === 0 ? "No workers registered" : "Total registered"}</div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-800 flex items-center justify-center shrink-0">
            <Share2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-[#103B24]">{publicProfilesCount}</div>
            <div className="text-xs text-[#103B24]/70">Public Profiles</div>
            <div className="text-[11px] text-[#103B24]/50">{publicProfilesCount === 0 ? "None public yet" : "Shared publicly"}</div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#103B24]/10 text-[#103B24] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-[#103B24]">{verifiedWorkersCount}</div>
            <div className="text-xs text-[#103B24]/70">Verified Workers</div>
            <div className="text-[11px] text-[#103B24]/50">{verifiedWorkersCount === 0 ? "0 verified" : "Supervised credentials"}</div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-[#C56317] flex items-center justify-center shrink-0">
            <UserPlus className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-[#103B24]">{totalWorkers}</div>
            <div className="text-xs text-[#103B24]/70">Registrations</div>
            <div className="text-[11px] text-[#103B24]/50">Active on platform</div>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="flex items-center gap-3">
        <div className="relative grow max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#103B24]/50" />
          <input
            type="text"
            placeholder="Search workers by name or occupation..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-white border border-[#E4D5BC] text-xs text-[#103B24] focus:outline-none focus:border-[#103B24]"
          />
        </div>
        <button
          type="button"
          onClick={loadWorkers}
          className="px-3 py-2 rounded-xl border border-[#E4D5BC] bg-white hover:bg-[#FAF5ED] text-xs font-semibold text-[#103B24] cursor-pointer"
        >
          Refresh List
        </button>
      </div>

      {loading ? (
        <div className="p-12 rounded-2xl bg-white border border-[#E4D5BC] flex items-center justify-center">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#103B24]">
            <span className="w-4 h-4 border-2 border-[#103B24] border-t-transparent rounded-full animate-spin" />
            Loading registered carpenters...
          </div>
        </div>
      ) : workers.length === 0 ? (
        <div className="p-12 rounded-2xl bg-white border border-dashed border-[#E4D5BC] flex flex-col items-center justify-center text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#FAF5ED] text-[#103B24] flex items-center justify-center">
            <Inbox className="w-6 h-6 text-[#103B24]/50" />
          </div>
          <div className="space-y-1">
            <h3 className="font-serif text-lg font-bold text-[#103B24]">No registered workers yet</h3>
            <p className="text-xs text-[#103B24]/60 max-w-md">
              As carpenters and skilled tradespeople create accounts at /register, their profile requests appear here in real-time.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 p-6 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-[#E4D5BC]">
              <h3 className="font-bold text-sm text-[#103B24]">Registered Carpenter Profiles</h3>
              <span className="text-xs text-[#103B24]/60">{filteredWorkers.length} found</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#FAF5ED] border-b border-[#E4D5BC] text-[#103B24]/70 font-semibold text-[10px] uppercase">
                  <tr>
                    <th className="py-2.5 px-3">Carpenter</th>
                    <th className="py-2.5 px-3">Trade & Exp</th>
                    <th className="py-2.5 px-3">Location</th>
                    <th className="py-2.5 px-3">Status</th>
                    <th className="py-2.5 px-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4D5BC]/60">
                  {filteredWorkers.map((w) => (
                    <tr
                      key={w.id}
                      onClick={() => setSelectedWorker(w)}
                      className={`hover:bg-[#FAF5ED]/60 cursor-pointer transition-colors ${
                        selectedWorker?.id === w.id ? "bg-[#FAF5ED]" : ""
                      }`}
                    >
                      <td className="py-3 px-3 font-semibold text-[#103B24]">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-[#103B24]/10 text-[#103B24] flex items-center justify-center font-bold text-xs">
                            {w.display_name.charAt(0)}
                          </div>
                          <span>{w.display_name}</span>
                        </div>
                      </td>
                      <td className="py-3 px-3">{w.occupation} • {w.experience_years || "3"} yrs</td>
                      <td className="py-3 px-3 text-[#103B24]/70">{w.general_location || "Jaipur, Rajasthan"}</td>
                      <td className="py-3 px-3">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          w.is_verified ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-[#C56317]"
                        }`}>
                          {w.is_verified ? "Verified" : "Pending Verification"}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-right">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedWorker(w);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-[#103B24] text-white text-[10px] font-bold cursor-pointer"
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

          {/* Details Sidebar Pane */}
          {selectedWorker && (
            <div className="lg:col-span-4 p-6 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-[#E4D5BC]">
                <h3 className="font-bold text-xs text-[#103B24]">Profile Assessment</h3>
                <span className="text-[10px] font-bold text-[#103B24]/60">{selectedWorker.id}</span>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-[#103B24] text-[#CDE447] flex items-center justify-center font-bold text-base">
                    {selectedWorker.display_name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-serif text-lg font-bold text-[#103B24]">{selectedWorker.display_name}</h4>
                    <p className="text-xs text-[#C56317] font-semibold flex items-center gap-1">
                      <Briefcase className="w-3 h-3" />
                      {selectedWorker.occupation} ({selectedWorker.experience_years || "3"} yrs exp)
                    </p>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[#FAF5ED] border border-[#E4D5BC] text-xs text-[#103B24]/80 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-[#103B24]/70">
                    <MapPin className="w-3.5 h-3.5 text-[#C56317]" />
                    <span>{selectedWorker.general_location || "Jaipur, Rajasthan"}</span>
                  </div>
                  <p className="leading-relaxed text-[11px] pt-1">
                    {selectedWorker.introduction || "Registered carpenter profile. Verifiable trade expertise in furniture assembly and joinery."}
                  </p>
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-[#E4D5BC]">
                <div className="text-xs font-bold text-[#103B24]">Administrative Verification Action</div>
                {selectedWorker.is_verified ? (
                  <div className="space-y-2">
                    <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>Certified & Verified Carpenter</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleVerifyWorker(selectedWorker.id, false)}
                      className="w-full py-2 rounded-xl border border-rose-300 text-rose-700 hover:bg-rose-50 text-xs font-bold transition-colors cursor-pointer"
                    >
                      Revoke Verification
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleVerifyWorker(selectedWorker.id, true)}
                    className="w-full py-2.5 rounded-xl bg-[#103B24] hover:bg-[#103B24]/90 text-white text-xs font-bold shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <ShieldCheck className="w-4 h-4 text-[#CDE447]" />
                    Verify & Certify Carpenter
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
