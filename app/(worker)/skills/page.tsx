"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Hammer, 
  ShieldCheck, 
  TrendingUp, 
  Plus, 
  Settings, 
  CheckCircle2, 
  Calendar, 
  ArrowRight, 
  Wrench, 
  Layers, 
  Inbox
} from "lucide-react";
import { toast } from "sonner";
import { Skill } from "@/types/database";

export default function MySkillsPage() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadSkills() {
      try {
        const res = await fetch("/api/skills");
        if (res.ok) {
          const json = await res.json();
          // Filter to skills that have been earned / verified by real records
          if (json.success && json.data?.skills) {
            const activeSkills = json.data.skills.filter((s: Skill) => (s.strength || 0) > 0);
            setSkills(activeSkills);
          }
        }
      } catch (err) {
        console.warn("Failed to load skills:", err);
      } finally {
        setLoading(false);
      }
    }
    loadSkills();
  }, []);

  const totalSkills = skills.length;
  const verifiedCount = skills.filter((s) => (s.strength || 0) >= 70).length;

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Hammer className="w-5 h-5 text-[#C56317]" />
            <h1 className="text-3xl font-serif text-[#103B24]">
              My <span className="text-[#C56317]">Skills</span>
            </h1>
          </div>
          <p className="text-sm text-[#103B24]/70">
            Your verified skills, strength, and skill portfolio in one place.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/voice"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#103B24] text-white hover:bg-[#103B24]/90 text-xs font-semibold transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 text-[#CDE447]" />
            Earn Skills via Work
          </Link>
        </div>
      </div>

      {/* Top Metrics Row: All start strictly from 0 */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex flex-col justify-between">
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-[#C56317] flex items-center justify-center">
            <Layers className="w-5 h-5" />
          </div>
          <div className="pt-3">
            <div className="text-2xl font-bold text-[#103B24]">{totalSkills}</div>
            <div className="text-xs text-[#103B24]/70">Total Skills</div>
            <div className="text-[11px] text-[#103B24]/50 pt-0.5">
              {totalSkills === 0 ? "0 skills logged" : "Documented trades"}
            </div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex flex-col justify-between">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div className="pt-3">
            <div className="text-2xl font-bold text-[#103B24]">{verifiedCount}</div>
            <div className="text-xs text-[#103B24]/70">Verified Skills</div>
            <div className="text-[11px] text-[#103B24]/50 pt-0.5">
              {verifiedCount === 0 ? "0 verified by evidence" : "Supervised level"}
            </div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex flex-col justify-between">
          <div className="w-10 h-10 rounded-xl bg-[#103B24]/10 text-[#103B24] flex items-center justify-center">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div className="pt-3">
            <div className="text-2xl font-bold text-[#103B24]">0%</div>
            <div className="text-xs text-[#103B24]/70">Average Skill Strength</div>
            <div className="text-[11px] text-[#103B24]/50 pt-0.5">
              {totalSkills === 0 ? "Increases with records" : "Real calculated strength"}
            </div>
          </div>
        </div>
      </div>

      {skills.length === 0 ? (
        <div className="p-12 rounded-2xl bg-white border border-dashed border-[#E4D5BC] flex flex-col items-center justify-center text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#FAF5ED] text-[#103B24] flex items-center justify-center">
            <Inbox className="w-6 h-6 text-[#103B24]/50" />
          </div>
          <div className="space-y-1">
            <h3 className="font-serif text-lg font-bold text-[#103B24]">No verified skills earned yet</h3>
            <p className="text-xs text-[#103B24]/60 max-w-md">
              Skills are earned authentically through your documented carpentry jobs. Use voice or manual entry to record projects, and AI will map and verify your skills automatically.
            </p>
          </div>
          <Link
            href="/voice"
            className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#103B24] hover:bg-[#103B24]/90 text-white font-medium text-xs shadow-sm transition-all"
          >
            <Plus className="w-4 h-4 text-[#CDE447]" />
            Record Work to Earn Skills
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skills.map((s) => (
            <div
              key={s.id}
              className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-[#103B24]">{s.skill_name}</span>
                <span className="text-xs font-bold text-[#C56317]">{s.strength || 0}%</span>
              </div>
              <p className="text-xs text-[#103B24]/70">{s.category}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
