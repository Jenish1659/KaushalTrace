"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Share2, 
  Calendar, 
  Ban, 
  Eye, 
  Copy, 
  Check, 
  MoreVertical, 
  User, 
  Layers, 
  ImageIcon, 
  FileText, 
  Clock, 
  ExternalLink,
  ShieldCheck,
  TrendingUp,
  TrendingDown,
  Info
} from "lucide-react";
import { toast } from "sonner";
import { AdminBanner } from "@/components/admin/admin-banner";
import { AdminService, AdminShareLink } from "@/lib/services/admin.service";

export default function AdminSharesPage() {
  const [shareLinks, setShareLinks] = useState<AdminShareLink[]>(AdminService.shareLinks || []);
  const [selectedShareId, setSelectedShareId] = useState<string>("sh-1");
  const [activeFilter, setActiveFilter] = useState<string>("All");

  useEffect(() => {
    fetch("/api/admin/data?resource=shares")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.data)) {
          setShareLinks(data.data);
          if (data.data.length > 0) {
            setSelectedShareId(data.data[0].id);
          }
        }
      })
      .catch((err) => console.error("Error fetching shares:", err));
  }, []);

  const selectedShare = shareLinks.find((s) => s.id === selectedShareId) || shareLinks[0] || null;

  const filteredShares = shareLinks.filter((s) => {
    if (activeFilter === "Active") return s.status === "Active";
    if (activeFilter === "Expired") return s.status === "Expired";
    if (activeFilter === "Disabled") return s.status === "Disabled";
    return true;
  });

  const totalShares = shareLinks.length;
  const activeCount = shareLinks.filter((s) => s.status === "Active").length;
  const expiringCount = shareLinks.filter((s) => s.status === "Expiring").length;
  const disabledCount = shareLinks.filter((s) => s.status === "Disabled").length;
  const totalViews = shareLinks.reduce((acc, s) => acc + (s.views || 0), 0);

  const handleCopyLink = () => {
    if (!selectedShare) return;
    navigator.clipboard.writeText(selectedShare.url);
    toast.success("Public profile link copied to clipboard!");
  };

  const handleToggleVisibility = async (key: keyof AdminShareLink["visibility"]) => {
    if (!selectedShare) return;
    const updatedVisibility = {
      ...selectedShare.visibility,
      [key]: !selectedShare.visibility[key],
    };
    try {
      const res = await fetch("/api/admin/data", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resource: "share",
          id: selectedShare.id,
          updates: { visibility: updatedVisibility },
        }),
      });
      if (res.ok) {
        setShareLinks((prev) =>
          prev.map((s) => (s.id === selectedShare.id ? { ...s, visibility: updatedVisibility } : s))
        );
        toast.info(`Updated visibility for ${key}`);
      }
    } catch {
      toast.error("Failed to update visibility");
    }
  };

  const handleToggleIncluded = async (key: keyof AdminShareLink["includedContent"]) => {
    if (!selectedShare) return;
    const updatedIncluded = {
      ...selectedShare.includedContent,
      [key]: !selectedShare.includedContent[key],
    };
    try {
      const res = await fetch("/api/admin/data", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resource: "share",
          id: selectedShare.id,
          updates: { includedContent: updatedIncluded },
        }),
      });
      if (res.ok) {
        setShareLinks((prev) =>
          prev.map((s) => (s.id === selectedShare.id ? { ...s, includedContent: updatedIncluded } : s))
        );
        toast.info(`Updated included sections for ${key}`);
      }
    } catch {
      toast.error("Failed to update included sections");
    }
  };

  const handleDisableLink = async () => {
    if (!selectedShare) return;
    const newStatus = selectedShare.status === "Disabled" ? "Active" : "Disabled";
    try {
      const res = await fetch("/api/admin/data", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resource: "share",
          id: selectedShare.id,
          updates: { status: newStatus },
        }),
      });
      if (res.ok) {
        setShareLinks((prev) =>
          prev.map((s) => (s.id === selectedShare.id ? { ...s, status: newStatus } : s))
        );
        toast.warning(`Share link ${selectedShare.token} marked as ${newStatus}`);
      }
    } catch {
      toast.error("Failed to update link status");
    }
  };

  const handleExtendExpiry = async () => {
    if (!selectedShare) return;
    const expiryDate = new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
    try {
      const res = await fetch("/api/admin/data", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resource: "share",
          id: selectedShare.id,
          updates: {
            expiryDate,
            expiresInDays: 90,
            status: "Active",
          },
        }),
      });
      if (res.ok) {
        setShareLinks((prev) =>
          prev.map((s) =>
            s.id === selectedShare.id
              ? { ...s, expiryDate, expiresInDays: 90, status: "Active" }
              : s
          )
        );
        toast.success(`Share link ${selectedShare.token} extended by 90 days!`);
      }
    } catch {
      toast.error("Failed to extend expiry");
    }
  };

  return (
    <div className="space-y-6 min-w-0">
      {/* Top Banner */}
      <AdminBanner
        titleDark="Public Profiles &"
        titleOrange="Share Links"
        subtitle="Create and manage public profiles that showcase workers' verified skills, work records, and evidence."
      />

      {/* 4 Metric Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        {/* Active Shares */}
        <div className="p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-[#4D6354]">Active Shares</span>
            <div className="text-3xl font-extrabold text-[#112419]">{activeCount}</div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="w-11 h-11 rounded-xl bg-[#E8F2EC] text-[#103B24] flex items-center justify-center shrink-0">
              <Share2 className="w-5 h-5 text-[#103B24]" />
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#103B24] bg-[#E8F2EC] px-2 py-0.5 rounded-full">
              <TrendingUp className="w-3 h-3 text-[#103B24]" />
              {activeCount > 0 ? `${activeCount} live` : "0 active"}
            </span>
          </div>
        </div>

        {/* Expiring Links */}
        <div className="p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-[#4D6354]">Expiring Links</span>
            <div className="text-3xl font-extrabold text-[#112419]">{expiringCount}</div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="w-11 h-11 rounded-xl bg-[#FBEFEA] text-[#D45B28] flex items-center justify-center shrink-0">
              <Calendar className="w-5 h-5 text-[#D45B28]" />
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#D45B28] bg-[#FBEFEA] px-2 py-0.5 rounded-full">
              <TrendingUp className="w-3 h-3 text-[#D45B28]" />
              {expiringCount > 0 ? `${expiringCount} soon` : "0 expiring"}
            </span>
          </div>
        </div>

        {/* Disabled Shares */}
        <div className="p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-[#4D6354]">Disabled Shares</span>
            <div className="text-3xl font-extrabold text-[#112419]">{disabledCount}</div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="w-11 h-11 rounded-xl bg-[#FDF0ED] text-[#D45B28] flex items-center justify-center shrink-0">
              <Ban className="w-5 h-5 text-[#D45B28]" />
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#D45B28] bg-[#FDF0ED] px-2 py-0.5 rounded-full">
              <TrendingDown className="w-3 h-3 text-[#D45B28]" />
              {disabledCount > 0 ? `${disabledCount} disabled` : "0 disabled"}
            </span>
          </div>
        </div>

        {/* Share Views Total */}
        <div className="p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-[#4D6354]">Share Views</span>
            <div className="text-3xl font-extrabold text-[#112419]">{totalViews.toLocaleString()}</div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="w-11 h-11 rounded-xl bg-[#F4F3E8] text-[#5A681B] flex items-center justify-center shrink-0">
              <Eye className="w-5 h-5 text-[#5A681B]" />
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#5A681B] bg-[#F4F3E8] px-2 py-0.5 rounded-full">
              <TrendingUp className="w-3 h-3 text-[#5A681B]" />
              {totalShares > 0 ? `${totalShares} links` : "0 links"}
            </span>
          </div>
        </div>
      </div>

      {/* Main 2-Column Content matching Admin ui 7.png */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Column: Public Profile Shares Table (7.5 cols) */}
        <div className="lg:col-span-7 p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <Share2 className="w-4 h-4 text-[#103B24]" />
                <h3 className="font-bold text-sm text-[#112419]">Public Profile Shares</h3>
              </div>
              <p className="text-[11px] text-[#4D6354]">Manage share links for worker public profiles.</p>
            </div>

            {/* Filter Pills */}
            <div className="flex items-center gap-1.5 text-xs">
              {[
                { label: `All (${totalShares})`, key: "All" },
                { label: `Active (${activeCount})`, key: "Active" },
                { label: `Expired (${expiringCount})`, key: "Expired" },
                { label: `Disabled (${disabledCount})`, key: "Disabled" },
              ].map((pill) => {
                const isSelected = activeFilter === pill.key;
                return (
                  <button
                    key={pill.key}
                    type="button"
                    onClick={() => setActiveFilter(pill.key)}
                    className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#103B24] text-white shadow-xs"
                        : "bg-[#FAF7F2] text-[#4D6354] hover:bg-[#F2ECE1]"
                    }`}
                  >
                    {pill.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF7F2] border-b border-[#E8DEC8] text-[#4D6354] font-semibold text-[11px]">
                <tr>
                  <th className="py-2.5 px-2.5">Worker</th>
                  <th className="py-2.5 px-2.5">Share Token</th>
                  <th className="py-2.5 px-2 text-center">Included Content</th>
                  <th className="py-2.5 px-2.5">Created On</th>
                  <th className="py-2.5 px-2.5">Expiry</th>
                  <th className="py-2.5 px-2.5">Status</th>
                  <th className="py-2.5 px-2.5 text-right">Views</th>
                  <th className="py-2.5 px-1.5 text-center"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8DEC8]/60">
                {filteredShares.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-10 text-center text-xs text-[#4D6354]">
                      <div className="space-y-1.5">
                        <Share2 className="w-6 h-6 mx-auto text-[#103B24] opacity-50" />
                        <p className="font-semibold text-[#112419]">No public share links found</p>
                        <p className="text-[11px]">Approved artisan verification requests will generate share links automatically.</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredShares.map((s) => {
                    const isSelected = selectedShareId === s.id;
                    return (
                      <tr
                        key={s.id}
                        onClick={() => setSelectedShareId(s.id)}
                        className={`cursor-pointer transition-colors ${
                          isSelected ? "bg-[#FAF5ED]" : "hover:bg-[#FAF7F2]/50"
                        }`}
                      >
                        <td className="py-3 px-2.5">
                          <div className="flex items-center gap-2">
                            <div className="relative w-7 h-7 rounded-full overflow-hidden border border-[#E8DEC8] shrink-0">
                              <Image src={s.workerAvatar} alt={s.workerName} fill className="object-cover" />
                            </div>
                            <div>
                              <div className="font-bold text-[#112419]">{s.workerName}</div>
                              <div className="text-[10px] text-[#4D6354]">{s.occupation}</div>
                            </div>
                          </div>
                        </td>

                        <td className="py-3 px-2.5">
                          <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#103B24] bg-[#EDF5F0] px-2 py-0.5 rounded-md">
                            <span>🔗</span> {s.token}
                          </span>
                        </td>

                        <td className="py-3 px-2 text-center">
                          <div className="flex items-center justify-center gap-1 text-[#4D6354]">
                            {s.includedContent.contact && <User className="w-3 h-3 text-[#103B24]" />}
                            {s.includedContent.skills && <Layers className="w-3 h-3 text-[#103B24]" />}
                            {s.includedContent.records && <Calendar className="w-3 h-3 text-[#103B24]" />}
                            {s.includedContent.evidence && <ImageIcon className="w-3 h-3 text-[#103B24]" />}
                          </div>
                        </td>

                        <td className="py-3 px-2.5 text-[#4D6354] text-[11px] whitespace-nowrap">
                          {s.createdOn}
                        </td>

                        <td className="py-3 px-2.5 text-[#4D6354] text-[11px] whitespace-nowrap">
                          {s.expiryDate}
                        </td>

                        <td className="py-3 px-2.5">
                          {s.status === "Active" && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#103B24]">
                              <span className="w-2 h-2 rounded-full bg-[#103B24]" />
                              Active
                            </span>
                          )}
                          {s.status === "Expiring" && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#D45B28]">
                              <span className="w-2 h-2 rounded-full bg-[#D45B28]" />
                              Expiring
                            </span>
                          )}
                          {s.status === "Expired" && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-rose-600">
                              <span className="w-2 h-2 rounded-full bg-rose-600" />
                              Expired
                            </span>
                          )}
                          {s.status === "Disabled" && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-gray-500">
                              <span className="w-2 h-2 rounded-full bg-gray-400" />
                              Disabled
                            </span>
                          )}
                        </td>

                        <td className="py-3 px-2.5 text-right font-bold text-[#112419]">
                          <span className="flex items-center justify-end gap-1">
                            <Eye className="w-3 h-3 text-[#4D6354]" />
                            {s.views.toLocaleString()}
                          </span>
                        </td>

                        <td className="py-3 px-1.5 text-center text-[#4D6354]">
                          <MoreVertical className="w-3.5 h-3.5" />
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: Public Profile Preview (5 cols) matching Admin ui 7.png */}
        <div className="lg:col-span-5 p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs space-y-4">
          {selectedShare ? (
            <>
              <div className="flex items-center justify-between border-b border-[#E8DEC8]/80 pb-3">
                <div className="flex items-center gap-2">
                  <Eye className="w-4 h-4 text-[#103B24]" />
                  <div>
                    <h3 className="font-bold text-sm text-[#112419]">Public Profile Preview</h3>
                    <p className="text-[11px] text-[#4D6354]">Preview and configure the selected share link.</p>
                  </div>
                </div>
              </div>

              {/* Worker Hero Preview Card */}
              <div className="relative rounded-2xl overflow-hidden border border-[#E8DEC8] bg-[#261E1A] text-white p-4 flex items-center justify-between">
                <div className="flex items-center gap-3 z-10">
                  <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-white/80 shrink-0">
                    <Image src={selectedShare.workerAvatar} alt={selectedShare.workerName} fill className="object-cover" />
                  </div>
                  <div className="space-y-0.5">
                    <h4 className="font-bold text-base">{selectedShare.workerName}</h4>
                    <div className="text-xs text-white/80 font-medium">{selectedShare.occupation}</div>
                    <div className="pt-1">
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#CDE447] bg-white/10 px-2 py-0.5 rounded-full">
                        ✓ Verified Worker
                      </span>
                    </div>
                  </div>
                </div>

                <div className="absolute right-0 top-0 bottom-0 w-[45%] select-none pointer-events-none">
                  <Image src="/images/admin/showcase_card.png" alt="Wood Carving Tile" fill className="object-cover object-right" />
                </div>
              </div>

              {/* Public Link Bar + QR Code */}
              <div className="flex items-center gap-3">
                <div className="grow space-y-1">
                  <label className="text-[10px] font-semibold text-[#4D6354]">Public Link</label>
                  <div className="flex items-center rounded-xl border border-[#E8DEC8] bg-[#FAF7F2] p-1.5 px-3">
                    <span className="text-xs text-[#112419] font-mono truncate grow">
                      {selectedShare.url}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyLink}
                      className="p-1 rounded-md hover:bg-white text-[#103B24] cursor-pointer"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* QR Code */}
                <div className="relative w-14 h-14 rounded-xl overflow-hidden border border-[#E8DEC8] shrink-0 bg-white p-1">
                  <Image src="/images/admin/share_qr_code.png" alt="QR Code" fill className="object-contain" />
                </div>
              </div>

              {/* 2-Column Controls: Included Sections (Left) vs Visibility Controls (Right) */}
              <div className="grid grid-cols-2 gap-4 border-t border-[#E8DEC8]/80 pt-3">
                {/* Included Sections */}
                <div className="space-y-2">
                  <div className="flex items-center gap-1">
                    <Layers className="w-3.5 h-3.5 text-[#103B24]" />
                    <h5 className="font-bold text-xs text-[#112419]">Included Sections</h5>
                  </div>
                  <p className="text-[10px] text-[#4D6354]">Content shown on the public profile.</p>

                  <div className="space-y-2 pt-1 text-xs">
                    {([
                      ["contact", "Contact Information"],
                      ["skills", "Skills & Competencies"],
                      ["records", "Work Records"],
                      ["evidence", "Evidence (Photos & Documents)"],
                    ] as const).map(([key, label]) => (
                      <label key={key} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedShare.includedContent[key]}
                          onChange={() => handleToggleIncluded(key)}
                          className="rounded-sm accent-[#103B24] w-3.5 h-3.5"
                        />
                        <span className="text-[#112419] font-medium text-[11px]">{label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Visibility Controls */}
                <div className="space-y-2">
                  <div className="flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5 text-[#103B24]" />
                    <h5 className="font-bold text-xs text-[#112419]">Visibility Controls</h5>
                  </div>
                  <p className="text-[10px] text-[#4D6354]">Choose what to show on this public link.</p>

                  <div className="space-y-2 pt-1 text-xs">
                    {([
                      ["contact", "Show Contact Information"],
                      ["skills", "Show Skills"],
                      ["records", "Show Work Records"],
                      ["evidence", "Show Evidence"],
                    ] as const).map(([key, label]) => (
                      <div key={key} className="flex items-center justify-between">
                        <span className="text-[#112419] font-medium text-[11px]">{label}</span>
                        <button
                          type="button"
                          onClick={() => handleToggleVisibility(key)}
                          className={`w-8 h-4 rounded-full transition-colors relative cursor-pointer ${
                            selectedShare.visibility[key] ? "bg-[#103B24]" : "bg-gray-300"
                          }`}
                        >
                          <span
                            className={`w-3 h-3 rounded-full bg-white absolute top-0.5 transition-transform ${
                              selectedShare.visibility[key] ? "right-0.5" : "left-0.5"
                            }`}
                          />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#E8DEC8]/80">
                <button
                  type="button"
                  onClick={handleDisableLink}
                  className="py-2 px-2 rounded-xl bg-white border border-[#E8DEC8] hover:bg-rose-50 text-rose-700 font-bold text-xs flex items-center justify-center gap-1 transition-colors cursor-pointer"
                >
                  <Ban className="w-3.5 h-3.5 text-rose-600" />
                  <span>{selectedShare.status === "Disabled" ? "Enable Link" : "Disable Link"}</span>
                </button>

                <button
                  type="button"
                  onClick={handleExtendExpiry}
                  className="py-2 px-2 rounded-xl bg-white border border-[#E8DEC8] hover:bg-[#FAF7F2] text-[#112419] font-bold text-xs flex items-center justify-center gap-1 transition-colors cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#103B24]" />
                  <span>Extend Expiry</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="py-2 px-2 rounded-xl bg-[#103B24] hover:bg-[#154E30] text-white font-bold text-xs flex items-center justify-center gap-1 shadow-2xs transition-colors cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5 text-[#CDE447]" />
                  <span>Copy Link</span>
                </button>
              </div>

              {/* Expiry Alert Banner */}
              <div className="p-3 rounded-xl bg-[#FAF7F2] border border-[#E8DEC8] flex items-center gap-2 text-xs text-[#103B24]">
                <Info className="w-4 h-4 text-[#103B24] shrink-0" />
                <span>
                  Link is {selectedShare.status.toLowerCase()} and will expire on {selectedShare.expiryDate} (in {selectedShare.expiresInDays} days).
                </span>
              </div>
            </>
          ) : (
            <div className="p-8 text-center space-y-3">
              <div className="w-12 h-12 mx-auto rounded-full bg-[#FAF7F2] border border-[#E8DEC8] flex items-center justify-center text-[#4D6354]">
                <Share2 className="w-6 h-6 text-[#103B24]" />
              </div>
              <h4 className="font-bold text-sm text-[#112419]">No Share Link Selected</h4>
              <p className="text-xs text-[#4D6354]">Approve an artisan verification or select a share link from the table to preview public profile settings.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}