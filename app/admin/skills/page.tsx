"use client";

import React, { useState } from "react";
import { 
  BookOpen, 
  Plus, 
  Download, 
  Edit3, 
  Check, 
  Search, 
  Layers, 
  Network, 
  Tag, 
  X, 
  RotateCcw, 
  Save 
} from "lucide-react";
import { toast } from "sonner";

export default function AdminSkillCataloguePage() {
  const [selectedSkill, setSelectedSkill] = useState({
    name: "Repair wooden chair",
    category: "Furniture Repair",
    desc: "Repair and restore wooden chairs, including fixing loose joints, reinforcing structures, and replacing worn or damaged parts.",
    status: true,
    keywords: ["chair repair", "wooden chair fix", "chair restoration", "repair chair", "fix chair joint"],
  });

  const [newKeyword, setNewKeyword] = useState("");

  const removeKeyword = (kw: string) => {
    setSelectedSkill({
      ...selectedSkill,
      keywords: selectedSkill.keywords.filter((k) => k !== kw),
    });
  };

  const addKeyword = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && newKeyword.trim()) {
      e.preventDefault();
      if (!selectedSkill.keywords.includes(newKeyword.trim())) {
        setSelectedSkill({
          ...selectedSkill,
          keywords: [...selectedSkill.keywords, newKeyword.trim()],
        });
      }
      setNewKeyword("");
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="space-y-1">
        <h1 className="text-3xl font-serif text-[#103B24]">
          Skill Catalogue <span className="text-[#C56317]">Management</span>
        </h1>
        <p className="text-sm text-[#103B24]/70">
          Create, organize, and manage skills, categories, and AI mappings for worker profiles.
        </p>
      </div>

      {/* 4 Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-[#C56317] flex items-center justify-center shrink-0">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-[#103B24]">13</div>
            <div className="text-xs text-[#103B24]/70">Active Skills</div>
            <div className="text-[11px] text-[#103B24]/50">Carpenter taxonomy</div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center shrink-0">
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-[#103B24]">0</div>
            <div className="text-xs text-[#103B24]/70">Pending Changes</div>
            <div className="text-[11px] text-[#103B24]/50">Taxonomy up to date</div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#103B24]/10 text-[#103B24] flex items-center justify-center shrink-0">
            <Check className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-[#103B24]">1</div>
            <div className="text-xs text-[#103B24]/70">Trade Focus</div>
            <div className="text-[11px] text-[#103B24]/50">Carpentry Services</div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-800 flex items-center justify-center shrink-0">
            <Network className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-[#103B24]">13</div>
            <div className="text-xs text-[#103B24]/70">AI Mapping Rules</div>
            <div className="text-[11px] text-[#103B24]/50">Voice extraction rules</div>
          </div>
        </div>
      </div>

      {/* Main Grid: Catalogue Accordion Table (7 cols) + Edit Skill (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Table (7 cols) */}
        <div className="lg:col-span-7 p-6 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-[#E4D5BC]">
            <div>
              <h3 className="font-bold text-sm text-[#103B24]">Carpenter Skills Catalogue</h3>
              <p className="text-[11px] text-[#103B24]/60">Manage all carpentry skills by category, status, and AI mapping.</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => toast.success("Exporting skills catalogue...")}
                className="px-3 py-1.5 rounded-xl border border-[#E4D5BC] bg-white text-xs font-semibold text-[#103B24] flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" /> Export
              </button>
              <button
                type="button"
                onClick={() => toast.info("Add new skill dialog")}
                className="px-3 py-1.5 rounded-xl bg-[#103B24] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 text-[#CDE447]" /> Add New Skill
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF5ED] border-b border-[#E4D5BC] text-[#103B24]/70 font-semibold text-[10px] uppercase">
                <tr>
                  <th className="py-2.5 px-3">Skill Name</th>
                  <th className="py-2.5 px-3">Category</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3">AI Slug</th>
                  <th className="py-2.5 px-3">Usage</th>
                  <th className="py-2.5 px-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4D5BC]/60">
                {[
                  { name: "Repair wooden chair", cat: "Furniture Repair", slug: "repair_wooden_chair", count: "1,842" },
                  { name: "Fix loose joints", cat: "Furniture Repair", slug: "fix_loose_joints", count: "1,276" },
                  { name: "Replace damaged parts", cat: "Furniture Repair", slug: "replace_damaged_parts", count: "689" },
                  { name: "Cut wood to size", cat: "Wood Cutting", slug: "cut_wood_to_size", count: "2,093" },
                  { name: "Use circular saw", cat: "Wood Cutting", slug: "use_circular_saw", count: "1,421" },
                  { name: "Make accurate cuts", cat: "Wood Cutting", slug: "make_accurate_cuts", count: "1,096" },
                ].map((s) => (
                  <tr
                    key={s.name}
                    onClick={() =>
                      setSelectedSkill({
                        name: s.name,
                        category: s.cat,
                        desc: `Standard craft procedure for ${s.name.toLowerCase()} in professional workshop environments.`,
                        status: true,
                        keywords: [s.slug.replace(/_/g, " "), s.name.toLowerCase()],
                      })
                    }
                    className="hover:bg-[#FAF5ED]/60 cursor-pointer transition-colors"
                  >
                    <td className="py-2.5 px-3 font-semibold text-[#103B24]">{s.name}</td>
                    <td className="py-2.5 px-3 text-[#103B24]/75">{s.cat}</td>
                    <td className="py-2.5 px-3">
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-800">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" /> Active
                      </span>
                    </td>
                    <td className="py-2.5 px-3 font-mono text-[11px] text-[#103B24]/60">{s.slug}</td>
                    <td className="py-2.5 px-3 font-bold text-[#103B24]">{s.count}</td>
                    <td className="py-2.5 px-3 text-right">
                      <Edit3 className="w-3.5 h-3.5 text-[#103B24]/50 inline hover:text-[#103B24]" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Inspector: Edit Skill (5 cols) */}
        <div className="lg:col-span-5 p-6 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-[#E4D5BC]">
            <div>
              <h4 className="font-bold text-xs text-[#103B24]">Edit Skill</h4>
              <p className="text-[10px] text-[#103B24]/60">Update skill details, category, and AI mapping.</p>
            </div>
            <Edit3 className="w-4 h-4 text-[#C56317]" />
          </div>

          <div className="space-y-3 text-xs">
            <div className="space-y-1">
              <label className="font-semibold text-[#103B24]">Skill Name *</label>
              <input
                type="text"
                value={selectedSkill.name}
                onChange={(e) => setSelectedSkill({ ...selectedSkill, name: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-[#E4D5BC] bg-white text-[#103B24] focus:outline-none focus:border-[#103B24]"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-[#103B24]">Category *</label>
              <select
                value={selectedSkill.category}
                onChange={(e) => setSelectedSkill({ ...selectedSkill, category: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-[#E4D5BC] bg-white text-[#103B24] focus:outline-none focus:border-[#103B24]"
              >
                <option>Furniture Repair</option>
                <option>Furniture Assembly</option>
                <option>Wood Cutting</option>
                <option>Measuring</option>
                <option>Installation</option>
                <option>Finishing</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-[#103B24]">Description</label>
              <textarea
                rows={3}
                value={selectedSkill.desc}
                onChange={(e) => setSelectedSkill({ ...selectedSkill, desc: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-[#E4D5BC] bg-white text-[#103B24] focus:outline-none focus:border-[#103B24]"
              />
            </div>

            <div className="flex items-center justify-between pt-1">
              <div>
                <span className="font-semibold text-[#103B24] block">Active Status</span>
                <span className="text-[10px] text-[#103B24]/60">Make this skill available for selection in worker profiles.</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSkill({ ...selectedSkill, status: !selectedSkill.status })}
                className={`w-9 h-5 rounded-full transition-colors relative cursor-pointer ${
                  selectedSkill.status ? "bg-[#103B24]" : "bg-gray-300"
                }`}
              >
                <div
                  className={`w-3.5 h-3.5 rounded-full bg-white transition-transform absolute top-0.75 ${
                    selectedSkill.status ? "right-1" : "left-1"
                  }`}
                />
              </button>
            </div>

            {/* AI Mapping Keywords */}
            <div className="space-y-1.5 pt-2 border-t border-[#E4D5BC]">
              <label className="font-semibold text-[#103B24]">AI Mapping Keywords</label>
              <p className="text-[10px] text-[#103B24]/60">
                Keywords and variations used by AI to identify this skill in work records.
              </p>
              <div className="flex flex-wrap items-center gap-1.5 p-2 rounded-xl border border-[#E4D5BC] bg-[#FAF5ED]">
                {selectedSkill.keywords.map((kw) => (
                  <span
                    key={kw}
                    className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white text-[#103B24] text-[11px] font-semibold border border-[#E4D5BC]"
                  >
                    {kw}
                    <button
                      type="button"
                      onClick={() => removeKeyword(kw)}
                      className="text-[#103B24]/40 hover:text-rose-600"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
                <input
                  type="text"
                  value={newKeyword}
                  onChange={(e) => setNewKeyword(e.target.value)}
                  onKeyDown={addKeyword}
                  placeholder="Add keyword and Enter..."
                  className="px-2 py-0.5 text-xs text-[#103B24] bg-transparent focus:outline-none grow"
                />
              </div>
            </div>
          </div>

          <div className="pt-2 flex items-center gap-2">
            <button
              type="button"
              onClick={() => toast.success("Saved changes to skill catalogue")}
              className="grow py-2 px-3 rounded-xl bg-[#103B24] text-white font-bold text-xs hover:bg-[#103B24]/90 transition-colors cursor-pointer"
            >
              Save Changes
            </button>
            <button
              type="button"
              onClick={() => toast.info("Reset to defaults")}
              className="py-2 px-3 rounded-xl bg-white border border-[#E4D5BC] text-[#103B24] font-bold text-xs hover:bg-[#FAF5ED] transition-colors cursor-pointer"
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
