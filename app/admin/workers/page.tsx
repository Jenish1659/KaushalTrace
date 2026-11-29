"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Users, 
  UserPlus, 
  Share2, 
  Ban, 
  Search, 
  ChevronDown, 
  Globe, 
  Lock, 
  ShieldCheck, 
  Clock, 
  XCircle, 
  Eye, 
  MapPin, 
  Layers, 
  Award, 
  ArrowRight, 
  MessageSquare, 
  Edit3, 
  Upload, 
  Check, 
  X,
  TrendingUp,
  TrendingDown
} from "lucide-react";
import { toast } from "sonner";
import { AdminBanner } from "@/components/admin/admin-banner";
import { AdminService, AdminWorker } from "@/lib/services/admin.service";
import { VoiceInputButton } from "@/components/ui/voice-input-button";

export default function AdminWorkersPage() {
  const [workers, setWorkers] = useState<AdminWorker[]>(AdminService.workers);
  const [selectedWorkerId, setSelectedWorkerId] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedOccupation, setSelectedOccupation] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedVerification, setSelectedVerification] = useState("All");
  const [selectedLanguage, setSelectedLanguage] = useState("All");

  // Edit Modal State
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState<AdminWorker | null>(null);

  useEffect(() => {
    async function loadWorkers() {
      try {
        const res = await fetch("/api/admin/data?resource=workers");
        if (res.ok) {
          const json = await res.json();
          if (json.success && Array.isArray(json.data)) {
            setWorkers(json.data);
            if (json.data.length > 0 && !selectedWorkerId) {
              setSelectedWorkerId(json.data[0].id);
            }
          }
        }
      } catch (err) {
        console.warn("Failed to load live workers:", err);
      }
    }
    loadWorkers();
  }, []);

  const selectedWorker = workers.find((w) => w.id === selectedWorkerId) || workers[0];

  // Filtering
  const filteredWorkers = workers.filter((w) => {
    const matchesSearch =
      w.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      w.workerId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      w.occupation.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesOccupation = selectedOccupation === "All" || w.occupation === selectedOccupation;
    const matchesStatus = selectedStatus === "All" || w.profileStatus === selectedStatus;
    const matchesVerification = selectedVerification === "All" || w.verificationStatus === selectedVerification;
    const matchesLanguage = selectedLanguage === "All" || w.language.includes(selectedLanguage);

    return matchesSearch && matchesOccupation && matchesStatus && matchesVerification && matchesLanguage;
  });

  const handleClearFilters = () => {
    setSearchQuery("");
    setSelectedOccupation("All");
    setSelectedStatus("All");
    setSelectedVerification("All");
    setSelectedLanguage("All");
  };

  const handleOpenEdit = (worker: AdminWorker) => {
    setEditForm({ ...worker });
    setIsEditing(true);
  };

  const handleSaveEdit = async () => {
    if (!editForm) return;
    try {
      const res = await fetch("/api/admin/data", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resource: "worker",
          id: editForm.id,
          updates: editForm,
        }),
      });
      if (res.ok) {
        setWorkers((prev) =>
          prev.map((w) => (w.id === editForm.id ? { ...w, ...editForm } : w))
        );
        toast.success(`Worker ${editForm.name} updated successfully!`);
        setIsEditing(false);
      }
    } catch {
      toast.error("Failed to update worker");
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && editForm) {
      const fakeUrl = URL.createObjectURL(file);
      setEditForm({ ...editForm, avatar: fakeUrl });
      toast.success("Profile photo loaded! Click Save to apply.");
    }
  };

  const handleToggleShare = async (worker: AdminWorker) => {
    const newStatus = worker.profileStatus === "Public" ? "Private" : "Public";
    try {
      await fetch("/api/admin/data", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resource: "worker",
          id: worker.id,
          updates: { profileStatus: newStatus },
        }),
      });
      setWorkers((prev) =>
        prev.map((w) => (w.id === worker.id ? { ...w, profileStatus: newStatus } : w))
      );
      toast.success(`Profile visibility set to ${newStatus}`);
    } catch {
      toast.error("Failed to update profile visibility");
    }
  };

  // Summary counts
  const totalWorkersCount = workers.length;
  const newThisMonthCount = workers.filter((w) => w.verificationStatus === "Under Review").length;
  const activePublicCount = workers.filter((w) => w.profileStatus === "Public").length;
  const suspendedOrPrivateCount = workers.filter((w) => w.profileStatus === "Private").length;

  return (
    <div className="space-y-6 min-w-0">
      {/* Top Banner */}
      <AdminBanner
        titleDark="Workers"
        titleOrange="Management"
        subtitle="Manage worker accounts, profiles, and access across KaushalTrace."
      />

      {/* 4 Metric Summary Cards matching Admin ui 2.png */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        {/* Total Workers */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex items-center justify-between">
          <div className="space-y-0.5">
            <span className="text-xs font-semibold text-[#4D6354]">Total Workers</span>
            <div className="text-2xl sm:text-3xl font-extrabold text-[#112419]">{totalWorkersCount}</div>
          </div>
          <div className="flex flex-col items-end gap-1.5">
            <div className="w-10 h-10 rounded-xl bg-[#E8F2EC] text-[#103B24] flex items-center justify-center shrink-0">
              <Users className="w-5 h-5 text-[#103B24]" />
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#103B24] bg-[#E8F2EC] px-2 py-0.5 rounded-full">
              <TrendingUp className="w-3 h-3 text-[#103B24]" />
              +6.8%
            </span>
          </div>
        </div>

        {/* New This Month */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex items-center justify-between">
          <div className="space-y-0.5">
            <span className="text-xs font-semibold text-[#4D6354]">New This Month</span>
            <div className="text-2xl sm:text-3xl font-extrabold text-[#112419]">{newThisMonthCount}</div>
          </div>
          <div className="flex flex-col items-end gap-1.5">
            <div className="w-10 h-10 rounded-xl bg-[#FBEFEA] text-[#D45B28] flex items-center justify-center shrink-0">
              <UserPlus className="w-5 h-5 text-[#D45B28]" />
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#D45B28] bg-[#FBEFEA] px-2 py-0.5 rounded-full">
              <TrendingUp className="w-3 h-3 text-[#D45B28]" />
              +12.1%
            </span>
          </div>
        </div>

        {/* Active Public Profiles */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex items-center justify-between">
          <div className="space-y-0.5">
            <span className="text-xs font-semibold text-[#4D6354]">Active Public Profiles</span>
            <div className="text-2xl sm:text-3xl font-extrabold text-[#112419]">{activePublicCount}</div>
          </div>
          <div className="flex flex-col items-end gap-1.5">
            <div className="w-10 h-10 rounded-xl bg-[#F2F7EA] text-[#3D7427] flex items-center justify-center shrink-0">
              <Share2 className="w-5 h-5 text-[#3D7427]" />
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#3D7427] bg-[#F2F7EA] px-2 py-0.5 rounded-full">
              <TrendingUp className="w-3 h-3 text-[#3D7427]" />
              +9.4%
            </span>
          </div>
        </div>

        {/* Suspended Accounts */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex items-center justify-between">
          <div className="space-y-0.5">
            <span className="text-xs font-semibold text-[#4D6354]">Suspended Accounts</span>
            <div className="text-2xl sm:text-3xl font-extrabold text-[#112419]">{suspendedOrPrivateCount}</div>
          </div>
          <div className="flex flex-col items-end gap-1.5">
            <div className="w-10 h-10 rounded-xl bg-[#FDF0ED] text-[#D45B28] flex items-center justify-center shrink-0">
              <Ban className="w-5 h-5 text-[#D45B28]" />
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#D45B28] bg-[#FDF0ED] px-2 py-0.5 rounded-full">
              <TrendingDown className="w-3 h-3 text-[#D45B28]" />
              -18.3%
            </span>
          </div>
        </div>
      </div>

      {/* Main 2-Column Content: All Workers Table (Left) + Selected Worker (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start min-w-0">
        {/* Left Column: All Workers Table (8 cols) */}
        <div className="lg:col-span-8 min-w-0 p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-[#103B24]" />
                <h3 className="font-bold text-sm text-[#112419]">All Workers</h3>
              </div>
              <p className="text-[11px] text-[#4D6354]">Search, filter, and manage worker accounts and profiles.</p>
            </div>
            <span className="text-xs font-bold text-[#103B24] bg-[#EDF5F0] px-3 py-1 rounded-lg">
              3,842 Workers
            </span>
          </div>

          {/* Filters Bar matching Admin ui 2.png */}
          <div className="flex items-center gap-2 flex-wrap text-xs">
            <div className="relative grow sm:max-w-xs">
              <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-[#4D6354]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, worker ID, or skill..."
                className="w-full pl-8 pr-8 py-1.5 rounded-xl border border-[#E8DEC8] bg-[#FAF7F2] text-xs text-[#112419] placeholder:text-[#4D6354]/60 focus:outline-none focus:border-[#103B24]"
              />
              <div className="absolute right-1.5 top-1/2 -translate-y-1/2">
                <VoiceInputButton
                  onTranscript={(txt) => setSearchQuery(txt)}
                  size="sm"
                  ariaLabel="Voice search workers"
                />
              </div>
            </div>

            <select
              value={selectedOccupation}
              onChange={(e) => setSelectedOccupation(e.target.value)}
              className="py-1.5 px-3 rounded-xl border border-[#E8DEC8] bg-white text-xs text-[#112419] font-medium cursor-pointer"
            >
              <option value="All">Occupation</option>
              <option value="Carpentry">Carpentry</option>
              <option value="Furniture Making">Furniture Making</option>
              <option value="Wood Design">Wood Design</option>
              <option value="Wood Carving">Wood Carving</option>
              <option value="Finishing">Finishing</option>
              <option value="Joinery">Joinery</option>
              <option value="Installation">Installation</option>
            </select>

            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="py-1.5 px-3 rounded-xl border border-[#E8DEC8] bg-white text-xs text-[#112419] font-medium cursor-pointer"
            >
              <option value="All">Status</option>
              <option value="Public">Public</option>
              <option value="Private">Private</option>
            </select>

            <select
              value={selectedVerification}
              onChange={(e) => setSelectedVerification(e.target.value)}
              className="py-1.5 px-3 rounded-xl border border-[#E8DEC8] bg-white text-xs text-[#112419] font-medium cursor-pointer"
            >
              <option value="All">Verification</option>
              <option value="Verified">Verified</option>
              <option value="Under Review">Under Review</option>
              <option value="Not Verified">Not Verified</option>
            </select>

            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className="py-1.5 px-3 rounded-xl border border-[#E8DEC8] bg-white text-xs text-[#112419] font-medium cursor-pointer"
            >
              <option value="All">Language</option>
              <option value="Hindi">Hindi</option>
              <option value="Urdu">Urdu</option>
              <option value="Gujarati">Gujarati</option>
              <option value="Bengali">Bengali</option>
            </select>

            <button
              type="button"
              onClick={handleClearFilters}
              className="py-1.5 px-3 rounded-xl border border-[#E8DEC8] bg-white hover:bg-[#FAF7F2] text-xs font-semibold text-[#103B24] cursor-pointer"
            >
              Clear All
            </button>
          </div>

          {/* Table */}
          <div className="overflow-x-auto min-w-0">
            <table className="w-full text-left text-xs min-w-[700px]">
              <thead className="bg-[#FAF7F2] border-b border-[#E8DEC8] text-[#4D6354] font-semibold text-[11px]">
                <tr>
                  <th className="py-2.5 px-2 text-center w-8">
                    <input type="checkbox" className="rounded-sm accent-[#103B24]" />
                  </th>
                  <th className="py-2.5 px-2.5">Worker ↑↓</th>
                  <th className="py-2.5 px-2">Worker ID ↑</th>
                  <th className="py-2.5 px-2">Occupation ↑</th>
                  <th className="py-2.5 px-2">Joined Date ↑</th>
                  <th className="py-2.5 px-2">Records ↑</th>
                  <th className="py-2.5 px-2">Profile Status ↑</th>
                  <th className="py-2.5 px-2">Verification ↑</th>
                  <th className="py-2.5 px-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8DEC8]/60">
                {filteredWorkers.length > 0 ? (
                  filteredWorkers.map((w) => {
                    const isSelected = selectedWorker?.id === w.id;
                    return (
                      <tr
                        key={w.id}
                        onClick={() => setSelectedWorkerId(w.id)}
                        className={`cursor-pointer transition-colors ${
                          isSelected ? "bg-[#FAF5ED]" : "hover:bg-[#FAF7F2]/50"
                        }`}
                      >
                        <td className="py-2.5 px-2 text-center" onClick={(e) => e.stopPropagation()}>
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => setSelectedWorkerId(w.id)}
                            className="rounded-sm accent-[#103B24]"
                          />
                        </td>

                        <td className="py-2.5 px-2.5">
                          <div className="flex items-center gap-2">
                            <div className="relative w-7 h-7 rounded-full overflow-hidden border border-[#E8DEC8] shrink-0">
                              <Image
                                src={w.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(w.name || "Worker")}`}
                                alt={w.name}
                                fill
                                className="object-cover"
                                unoptimized
                              />
                            </div>
                            <div>
                              <div className="font-bold text-[#112419] whitespace-nowrap">{w.name}</div>
                              <div className="text-[10px] text-[#4D6354] flex items-center gap-1 whitespace-nowrap">
                                <span>🌐</span> {w.language}
                              </div>
                            </div>
                          </div>
                        </td>

                        <td className="py-2.5 px-2 font-semibold text-[#112419] whitespace-nowrap">{w.workerId}</td>

                        <td className="py-2.5 px-2">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#EDF5F0] text-[#103B24] font-semibold text-[10px] whitespace-nowrap">
                            {w.occupation}
                          </span>
                        </td>

                        <td className="py-2.5 px-2 text-[#4D6354] text-[10px] whitespace-nowrap">{w.joinedDate}</td>

                        <td className="py-2.5 px-2 font-bold text-[#112419]">{w.recordsCount}</td>

                        <td className="py-2.5 px-2">
                          {w.profileStatus === "Public" ? (
                            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-[#EDF5F0] text-[#103B24] font-semibold text-[10px] whitespace-nowrap">
                              <Globe className="w-2.5 h-2.5 text-[#103B24]" /> Public
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-[#FDF0ED] text-[#D45B28] font-semibold text-[10px] whitespace-nowrap">
                              <Lock className="w-2.5 h-2.5 text-[#D45B28]" /> Private
                            </span>
                          )}
                        </td>

                        <td className="py-2.5 px-2">
                          {w.verificationStatus === "Verified" && (
                            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-[#EDF5F0] text-[#103B24] font-semibold text-[10px] whitespace-nowrap">
                              <ShieldCheck className="w-2.5 h-2.5 text-[#103B24]" /> Verified
                            </span>
                          )}
                          {w.verificationStatus === "Under Review" && (
                            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-[#FDF6ED] text-[#D45B28] font-semibold text-[10px] whitespace-nowrap">
                              <Clock className="w-2.5 h-2.5 text-[#D45B28]" /> Under Review
                            </span>
                          )}
                          {w.verificationStatus === "Not Verified" && (
                            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-rose-50 text-rose-700 font-semibold text-[10px] whitespace-nowrap">
                              <XCircle className="w-2.5 h-2.5 text-rose-600" /> Not Verified
                            </span>
                          )}
                        </td>

                        <td className="py-2.5 px-2 text-right" onClick={(e) => e.stopPropagation()}>
                          <button
                            type="button"
                            onClick={() => handleOpenEdit(w)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#103B24] hover:bg-[#154E30] text-white font-bold text-[10px] transition-colors cursor-pointer"
                          >
                            <span>Manage</span>
                            <ChevronDown className="w-2.5 h-2.5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={9} className="py-8 text-center text-xs text-[#4D6354]">
                      No workers found. When artisans register on the platform, their profiles will appear here.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: Selected Worker Details (4 cols) matching Admin ui 2.png */}
        {selectedWorker ? (
          <div className="lg:col-span-4 min-w-0 p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs space-y-5">
            <div className="flex items-center justify-between border-b border-[#E8DEC8]/80 pb-3">
              <h3 className="font-bold text-sm text-[#112419]">Selected Worker</h3>
              <button
                type="button"
                onClick={() => handleOpenEdit(selectedWorker)}
                className="text-xs font-semibold text-[#103B24] hover:underline flex items-center gap-1 cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Edit Details</span>
              </button>
            </div>

            {/* Worker Avatar & Identity */}
            <div className="flex items-center gap-4">
              <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-[#103B24] shrink-0">
                <Image
                  src={selectedWorker.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(selectedWorker.name || "Worker")}`}
                  alt={selectedWorker.name}
                  fill
                  className="object-cover"
                  unoptimized
                />
                <span className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-[#103B24] border-2 border-white flex items-center justify-center text-white text-[9px]">
                  ✓
                </span>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-base text-[#112419]">{selectedWorker.name}</h4>
                  <span className="text-[10px] font-bold text-[#103B24] bg-[#EDF5F0] px-2 py-0.5 rounded-full flex items-center gap-1">
                    <Globe className="w-2.5 h-2.5" />
                    {selectedWorker.profileStatus}
                  </span>
                </div>
                <div className="text-xs text-[#4D6354] font-medium">{selectedWorker.workerId}</div>
                <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
                  <span className="text-[11px] font-semibold text-[#103B24] bg-[#FAF7F2] border border-[#E8DEC8] px-2 py-0.5 rounded-md">
                    {selectedWorker.occupation}
                  </span>
                  <span className="text-[11px] text-[#4D6354] flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#D45B28]" />
                    {selectedWorker.location}
                  </span>
                </div>
              </div>
            </div>

            {/* 3 Metric Summary Boxes in a Row */}
            <div className="grid grid-cols-3 gap-2.5 text-center">
              <div className="p-3 rounded-xl bg-[#FAF7F2] border border-[#E8DEC8]">
                <div className="flex justify-center mb-1 text-[#103B24]">
                  <Layers className="w-4 h-4" />
                </div>
                <div className="font-extrabold text-sm text-[#112419]">{selectedWorker.recordsCount}</div>
                <div className="text-[10px] text-[#4D6354] font-medium">Work Records</div>
              </div>

              <div className="p-3 rounded-xl bg-[#FAF7F2] border border-[#E8DEC8]">
                <div className="flex justify-center mb-1 text-[#103B24]">
                  <Award className="w-4 h-4" />
                </div>
                <div className="font-extrabold text-sm text-[#112419]">{selectedWorker.skillsCount}</div>
                <div className="text-[10px] text-[#4D6354] font-medium">Skills</div>
              </div>

              <div className="p-3 rounded-xl bg-[#FAF7F2] border border-[#E8DEC8]">
                <div className="flex justify-center mb-1 text-[#103B24]">
                  <Eye className="w-4 h-4" />
                </div>
                <div className="font-extrabold text-sm text-[#112419]">{selectedWorker.profileViews}</div>
                <div className="text-[10px] text-[#4D6354] font-medium">Profile Views</div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="space-y-2.5 pt-1">
              <div className="flex items-center justify-between">
                <h5 className="font-bold text-xs text-[#112419] flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#103B24]" />
                  Recent Activity
                </h5>
                <span className="text-[11px] text-[#103B24] font-semibold cursor-pointer hover:underline">
                  View All →
                </span>
              </div>

              <div className="space-y-2 text-xs">
                {(selectedWorker.recentActivity || []).length > 0 ? (
                  selectedWorker.recentActivity.map((act) => (
                    <div key={act.id} className="p-2.5 rounded-xl bg-[#FAF7F2] border border-[#E8DEC8]/60 space-y-0.5">
                      <div className="font-semibold text-[#112419]">{act.title}</div>
                      <div className="text-[10px] text-[#4D6354]">{act.date}</div>
                    </div>
                  ))
                ) : (
                  <div className="p-3 rounded-xl bg-[#FAF7F2] text-center text-[11px] text-[#4D6354]">
                    No recent activity recorded.
                  </div>
                )}
              </div>
            </div>

            {/* Quick Actions matching Admin ui 2.png */}
            <div className="space-y-2 pt-2">
              <h5 className="font-bold text-xs text-[#112419]">Quick Actions</h5>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <Link
                  href="/profile"
                  className="py-2.5 px-3 rounded-xl bg-[#103B24] hover:bg-[#154E30] text-white font-bold text-xs flex items-center justify-between transition-colors shadow-2xs cursor-pointer"
                >
                  <span>View Profile</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#CDE447]" />
                </Link>

                <Link
                  href={`/admin/records?id=${selectedWorker.workerId}`}
                  className="py-2.5 px-3 rounded-xl bg-white border border-[#E8DEC8] hover:bg-[#FAF7F2] text-[#112419] font-bold text-xs flex items-center justify-between transition-colors cursor-pointer"
                >
                  <span>Review Records</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#103B24]/70" />
                </Link>

                <button
                  type="button"
                  onClick={() => handleToggleShare(selectedWorker)}
                  className="py-2.5 px-3 rounded-xl bg-white border border-[#E8DEC8] hover:bg-[#FAF7F2] text-[#D45B28] font-bold text-xs flex items-center justify-between transition-colors cursor-pointer"
                >
                  <span>{selectedWorker.profileStatus === "Public" ? "Disable Share" : "Enable Share"}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#D45B28]" />
                </button>

                <button
                  type="button"
                  onClick={() => toast.info(`Opening message channel for ${selectedWorker.name}`)}
                  className="py-2.5 px-3 rounded-xl bg-white border border-[#E8DEC8] hover:bg-[#FAF7F2] text-[#112419] font-bold text-xs flex items-center justify-between transition-colors cursor-pointer"
                >
                  <span>Contact Worker</span>
                  <MessageSquare className="w-3.5 h-3.5 text-[#103B24]/70" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="lg:col-span-4 p-8 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex flex-col items-center justify-center text-center space-y-3 min-h-[350px]">
            <div className="w-12 h-12 rounded-2xl bg-[#FAF7F2] text-[#103B24] flex items-center justify-center border border-[#E8DEC8]">
              <Users className="w-6 h-6 opacity-60" />
            </div>
            <div className="space-y-1 max-w-xs">
              <h4 className="font-bold text-sm text-[#112419]">No Worker Selected</h4>
              <p className="text-[11px] text-[#4D6354]">Select a worker from the roster to view their profile, skills, and manage settings.</p>
            </div>
          </div>
        )}
      </div>

      {/* Edit Worker Modal */}
      {isEditing && editForm && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-[#E8DEC8] shadow-xl max-w-lg w-full p-6 space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-[#E8DEC8] pb-3">
              <h3 className="font-bold text-base text-[#112419]">
                Edit Worker: {editForm.name}
              </h3>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="p-1 rounded-lg hover:bg-[#FAF7F2] text-[#4D6354]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              {/* Photo Upload */}
              <div className="flex items-center gap-3">
                <div className="relative w-14 h-14 rounded-full overflow-hidden border border-[#E8DEC8] shrink-0">
                  <Image src={editForm.avatar} alt={editForm.name} fill className="object-cover" />
                </div>
                <div>
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#E8DEC8] bg-[#FAF7F2] hover:bg-[#F2ECE1] text-[#103B24] font-semibold text-xs cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload New Photo</span>
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                  </label>
                  <p className="text-[10px] text-[#4D6354] pt-1">PNG, JPG up to 5MB</p>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#112419] mb-1">Worker Name</label>
                <div className="relative">
                  <input
                    type="text"
                    value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    className="w-full pl-3 pr-9 py-2 rounded-xl border border-[#E8DEC8] bg-[#FAF7F2] text-xs font-semibold"
                  />
                  <div className="absolute right-1.5 top-1/2 -translate-y-1/2">
                    <VoiceInputButton
                      onTranscript={(txt) => setEditForm((prev) => prev ? { ...prev, name: txt } : null)}
                      size="sm"
                      ariaLabel="Voice input for worker name"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-[#112419] mb-1">Occupation</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={editForm.occupation}
                      onChange={(e) => setEditForm({ ...editForm, occupation: e.target.value })}
                      className="w-full pl-3 pr-9 py-2 rounded-xl border border-[#E8DEC8] bg-[#FAF7F2] text-xs font-semibold"
                    />
                    <div className="absolute right-1.5 top-1/2 -translate-y-1/2">
                      <VoiceInputButton
                        onTranscript={(txt) => setEditForm((prev) => prev ? { ...prev, occupation: txt } : null)}
                        size="sm"
                        ariaLabel="Voice input for occupation"
                      />
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#112419] mb-1">Location</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={editForm.location}
                      onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
                      className="w-full pl-3 pr-9 py-2 rounded-xl border border-[#E8DEC8] bg-[#FAF7F2] text-xs font-semibold"
                    />
                    <div className="absolute right-1.5 top-1/2 -translate-y-1/2">
                      <VoiceInputButton
                        onTranscript={(txt) => setEditForm((prev) => prev ? { ...prev, location: txt } : null)}
                        size="sm"
                        ariaLabel="Voice input for location"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-[#112419] mb-1">Profile Status</label>
                  <select
                    value={editForm.profileStatus}
                    onChange={(e) => setEditForm({ ...editForm, profileStatus: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl border border-[#E8DEC8] bg-white text-xs font-semibold"
                  >
                    <option value="Public">Public</option>
                    <option value="Private">Private</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#112419] mb-1">Verification Status</label>
                  <select
                    value={editForm.verificationStatus}
                    onChange={(e) => setEditForm({ ...editForm, verificationStatus: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl border border-[#E8DEC8] bg-white text-xs font-semibold"
                  >
                    <option value="Verified">Verified</option>
                    <option value="Under Review">Under Review</option>
                    <option value="Not Verified">Not Verified</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-[#E8DEC8]">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 rounded-xl border border-[#E8DEC8] text-xs font-bold text-[#4D6354] hover:bg-[#FAF7F2]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveEdit}
                className="px-4 py-2 rounded-xl bg-[#103B24] hover:bg-[#154E30] text-white text-xs font-bold transition-colors cursor-pointer"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
