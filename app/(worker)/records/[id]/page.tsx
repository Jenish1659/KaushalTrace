"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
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
  FileText 
} from "lucide-react";
import { ImagePlaceholder } from "@/components/shared/image-placeholder";
import { toast } from "sonner";

export default function WorkRecordDetailsPage() {
  return (
    <div className="space-y-6">
      {/* Top Header & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/records"
            className="p-2 rounded-xl bg-white border border-[#E4D5BC] text-[#103B24] hover:bg-[#FAF5ED] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-2xl sm:text-3xl font-serif text-[#103B24]">
              Work Details
            </h1>
            <p className="text-xs text-[#103B24]/60">Record ID: #WR-0017 • Verified Project</p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => toast.info("Opening edit form...")}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-[#E4D5BC] hover:bg-[#FAF5ED] text-xs font-semibold text-[#103B24] transition-colors cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5" />
            Edit Record
          </button>
          <button
            type="button"
            onClick={() => toast.info("Opening evidence uploader...")}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#103B24] text-white hover:bg-[#103B24]/90 text-xs font-semibold transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 text-[#CDE447]" />
            Add Evidence
          </button>
          <Link
            href="/share"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-[#E4D5BC] hover:bg-[#FAF5ED] text-xs font-semibold text-[#103B24] transition-colors"
          >
            <Share2 className="w-3.5 h-3.5" />
            Share Record
          </Link>
        </div>
      </div>

      {/* Top Hero Card & Verified Status Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Hero Card */}
        <div className="lg:col-span-8 p-6 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex flex-col md:flex-row gap-6">
          <div className="w-full md:w-64 h-56 rounded-2xl overflow-hidden border border-[#E4D5BC] shrink-0">
            <ImagePlaceholder
              label="Dining Table & Chairs Showcase"
              aspectRatio="video"
              className="w-full h-full"
            />
          </div>

          <div className="space-y-4 grow">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold">
                <Check className="w-3 h-3 stroke-3" /> Completed
              </span>
              <h2 className="text-xl sm:text-2xl font-serif text-[#103B24]">
                Dining Table Assembly
              </h2>
              <p className="text-xs text-[#103B24]/70 leading-relaxed">
                Assembly and final setup of a 4-seater wooden dining table with chairs at customer's home.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs border-t border-[#E4D5BC] pt-3">
              <div>
                <span className="text-[#103B24]/60 block text-[11px]">Customer</span>
                <span className="font-bold text-[#103B24]">Mr. Suresh Khanna</span>
              </div>
              <div>
                <span className="text-[#103B24]/60 block text-[11px]">Location</span>
                <span className="font-bold text-[#103B24]">Jaipur, Rajasthan</span>
              </div>
              <div>
                <span className="text-[#103B24]/60 block text-[11px]">Date</span>
                <span className="font-bold text-[#103B24]">Jun 27, 2025</span>
              </div>
              <div>
                <span className="text-[#103B24]/60 block text-[11px]">Duration</span>
                <span className="font-bold text-[#103B24]">2 hours 30 minutes</span>
              </div>
            </div>

            <div className="border-t border-[#E4D5BC] pt-3 space-y-1 text-xs">
              <div>
                <span className="text-[#103B24]/60 text-[11px]">Tools Used: </span>
                <span className="font-medium text-[#103B24]">
                  Cordless Drill, Screwdriver, Hammer, Measuring Tape, Allen Key
                </span>
              </div>
              <div>
                <span className="text-[#103B24]/60 text-[11px]">Materials Used: </span>
                <span className="font-medium text-[#103B24]">
                  Dining Table Set (Table + 4 Chairs), Screws, Allen Bolts, Wood Glue
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Verified Seal Card */}
        <div className="lg:col-span-4 p-6 rounded-2xl bg-linear-to-br from-emerald-50 via-white to-[#FAF5ED] border border-emerald-200 shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-md">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-xl font-serif text-[#103B24]">Verified</h3>
                <span className="text-[11px] text-emerald-800 font-semibold">
                  Official Verification Seal
                </span>
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#103B24]">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Work record verified
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#103B24]">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Evidence reviewed
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-white border border-[#E4D5BC] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Network className="w-5 h-5 text-[#103B24]" />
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

      {/* 3 Columns: Work Timeline, Checklist & Notes, Linked Skills & Evidence */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Timeline */}
        <div className="lg:col-span-4 p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold text-[#103B24]">
            <Clock className="w-4 h-4 text-[#C56317]" />
            Work Timeline
          </div>

          <div className="relative pl-6 space-y-4 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#E4D5BC]">
            {[
              { title: "Work Assigned", desc: "Received work request from customer.", time: "09:30 AM" },
              { title: "Materials Prepared", desc: "Checked all parts, screws and fittings.", time: "09:45 AM" },
              { title: "Table Assembled", desc: "Assembled table frame and top.", time: "10:30 AM" },
              { title: "Chairs Assembled", desc: "Assembled 4 chairs and checked stability.", time: "11:30 AM" },
              { title: "Final Setup & Handover", desc: "Placed, aligned and handed over to customer.", time: "12:00 PM" },
            ].map((step, idx) => (
              <div key={step.title} className="relative">
                <div className="absolute -left-6 top-0.5 w-4 h-4 rounded-full bg-[#103B24] text-white flex items-center justify-center text-[9px] font-bold">
                  ✓
                </div>
                <div className="flex items-center justify-between">
                  <h5 className="font-bold text-xs text-[#103B24]">{step.title}</h5>
                  <span className="text-[10px] text-[#103B24]/50">{step.time}</span>
                </div>
                <p className="text-[11px] text-[#103B24]/70 mt-0.5">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Checklist & Notes */}
        <div className="lg:col-span-4 space-y-5">
          {/* Checklist */}
          <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#103B24]">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              Checklist
            </div>

            <div className="space-y-2">
              {[
                "All parts and materials checked",
                "Table assembled correctly",
                "Chairs assembled (4 Nos.)",
                "Stability and alignment verified",
                "Area cleaned after work",
                "Customer confirmation received",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5 text-xs text-[#103B24]/85">
                  <div className="w-4 h-4 rounded-md bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 stroke-3" />
                  </div>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Notes Card */}
          <div className="p-4 rounded-2xl bg-[#FAF5ED] border border-[#E4D5BC] space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#103B24]">
              <FileText className="w-3.5 h-3.5 text-[#C56317]" />
              Notes
            </div>
            <p className="text-xs text-[#103B24]/80 leading-relaxed italic">
              "Assembled the 4-seater dining table set as per instructions. All fittings are secure, table and chairs are stable, and customer is satisfied with the work."
            </p>
          </div>
        </div>

        {/* Linked Skills & Uploaded Evidence */}
        <div className="lg:col-span-4 space-y-5">
          {/* Linked Skills */}
          <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-3">
            <div className="text-xs font-bold text-[#103B24]">Linked Skills</div>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-900 border border-emerald-200 text-xs font-semibold flex items-center gap-1.5">
                <Hammer className="w-3.5 h-3.5 text-emerald-700" />
                Table Assembly
              </span>
              <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 text-xs font-semibold flex items-center gap-1.5">
                <Wrench className="w-3.5 h-3.5 text-[#C56317]" />
                Installation
              </span>
              <span className="px-3 py-1 rounded-full bg-teal-50 text-teal-900 border border-teal-200 text-xs font-semibold flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-teal-700" />
                Finishing
              </span>
            </div>
          </div>

          {/* Uploaded Evidence Gallery */}
          <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <div className="text-xs font-bold text-[#103B24]">
                Uploaded Photos / Evidence (4)
              </div>
              <Link href="/evidence" className="text-[11px] font-bold text-[#C56317] hover:underline">
                View All →
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="space-y-1">
                <div className="h-20 rounded-xl overflow-hidden border border-[#E4D5BC]">
                  <ImagePlaceholder label="Parts & Materials" className="w-full h-full text-[8px]" />
                </div>
                <span className="block text-[10px] text-[#103B24]/70 text-center">
                  1. Parts & Materials
                </span>
              </div>

              <div className="space-y-1">
                <div className="h-20 rounded-xl overflow-hidden border border-[#E4D5BC]">
                  <ImagePlaceholder label="Table Assembly" className="w-full h-full text-[8px]" />
                </div>
                <span className="block text-[10px] text-[#103B24]/70 text-center">
                  2. Table Assembly
                </span>
              </div>

              <div className="space-y-1">
                <div className="h-20 rounded-xl overflow-hidden border border-[#E4D5BC] bg-white">
                  <Image
                    src="/images/bottom-chair.png"
                    alt="Chair Assembly"
                    width={183}
                    height={202}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="block text-[10px] text-[#103B24]/70 text-center">
                  3. Chair Assembly
                </span>
              </div>

              <div className="space-y-1">
                <div className="h-20 rounded-xl overflow-hidden border border-[#E4D5BC]">
                  <ImagePlaceholder label="Final Setup" className="w-full h-full text-[8px]" />
                </div>
                <span className="block text-[10px] text-[#103B24]/70 text-center">
                  4. Final Setup
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
