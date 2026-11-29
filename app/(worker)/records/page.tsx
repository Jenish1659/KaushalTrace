"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { 
  Calendar, 
  Layers, 
  Hammer, 
  Hourglass, 
  Search, 
  Download, 
  Eye, 
  Edit3, 
  Trash2, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  XCircle, 
  FileText, 
  Wrench, 
  ChevronDown, 
  Info, 
  X, 
  PlusCircle, 
  Save 
} from "lucide-react";
import { toast } from "sonner";
import { WorkRecord } from "@/types/database";
import { VoiceInputButton } from "@/components/ui/voice-input-button";
import { useLanguage } from "@/lib/i18n/language-context";

export default function WorkRecordsPage() {
  const router = useRouter();
  const { translateText } = useLanguage();
  const [records, setRecords] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("date-desc");
  const [loading, setLoading] = useState(true);

  // Edit record state
  const [editingRecord, setEditingRecord] = useState<any | null>(null);
  const [editFormData, setEditFormData] = useState({
    work_title: "",
    description: "",
    customer_name: "",
    location: "",
    work_type: "",
    duration_text: "",
    earnings: 0,
    record_status: "verified",
  });

  const loadRecords = async () => {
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
  };

  useEffect(() => {
    loadRecords();
  }, []);

  const totalRecords = records.length;
  const verifiedCount = records.filter((r) => r.record_status === "verified").length;
  const underReviewCount = records.filter((r) => r.record_status === "needs_review").length;
  const draftCount = records.filter((r) => r.record_status === "draft").length;
  const rejectedCount = records.filter((r) => r.record_status === "rejected").length;
  const thisMonthCount = records.filter((r) => {
    const d = new Date(r.work_date || r.created_at);
    const now = new Date();
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  }).length;

  const filteredRecords = records.filter((r) => {
    const matchesTab =
      activeTab === "all" ||
      (activeTab === "verified" && r.record_status === "verified") ||
      (activeTab === "review" && r.record_status === "needs_review") ||
      (activeTab === "draft" && r.record_status === "draft") ||
      (activeTab === "rejected" && r.record_status === "rejected");

    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      r.work_title?.toLowerCase().includes(q) ||
      r.description?.toLowerCase().includes(q) ||
      r.customer_name?.toLowerCase().includes(q) ||
      r.location?.toLowerCase().includes(q) ||
      r.work_type?.toLowerCase().includes(q);

    return matchesTab && matchesSearch;
  });

  const handleExportCSV = () => {
    if (records.length === 0) {
      toast.error("No records to export.");
      return;
    }
    const headers = ["ID", "Work Title", "Date", "Location", "Customer", "Work Type", "Status", "Earnings (INR)"];
    const rows = filteredRecords.map((r) => [
      `"${r.id}"`,
      `"${r.work_title || ""}"`,
      `"${r.work_date || ""}"`,
      `"${r.location || ""}"`,
      `"${r.customer_name || ""}"`,
      `"${r.work_type || ""}"`,
      `"${r.record_status || ""}"`,
      `"${r.earnings || 0}"`,
    ]);
    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `kaushaltrace_work_records_${new Date().toISOString().split("T")[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("Work records exported to CSV successfully!");
  };

  const openEditModal = (rec: any) => {
    setEditingRecord(rec);
    setEditFormData({
      work_title: rec.work_title || "",
      description: rec.description || "",
      customer_name: rec.customer_name || "",
      location: rec.location || "",
      work_type: rec.work_type || "",
      duration_text: rec.duration_text || "",
      earnings: rec.earnings || 0,
      record_status: rec.record_status || "verified",
    });
  };

  const handleSaveEdit = async () => {
    if (!editingRecord) return;
    try {
      const res = await fetch("/api/work-records", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingRecord.id,
          ...editFormData,
        }),
      });
      if (res.ok) {
        toast.success("Work record updated successfully!");
        setEditingRecord(null);
        loadRecords();
      } else {
        toast.error("Failed to update record.");
      }
    } catch {
      toast.error("Error saving record changes.");
    }
  };

  const handleDeleteRecord = async (id: string, title: string) => {
    if (!confirm(`Are you sure you want to delete "${title}"?`)) return;
    try {
      const res = await fetch(`/api/work-records?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        toast.success(`Record "${title}" deleted.`);
        loadRecords();
      } else {
        toast.error("Failed to delete record.");
      }
    } catch {
      toast.error("Error deleting record.");
    }
  };

  return (
    <div className="space-y-6 max-w-[1520px] mx-auto pb-12">
      {/* 1. Hero Banner matching carpernter UI 4.png */}
      <section className="relative overflow-hidden rounded-3xl bg-linear-to-r from-[#FAF5ED] via-[#F8F1E7] to-[#E9DCB8] border border-[#E8DEC8] shadow-xs min-h-[145px] p-6 sm:p-7 flex flex-col justify-center">
        <div className="relative z-10 max-w-[500px] space-y-2">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#EBF3D3] text-[#103B24] flex items-center justify-center shrink-0">
              <Calendar className="w-5 h-5 stroke-[2]" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif text-[#103B24] tracking-tight">{translateText("My Work Records")}</h1>
          </div>
          <p className="text-xs sm:text-sm text-[#103B24]/80 font-normal leading-relaxed">
            {translateText("Manage, search, and track all your work records in one place.")}
          </p>
        </div>

        {/* Right Curved Carpenter Photo with Green Swoop */}
        <div className="absolute right-0 top-0 bottom-0 pointer-events-none hidden md:flex items-center justify-end overflow-hidden">
          <Image
            src="/images/dashboard/carpenter-banner-transparent.png"
            alt="Master Carpenter at Work Bench"
            width={715}
            height={199}
            className="h-full w-auto object-contain object-right"
            priority
          />
        </div>
      </section>

      {/* 2. 4 Metric Cards matching carpernter UI 4.png */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {/* Total Records */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#EBF3D3] text-[#103B24] flex items-center justify-center shrink-0">
            <Layers className="w-6 h-6 stroke-[1.75]" />
          </div>
          <div className="space-y-0.5">
            <div className="text-2xl font-bold text-[#103B24] tracking-tight">{totalRecords}</div>
            <div className="text-xs text-[#103B24]/70 font-medium">{translateText("Total Records")}</div>
            <div className="text-[11px] text-[#166534] font-semibold">{totalRecords > 0 ? `↑ ${totalRecords} logged` : "0 logged"}</div>
          </div>
        </div>

        {/* Verified Skills Linked */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#EBF3D3] text-[#103B24] flex items-center justify-center shrink-0">
            <Hammer className="w-6 h-6 stroke-[1.75]" />
          </div>
          <div className="space-y-0.5">
            <div className="text-2xl font-bold text-[#103B24] tracking-tight">{verifiedCount}</div>
            <div className="text-xs text-[#103B24]/70 font-medium">Verified Records</div>
            <div className="text-[11px] text-[#166534] font-semibold">{verifiedCount > 0 ? `↑ ${verifiedCount} verified` : "0 verified"}</div>
          </div>
        </div>

        {/* Under Review */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#FDEBD9] text-[#C56317] flex items-center justify-center shrink-0">
            <Hourglass className="w-6 h-6 stroke-[1.75]" />
          </div>
          <div className="space-y-0.5">
            <div className="text-2xl font-bold text-[#103B24] tracking-tight">{underReviewCount}</div>
            <div className="text-xs text-[#103B24]/70 font-medium">{translateText("Under Review")}</div>
            <div className="text-[11px] text-[#166534] font-semibold">{underReviewCount > 0 ? "In review queue" : "0 in review"}</div>
          </div>
        </div>

        {/* This Month Records */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#EBF3D3] text-[#103B24] flex items-center justify-center shrink-0">
            <Calendar className="w-6 h-6 stroke-[1.75]" />
          </div>
          <div className="space-y-0.5">
            <div className="text-2xl font-bold text-[#103B24] tracking-tight">{thisMonthCount}</div>
            <div className="text-xs text-[#103B24]/70 font-medium">This Month Records</div>
            <div className="text-[11px] text-[#166534] font-semibold">{thisMonthCount > 0 ? `↑ ${thisMonthCount} new` : "0 new"}</div>
          </div>
        </div>
      </section>

      {/* 3. Search Bar, Sort By, and Export Controls Bar */}
      <section className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        {/* Search input with rounded-full styling */}
        <div className="relative grow max-w-xl">
          <Search className="w-4 h-4 text-[#103B24]/50 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search work records (e.g., table, installation, repair...)"
            className="w-full pl-11 pr-10 py-2.5 rounded-full bg-white border border-[#E8DEC8] text-xs text-[#103B24] placeholder:text-[#103B24]/40 focus:outline-hidden focus:border-[#103B24] shadow-2xs"
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2">
            <VoiceInputButton
              onTranscript={(txt) => setSearchQuery(txt)}
              size="sm"
              ariaLabel="Voice search work records"
            />
          </div>
        </div>

        {/* Sort and Export Buttons */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="flex items-center gap-2 text-xs text-[#103B24] font-medium bg-white px-3.5 py-2 rounded-full border border-[#E8DEC8] shadow-2xs">
            <span className="text-[#103B24]/60">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent font-bold text-[#103B24] focus:outline-hidden cursor-pointer"
            >
              <option value="date-desc">Date (Newest First)</option>
              <option value="date-asc">Date (Oldest First)</option>
              <option value="earnings-desc">Highest Earnings</option>
            </select>
          </div>

          <button
            type="button"
            onClick={handleExportCSV}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#103B24] hover:bg-[#0c2e1c] text-white text-xs font-bold transition-all shadow-sm active:scale-98 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-white" />
            <span>{translateText("Export")}</span>
          </button>
        </div>
      </section>

      {/* 4. Filter Pills matching carpernter UI 4.png */}
      <section className="flex flex-wrap items-center gap-2.5">
        <button
          onClick={() => setActiveTab("all")}
          className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
            activeTab === "all"
              ? "bg-[#103B24] text-white shadow-xs"
              : "bg-white text-[#103B24] border border-[#E8DEC8] hover:bg-[#FAF5ED]"
          }`}
        >
          All Records ({totalRecords})
        </button>

        <button
          onClick={() => setActiveTab("verified")}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
            activeTab === "verified"
              ? "bg-[#103B24] text-white shadow-xs"
              : "bg-white text-[#103B24] border border-[#E8DEC8] hover:bg-[#FAF5ED]"
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5 text-[#166534]" />
          <span>Verified ({verifiedCount})</span>
        </button>

        <button
          onClick={() => setActiveTab("review")}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
            activeTab === "review"
              ? "bg-[#103B24] text-white shadow-xs"
              : "bg-white text-[#103B24] border border-[#E8DEC8] hover:bg-[#FAF5ED]"
          }`}
        >
          <Hourglass className="w-3.5 h-3.5 text-[#C56317]" />
          <span>Under Review ({underReviewCount})</span>
        </button>

        <button
          onClick={() => setActiveTab("draft")}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
            activeTab === "draft"
              ? "bg-[#103B24] text-white shadow-xs"
              : "bg-white text-[#103B24] border border-[#E8DEC8] hover:bg-[#FAF5ED]"
          }`}
        >
          <FileText className="w-3.5 h-3.5 text-[#103B24]/60" />
          <span>Draft ({draftCount})</span>
        </button>

        <button
          onClick={() => setActiveTab("rejected")}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
            activeTab === "rejected"
              ? "bg-[#103B24] text-white shadow-xs"
              : "bg-white text-[#103B24] border border-[#E8DEC8] hover:bg-[#FAF5ED]"
          }`}
        >
          <XCircle className="w-3.5 h-3.5 text-[#B84A29]" />
          <span>Rejected ({rejectedCount})</span>
        </button>
      </section>

      {/* 5. Authentic Work Records Table matching carpernter UI 4.png */}
      <section className="bg-white rounded-3xl border border-[#E8DEC8] shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#FAF5ED] border-b border-[#E8DEC8] text-[#103B24] text-xs font-bold">
                <th className="py-3.5 px-5">Work Title</th>
                <th className="py-3.5 px-4">Date</th>
                <th className="py-3.5 px-4">Location</th>
                <th className="py-3.5 px-4">Work Type</th>
                <th className="py-3.5 px-4">
                  <span className="inline-flex items-center gap-1">
                    Linked Skills <Info className="w-3 h-3 text-[#103B24]/50" />
                  </span>
                </th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8DEC8]/60 text-xs">
              {filteredRecords.length > 0 ? (
                filteredRecords.map((rec) => {
                const status = rec.record_status;
                const thumb = rec.thumbnail || (
                  rec.work_title.toLowerCase().includes("table") ? "/images/carpenter/thumb_dining_table.png" :
                  rec.work_title.toLowerCase().includes("wardrobe") ? "/images/carpenter/thumb_wardrobe.png" :
                  rec.work_title.toLowerCase().includes("chair") ? "/images/carpenter/thumb_chair_repair.png" :
                  rec.work_title.toLowerCase().includes("shelf") ? "/images/carpenter/thumb_shelf_setup.png" :
                  "/images/carpenter/thumb_door_fitting.png"
                );

                return (
                  <tr key={rec.id} className="hover:bg-[#FAF5ED]/50 transition-colors">
                    {/* Work Title with Thumbnail */}
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-3">
                        <div className="w-13 h-13 rounded-xl overflow-hidden border border-[#E8DEC8] bg-[#FAF5ED] shrink-0 relative shadow-2xs">
                          <Image
                            src={thumb}
                            alt={rec.work_title}
                            width={52}
                            height={52}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="space-y-0.5 min-w-0 max-w-xs sm:max-w-sm">
                          <Link
                            href={`/records/${rec.id}`}
                            className="font-bold text-xs text-[#103B24] hover:text-[#C56317] transition-colors block truncate"
                          >
                            {rec.work_title}
                          </Link>
                          <p className="text-[11px] text-[#103B24]/70 truncate">{rec.description}</p>
                        </div>
                      </div>
                    </td>

                    {/* Date */}
                    <td className="py-4 px-4 whitespace-nowrap text-[#103B24] font-medium">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#103B24]/50" />
                        <span>
                          {new Date(rec.work_date || rec.created_at).toLocaleDateString("en-US", {
                            month: "short",
                            day: "2-digit",
                            year: "numeric",
                          })}
                        </span>
                      </div>
                    </td>

                    {/* Location */}
                    <td className="py-4 px-4 whitespace-nowrap text-[#103B24]">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#103B24]/50" />
                        <span>{rec.location || "Jaipur, Rajasthan"}</span>
                      </div>
                    </td>

                    {/* Work Type Pill */}
                    <td className="py-4 px-4 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F5EDE0] text-[#103B24] font-semibold text-[11px]">
                        <Wrench className="w-3 h-3 text-[#C56317]" />
                        <span>{rec.work_type || "Carpentry"}</span>
                      </span>
                    </td>

                    {/* Linked Skills */}
                    <td className="py-4 px-4">
                      <div className="flex flex-wrap gap-1 max-w-[200px]">
                        {(rec.linked_skills || [rec.work_type || "Carpentry"]).map((sk: string, i: number) => (
                          <span
                            key={i}
                            className="px-2 py-0.5 rounded-full bg-[#EBF3D3] text-[#103B24] font-medium text-[10px]"
                          >
                            {sk}
                          </span>
                        ))}
                      </div>
                    </td>

                    {/* Status Pill */}
                    <td className="py-4 px-4 whitespace-nowrap">
                      {status === "verified" && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E8F5D8] text-[#166534] font-bold text-[11px]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#166534]" />
                          Verified
                        </span>
                      )}
                      {status === "needs_review" && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FDEBD9] text-[#C56317] font-bold text-[11px]">
                          <Hourglass className="w-3.5 h-3.5 text-[#C56317]" />
                          Under Review
                        </span>
                      )}
                      {status === "draft" && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FAF5ED] text-[#103B24]/80 font-bold text-[11px] border border-[#E8DEC8]">
                          <FileText className="w-3.5 h-3.5 text-[#103B24]/60" />
                          Draft
                        </span>
                      )}
                      {status === "rejected" && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FCE8E6] text-[#B84A29] font-bold text-[11px]">
                          <XCircle className="w-3.5 h-3.5 text-[#B84A29]" />
                          Rejected
                        </span>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-5 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1.5">
                        <Link
                          href={`/records/${rec.id}`}
                          className="p-1.5 rounded-lg text-[#103B24]/70 hover:text-[#103B24] hover:bg-[#FAF5ED] transition-colors cursor-pointer"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => openEditModal(rec)}
                          className="p-1.5 rounded-lg text-[#103B24]/70 hover:text-[#C56317] hover:bg-[#FAF5ED] transition-colors cursor-pointer"
                          title="Edit Record"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteRecord(rec.id, rec.work_title)}
                          className="p-1.5 rounded-lg text-[#103B24]/70 hover:text-[#B84A29] hover:bg-[#FAF5ED] transition-colors cursor-pointer"
                          title="Delete Record"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={7} className="py-12 text-center">
                  <div className="max-w-sm mx-auto space-y-3">
                    <div className="w-12 h-12 rounded-2xl bg-[#FAF5ED] text-[#103B24] flex items-center justify-center mx-auto border border-[#E8DEC8]">
                      <Layers className="w-6 h-6 stroke-[1.5]" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-sm font-bold text-[#103B24]">No work records found</h4>
                      <p className="text-xs text-[#103B24]/70">
                        {searchQuery ? "No records match your search query." : "Start building your portfolio by recording your first carpentry job."}
                      </p>
                    </div>
                    <Link
                      href="/voice"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#103B24] text-[#CDE447] text-xs font-bold hover:bg-[#0c2e1c] transition-all cursor-pointer shadow-xs"
                    >
                      <PlusCircle className="w-4 h-4 text-[#CDE447]" />
                      <span>Record New Work</span>
                    </Link>
                  </div>
                </td>
              </tr>
            )}
            </tbody>
          </table>
        </div>
      </section>

      {/* 6. Edit Record Modal */}
      {editingRecord && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-[#E8DEC8] shadow-2xl w-full max-w-lg p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-[#E8DEC8]">
              <div className="flex items-center gap-2">
                <Edit3 className="w-5 h-5 text-[#C56317]" />
                <h3 className="text-lg font-serif text-[#103B24]">Edit Work Record</h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingRecord(null)}
                className="p-1 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3.5 text-xs text-[#103B24]">
              <div>
                <label className="font-bold block mb-1">Work Title</label>
                <div className="relative">
                  <input
                    type="text"
                    value={editFormData.work_title}
                    onChange={(e) => setEditFormData({ ...editFormData, work_title: e.target.value })}
                    className="w-full p-2.5 pr-9 rounded-xl border border-[#E8DEC8] focus:border-[#103B24] outline-hidden"
                  />
                  <div className="absolute right-1.5 top-1/2 -translate-y-1/2">
                    <VoiceInputButton
                      onTranscript={(txt) => setEditFormData((prev) => ({ ...prev, work_title: txt }))}
                      size="sm"
                      ariaLabel="Voice input for work title"
                    />
                  </div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="font-bold">Description</label>
                  <VoiceInputButton
                    onTranscript={(txt) => setEditFormData((prev) => ({ ...prev, description: prev.description ? `${prev.description} ${txt}` : txt }))}
                    size="sm"
                    ariaLabel="Voice input for description"
                  />
                </div>
                <textarea
                  rows={3}
                  value={editFormData.description}
                  onChange={(e) => setEditFormData({ ...editFormData, description: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-[#E8DEC8] focus:border-[#103B24] outline-hidden"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold block mb-1">Customer Name</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={editFormData.customer_name}
                      onChange={(e) => setEditFormData({ ...editFormData, customer_name: e.target.value })}
                      className="w-full p-2.5 pr-9 rounded-xl border border-[#E8DEC8] focus:border-[#103B24] outline-hidden"
                    />
                    <div className="absolute right-1.5 top-1/2 -translate-y-1/2">
                      <VoiceInputButton
                        onTranscript={(txt) => setEditFormData((prev) => ({ ...prev, customer_name: txt }))}
                        size="sm"
                        ariaLabel="Voice input for customer name"
                      />
                    </div>
                  </div>
                </div>
                <div>
                  <label className="font-bold block mb-1">Location</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={editFormData.location}
                      onChange={(e) => setEditFormData({ ...editFormData, location: e.target.value })}
                      className="w-full p-2.5 pr-9 rounded-xl border border-[#E8DEC8] focus:border-[#103B24] outline-hidden"
                    />
                    <div className="absolute right-1.5 top-1/2 -translate-y-1/2">
                      <VoiceInputButton
                        onTranscript={(txt) => setEditFormData((prev) => ({ ...prev, location: txt }))}
                        size="sm"
                        ariaLabel="Voice input for location"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold block mb-1">Work Type</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={editFormData.work_type}
                      onChange={(e) => setEditFormData({ ...editFormData, work_type: e.target.value })}
                      className="w-full p-2.5 pr-9 rounded-xl border border-[#E8DEC8] focus:border-[#103B24] outline-hidden"
                    />
                    <div className="absolute right-1.5 top-1/2 -translate-y-1/2">
                      <VoiceInputButton
                        onTranscript={(txt) => setEditFormData((prev) => ({ ...prev, work_type: txt }))}
                        size="sm"
                        ariaLabel="Voice input for work type"
                      />
                    </div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="font-bold block">Earnings (₹)</label>
                    <VoiceInputButton
                      onTranscript={(txt) => {
                        const num = txt.replace(/[^0-9]/g, "");
                        setEditFormData((prev) => ({ ...prev, earnings: Number(num || 0) }));
                      }}
                      size="sm"
                      promptQuestion="તમે આ કામ માટે કેટલા રૂપિયા લીધા? What charges or income did you receive for this work?"
                    />
                  </div>
                  <input
                    type="number"
                    value={editFormData.earnings}
                    onChange={(e) => setEditFormData({ ...editFormData, earnings: Number(e.target.value) })}
                    className="w-full p-2.5 rounded-xl border border-[#E8DEC8] focus:border-[#103B24] outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold block mb-1">Verification Status</label>
                <select
                  value={editFormData.record_status}
                  onChange={(e) => setEditFormData({ ...editFormData, record_status: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-[#E8DEC8] focus:border-[#103B24] outline-hidden"
                >
                  <option value="verified">Verified</option>
                  <option value="needs_review">Under Review</option>
                  <option value="draft">Draft</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-[#E8DEC8]">
              <button
                type="button"
                onClick={() => setEditingRecord(null)}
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
