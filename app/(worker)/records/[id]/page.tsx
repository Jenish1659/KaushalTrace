"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { 
  ArrowLeft, 
  Edit3, 
  Plus, 
  Share2, 
  CheckCircle2, 
  Calendar, 
  Clock, 
  MapPin, 
  User, 
  Hammer, 
  Wrench, 
  ShieldCheck, 
  Network, 
  Check, 
  FileText, 
  UploadCloud, 
  Sparkles, 
  Layers, 
  Camera, 
  X, 
  Save 
} from "lucide-react";
import { toast } from "sonner";
import { WorkRecord } from "@/types/database";

type RecordDetails = Omit<WorkRecord, "evidence"> & { evidence: Array<{ id: string; label: string; image: string }> };

export default function WorkRecordDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [loaded, setLoaded] = useState<{ id: string; record: RecordDetails | null }>();
  const recordId = typeof params.id === "string" ? params.id : "";
  const record = loaded?.id === recordId ? loaded.record : null;
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<Partial<RecordDetails>>({});

  useEffect(() => {
    if (!recordId) return;
    const controller = new AbortController();

    async function fetchRecord() {
      try {
        const res = await fetch(`/api/work-records?id=${encodeURIComponent(recordId)}`, {
          signal: controller.signal,
        });
        if (!res.ok) {
          if (res.status === 401) router.replace("/login");
          setLoaded({ id: recordId, record: null });
          return;
        }

        const { data }: { data: WorkRecord } = await res.json();
        if (controller.signal.aborted) return;
        const images = data.evidence_images ?? [];
        const details = {
          ...data,
          evidence: images.map((image, index) => ({
            id: `${data.id}-photo-${index}`,
            label: `Photo ${index + 1}`,
            image,
          })),
        };
        setLoaded({ id: recordId, record: details });
        setFormData(details);
      } catch {
        if (!controller.signal.aborted) setLoaded({ id: recordId, record: null });
      }
    }

    void fetchRecord();
    return () => controller.abort();
  }, [recordId, router]);

  const setRecord = (update: (current: RecordDetails) => RecordDetails) => {
    setLoaded((current) => current?.record ? { ...current, record: update(current.record) } : current);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (record && files?.[0]) {
      const file = files[0];
      const newUrl = URL.createObjectURL(file);
      const newEv = {
        id: `ev-${Date.now()}`,
        label: `${record.evidence.length + 1}. ${file.name.slice(0, 18)}`,
        image: newUrl,
      };
      setRecord((prev: any) => ({
        ...prev,
        evidence: [...prev.evidence, newEv],
      }));
      toast.success(`Uploaded evidence photo: ${file.name}`);
    }
  };

  const handleSaveEdit = async () => {
    if (!record) return;
    try {
      const res = await fetch("/api/work-records", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          id: record.id,
        }),
      });
      if (res.ok) {
        setRecord((prev: any) => ({ ...prev, ...formData }));
        setIsEditing(false);
        toast.success("Work details updated successfully!");
      } else {
        toast.error("Failed to update record.");
      }
    } catch {
      toast.error("Error updating record.");
    }
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      toast.success("Work record link copied to clipboard!");
    } else {
      toast.info(`Share link: ${window.location.href}`);
    }
  };

  if (!record) {
    const isLoading = loaded?.id !== recordId;
    return (
      <div role="status" className="max-w-[1520px] rounded-3xl border border-[#E8DEC8] bg-white p-6 text-[#103B24]">
        <p>{isLoading ? "Loading work record…" : "This work record could not be found."}</p>
        {!isLoading && <Link href="/records" className="mt-3 inline-block font-semibold underline">Back to My Work</Link>}
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-[1520px] mx-auto pb-12">
      {/* Hidden File Input for Evidence Upload */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,video/*,application/pdf"
        className="hidden"
        onChange={handleFileUpload}
      />

      {/* Top Header & Action Buttons matching carpernter UI 5.png */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/records"
            className="p-2.5 rounded-full bg-white border border-[#E8DEC8] text-[#103B24] hover:bg-[#FAF5ED] transition-colors shadow-2xs cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-2xl sm:text-3xl font-serif text-[#103B24] tracking-tight">
              Work Details
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#103B24]/30 hover:bg-[#FAF5ED] text-xs font-semibold text-[#103B24] transition-colors cursor-pointer shadow-2xs active:scale-98"
          >
            <Edit3 className="w-3.5 h-3.5 text-[#103B24]" />
            <span>Edit Record</span>
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#103B24] text-white hover:bg-[#0c2e1c] text-xs font-bold transition-colors cursor-pointer shadow-sm active:scale-98"
          >
            <Plus className="w-3.5 h-3.5 text-[#CDE447]" />
            <span>Add Evidence</span>
          </button>
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#103B24]/30 hover:bg-[#FAF5ED] text-xs font-semibold text-[#103B24] transition-colors cursor-pointer shadow-2xs active:scale-98"
          >
            <Share2 className="w-3.5 h-3.5 text-[#103B24]" />
            <span>Share Record</span>
          </button>
        </div>
      </div>

      {/* Top Hero Card & Verified Status Card matching carpernter UI 5.png */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left Hero Card with large Showcase Photo */}
        <div className="lg:col-span-8 p-5 sm:p-6 rounded-3xl bg-white border border-[#E8DEC8] shadow-xs flex flex-col md:flex-row gap-5">
          <div className="w-full md:w-72 h-64 rounded-2xl overflow-hidden border border-[#E8DEC8] shrink-0 bg-[#FAF5ED] shadow-2xs relative">
            <Image
              src={record.thumbnail || record.evidence[0]?.image || "/images/dashboard/project-dining-table.png"}
              alt={record.work_title}
              fill
              sizes="(max-width: 767px) calc(100vw - 3rem), 288px"
              className="object-cover"
              fetchPriority="high"
            />
          </div>

          <div className="space-y-4 grow min-w-0">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#103B24] text-white text-[11px] font-bold shadow-2xs">
                <Check className="w-3 h-3 text-[#CDE447] stroke-3" /> Completed
              </span>
              <h2 className="text-xl sm:text-2xl font-serif text-[#103B24] tracking-tight">
                {record.work_title}
              </h2>
              <p className="text-xs text-[#103B24]/80 leading-relaxed">
                {record.description}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs border-t border-[#E8DEC8]/80 pt-3">
              <div>
                <span className="text-[#103B24]/60 block text-[11px] font-medium">Customer</span>
                <span className="font-bold text-[#103B24]">{record.customer_name}</span>
              </div>
              <div>
                <span className="text-[#103B24]/60 block text-[11px] font-medium">Location</span>
                <span className="font-bold text-[#103B24]">{record.location}</span>
              </div>
              <div>
                <span className="text-[#103B24]/60 block text-[11px] font-medium">Date</span>
                <span className="font-bold text-[#103B24]">
                  {record.work_date ? new Date(record.work_date).toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }) : "—"}
                </span>
              </div>
              <div>
                <span className="text-[#103B24]/60 block text-[11px] font-medium">Duration</span>
                <span className="font-bold text-[#103B24]">{record.duration_text}</span>
              </div>
            </div>

            <div className="border-t border-[#E8DEC8]/80 pt-3 space-y-1.5 text-xs">
              <div>
                <span className="text-[#103B24]/60 text-[11px] font-bold">Tools Used: </span>
                <span className="font-medium text-[#103B24]">
                  {Array.isArray(record.tools) ? record.tools.join(", ") : record.tools}
                </span>
              </div>
              <div>
                <span className="text-[#103B24]/60 text-[11px] font-bold">Materials Used: </span>
                <span className="font-medium text-[#103B24]">
                  {Array.isArray(record.materials) ? record.materials.join(", ") : record.materials}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Verified Seal Card */}
        <div className="lg:col-span-4 p-5 sm:p-6 rounded-3xl bg-linear-to-br from-[#FAF5ED] via-[#F8F1E7] to-[#E9DCB8] border border-[#E8DEC8] shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-13 h-13 rounded-2xl bg-[#103B24] text-[#CDE447] flex items-center justify-center shadow-md shrink-0">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-xl font-serif text-[#103B24] font-bold">Verified</h3>
                <span className="text-[11px] text-[#103B24]/70 font-semibold block">
                  Official Verification Seal
                </span>
              </div>
            </div>

            <div className="space-y-2.5 pt-1">
              <div className="flex items-center gap-2 text-xs font-bold text-[#103B24]">
                <CheckCircle2 className="w-4 h-4 text-[#166534]" />
                <span>Work record verified</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-[#103B24]">
                <CheckCircle2 className="w-4 h-4 text-[#166534]" />
                <span>Evidence reviewed</span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-[#E8DEC8] flex items-center justify-between shadow-2xs">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#EBF3D3] text-[#103B24] flex items-center justify-center shrink-0">
                <Network className="w-5 h-5 text-[#103B24]" />
              </div>
              <div>
                <div className="text-xs font-bold text-[#103B24]">Added to SkillTrace</div>
                <div className="text-[10px] text-[#103B24]/60">Permanent living network</div>
              </div>
            </div>
            <Link
              href="/skilltrace"
              className="text-xs font-bold text-[#C56317] hover:underline"
            >
              View →
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Grid: Work Timeline, Checklist, Notes, Linked Skills & Evidence matching carpernter UI 5.png */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Column 1: Work Timeline */}
        <div className="lg:col-span-4 p-5 sm:p-6 rounded-3xl bg-white border border-[#E8DEC8] shadow-xs space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold text-[#103B24]">
            <Clock className="w-4 h-4 text-[#C56317]" />
            <span>Work Timeline</span>
          </div>

          <div className="relative pl-6 space-y-4 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#E8DEC8]">
            {[
              { title: "Work Assigned", desc: "Received work request from customer.", date: "Jun 27", time: "09:30 AM" },
              { title: "Materials Prepared", desc: "Checked all parts, screws and fittings.", date: "Jun 27", time: "09:45 AM" },
              { title: "Table Assembled", desc: "Assembled table frame and top.", date: "Jun 27", time: "10:30 AM" },
              { title: "Chairs Assembled", desc: "Assembled 4 chairs and checked stability.", date: "Jun 27", time: "11:30 AM" },
              { title: "Final Setup & Handover", desc: "Placed, aligned and handed over to customer.", date: "Jun 27", time: "12:00 PM" },
            ].map((step) => (
              <div key={step.title} className="relative">
                <div className="absolute -left-6 top-0.5 w-4 h-4 rounded-full bg-[#103B24] text-white flex items-center justify-center text-[9px] font-bold">
                  ✓
                </div>
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-xs text-[#103B24]">{step.title}</h4>
                  <span className="text-[10px] text-[#103B24]/60 font-medium">{step.date} {step.time}</span>
                </div>
                <p className="text-[11px] text-[#103B24]/70 pt-0.5">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Column 2: Checklist & Notes */}
        <div className="lg:col-span-4 space-y-5">
          {/* Checklist */}
          <div className="p-5 sm:p-6 rounded-3xl bg-white border border-[#E8DEC8] shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#103B24]">
              <CheckCircle2 className="w-4 h-4 text-[#166534]" />
              <span>Checklist</span>
            </div>
            <div className="space-y-2">
              {[
                "All parts and materials checked",
                "Table assembled correctly",
                "Chairs assembled (4 Nos.)",
                "Stability and alignment verified",
                "Area cleaned after work",
                "Customer confirmation received",
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-[#103B24] font-medium">
                  <div className="w-4 h-4 rounded-md bg-[#E8F5D8] text-[#166534] flex items-center justify-center text-[10px] font-bold shrink-0">
                    ✓
                  </div>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div className="p-5 sm:p-6 rounded-3xl bg-white border border-[#E8DEC8] shadow-xs space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-[#103B24]">
              <FileText className="w-4 h-4 text-[#C56317]" />
              <span>Notes</span>
            </div>
            <p className="text-xs text-[#103B24]/80 leading-relaxed bg-[#FAF5ED] p-3 rounded-2xl border border-[#E8DEC8]">
              {record.notes}
            </p>
          </div>
        </div>

        {/* Column 3: Linked Skills & Uploaded Photos */}
        <div className="lg:col-span-4 space-y-5">
          {/* Linked Skills */}
          <div className="p-5 sm:p-6 rounded-3xl bg-white border border-[#E8DEC8] shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#103B24]">
              <Hammer className="w-4 h-4 text-[#103B24]" />
              <span>Linked Skills</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {(record.linked_skills || []).map((sk: string) => (
                <span
                  key={sk}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#EBF3D3] text-[#103B24] font-bold text-xs"
                >
                  <Wrench className="w-3.5 h-3.5 text-[#103B24]" />
                  <span>{sk}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Uploaded Photos / Evidence (4) matching carpernter UI 5.png */}
          <div className="p-5 sm:p-6 rounded-3xl bg-white border border-[#E8DEC8] shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-[#103B24]">
                <Camera className="w-4 h-4 text-[#C56317]" />
                <span>Uploaded Photos / Evidence ({record.evidence.length})</span>
              </div>
              <Link href="/evidence" className="text-xs font-bold text-[#103B24] hover:underline">
                View All →
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {record.evidence.map((ev: any) => (
                <div
                  key={ev.id}
                  className="rounded-2xl overflow-hidden border border-[#E8DEC8] bg-[#FAF5ED] group relative shadow-2xs"
                >
                  <div className="h-28 w-full relative">
                    <Image
                      src={ev.image}
                      alt={ev.label}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="p-2 bg-white text-[10px] font-bold text-[#103B24] truncate">
                    {ev.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Edit Record Modal */}
      {isEditing && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-[#E8DEC8] shadow-2xl w-full max-w-lg p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-[#E8DEC8]">
              <div className="flex items-center gap-2">
                <Edit3 className="w-5 h-5 text-[#C56317]" />
                <h3 className="text-lg font-serif text-[#103B24]">Edit Work Details</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="p-1 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3.5 text-xs text-[#103B24]">
              <div>
                <label className="font-bold block mb-1">Work Title</label>
                <input
                  type="text"
                  value={formData.work_title ?? ""}
                  onChange={(e) => setFormData({ ...formData, work_title: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-[#E8DEC8] focus:border-[#103B24] outline-hidden"
                />
              </div>

              <div>
                <label className="font-bold block mb-1">Description</label>
                <textarea
                  rows={3}
                  value={formData.description ?? ""}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-[#E8DEC8] focus:border-[#103B24] outline-hidden"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold block mb-1">Customer Name</label>
                  <input
                    type="text"
                    value={formData.customer_name ?? ""}
                    onChange={(e) => setFormData({ ...formData, customer_name: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-[#E8DEC8] focus:border-[#103B24] outline-hidden"
                  />
                </div>
                <div>
                  <label className="font-bold block mb-1">Location</label>
                  <input
                    type="text"
                    value={formData.location ?? ""}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-[#E8DEC8] focus:border-[#103B24] outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold block mb-1">Duration</label>
                  <input
                    type="text"
                    value={formData.duration_text ?? ""}
                    onChange={(e) => setFormData({ ...formData, duration_text: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-[#E8DEC8] focus:border-[#103B24] outline-hidden"
                  />
                </div>
                <div>
                  <label className="font-bold block mb-1">Work Date</label>
                  <input
                    type="date"
                    value={formData.work_date ?? ""}
                    onChange={(e) => setFormData({ ...formData, work_date: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-[#E8DEC8] focus:border-[#103B24] outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold block mb-1">Notes</label>
                <textarea
                  rows={2}
                  value={formData.notes ?? ""}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-[#E8DEC8] focus:border-[#103B24] outline-hidden"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-[#E8DEC8]">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 rounded-xl border border-[#E8DEC8] text-xs font-semibold text-[#103B24] hover:bg-[#FAF5ED] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveEdit}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#103B24] hover:bg-[#0c2e1c] text-white text-xs font-bold shadow-sm cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
