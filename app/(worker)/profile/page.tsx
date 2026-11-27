"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Camera, 
  MapPin, 
  Calendar, 
  Phone, 
  Mail, 
  Globe, 
  Edit3, 
  Check, 
  CheckCircle2, 
  ExternalLink, 
  Share2, 
  Briefcase, 
  Hammer, 
  Table, 
  Scissors, 
  Wrench, 
  Save,
  Inbox
} from "lucide-react";
import { toast } from "sonner";

export default function WorkerProfilePage() {
  const [publicVisible, setPublicVisible] = useState(true);
  const [profileName, setProfileName] = useState("Carpenter Profile");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("India");
  const [experience, setExperience] = useState("0");
  const [records, setRecords] = useState<any[]>([]);

  useEffect(() => {
    async function loadData() {
      try {
        const res = await fetch("/api/worker/stats");
        if (res.ok) {
          const json = await res.json();
          if (json.success && json.data) {
            setProfileName(json.data.profileName || "Carpenter Profile");
            setRecords(json.data.recentActivity || []);
          }
        }
      } catch (err) {
        console.warn("Failed to load profile stats:", err);
      }
    }
    loadData();
  }, []);

  const handleSave = () => {
    toast.success("Profile changes saved successfully!");
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner with Carpenter Work & Profile Header */}
      <div className="relative rounded-3xl bg-linear-to-r from-[#FAF5ED] via-[#F8F1E7] to-[#E9DCB8] p-6 sm:p-8 border border-[#E4D5BC] shadow-xs overflow-hidden">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-6 relative z-10">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
            {/* Avatar */}
            <div className="relative w-24 h-24 rounded-3xl overflow-hidden border-4 border-white shadow-lg bg-amber-50 shrink-0 flex items-center justify-center">
              <span className="text-3xl font-serif text-[#103B24]">🔨</span>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <h1 className="text-2xl sm:text-3xl font-serif text-[#103B24]">
                  {profileName}
                </h1>
                <Edit3 className="w-4 h-4 text-[#103B24]/40 cursor-pointer hover:text-[#103B24]" />
              </div>

              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 text-xs">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#103B24] text-[#CDE447] font-bold">
                  <Hammer className="w-3 h-3" /> Carpenter
                </span>
                <span className="inline-flex items-center gap-1 text-[#103B24]/70">
                  <MapPin className="w-3.5 h-3.5 text-[#C56317]" /> {location}
                </span>
                <span className="inline-flex items-center gap-1 text-[#103B24]/70">
                  <Calendar className="w-3.5 h-3.5 text-emerald-700" /> {experience} Years Experience
                </span>
              </div>

              <div className="flex items-center justify-center sm:justify-start gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => toast.info("Profile edit enabled")}
                  className="px-4 py-2 rounded-xl bg-[#103B24] text-white text-xs font-semibold hover:bg-[#103B24]/90 transition-colors cursor-pointer"
                >
                  Edit Profile
                </button>
                <Link
                  href="/share"
                  className="px-4 py-2 rounded-xl bg-white border border-[#E4D5BC] text-[#103B24] text-xs font-semibold hover:bg-[#FAF5ED] transition-colors flex items-center gap-1.5"
                >
                  <Share2 className="w-3.5 h-3.5 text-[#C56317]" />
                  Share Profile
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Form & Profile Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Basic Info, Contact, Bio (4 cols) */}
        <div className="lg:col-span-4 space-y-5">
          {/* About Me */}
          <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#103B24]">About Me</span>
              <Edit3 className="w-3.5 h-3.5 text-[#103B24]/40 cursor-pointer" />
            </div>
            <p className="text-xs text-[#103B24]/75 leading-relaxed">
              Professional carpenter specializing in furniture repair, table assembly, custom woodwork, and installation.
            </p>
          </div>

          {/* Contact Details */}
          <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#103B24]">Contact Details</span>
              <Edit3 className="w-3.5 h-3.5 text-[#103B24]/40 cursor-pointer" />
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2.5 text-[#103B24]/70">
                <Phone className="w-4 h-4 text-[#C56317]" />
                <span>{phone || "Phone not configured"}</span>
              </div>
              <div className="flex items-center gap-2.5 text-[#103B24]/70">
                <Mail className="w-4 h-4 text-emerald-700" />
                <span>{email || "Email not configured"}</span>
              </div>
            </div>
          </div>

          {/* Language Preference */}
          <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#103B24]">Language Preference</span>
            </div>
            <div className="text-xs font-semibold text-[#103B24] p-2.5 rounded-xl bg-[#FAF5ED] border border-[#E4D5BC]">
              English, हिन्दी (Hindi)
            </div>
          </div>
        </div>

        {/* Middle Column: Services Offered, Service Skills, Recent Portfolio (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          {/* Services Offered */}
          <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#103B24]">Services Offered</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-center">
              {[
                "Furniture Repair",
                "Table Assembly",
                "Wood Cutting",
                "Installation",
                "Custom Furniture",
              ].map((srv) => (
                <div
                  key={srv}
                  className="p-2.5 rounded-xl bg-[#FAF5ED] border border-[#E4D5BC] text-xs font-semibold text-[#103B24]"
                >
                  {srv}
                </div>
              ))}
            </div>
          </div>

          {/* Recent Work Portfolio */}
          <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#103B24]">Recent Work Portfolio</span>
              <Link href="/records" className="text-[11px] font-bold text-[#C56317] hover:underline">
                View All Work →
              </Link>
            </div>

            {records.length === 0 ? (
              <div className="py-8 px-3 rounded-xl bg-[#FAF5ED]/50 border border-dashed border-[#E4D5BC] text-center space-y-1">
                <Inbox className="w-6 h-6 text-[#103B24]/40 mx-auto" />
                <p className="text-xs font-bold text-[#103B24]">No portfolio projects yet</p>
                <p className="text-[10px] text-[#103B24]/60">
                  Completed carpentry jobs will appear here as portfolio highlights.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-2.5">
                {records.slice(0, 3).map((rec) => (
                  <div key={rec.id} className="p-2 rounded-xl border border-[#E4D5BC] bg-[#FAF5ED] space-y-1">
                    <span className="block text-[10px] font-bold text-[#103B24] truncate">{rec.title}</span>
                    <span className="block text-[9px] text-[#103B24]/60">{rec.date}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Visibility Controls (3 cols) */}
        <div className="lg:col-span-3 space-y-5">
          {/* Public Visibility Toggle */}
          <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#103B24]">Public Visibility</span>
              <button
                type="button"
                onClick={() => setPublicVisible(!publicVisible)}
                className={`w-10 h-6 rounded-full transition-colors relative cursor-pointer ${
                  publicVisible ? "bg-[#103B24]" : "bg-gray-300"
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white transition-transform absolute top-1 ${
                    publicVisible ? "right-1" : "left-1"
                  }`}
                />
              </button>
            </div>
            <p className="text-[11px] text-[#103B24]/70">
              Control whether your verified portfolio is accessible to prospective clients.
            </p>
            <Link
              href="/p/craftsman"
              className="w-full py-2 px-3 rounded-xl bg-[#FAF5ED] hover:bg-white border border-[#E4D5BC] text-xs font-bold text-[#103B24] flex items-center justify-center gap-1.5 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[#C56317]" />
              View Public Profile
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Sticky Action Bar */}
      <div className="p-4 rounded-2xl bg-white border border-[#E4D5BC] shadow-md flex items-center justify-end gap-3">
        <button
          type="button"
          onClick={handleSave}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#103B24] hover:bg-[#103B24]/90 text-white font-bold text-xs shadow-md transition-all cursor-pointer"
        >
          <Save className="w-4 h-4 text-[#CDE447]" />
          Save Changes
        </button>
      </div>
    </div>
  );
}
