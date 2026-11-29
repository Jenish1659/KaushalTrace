"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Hammer, 
  Settings, 
  PlusCircle, 
  Layers, 
  ShieldCheck, 
  BarChart3, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight, 
  Calendar, 
  Clock, 
  Check, 
  ChevronRight, 
  X, 
  Save, 
  Sparkles, 
  Box, 
  Scissors, 
  Wrench, 
  Paintbrush, 
  Armchair 
} from "lucide-react";
import { toast } from "sonner";
import { Skill } from "@/types/database";

export default function MySkillsPage() {
  const [skills, setSkills] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Instant local session hydration (0ms latency)
    if (typeof window !== "undefined") {
      const stored = sessionStorage.getItem("kt_user_session") || localStorage.getItem("kt_user_session");
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed.skills) && parsed.skills.length > 0) {
            const colors = ["#103B24", "#7FA628", "#C56317", "#B84A29", "#CCA046", "#9C4221"];
            const icons = ["chair", "table", "saw", "drill", "brush", "cube"];
            const mapped = parsed.skills.map((skillName: string, i: number) => ({
              id: `sk-${i + 1}`,
              slug: skillName.toLowerCase().replace(/\s+/g, "-"),
              skill_name: skillName,
              strength: parsed.isVerified ? 85 : 70,
              records_count: 0,
              is_verified: !!parsed.isVerified,
              last_updated: "Today",
              color: colors[i % colors.length],
              icon: icons[i % icons.length],
              evidence: [],
            }));
            setSkills(mapped);
            setLoading(false);
          }
        } catch {}
      }
    }

    // 2. Fetch live data
    async function loadSkills() {
      try {
        const res = await fetch("/api/profile");
        if (res.ok) {
          const json = await res.json();
          if (json.success && json.data) {
            const profile = json.data;
            const claimed: string[] = profile.service_skills || [];
            const colors = ["#103B24", "#7FA628", "#C56317", "#B84A29", "#CCA046", "#9C4221"];
            const icons = ["chair", "table", "saw", "drill", "brush", "cube"];
            const mapped = claimed.map((skillName: string, i: number) => ({
              id: `sk-${i + 1}`,
              slug: skillName.toLowerCase().replace(/\s+/g, "-"),
              skill_name: skillName,
              strength: profile.is_verified ? 85 : 70,
              records_count: 0,
              is_verified: !!profile.is_verified,
              last_updated: "Today",
              color: colors[i % colors.length],
              icon: icons[i % icons.length],
              evidence: [],
            }));
            setSkills(mapped);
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

  const [showAddModal, setShowAddModal] = useState(false);
  const [newSkillName, setNewSkillName] = useState("");
  const [newSkillCategory, setNewSkillCategory] = useState("Carpentry");

  const totalSkills = skills.length;
  const verifiedSkills = skills.filter((s) => s.is_verified).length;
  const overallStrength = skills.length > 0 ? Math.round(skills.reduce((acc, s) => acc + (s.strength || 0), 0) / skills.length) : 0;

  const handleAddSkill = async () => {
    const trimmed = newSkillName.trim();
    if (!trimmed) {
      toast.error("Please enter a skill name.");
      return;
    }

    if (skills.some((s) => s.skill_name.toLowerCase() === trimmed.toLowerCase())) {
      toast.info(`"${trimmed}" is already in your skills.`);
      return;
    }

    const currentNames = skills.map((s) => s.skill_name);
    const updatedSkills = [...currentNames, trimmed];

    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_skills: updatedSkills,
          services_offered: updatedSkills,
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        toast.error(json.error || "Failed to add skill.");
        return;
      }

      const newSkill = {
        id: `sk-${Date.now()}`,
        slug: trimmed.toLowerCase().replace(/\s+/g, "-"),
        skill_name: trimmed,
        strength: 70,
        records_count: 0,
        is_verified: false,
        last_updated: "Just now",
        color: "#103B24",
        icon: "hammer",
        evidence: [],
      };
      setSkills([...skills, newSkill]);
      setShowAddModal(false);
      setNewSkillName("");
      toast.success(`Skill "${trimmed}" added and saved successfully!`);
    } catch {
      toast.error("Failed to save new skill.");
    }
  };

  const handleAddRecommended = async (name: string) => {
    if (skills.some((s) => s.skill_name.toLowerCase() === name.toLowerCase())) {
      toast.info(`"${name}" is already in your skills.`);
      return;
    }

    const currentNames = skills.map((s) => s.skill_name);
    const updatedSkills = [...currentNames, name];

    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_skills: updatedSkills,
          services_offered: updatedSkills,
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        toast.error(json.error || "Failed to add recommended skill.");
        return;
      }

      const added = {
        id: `sk-${Date.now()}`,
        slug: name.toLowerCase().replace(/\s+/g, "-"),
        skill_name: name,
        strength: 75,
        records_count: 0,
        is_verified: false,
        last_updated: "Just now",
        color: "#7FA628",
        icon: "hammer",
        evidence: [],
      };
      setSkills([...skills, added]);
      toast.success(`Added "${name}" to your craft skills!`);
    } catch {
      toast.error("Failed to add recommended skill.");
    }
  };

  return (
    <div className="space-y-6 max-w-[1520px] mx-auto pb-12">
      {/* 1. Header Banner matching carpernter UI 6.png */}
      <section className="relative overflow-hidden rounded-3xl bg-linear-to-r from-[#FAF5ED] via-[#F8F1E7] to-[#E9DCB8] border border-[#E8DEC8] shadow-xs min-h-[145px] p-6 sm:p-7 flex flex-col justify-center">
        <div className="relative z-10 max-w-[500px] space-y-2">
          <h1 className="text-2xl sm:text-3xl font-serif text-[#103B24] tracking-tight">
            My <span className="text-[#C56317] font-semibold">Skills</span>
          </h1>
          <p className="text-xs sm:text-sm text-[#103B24]/80 font-normal leading-relaxed">
            Your verified skills, strength, and skill portfolio in one place.
          </p>
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => toast.info("Opening skill management settings")}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#103B24] hover:bg-[#0c2e1c] text-white font-bold text-xs transition-all shadow-sm cursor-pointer active:scale-98"
            >
              <Settings className="w-3.5 h-3.5 text-[#CDE447]" />
              <span>Manage Skills</span>
            </button>
            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-[#FAF5ED] text-[#103B24] border border-[#103B24]/30 font-semibold text-xs transition-all cursor-pointer shadow-2xs active:scale-98"
            >
              <PlusCircle className="w-3.5 h-3.5 text-[#103B24]" />
              <span>Add Skill Manually</span>
            </button>
          </div>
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

      {/* 2. Top Stats & Donut Gauge Row matching carpernter UI 6.png */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left 3 Stats Cards (7 cols) */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
          {/* Total Skills */}
          <div className="p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex flex-col justify-between space-y-2">
            <div className="w-12 h-12 rounded-xl bg-[#FDEBD9] text-[#C56317] flex items-center justify-center shrink-0">
              <Layers className="w-6 h-6 stroke-[1.75]" />
            </div>
            <div>
              <div className="text-3xl font-bold text-[#103B24] tracking-tight">{totalSkills}</div>
              <div className="text-xs text-[#103B24]/70 font-medium">Total Skills</div>
              <div className="text-[11px] text-[#166534] font-semibold pt-0.5">{totalSkills > 0 ? `↑ ${totalSkills} added` : "0 skills added"}</div>
            </div>
          </div>

          {/* Verified Skills */}
          <div className="p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex flex-col justify-between space-y-2">
            <div className="w-12 h-12 rounded-xl bg-[#EBF3D3] text-[#103B24] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 stroke-[1.75]" />
            </div>
            <div>
              <div className="text-3xl font-bold text-[#103B24] tracking-tight">{verifiedSkills}</div>
              <div className="text-xs text-[#103B24]/70 font-medium">Verified Skills</div>
              <div className="text-[11px] text-[#166534] font-semibold pt-0.5">{verifiedSkills > 0 ? `↑ ${verifiedSkills} accredited` : "0 accredited"}</div>
            </div>
          </div>

          {/* Overall Skill Strength */}
          <div className="p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex flex-col justify-between space-y-2">
            <div className="w-12 h-12 rounded-xl bg-[#EBF3D3] text-[#103B24] flex items-center justify-center shrink-0">
              <BarChart3 className="w-6 h-6 stroke-[1.75]" />
            </div>
            <div>
              <div className="text-3xl font-bold text-[#103B24] tracking-tight">{overallStrength}%</div>
              <div className="text-xs text-[#103B24]/70 font-medium">Overall Skill Strength</div>
              <div className="text-[11px] text-[#166534] font-semibold pt-0.5">{overallStrength > 0 ? "Based on claimed skills" : "Start logging work"}</div>
            </div>
          </div>
        </div>

        {/* Right Skill Strength Overview with Donut Gauge (5 cols) */}
        <div className="lg:col-span-5 p-5 sm:p-6 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex flex-col justify-between space-y-3">
          <div className="flex items-center gap-2">
            <Settings className="w-4 h-4 text-[#C56317]" />
            <h3 className="text-sm font-bold text-[#103B24]">Skill Strength Overview</h3>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* SVG Donut */}
            <div className="relative w-32 h-32 shrink-0 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="38" fill="transparent" stroke="#FAF5ED" strokeWidth="12" />
                {overallStrength > 0 ? (
                  <circle cx="50" cy="50" r="38" fill="transparent" stroke="#103B24" strokeWidth="12" strokeDasharray={`${(overallStrength / 100) * 238.7} 238.7`} strokeLinecap="round" />
                ) : (
                  <circle cx="50" cy="50" r="38" fill="transparent" stroke="#E8DEC8" strokeWidth="12" />
                )}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-xl font-bold text-[#103B24]">{overallStrength}%</span>
                <span className="text-[9px] text-[#103B24]/70 font-medium leading-tight">Overall Strength</span>
              </div>
            </div>

            {/* Breakdown Legend */}
            <div className="space-y-1.5 grow min-w-0 text-xs">
              {skills.length > 0 ? (
                skills.slice(0, 6).map((item) => (
                  <div key={item.id} className="flex items-center justify-between text-[#103B24]">
                    <div className="flex items-center gap-2 truncate">
                      <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                      <span className="truncate font-medium">{item.skill_name}</span>
                    </div>
                    <span className="font-bold shrink-0">{item.strength}%</span>
                  </div>
                ))
              ) : (
                <div className="text-xs text-[#103B24]/60 py-4 text-center">No skills logged yet</div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Your Skill Portfolio (Grid of 6 Cards) matching carpernter UI 6.png */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-serif text-[#103B24] tracking-tight">Your Skill Portfolio</h2>
          <p className="text-xs text-[#103B24]/70">
            Detailed view of your woodworking skills, verification status, work linkages, and latest evidence.
          </p>
        </div>

        {skills.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {skills.map((sk) => (
              <div
                key={sk.id}
                className="p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex flex-col justify-between space-y-4 hover:shadow-sm transition-shadow"
              >
                {/* Header: Icon, Name, and Status Badge */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-[#EBF3D3] text-[#103B24] flex items-center justify-center shrink-0">
                      {sk.icon === "chair" && <Armchair className="w-5 h-5 stroke-[1.75]" />}
                      {sk.icon === "table" && <Hammer className="w-5 h-5 stroke-[1.75]" />}
                      {sk.icon === "saw" && <Scissors className="w-5 h-5 stroke-[1.75]" />}
                      {sk.icon === "drill" && <Wrench className="w-5 h-5 stroke-[1.75]" />}
                      {sk.icon === "brush" && <Paintbrush className="w-5 h-5 stroke-[1.75]" />}
                      {sk.icon === "cube" && <Box className="w-5 h-5 stroke-[1.75]" />}
                      {!["chair", "table", "saw", "drill", "brush", "cube"].includes(sk.icon) && (
                        <Hammer className="w-5 h-5 stroke-[1.75]" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-bold text-sm text-[#103B24]">{sk.skill_name}</h3>
                      <span className="text-[11px] text-[#103B24]/60">Skill Strength</span>
                    </div>
                  </div>

                  {sk.is_verified ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#E8F5D8] text-[#166534] font-bold text-[11px] shrink-0">
                      <Check className="w-3 h-3 stroke-3" /> Verified
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FAF5ED] text-[#C56317] border border-[#C56317]/40 font-bold text-[11px] shrink-0">
                      <AlertCircle className="w-3 h-3" /> Not Verified
                    </span>
                  )}
                </div>

                {/* Progress Bar & Percentage */}
                <div className="space-y-1">
                  <div className="flex justify-end text-xs font-bold text-[#103B24]">{sk.strength}%</div>
                  <div className="w-full h-2 rounded-full bg-[#FAF5ED] overflow-hidden border border-[#E8DEC8]">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${sk.strength}%`,
                        backgroundColor: sk.is_verified ? "#7FA628" : "#C56317",
                      }}
                    />
                  </div>
                </div>

                {/* Records count & Recent Evidence Thumbnails */}
                <div className="flex items-center justify-between border-t border-[#E8DEC8]/80 pt-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-[#FAF5ED] text-[#C56317] flex items-center justify-center shrink-0">
                      <Layers className="w-4 h-4 stroke-[1.75]" />
                    </div>
                    <div>
                      <span className="font-bold text-xs text-[#103B24] block">{sk.records_count}</span>
                      <span className="text-[10px] text-[#103B24]/60">Work Records</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-[#103B24]/60 font-medium">Recent Evidence</span>
                    <div className="flex items-center -space-x-1.5">
                      {sk.evidence.length > 0 ? (
                        sk.evidence.map((img: string, i: number) => (
                          <div
                            key={i}
                            className="w-8 h-8 rounded-lg overflow-hidden border border-white shadow-2xs relative bg-[#FAF5ED]"
                          >
                            <Image src={img} alt="Evidence" fill className="object-cover" />
                          </div>
                        ))
                      ) : (
                        <span className="text-[10px] text-[#103B24]/40 italic">None yet</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Footer: Last Updated & View Linked Work Button */}
                <div className="flex items-center justify-between pt-1">
                  <div className="flex items-center gap-1 text-[11px] text-[#103B24]/60">
                    <Calendar className="w-3 h-3" />
                    <span>Last Updated {sk.last_updated}</span>
                  </div>
                  <Link
                    href={`/records?search=${encodeURIComponent(sk.skill_name)}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#103B24] hover:text-[#C56317] transition-colors"
                  >
                    <span>View Linked Work</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 rounded-2xl bg-white border border-[#E8DEC8] text-center space-y-3">
            <Hammer className="w-8 h-8 text-[#103B24] mx-auto opacity-60" />
            <h3 className="text-base font-bold text-[#103B24]">No skills in portfolio yet</h3>
            <p className="text-xs text-[#103B24]/70 max-w-sm mx-auto">
              Add the carpentry and woodworking skills you perform to showcase your capabilities to clients.
            </p>
            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#103B24] text-[#CDE447] text-xs font-bold hover:bg-[#0c2e1c] cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Add Custom Skill</span>
            </button>
          </div>
        )}
      </section>

      {/* 4. Bottom Row: Recommended Skills & Recently Verified Skills matching carpernter UI 6.png */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Recommended Skills (7 cols) */}
        <div className="lg:col-span-7 p-5 sm:p-6 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-sm text-[#103B24]">Recommended Skills based on your work</h3>
              <p className="text-[11px] text-[#103B24]/70">Skills you can build next based on your recent work records.</p>
            </div>
            <span
              onClick={() => toast.info("Showing all recommended carpentry skills")}
              className="text-xs font-bold text-[#103B24] hover:underline cursor-pointer"
            >
              View All →
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { name: "Cabinet Making", recs: 5, icon: Box },
              { name: "Wood Joinery", recs: 4, icon: Wrench },
              { name: "Wood Carving", recs: 3, icon: Sparkles },
            ].map((item) => (
              <div
                key={item.name}
                className="p-3.5 rounded-xl bg-[#FAF5ED] border border-[#E8DEC8]/80 flex flex-col justify-between space-y-2.5"
              >
                <div className="flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-white border border-[#E8DEC8] text-[#C56317] flex items-center justify-center shrink-0">
                    <item.icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-[#103B24]">{item.name}</h4>
                    <p className="text-[10px] text-[#103B24]/70 leading-tight">You have relevant work records ({item.recs})</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleAddRecommended(item.name)}
                  className="w-full py-1.5 px-3 rounded-full bg-white hover:bg-[#FAF5ED] border border-[#103B24]/30 text-[#103B24] text-[11px] font-bold flex items-center justify-center gap-1 shadow-2xs active:scale-98 cursor-pointer"
                >
                  <span>Add Skill</span>
                  <ArrowRight className="w-3 h-3 text-[#103B24]" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Recently Verified Skills (5 cols) */}
        <div className="lg:col-span-5 p-5 sm:p-6 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-[#103B24]">Recently Verified Skills</h3>
            <span
              onClick={() => toast.info("Opening verification history")}
              className="text-xs font-bold text-[#103B24] hover:underline cursor-pointer"
            >
              View All →
            </span>
          </div>

          <div className="space-y-2.5">
            {[
              { name: "Finishing", date: "Verified on Jun 20, 2025", icon: Paintbrush },
              { name: "Installation", date: "Verified on Jun 22, 2025", icon: Wrench },
              { name: "Wood Cutting", date: "Verified on Jun 24, 2025", icon: Scissors },
            ].map((item) => (
              <div
                key={item.name}
                className="p-3 rounded-xl bg-[#FAF5ED] border border-[#E8DEC8]/80 flex items-center justify-between gap-3 group hover:bg-[#f5ede0] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white border border-[#E8DEC8] text-[#103B24] flex items-center justify-center shrink-0">
                    <item.icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-[#103B24]">{item.name}</h4>
                    <span className="text-[10px] text-[#103B24]/60 font-medium">{item.date}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#E8F5D8] text-[#166534] font-bold text-[10px]">
                    <Check className="w-2.5 h-2.5 stroke-3" /> Verified
                  </span>
                  <ChevronRight className="w-4 h-4 text-[#103B24]/40 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Add Skill Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-[#E8DEC8] shadow-2xl w-full max-w-md p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#E8DEC8]">
              <div className="flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-[#C56317]" />
                <h3 className="text-lg font-serif text-[#103B24]">Add Skill Manually</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="p-1 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3.5 text-xs text-[#103B24]">
              <div>
                <label className="font-bold block mb-1">Skill Name</label>
                <input
                  type="text"
                  value={newSkillName}
                  onChange={(e) => setNewSkillName(e.target.value)}
                  placeholder="e.g., Cabinet Making, French Polishing"
                  className="w-full p-2.5 rounded-xl border border-[#E8DEC8] focus:border-[#103B24] outline-hidden"
                />
              </div>

              <div>
                <label className="font-bold block mb-1">Trade Category</label>
                <select
                  value={newSkillCategory}
                  onChange={(e) => setNewSkillCategory(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#E8DEC8] focus:border-[#103B24] outline-hidden"
                >
                  <option value="Carpentry">Carpentry & Joinery</option>
                  <option value="Repair">Furniture Repair</option>
                  <option value="Installation">Installation & Fitting</option>
                  <option value="Finishing">Finishing & Polishing</option>
                  <option value="Craftsmanship">Custom Woodcraft</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-[#E8DEC8]">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 rounded-xl border border-[#E8DEC8] text-xs font-semibold text-[#103B24] hover:bg-[#FAF5ED] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleAddSkill}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#103B24] hover:bg-[#0c2e1c] text-white text-xs font-bold shadow-sm cursor-pointer"
              >
                <PlusCircle className="w-3.5 h-3.5" />
                Add to Portfolio
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
