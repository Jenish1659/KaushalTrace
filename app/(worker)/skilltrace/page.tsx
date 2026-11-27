"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Network, 
  Share2, 
  CheckCircle2, 
  MapPin, 
  Calendar, 
  Clock, 
  Layers, 
  ShieldCheck, 
  ArrowRight, 
  Plus,
  Inbox
} from "lucide-react";
import { toast } from "sonner";
import { WorkRecord } from "@/types/database";

export default function SkillTracePage() {
  const [records, setRecords] = useState<WorkRecord[]>([]);
  const [selectedSkill, setSelectedSkill] = useState<string>("Carpentry");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const res = await fetch("/api/work-records");
        if (res.ok) {
          const json = await res.json();
          if (json.success && Array.isArray(json.data)) {
            setRecords(json.data);
            if (json.data.length > 0 && json.data[0].work_type) {
              setSelectedSkill(json.data[0].work_type);
            }
          }
        }
      } catch (err) {
        console.warn("Failed to load skilltrace data:", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Network className="w-5 h-5 text-[#C56317]" />
            <h1 className="text-3xl font-serif text-[#103B24]">
              Skill<span className="text-[#C56317]">Trace</span>
            </h1>
          </div>
          <p className="text-sm text-[#103B24]/70">
            See how your authentic work builds, proves, and grows your verified skills.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/voice"
            className="px-4 py-2 rounded-xl bg-[#103B24] text-white text-xs font-bold shadow-xs flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5 text-[#CDE447]" />
            Record Work to Expand Network
          </Link>
        </div>
      </div>

      {records.length === 0 ? (
        <div className="p-12 rounded-2xl bg-white border border-dashed border-[#E4D5BC] flex flex-col items-center justify-center text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#FAF5ED] text-[#103B24] flex items-center justify-center">
            <Network className="w-6 h-6 text-[#103B24]/50" />
          </div>
          <div className="space-y-1">
            <h3 className="font-serif text-lg font-bold text-[#103B24]">Your SkillTrace Network starts at 0</h3>
            <p className="text-xs text-[#103B24]/60 max-w-md">
              SkillTrace connects your verified work records to skills automatically. As you record carpentry jobs using voice or photos, living connection nodes will populate here.
            </p>
          </div>
          <Link
            href="/voice"
            className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#103B24] hover:bg-[#103B24]/90 text-white font-medium text-xs shadow-sm transition-all"
          >
            <Plus className="w-4 h-4 text-[#CDE447]" />
            Record First Job
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 p-6 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-[#E4D5BC]">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
                <span className="text-xs font-bold text-[#103B24]">Living Work-Skill Network</span>
              </div>
              <span className="text-xs text-[#103B24]/60">{records.length} records linked</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {records.map((rec) => (
                <div
                  key={rec.id}
                  className="p-3 rounded-xl bg-[#FAF5ED] border border-[#E4D5BC] space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-[#103B24]">{rec.work_title}</span>
                    <span className="text-[10px] text-emerald-700 font-semibold">{rec.record_status}</span>
                  </div>
                  <p className="text-[11px] text-[#103B24]/70">{rec.description || "Carpentry work"}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 p-6 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-3">
            <h3 className="font-serif text-lg text-[#103B24]">Network Overview</h3>
            <p className="text-xs text-[#103B24]/70 leading-relaxed">
              Every job you document with tools, tasks, and materials provides cryptographic traceability and verifiable proof of your trade competency.
            </p>
            <div className="p-3 rounded-xl bg-[#FAF5ED] border border-[#E4D5BC] text-xs">
              <span className="font-bold text-[#103B24] block">Verified Jobs</span>
              <span className="text-lg font-bold text-[#C56317]">
                {records.filter((r) => r.record_status === "verified").length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
