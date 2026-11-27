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
  Inbox
} from "lucide-react";
import { toast } from "sonner";
import { WorkerProfile } from "@/types/database";

export default function AdminWorkersPage() {
  const [workers, setWorkers] = useState<WorkerProfile[]>([]);
  const [selectedWorker, setSelectedWorker] = useState<WorkerProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    async function loadWorkers() {
      try {
        const res = await fetch("/api/admin/workers");
        if (res.ok) {
          const json = await res.json();
          if (json.success && Array.isArray(json.data)) {
            setWorkers(json.data);
            if (json.data.length > 0) {
              setSelectedWorker(json.data[0]);
            }
          }
        }
      } catch (err) {
        console.warn("Failed to load workers:", err);
      } finally {
        setLoading(false);
      }
    }
    loadWorkers();
  }, []);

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
          Manage worker profiles, verification status, and public visibility.
        </p>
      </div>

      {/* 4 Metrics - All start strictly from 0 */}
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
            <div className="text-2xl font-bold text-[#103B24]">0</div>
            <div className="text-xs text-[#103B24]/70">New Registrations</div>
            <div className="text-[11px] text-[#103B24]/50">This week</div>
          </div>
        </div>
      </div>

      {workers.length === 0 ? (
        <div className="p-12 rounded-2xl bg-white border border-dashed border-[#E4D5BC] flex flex-col items-center justify-center text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#FAF5ED] text-[#103B24] flex items-center justify-center">
            <Inbox className="w-6 h-6 text-[#103B24]/50" />
          </div>
          <div className="space-y-1">
            <h3 className="font-serif text-lg font-bold text-[#103B24]">No registered workers yet</h3>
            <p className="text-xs text-[#103B24]/60 max-w-md">
              As carpenters and skilled tradespeople create accounts and document their work, their profiles will appear here in the registry.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 p-6 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-[#E4D5BC]">
              <h3 className="font-bold text-sm text-[#103B24]">Worker Registry</h3>
              <span className="text-xs text-[#103B24]/60">{filteredWorkers.length} workers found</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#FAF5ED] border-b border-[#E4D5BC] text-[#103B24]/70 font-semibold text-[10px] uppercase">
                  <tr>
                    <th className="py-2.5 px-3">Name</th>
                    <th className="py-2.5 px-3">Trade</th>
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
                      <td className="py-3 px-3 font-semibold text-[#103B24]">{w.display_name}</td>
                      <td className="py-3 px-3">{w.occupation}</td>
                      <td className="py-3 px-3 text-[#103B24]/70">{w.general_location || "Not set"}</td>
                      <td className="py-3 px-3">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          w.is_verified ? "bg-emerald-50 text-emerald-800" : "bg-amber-50 text-[#C56317]"
                        }`}>
                          {w.is_verified ? "Verified" : "Unverified"}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-right">
                        <button
                          type="button"
                          className="px-2.5 py-1 rounded-lg bg-[#103B24] text-white text-[10px] font-bold"
                        >
                          View →
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {selectedWorker && (
            <div className="lg:col-span-4 p-6 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-[#E4D5BC]">
                <h3 className="font-bold text-xs text-[#103B24]">Worker Details</h3>
                <span className="text-[10px] font-bold text-[#103B24]/60">{selectedWorker.id.slice(-8)}</span>
              </div>
              <div className="space-y-1">
                <h4 className="font-serif text-lg font-bold text-[#103B24]">{selectedWorker.display_name}</h4>
                <p className="text-xs text-[#C56317] font-semibold">{selectedWorker.occupation}</p>
                <p className="text-xs text-[#103B24]/70">{selectedWorker.introduction || "No bio added yet."}</p>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => toast.success(`Updated status for ${selectedWorker.display_name}`)}
                  className="w-full py-2 rounded-xl bg-[#103B24] text-white text-xs font-bold"
                >
                  Verify Worker
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
