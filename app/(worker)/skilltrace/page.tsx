"use client";

import React, { useState } from "react";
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
  Paintbrush 
} from "lucide-react";
import { toast } from "sonner";

export default function SkillTracePage() {
  const [selectedSkill, setSelectedSkill] = useState({
    name: "Table Assembly",
    badge: "Verified Skill",
    desc: "Ability to assemble wooden furniture (tables, chairs, etc.) with proper fit, strength, and finishing.",
    linkedRecordsCount: 4,
    evidenceCount: 12,
    level: "Level 2",
    icon: Hammer,
  });

  const [activeTab, setActiveTab] = useState<"map" | "insights">("map");

  const workRecordNodes = [
    {
      id: "wr-1",
      title: "Dining Table & Chairs Set",
      date: "Jun 27",
      thumb: "/images/carpenter/thumb_dining_table.png",
      verified: true,
    },
    {
      id: "wr-2",
      title: "Wardrobe Installation",
      date: "Jun 29",
      thumb: "/images/carpenter/thumb_wardrobe.png",
      verified: true,
    },
    {
      id: "wr-3",
      title: "Chair Repair (2 Nos.)",
      date: "Jul 02",
      thumb: "/images/carpenter/thumb_chair_repair.png",
      verified: true,
    },
    {
      id: "wr-4",
      title: "Wooden Wardrobe",
      date: "May 18",
      thumb: "/images/carpenter/thumb_wardrobe.png",
      verified: true,
    },
  ];

  const skillNodes = [
    { name: "Furniture Repair", icon: Armchair, pct: 78 },
    { name: "Table Assembly", icon: Hammer, pct: 100, active: true },
    { name: "Wood Cutting", icon: Scissors, pct: 67 },
    { name: "Installation", icon: Wrench, pct: 56 },
    { name: "Finishing", icon: Paintbrush, pct: 48 },
  ];

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      toast.success("SkillTrace link copied to clipboard!");
    } else {
      toast.info(`Share: ${window.location.href}`);
    }
  };

  return (
    <div className="space-y-6 max-w-[1520px] mx-auto pb-12">
      {/* 1. Header Banner matching carpernter UI 7.png */}
      <section className="relative overflow-hidden rounded-3xl bg-linear-to-r from-[#FAF5ED] via-[#F8F1E7] to-[#E9DCB8] border border-[#E8DEC8] shadow-xs min-h-[145px] p-6 sm:p-7 flex flex-col justify-center">
        <div className="relative z-10 max-w-[500px] space-y-2">
          <h1 className="text-2xl sm:text-3xl font-serif text-[#103B24] tracking-tight">
            Skill<span className="text-[#103B24]">Trace</span>
          </h1>
          <p className="text-xs sm:text-sm text-[#103B24]/80 font-normal leading-relaxed">
            See how your real work builds, proves, and grows your skills.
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

      {/* 2. Main Work–Skill Network & Selected Detail Card matching carpernter UI 7.png */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left Network Graph (8 cols) */}
        <div className="lg:col-span-8 p-5 sm:p-6 rounded-3xl bg-white border border-[#E8DEC8] shadow-xs flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <Network className="w-4 h-4 text-[#103B24]" />
                <h3 className="font-bold text-sm text-[#103B24]">Work–Skill Network</h3>
              </div>
              <p className="text-[11px] text-[#103B24]/70">
                A visual map of how your work records build and verify your skills.
              </p>
            </div>

            {/* Legend */}
            <div className="flex items-center gap-3 text-[11px] text-[#103B24]/80">
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-[#166534]" />
                Work Record
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-[#C56317]" />
                Skill
              </span>
              <span className="flex items-center gap-1">
                <span className="w-4 h-0.5 bg-[#C56317]/60" />
                Connection
              </span>
            </div>
          </div>

          {/* Interactive Network Diagram */}
          <div className="relative py-4 px-2 sm:px-6 bg-[#FAF5ED]/50 rounded-2xl border border-[#E8DEC8]/60 flex items-center justify-between gap-4 overflow-x-auto min-h-[340px]">
            {/* Left Work Records Nodes Column */}
            <div className="space-y-3 shrink-0 z-10">
              {workRecordNodes.map((node) => (
                <div
                  key={node.id}
                  className="p-2 sm:p-2.5 rounded-xl bg-white border border-[#E8DEC8] shadow-2xs flex items-center gap-2.5 w-48 sm:w-56 hover:border-[#103B24] transition-all cursor-pointer group"
                  onClick={() => toast.info(`Viewing linkages for: ${node.title}`)}
                >
                  <div className="w-9 h-9 rounded-lg overflow-hidden border border-[#E8DEC8] relative shrink-0 bg-[#FAF5ED]">
                    <Image src={node.thumb} alt={node.title} fill className="object-cover" />
                  </div>
                  <div className="grow min-w-0">
                    <h4 className="font-bold text-[11px] text-[#103B24] truncate group-hover:text-[#C56317] transition-colors">
                      {node.title}
                    </h4>
                  </div>
                  <div className="w-4 h-4 rounded-full bg-[#E8F5D8] text-[#166534] flex items-center justify-center text-[9px] font-bold shrink-0">
                    ✓
                  </div>
                </div>
              ))}
            </div>

            {/* SVG Dynamic Connectors (Left to Center Hub, and Center Hub to Right Skills) */}
            <div className="grow relative h-80 hidden md:block">
              <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 200 300">
                {/* Left lines */}
                <path d="M 0 35 C 70 35, 70 150, 100 150" fill="transparent" stroke="#7FA628" strokeWidth="2" strokeDasharray="3 3" />
                <path d="M 0 105 C 70 105, 70 150, 100 150" fill="transparent" stroke="#7FA628" strokeWidth="2.5" />
                <path d="M 0 175 C 70 175, 70 150, 100 150" fill="transparent" stroke="#7FA628" strokeWidth="2.5" />
                <path d="M 0 245 C 70 245, 70 150, 100 150" fill="transparent" stroke="#7FA628" strokeWidth="2" strokeDasharray="3 3" />

                {/* Right lines */}
                <path d="M 100 150 C 130 150, 130 35, 200 35" fill="transparent" stroke="#C56317" strokeWidth="2" />
                <path d="M 100 150 C 130 150, 130 105, 200 105" fill="transparent" stroke="#C56317" strokeWidth="3" />
                <path d="M 100 150 C 130 150, 130 175, 200 175" fill="transparent" stroke="#C56317" strokeWidth="2" />
                <path d="M 100 150 C 130 150, 130 245, 200 245" fill="transparent" stroke="#C56317" strokeWidth="2" />
              </svg>

              {/* Center Hub: Table Assembly */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                <div className="w-24 h-24 rounded-full bg-linear-to-br from-[#FAF5ED] to-[#FDEBD9] border-4 border-[#C56317] shadow-lg flex flex-col items-center justify-center p-2 text-center transform hover:scale-105 transition-transform cursor-pointer">
                  <Hammer className="w-6 h-6 text-[#C56317] mb-1" />
                  <span className="text-[10px] font-bold text-[#103B24] leading-tight">
                    Table Assembly
                  </span>
                </div>
              </div>
            </div>

            {/* Right Skills Nodes Column */}
            <div className="space-y-3 shrink-0 z-10">
              {skillNodes.map((s) => (
                <div
                  key={s.name}
                  onClick={() => setSelectedSkill({
                    ...selectedSkill,
                    name: s.name,
                    icon: s.icon,
                  })}
                  className={`p-2.5 rounded-xl border shadow-2xs flex items-center gap-2.5 w-44 sm:w-48 transition-all cursor-pointer ${
                    s.name === selectedSkill.name
                      ? "bg-[#FAF5ED] border-[#C56317] shadow-sm ring-2 ring-[#C56317]/20"
                      : "bg-white border-[#E8DEC8] hover:border-[#103B24]"
                  }`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                    s.name === selectedSkill.name ? "bg-[#C56317] text-white" : "bg-[#FAF5ED] text-[#C56317]"
                  }`}>
                    <s.icon className="w-4 h-4" />
                  </div>
                  <span className="font-bold text-xs text-[#103B24] truncate">{s.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Detail Card for Selected Skill (4 cols) matching carpernter UI 7.png */}
        <div className="lg:col-span-4 p-5 sm:p-6 rounded-3xl bg-white border border-[#E8DEC8] shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#FDEBD9] text-[#C56317] flex items-center justify-center shrink-0">
                  <selectedSkill.icon className="w-5 h-5 stroke-[1.75]" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-[#103B24]">{selectedSkill.name}</h3>
                  <span className="inline-flex items-center gap-1 text-[11px] text-[#166534] font-bold">
                    {selectedSkill.badge} <Check className="w-3 h-3 stroke-3" />
                  </span>
                </div>
              </div>
            </div>

            <p className="text-xs text-[#103B24]/80 leading-relaxed bg-[#FAF5ED] p-3 rounded-2xl border border-[#E8DEC8]/80">
              {selectedSkill.desc}
            </p>

            {/* 3 Metric Stats */}
            <div className="grid grid-cols-3 gap-2 text-center border-y border-[#E8DEC8]/80 py-3">
              <div>
                <span className="text-xl font-bold text-[#103B24] block">{selectedSkill.linkedRecordsCount}</span>
                <span className="text-[10px] text-[#103B24]/60 font-medium">Linked Work Records</span>
              </div>
              <div>
                <span className="text-xl font-bold text-[#103B24] block">{selectedSkill.evidenceCount}</span>
                <span className="text-[10px] text-[#103B24]/60 font-medium">Evidence Items</span>
              </div>
              <div>
                <span className="text-xl font-bold text-[#166534] block">Level 2</span>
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

              <div className="space-y-2">
                {workRecordNodes.map((rec) => (
                  <div
                    key={rec.id}
                    className="p-2.5 rounded-xl bg-[#FAF5ED] border border-[#E8DEC8]/80 flex items-center justify-between gap-3 group hover:bg-[#f5ede0] transition-colors"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-lg overflow-hidden border border-[#E8DEC8] relative shrink-0 bg-white">
                        <Image src={rec.thumb} alt={rec.title} fill className="object-cover" />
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
            </div>
          </div>
        </div>
      </section>

      {/* 3. Bottom Row: Top Connected Skills, Most Valuable Records, Skill Growth Timeline matching carpernter UI 7.png */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Top Connected Skills (4 cols) */}
        <div className="lg:col-span-4 p-5 sm:p-6 rounded-3xl bg-white border border-[#E8DEC8] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-[#103B24]">Top Connected Skills</h3>
            <span
              onClick={() => toast.info("Viewing all connected trade skills")}
              className="text-xs font-bold text-[#103B24] hover:underline cursor-pointer"
            >
              View All →
            </span>
          </div>

          <div className="space-y-3">
            {[
              { name: "Table Assembly", pct: 100, icon: Hammer },
              { name: "Furniture Repair", pct: 78, icon: Armchair },
              { name: "Wood Cutting", pct: 67, icon: Scissors },
              { name: "Installation", pct: 56, icon: Wrench },
              { name: "Finishing", pct: 48, icon: Paintbrush },
            ].map((s) => (
              <div key={s.name} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-[#103B24] font-medium">
                    <s.icon className="w-3.5 h-3.5 text-[#C56317]" />
                    <span>{s.name}</span>
                  </div>
                  <span className="font-bold text-[#103B24]">{s.pct}%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-[#FAF5ED] overflow-hidden border border-[#E8DEC8]">
                  <div className="h-full bg-[#7FA628] rounded-full" style={{ width: `${s.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Most Valuable Work Records (4 cols) */}
        <div className="lg:col-span-4 p-5 sm:p-6 rounded-3xl bg-white border border-[#E8DEC8] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-[#103B24]">Most Valuable Work Records</h3>
            <Link href="/records" className="text-xs font-bold text-[#103B24] hover:underline">
              View All →
            </Link>
          </div>

          <div className="space-y-3">
            {[
              {
                title: "Dining Table & Chairs Set",
                desc: "Connects to 3 skills",
                tag: "High",
                thumb: "/images/carpenter/thumb_dining_table.png",
              },
              {
                title: "Wardrobe Installation",
                desc: "Connects to 3 skills",
                tag: "High",
                thumb: "/images/carpenter/thumb_wardrobe.png",
              },
              {
                title: "Wooden Wardrobe",
                desc: "Connects to 2 skills",
                tag: "Medium",
                thumb: "/images/carpenter/thumb_wardrobe.png",
              },
            ].map((r) => (
              <div
                key={r.title}
                className="p-3 rounded-xl bg-[#FAF5ED] border border-[#E8DEC8]/80 flex items-center justify-between gap-3 group hover:bg-[#f5ede0] transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-lg overflow-hidden border border-[#E8DEC8] relative shrink-0 bg-white">
                    <Image src={r.thumb} alt={r.title} fill className="object-cover" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-xs text-[#103B24] truncate">{r.title}</h4>
                    <span className="text-[10px] text-[#103B24]/60 font-medium">{r.desc}</span>
                  </div>
                </div>

                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                    r.tag === "High"
                      ? "bg-[#FDEBD9] text-[#C56317]"
                      : "bg-[#EBF3D3] text-[#103B24]"
                  }`}
                >
                  <Star className="w-2.5 h-2.5 fill-current" /> {r.tag}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Skill Growth Timeline (4 cols) */}
        <div className="lg:col-span-4 p-5 sm:p-6 rounded-3xl bg-white border border-[#E8DEC8] shadow-xs flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-[#103B24]">Skill Growth Timeline</h3>
            <span className="text-[11px] font-bold text-[#103B24]/70 bg-[#FAF5ED] px-2.5 py-1 rounded-full border border-[#E8DEC8]">
              Last 6 Months ∨
            </span>
          </div>

          {/* SVG Growth Chart */}
          <div className="relative h-36 w-full pt-4">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 280 100">
              <defs>
                <linearGradient id="growthGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7FA628" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#7FA628" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Area */}
              <path
                d="M 20 80 L 70 70 L 120 60 L 170 50 L 220 35 L 260 22 L 260 95 L 20 95 Z"
                fill="url(#growthGrad)"
              />
              {/* Line */}
              <path
                d="M 20 80 L 70 70 L 120 60 L 170 50 L 220 35 L 260 22"
                fill="none"
                stroke="#7FA628"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* Points */}
              <circle cx="20" cy="80" r="3" fill="#103B24" />
              <text x="20" y="73" fontSize="8" fill="#103B24" textAnchor="middle" fontWeight="bold">32%</text>

              <circle cx="70" cy="70" r="3" fill="#103B24" />
              <text x="70" y="63" fontSize="8" fill="#103B24" textAnchor="middle" fontWeight="bold">40%</text>

              <circle cx="120" cy="60" r="3" fill="#103B24" />
              <text x="120" y="53" fontSize="8" fill="#103B24" textAnchor="middle" fontWeight="bold">48%</text>

              <circle cx="170" cy="50" r="3" fill="#103B24" />
              <text x="170" y="43" fontSize="8" fill="#103B24" textAnchor="middle" fontWeight="bold">55%</text>

              <circle cx="220" cy="35" r="3" fill="#103B24" />
              <text x="220" y="28" fontSize="8" fill="#103B24" textAnchor="middle" fontWeight="bold">67%</text>

              <circle cx="260" cy="22" r="4" fill="#C56317" />
            </svg>

            {/* 78% Callout Badge on Jun */}
            <div className="absolute right-0 top-1 bg-[#C56317] text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow-sm">
              78%
            </div>
          </div>

          {/* Month labels */}
          <div className="flex justify-between text-[10px] text-[#103B24]/60 font-medium px-2">
            <span>Jan</span>
            <span>Feb</span>
            <span>Mar</span>
            <span>Apr</span>
            <span>May</span>
            <span>Jun</span>
          </div>

          {/* Share SkillTrace Button */}
          <button
            type="button"
            onClick={handleShare}
            className="w-full py-2.5 px-4 rounded-full bg-[#103B24] hover:bg-[#0c2e1c] text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-sm active:scale-98 cursor-pointer mt-1"
          >
            <Share2 className="w-3.5 h-3.5 text-[#CDE447]" />
            <span>Share SkillTrace →</span>
          </button>
        </div>
      </section>
    </div>
  );
}
