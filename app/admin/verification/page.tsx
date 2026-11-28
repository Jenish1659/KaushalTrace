"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  ShieldCheck, 
  Clock, 
  XCircle, 
  Hourglass, 
  Search, 
  Filter, 
  CheckCircle2, 
  FileText, 
  ExternalLink, 
  Check, 
  X, 
  MessageSquare, 
  BookOpen, 
  Wrench, 
  Sparkles,
  TrendingUp,
  TrendingDown,
  Layers,
  MapPin,
  Calendar
} from "lucide-react";
import { toast } from "sonner";
import { AdminBanner } from "@/components/admin/admin-banner";
import { AdminService, AdminVerificationRequest } from "@/lib/services/admin.service";

export default function AdminVerificationCenterPage() {
  const [requests, setRequests] = useState<AdminVerificationRequest[]>(AdminService.verificationRequests);
  const [selectedReqId, setSelectedReqId] = useState<string>("VR-2025-01456");
  const [searchQuery, setSearchQuery] = useState("");
  const [reviewerComment, setReviewerComment] = useState("");

  const selectedRequest = requests.find((r) => r.id === selectedReqId) || requests[0];

  const handleToggleChecklist = (checkId: string) => {
    const updatedChecklist = selectedRequest.checklist.map((c) =>
      c.id === checkId ? { ...c, checked: !c.checked } : c
    );
    AdminService.updateVerification(selectedRequest.id, { checklist: updatedChecklist });
    setRequests([...AdminService.verificationRequests]);
  };

  const handleAction = (status: AdminVerificationRequest["status"]) => {
    AdminService.updateVerification(selectedRequest.id, {
      status,
      reviewerComments: reviewerComment,
    });
    setRequests([...AdminService.verificationRequests]);
    if (status === "Approved") {
      toast.success(`Verification ${selectedRequest.id} for ${selectedRequest.workerName} approved!`);
    } else if (status === "Rejected") {
      toast.error(`Verification ${selectedRequest.id} rejected.`);
    } else {
      toast.info(`More proof requested for ${selectedRequest.id}.`);
    }
  };

  return (
    <div className="space-y-6 min-w-0">
      {/* Top Banner */}
      <AdminBanner
        titleDark="Verification"
        titleOrange="Center"
        subtitle="Review skill verifications, evaluate evidence, and manage approval decisions."
      />

      {/* 4 Metric Summary Cards matching Admin ui 4.png */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        {/* Pending Verifications */}
        <div className="p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-[#4D6354]">Pending Verifications</span>
            <div className="text-3xl font-extrabold text-[#112419]">186</div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="w-11 h-11 rounded-xl bg-[#F4F3E8] text-[#5A681B] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-[#5A681B]" />
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#5A681B] bg-[#F4F3E8] px-2 py-0.5 rounded-full">
              <TrendingUp className="w-3 h-3 text-[#5A681B]" />
              +12.1%
            </span>
          </div>
        </div>

        {/* Approved This Week */}
        <div className="p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-[#4D6354]">Approved This Week</span>
            <div className="text-3xl font-extrabold text-[#112419]">432</div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="w-11 h-11 rounded-xl bg-[#E8F2EC] text-[#103B24] flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5 text-[#103B24]" />
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#103B24] bg-[#E8F2EC] px-2 py-0.5 rounded-full">
              <TrendingUp className="w-3 h-3 text-[#103B24]" />
              +8.9%
            </span>
          </div>
        </div>

        {/* Rejected Submissions */}
        <div className="p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-[#4D6354]">Rejected Submissions</span>
            <div className="text-3xl font-extrabold text-[#112419]">27</div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="w-11 h-11 rounded-xl bg-[#FDF0ED] text-[#D45B28] flex items-center justify-center shrink-0">
              <XCircle className="w-5 h-5 text-[#D45B28]" />
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#D45B28] bg-[#FDF0ED] px-2 py-0.5 rounded-full">
              <TrendingDown className="w-3 h-3 text-[#D45B28]" />
              -15.6%
            </span>
          </div>
        </div>

        {/* Average Review Time */}
        <div className="p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-[#4D6354]">Average Review Time</span>
            <div className="text-3xl font-extrabold text-[#112419]">8.4 hours</div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="w-11 h-11 rounded-xl bg-[#FAF7F2] text-[#103B24] flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5 text-[#103B24]" />
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#103B24] bg-[#E8F2EC] px-2 py-0.5 rounded-full">
              <TrendingDown className="w-3 h-3 text-[#103B24]" />
              -24.8%
            </span>
          </div>
        </div>
      </div>

      {/* 3-Column Layout matching Admin ui 4.png */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Column: Verification Review Queue (3.5 cols) */}
        <div className="lg:col-span-4 p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#103B24]" />
              <h3 className="font-bold text-sm text-[#112419]">Verification Review Queue</h3>
            </div>
            <span className="text-xs font-bold text-[#D45B28] bg-[#FDF6ED] px-2.5 py-0.5 rounded-full">
              186 pending
            </span>
          </div>
          <p className="text-[11px] text-[#4D6354]">Pending and in-review verification requests</p>

          {/* Search & Filters */}
          <div className="space-y-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-[#4D6354]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, worker ID, or skill..."
                className="w-full pl-8 pr-3 py-1.5 rounded-xl border border-[#E8DEC8] bg-[#FAF7F2] text-xs text-[#112419] placeholder:text-[#4D6354]/60 focus:outline-none focus:border-[#103B24]"
              />
            </div>

            <div className="grid grid-cols-3 gap-1.5 text-[11px]">
              <select className="border border-[#E8DEC8] rounded-lg px-2 py-1 bg-white font-medium">
                <option>All Skills ∨</option>
              </select>
              <select className="border border-[#E8DEC8] rounded-lg px-2 py-1 bg-white font-medium">
                <option>All Sources ∨</option>
              </select>
              <select className="border border-[#E8DEC8] rounded-lg px-2 py-1 bg-white font-medium">
                <option>Newest First ∨</option>
              </select>
            </div>
          </div>

          {/* Request List matching Admin ui 4.png */}
          <div className="space-y-2">
            {requests.map((req) => {
              const isSelected = selectedReqId === req.id;
              return (
                <div
                  key={req.id}
                  onClick={() => setSelectedReqId(req.id)}
                  className={`p-3 rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#FAF5ED] border-[#103B24] ring-1 ring-[#103B24]/20 shadow-xs"
                      : "bg-[#FAF7F2]/50 border-[#E8DEC8]/80 hover:bg-[#FAF7F2]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="relative w-8 h-8 rounded-full overflow-hidden border border-[#E8DEC8] shrink-0">
                        <Image src={req.workerAvatar} alt={req.workerName} fill className="object-cover" />
                      </div>
                      <div>
                        <div className="font-bold text-xs text-[#112419]">{req.workerName}</div>
                        <div className="text-[10px] text-[#4D6354] font-medium">{req.workerId}</div>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#103B24] bg-[#EDF5F0] px-2 py-0.5 rounded-md">
                        <Wrench className="w-2.5 h-2.5" />
                        {req.skillBeingVerified}
                      </span>
                      <div className="text-[10px] text-[#4D6354] pt-0.5">{req.submittedAgo}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between text-xs text-[#4D6354] pt-2 border-t border-[#E8DEC8]/80">
            <span>Showing 1–6 of 186</span>
            <div className="flex items-center gap-1">
              <button className="px-2 py-1 rounded-md border border-[#E8DEC8]">‹</button>
              <button className="px-2 py-1 rounded-md bg-[#103B24] text-white font-bold">1</button>
              <button className="px-2 py-1 rounded-md border border-[#E8DEC8]">2</button>
              <button className="px-2 py-1 rounded-md border border-[#E8DEC8]">3</button>
              <button className="px-2 py-1 rounded-md border border-[#E8DEC8]">4</button>
              <span className="px-1">...</span>
              <button className="px-2 py-1 rounded-md border border-[#E8DEC8]">31</button>
              <button className="px-2 py-1 rounded-md border border-[#E8DEC8]">›</button>
            </div>
          </div>
        </div>

        {/* Middle Column: Review Verification Request (5 cols) matching Admin ui 4.png */}
        <div className="lg:col-span-5 p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-[#E8DEC8]/80 pb-3">
            <div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#103B24]" />
                <h3 className="font-bold text-sm text-[#112419]">Review Verification Request</h3>
              </div>
              <p className="text-[11px] text-[#4D6354]">Evaluate the submitted evidence and decide on this skill verification.</p>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-bold text-[#D45B28] bg-[#FDF6ED] px-2 py-0.5 rounded-full">
                {selectedRequest.status}
              </span>
              <div className="text-[10px] text-[#4D6354] font-medium pt-0.5">
                Request ID: {selectedRequest.id}
              </div>
            </div>
          </div>

          {/* Worker Info Card matching Admin ui 4.png */}
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#FAF7F2] border border-[#E8DEC8]">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#E8DEC8] shrink-0">
                <Image src={selectedRequest.workerAvatar} alt={selectedRequest.workerName} fill className="object-cover" />
              </div>
              <div>
                <h4 className="font-bold text-xs text-[#112419]">{selectedRequest.workerName}</h4>
                <div className="text-[11px] text-[#4D6354]">Worker ID: {selectedRequest.workerId}</div>
                <div className="text-[10px] text-[#4D6354] flex items-center gap-1 pt-0.5">
                  <MapPin className="w-3 h-3 text-[#D45B28]" />
                  <span>{selectedRequest.location}</span>
                </div>
              </div>
            </div>

            <div className="text-right space-y-1">
              <div>
                <div className="text-[10px] text-[#4D6354]">Skill Being Verified</div>
                <div className="font-bold text-xs text-[#103B24]">{selectedRequest.skillBeingVerified}</div>
                <span className="text-[10px] font-semibold text-[#D45B28] bg-[#FDF6ED] px-2 py-0.5 rounded-md inline-block mt-0.5">
                  Level: {selectedRequest.skillLevel}
                </span>
              </div>
            </div>
          </div>

          {/* Submitted Evidence (5 items) matching Admin ui 4.png */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h5 className="font-bold text-xs text-[#112419]">
                Submitted Evidence ({selectedRequest.evidencePhotos.length + selectedRequest.evidencePdfs.length} items)
              </h5>
              <span className="text-[11px] font-semibold text-[#103B24] hover:underline flex items-center gap-0.5 cursor-pointer">
                <span>View All</span>
                <ExternalLink className="w-3 h-3" />
              </span>
            </div>

            {/* Evidence Thumbnails & PDF Cards */}
            <div className="grid grid-cols-5 gap-2">
              {/* 3 Photos */}
              {selectedRequest.evidencePhotos.map((photo, idx) => (
                <div key={idx} className="relative h-16 rounded-lg overflow-hidden border border-[#E8DEC8] bg-[#FAF7F2]">
                  <Image src={photo} alt={`Photo ${idx + 1}`} fill className="object-cover" />
                </div>
              ))}

              {/* 2 PDF Cards */}
              {selectedRequest.evidencePdfs.map((pdf, idx) => (
                <div key={idx} className="h-16 rounded-lg border border-[#E8DEC8] bg-[#FAF7F2] p-1.5 flex flex-col justify-between text-center">
                  <div className="flex justify-center text-rose-600">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div className="text-[9px] font-semibold text-[#112419] truncate">{pdf.name}</div>
                  <div className="text-[8px] text-[#4D6354]">({pdf.size})</div>
                </div>
              ))}
            </div>
          </div>

          {/* Verification Checklist matching Admin ui 4.png */}
          <div className="space-y-2">
            <h5 className="font-bold text-xs text-[#112419]">Verification Checklist</h5>
            <p className="text-[10px] text-[#4D6354]">Confirm that the submitted evidence meets the skill criteria.</p>

            <div className="space-y-1.5">
              {selectedRequest.checklist.map((c) => (
                <label
                  key={c.id}
                  className="flex items-center gap-2.5 text-xs text-[#112419] cursor-pointer hover:bg-[#FAF7F2] p-1.5 rounded-lg"
                >
                  <input
                    type="checkbox"
                    checked={c.checked}
                    onChange={() => handleToggleChecklist(c.id)}
                    className="rounded-sm accent-[#103B24] w-4 h-4 cursor-pointer"
                  />
                  <span className={c.checked ? "font-semibold text-[#103B24]" : "text-[#4D6354]"}>
                    {c.label}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Reviewer Comments */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <h5 className="font-bold text-xs text-[#112419]">Reviewer Comments</h5>
              <span className="text-[10px] text-[#4D6354]">{reviewerComment.length}/500</span>
            </div>
            <textarea
              value={reviewerComment}
              onChange={(e) => setReviewerComment(e.target.value)}
              placeholder="Enter your review comments here... (e.g., quality of work, skill level, any concerns)"
              maxLength={500}
              rows={3}
              className="w-full p-2.5 rounded-xl border border-[#E8DEC8] bg-[#FAF7F2] text-xs text-[#112419] placeholder:text-[#4D6354]/60 focus:outline-none focus:border-[#103B24]"
            />
          </div>

          {/* Bottom Action Decision Buttons */}
          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#E8DEC8]/80">
            <button
              type="button"
              onClick={() => handleAction("Approved")}
              className="py-2.5 px-2 rounded-xl bg-[#103B24] hover:bg-[#154E30] text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-2xs transition-colors cursor-pointer"
            >
              <Check className="w-3.5 h-3.5 text-[#CDE447]" />
              <span>Approve Verification</span>
            </button>

            <button
              type="button"
              onClick={() => handleAction("Pending Review")}
              className="py-2.5 px-2 rounded-xl bg-white border border-[#E8DEC8] hover:bg-[#FAF7F2] text-[#112419] font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#D45B28]" />
              <span>Ask for More Proof</span>
            </button>

            <button
              type="button"
              onClick={() => handleAction("Rejected")}
              className="py-2.5 px-2 rounded-xl bg-white border border-rose-200 hover:bg-rose-50 text-rose-700 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5 text-rose-600" />
              <span>Reject</span>
            </button>
          </div>
        </div>

        {/* Right Column: Verification Guidelines & Reviewer Notes (3 cols) matching Admin ui 4.png */}
        <div className="lg:col-span-3 space-y-4">
          {/* Verification Guidelines Card */}
          <div className="p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs space-y-3">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#103B24]" />
              <h4 className="font-bold text-xs text-[#112419]">Verification Guidelines</h4>
            </div>
            <p className="text-[11px] text-[#4D6354]">Key criteria to ensure fair and consistent reviews.</p>

            <div className="space-y-3 pt-1 text-xs">
              <div className="space-y-0.5">
                <div className="font-bold text-[#112419] flex items-center gap-1.5">
                  <span className="text-[#103B24]">🔨</span> Match the skill
                </div>
                <p className="text-[11px] text-[#4D6354]">Evidence must directly demonstrate the claimed skill.</p>
              </div>

              <div className="space-y-0.5">
                <div className="font-bold text-[#112419] flex items-center gap-1.5">
                  <span className="text-[#103B24]">✓</span> Check quality
                </div>
                <p className="text-[11px] text-[#4D6354]">Assess workmanship, accuracy, and finish.</p>
              </div>

              <div className="space-y-0.5">
                <div className="font-bold text-[#112419] flex items-center gap-1.5">
                  <span className="text-[#103B24]">🛡</span> Verify authenticity
                </div>
                <p className="text-[11px] text-[#4D6354]">Ensure evidence is original and not reused across workers.</p>
              </div>

              <div className="space-y-0.5">
                <div className="font-bold text-[#112419] flex items-center gap-1.5">
                  <span className="text-[#103B24]">👤</span> Confirm identity
                </div>
                <p className="text-[11px] text-[#4D6354]">Worker details must match the submitted records.</p>
              </div>

              <div className="space-y-0.5">
                <div className="font-bold text-[#112419] flex items-center gap-1.5">
                  <span className="text-[#103B24]">⚖</span> Use the right decision
                </div>
                <p className="text-[11px] text-[#4D6354]">Approve, ask for more proof, or reject with a clear reason.</p>
              </div>
            </div>
          </div>

          {/* Reviewer Notes Dark Card matching Admin ui 4.png */}
          <div className="rounded-2xl overflow-hidden border border-[#E8DEC8] shadow-xs relative bg-[#261E1A] text-white p-5 flex flex-col justify-between min-h-[160px]">
            <div className="space-y-1.5 z-10 max-w-[170px]">
              <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center mb-1">
                <ShieldCheck className="w-4 h-4 text-[#CDE447]" />
              </div>
              <h4 className="font-bold text-sm">Reviewer Notes</h4>
              <p className="text-xs text-white/75 leading-relaxed">
                Be objective, evidence-based, and helpful in your feedback.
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
    </div>
  );
}
