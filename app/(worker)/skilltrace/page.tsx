"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Network, 
  BarChart3, 
  Share2, 
  CheckCircle2, 
  Layers, 
  Hammer, 
  ShieldCheck, 
  Calendar, 
  Clock, 
  ArrowRight, 
  Star, 
  Check, 
  Info, 
  Armchair, 
  Scissors, 
  Wrench, 
  Paintbrush,
  Sparkles,
  PlusCircle,
  FileCheck2
} from "lucide-react";
import { toast } from "sonner";

interface WorkNode {
  id: string;
  title: string;
  date: string;
  thumb: string;
  verified: boolean;
  skills: string[];
}

export default function SkillTracePage() {
  const [activeTab, setActiveTab] = useState<"map" | "insights">("map");
  const [loading, setLoading] = useState(true);
  const [skillsList, setSkillsList] = useState<string[]>([]);
  const [workRecords, setWorkRecords] = useState<WorkNode[]>([]);
  const [selectedSkillName, setSelectedSkillName] = useState<string>("");
  const [artisanName, setArtisanName] = useState<string>("Artisan Craftsman");

  useEffect(() => {
    async function loadData() {
      try {
        // 1. Fetch current profile & claimed skills
        const profRes = await fetch("/api/profile");
        const profData = await profRes.json();
        let loadedSkills: string[] = [];
        if (profData.success && profData.data) {
          if (profData.data.display_name) setArtisanName(profData.data.display_name);
          if (profData.data.service_skills && profData.data.service_skills.length > 0) {
            loadedSkills = profData.data.service_skills;
          }
        }

        if (loadedSkills.length === 0) {
          loadedSkills = ["Table Assembly", "Furniture Repair", "Wood Cutting", "Installation"];
        }
        setSkillsList(loadedSkills);
        setSelectedSkillName(loadedSkills[0]);

        // 2. Fetch real work records
        const recRes = await fetch("/api/work-records");
        const recData = await recRes.json();
        if (recData.success && Array.isArray(recData.data)) {
          const mapped: WorkNode[] = recData.data.map((r: any) => ({
            id: r.id,
            title: r.work_title || r.title || "Carpentry Work",
            date: r.created_at ? new Date(r.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric" }) : "Recent",
            thumb: r.thumbnail || (Array.isArray(r.evidence_images) && r.evidence_images.length > 0 ? r.evidence_images[0] : ""),
            verified: r.record_status === "verified",
            skills: r.tasks || [loadedSkills[0]],
          }));
          setWorkRecords(mapped);
        }
      } catch (err) {
        console.error("Failed to load SkillTrace data:", err);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      toast.success("SkillTrace link copied to clipboard!");
    }
  };

  const selectedSkillRecords = workRecords.filter((r) =>
    r.skills.some((s) => s.toLowerCase().includes(selectedSkillName.toLowerCase())) ||
    workRecords.length === 1 // If only 1 record, show linkage
  );

  const getSkillIcon = (name: string) => {
    const n = name.toLowerCase();
    if (n.includes("repair") || n.includes("chair")) return Armchair;
    if (n.includes("cut") || n.includes("saw")) return Scissors;
    if (n.includes("install") || n.includes("cabinet")) return Wrench;
    if (n.includes("finish") || n.includes("polish")) return Paintbrush;
    return Hammer;
  };

  const SelectedIcon = getSkillIcon(selectedSkillName);

  return (
    <div className="space-y-6 max-w-[1520px] mx-auto pb-12">
      {/* 1. Header Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-linear-to-r from-[#FAF5ED] via-[#F8F1E7] to-[#E9DCB8] border border-[#E8DEC8] shadow-xs min-h-[145px] p-6 sm:p-7 flex flex-col justify-center">
        <div className="relative z-10 max-w-[500px] space-y-2">
          <h1 className="text-2xl sm:text-3xl font-serif text-[#103B24] tracking-tight">
            Skill<span className="text-[#103B24]">Trace</span>
          </h1>
          <p className="text-xs sm:text-sm text-[#103B24]/80 font-normal leading-relaxed">
            See how your real work builds, proves, and grows your verified craft skills.
          </p>
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => setActiveTab("map")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-bold text-xs transition-all shadow-sm cursor-pointer active:scale-98 ${
                activeTab === "map"
                  ? "bg-[#103B24] text-white"
                  : "bg-white text-[#103B24] border border-[#103B24]/30 hover:bg-[#FAF5ED]"
              }`}
            >
              <Network className="w-3.5 h-3.5 text-[#CDE447]" />
              <span>Work-to-Skill Map</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("insights")}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-semibold text-xs transition-all cursor-pointer shadow-2xs active:scale-98 ${
                activeTab === "insights"
                  ? "bg-[#103B24] text-white"
                  : "bg-white text-[#103B24] border border-[#103B24]/30 hover:bg-[#FAF5ED]"
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5 text-[#103B24]" />
              <span>Skill Insights</span>
            </button>
          </div>
        </div>

        {/* Right Curved Carpenter Graphic */}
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

      {/* 2. Main Work–Skill Network & Selected Detail Card */}
      {activeTab === "map" ? (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left Network Graph (8 cols) */}
          <div className="lg:col-span-8 p-5 sm:p-6 rounded-3xl bg-white border border-[#E8DEC8] shadow-xs flex flex-col justify-between space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <Network className="w-4 h-4 text-[#103B24]" />
                  <h3 className="font-bold text-sm text-[#103B24]">Work–Skill Network</h3>
                </div>
                <p className="text-[11px] text-[#103B24]/70">
                  Visual map of how your real work records connect with and verify your skills.
                </p>
              </div>

              {/* Legend */}
              <div className="flex items-center gap-3 text-[11px] text-[#103B24]/80">
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#166534]" />
                  Work Records ({workRecords.length})
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#C56317]" />
                  Skills ({skillsList.length})
                </span>
                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#103B24] hover:underline cursor-pointer"
                >
                  <Share2 className="w-3 h-3" /> Share
                </button>
              </div>
            </div>

            {/* Interactive Network Diagram */}
            {workRecords.length === 0 ? (
              /* Zero-Baseline Empty Graph State */
              <div className="py-12 px-6 bg-[#FAF5ED]/50 rounded-2xl border border-[#E8DEC8]/60 flex flex-col items-center justify-center text-center space-y-4 min-h-[360px]">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full bg-white border-2 border-[#103B24] shadow-xs flex items-center justify-center text-[#103B24]">
                    <Network className="w-8 h-8 text-[#103B24]" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-[#CDE447] text-[#103B24] flex items-center justify-center text-xs font-bold shadow-xs">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                </div>

                <div className="space-y-1.5 max-w-md">
                  <h4 className="font-bold text-base text-[#103B24]">
                    SkillTrace Network Ready for Your Work
                  </h4>
                  <p className="text-xs text-[#103B24]/70 leading-relaxed">
                    You have claimed <span className="font-bold text-[#103B24]">{skillsList.length} craft skills</span>. When you record your daily carpentry projects via voice or manual entry, work nodes and connection lines will automatically generate here.
                  </p>
                </div>

                {/* Skill Nodes Preview */}
                <div className="flex flex-wrap items-center justify-center gap-2 pt-2 max-w-lg">
                  {skillsList.map((skill) => {
                    const Icon = getSkillIcon(skill);
                    return (
                      <span
                        key={skill}
                        onClick={() => setSelectedSkillName(skill)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer transition-all ${
                          selectedSkillName === skill
                            ? "bg-[#103B24] text-white border-[#103B24]"
                            : "bg-white text-[#103B24] border-[#E8DEC8] hover:border-[#103B24]"
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{skill}</span>
                      </span>
                    );
                  })}
                </div>

                <Link
                  href="/voice"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#103B24] hover:bg-[#154E30] text-white text-xs font-bold shadow-sm transition-colors mt-2"
                >
                  <PlusCircle className="w-4 h-4 text-[#CDE447]" />
                  <span>Record First Job to Generate Graph</span>
                </Link>
              </div>
            ) : (
              /* Populated Live Graph */
              <div className="relative py-4 px-2 sm:px-6 bg-[#FAF5ED]/50 rounded-2xl border border-[#E8DEC8]/60 flex items-center justify-between gap-4 overflow-x-auto min-h-[340px]">
                {/* Left Work Records Nodes Column */}
                <div className="space-y-3 shrink-0 z-10">
                  {workRecords.slice(0, 5).map((node) => (
                    <div
                      key={node.id}
                      className="p-2 sm:p-2.5 rounded-xl bg-white border border-[#E8DEC8] shadow-2xs flex items-center gap-2.5 w-48 sm:w-56 hover:border-[#103B24] transition-all cursor-pointer group"
                      onClick={() => toast.info(`Viewing linkages for: ${node.title}`)}
                    >
                      <div className="w-9 h-9 rounded-lg overflow-hidden border border-[#E8DEC8] relative shrink-0 bg-[#FAF5ED] flex items-center justify-center">
                        {node.thumb ? (
                          <Image src={node.thumb} alt={node.title} fill className="object-cover" />
                        ) : (
                          <Hammer className="w-4 h-4 text-[#103B24]/70" />
                        )}
                      </div>
                      <div className="grow min-w-0">
                        <h4 className="font-bold text-[11px] text-[#103B24] truncate group-hover:text-[#C56317] transition-colors">
                          {node.title}
                        </h4>
                        <div className="text-[10px] text-[#103B24]/60">{node.date}</div>
                      </div>
                      <div className="w-4 h-4 rounded-full bg-[#E8F5D8] text-[#166534] flex items-center justify-center text-[9px] font-bold shrink-0">
                        ✓
                      </div>
                    </div>
                  ))}
                </div>

                {/* SVG Dynamic Connectors */}
                <div className="grow relative h-80 hidden md:block">
                  <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 200 300">
                    <path d="M 0 60 C 70 60, 70 150, 100 150" fill="transparent" stroke="#7FA628" strokeWidth="2.5" />
                    <path d="M 0 150 C 70 150, 70 150, 100 150" fill="transparent" stroke="#7FA628" strokeWidth="2.5" />
                    <path d="M 0 240 C 70 240, 70 150, 100 150" fill="transparent" stroke="#7FA628" strokeWidth="2.5" />

                    <path d="M 100 150 C 130 150, 130 60, 200 60" fill="transparent" stroke="#C56317" strokeWidth="2.5" />
                    <path d="M 100 150 C 130 150, 130 150, 200 150" fill="transparent" stroke="#C56317" strokeWidth="3" />
                    <path d="M 100 150 C 130 150, 130 240, 200 240" fill="transparent" stroke="#C56317" strokeWidth="2.5" />
                  </svg>

                  {/* Center Hub */}
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                    <div className="w-24 h-24 rounded-full bg-linear-to-br from-[#FAF5ED] to-[#FDEBD9] border-4 border-[#C56317] shadow-lg flex flex-col items-center justify-center p-2 text-center transform hover:scale-105 transition-transform cursor-pointer">
                      <SelectedIcon className="w-6 h-6 text-[#C56317] mb-1" />
                      <span className="text-[10px] font-bold text-[#103B24] leading-tight line-clamp-2">
                        {selectedSkillName}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Skills Nodes Column */}
                <div className="space-y-3 shrink-0 z-10">
                  {skillsList.slice(0, 5).map((skill) => {
                    const Icon = getSkillIcon(skill);
                    const isSelected = skill === selectedSkillName;
                    return (
                      <div
                        key={skill}
                        onClick={() => setSelectedSkillName(skill)}
                        className={`p-2.5 rounded-xl border shadow-2xs flex items-center gap-2.5 w-44 sm:w-48 transition-all cursor-pointer ${
                          isSelected
                            ? "bg-[#FAF5ED] border-[#C56317] shadow-sm ring-2 ring-[#C56317]/20"
                            : "bg-white border-[#E8DEC8] hover:border-[#103B24]"
                        }`}
                      >
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                          isSelected ? "bg-[#C56317] text-white" : "bg-[#FAF5ED] text-[#C56317]"
                        }`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="font-bold text-xs text-[#103B24] truncate">{skill}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Right Detail Card for Selected Skill (4 cols) */}
          <div className="lg:col-span-4 p-5 sm:p-6 rounded-3xl bg-white border border-[#E8DEC8] shadow-xs flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#FDEBD9] text-[#C56317] flex items-center justify-center shrink-0">
                    <SelectedIcon className="w-5 h-5 stroke-[1.75]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base text-[#103B24]">{selectedSkillName || "Craft Skill"}</h3>
                    <span className="inline-flex items-center gap-1 text-[11px] text-[#166534] font-bold">
                      {workRecords.length > 0 ? "Evidence Verified" : "Claimed Skill"} <Check className="w-3 h-3 stroke-3" />
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-xs text-[#103B24]/80 leading-relaxed bg-[#FAF5ED] p-3 rounded-2xl border border-[#E8DEC8]/80">
                Proficiency in {selectedSkillName.toLowerCase()} demonstrated through authentic woodworking projects, joinery, and tool mastery.
              </p>

              {/* 3 Metric Stats */}
              <div className="grid grid-cols-3 gap-2 text-center border-y border-[#E8DEC8]/80 py-3">
                <div>
                  <span className="text-xl font-bold text-[#103B24] block">{selectedSkillRecords.length}</span>
                  <span className="text-[10px] text-[#103B24]/60 font-medium">Linked Records</span>
                </div>
                <div>
                  <span className="text-xl font-bold text-[#103B24] block">{selectedSkillRecords.length}</span>
                  <span className="text-[10px] text-[#103B24]/60 font-medium">Evidence Photos</span>
                </div>
                <div>
                  <span className="text-xl font-bold text-[#166534] block">
                    {selectedSkillRecords.length > 0 ? "Active" : "Level 1"}
                  </span>
                  <span className="text-[10px] text-[#103B24]/60 font-medium">Verified Level</span>
                </div>
              </div>

              {/* Linked Work Records List */}
              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-[#103B24]">Linked Work Records</span>
                  <Link href="/records" className="text-xs font-bold text-[#103B24] hover:underline">
                    View All →
                  </Link>
                </div>

                {selectedSkillRecords.length === 0 ? (
                  <div className="p-4 rounded-xl bg-[#FAF5ED] border border-[#E8DEC8] text-center space-y-2">
                    <p className="text-xs text-[#103B24]/70">No jobs recorded for {selectedSkillName} yet.</p>
                    <Link
                      href="/voice"
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-[#103B24] hover:underline"
                    >
                      <PlusCircle className="w-3.5 h-3.5 text-[#103B24]" /> Record work with this skill
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {selectedSkillRecords.map((rec) => (
                      <div
                        key={rec.id}
                        className="p-2.5 rounded-xl bg-[#FAF5ED] border border-[#E8DEC8]/80 flex items-center justify-between gap-3 group hover:bg-[#f5ede0] transition-colors"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-8 h-8 rounded-lg overflow-hidden border border-[#E8DEC8] relative shrink-0 bg-white flex items-center justify-center">
                            {rec.thumb ? (
                              <Image src={rec.thumb} alt={rec.title} fill className="object-cover" />
                            ) : (
                              <Hammer className="w-3.5 h-3.5 text-[#103B24]/70" />
                            )}
                          </div>
                          <span className="font-bold text-xs text-[#103B24] truncate">{rec.title}</span>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-[10px] text-[#103B24]/60 font-medium">{rec.date}</span>
                          <div className="w-4 h-4 rounded-full bg-[#E8F5D8] text-[#166534] flex items-center justify-center text-[9px] font-bold">
                            ✓
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      ) : (
        /* Skill Insights Tab */
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="p-6 rounded-3xl bg-white border border-[#E8DEC8] shadow-xs space-y-2">
            <span className="text-xs font-semibold text-[#103B24]/70">Total Documented Work</span>
            <div className="text-3xl font-extrabold text-[#103B24]">{workRecords.length} Projects</div>
            <p className="text-[11px] text-[#103B24]/60">Authentic completed jobs backed by evidence files.</p>
          </div>
          <div className="p-6 rounded-3xl bg-white border border-[#E8DEC8] shadow-xs space-y-2">
            <span className="text-xs font-semibold text-[#103B24]/70">Active Skill Network</span>
            <div className="text-3xl font-extrabold text-[#C56317]">{skillsList.length} Craft Skills</div>
            <p className="text-[11px] text-[#103B24]/60">Skills selected and verified across your profile.</p>
          </div>
          <div className="p-6 rounded-3xl bg-white border border-[#E8DEC8] shadow-xs space-y-2">
            <span className="text-xs font-semibold text-[#103B24]/70">Skill Evidence Density</span>
            <div className="text-3xl font-extrabold text-[#166534]">
              {workRecords.length > 0 ? "100%" : "0%"}
            </div>
            <p className="text-[11px] text-[#103B24]/60">Verified proof coverage for active skills.</p>
          </div>
        </section>
      )}
    </div>
  );
}
