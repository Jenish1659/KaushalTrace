"use client";

import React, { useState } from "react";
import { 
  BookOpen, 
  Layers, 
  ShieldCheck, 
  Share2, 
  Search, 
  Download, 
  Plus, 
  ChevronDown, 
  ChevronRight, 
  Edit3, 
  Save, 
  RotateCcw, 
  X, 
  Check, 
  Wrench,
  TrendingUp,
  TrendingDown,
  Info
} from "lucide-react";
import { toast } from "sonner";
import { AdminBanner } from "@/components/admin/admin-banner";
import { AdminService, AdminSkill } from "@/lib/services/admin.service";

export default function AdminSkillCataloguePage() {
  const [skills, setSkills] = useState<AdminSkill[]>(AdminService.skills);
  const [selectedSkillId, setSelectedSkillId] = useState<string>("sk-1");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Accordion open/close state
  const [openCategories, setOpenCategories] = useState<Record<string, boolean>>({
    "Furniture Repair": true,
    "Furniture Assembly": false,
    "Wood Cutting": true,
    "Measuring": false,
    "Installation": false,
    "Finishing": false,
  });

  // Edit form state
  const currentSkill = skills.find((s) => s.id === selectedSkillId) || skills[0];
  const [editForm, setEditForm] = useState<AdminSkill>({ ...currentSkill });
  const [newKeywordInput, setNewKeywordInput] = useState("");

  // When selectedSkillId changes, sync editForm
  const handleSelectSkill = (skill: AdminSkill) => {
    setSelectedSkillId(skill.id);
    setEditForm({ ...skill });
  };

  const toggleCategory = (cat: string) => {
    setOpenCategories((prev) => ({ ...prev, [cat]: !prev[cat] }));
  };

  const handleRemoveKeyword = (kw: string) => {
    setEditForm((prev) => ({
      ...prev,
      keywords: prev.keywords.filter((k) => k !== kw),
    }));
  };

  const handleAddKeyword = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && newKeywordInput.trim()) {
      e.preventDefault();
      const kw = newKeywordInput.trim();
      if (!editForm.keywords.includes(kw)) {
        setEditForm((prev) => ({
          ...prev,
          keywords: [...prev.keywords, kw],
        }));
      }
      setNewKeywordInput("");
    }
  };

  const handleSaveChanges = () => {
    AdminService.updateSkill(editForm.id, editForm);
    setSkills([...AdminService.skills]);
    toast.success(`Skill "${editForm.name}" updated successfully!`);
  };

  const handleReset = () => {
    const original = skills.find((s) => s.id === selectedSkillId) || skills[0];
    setEditForm({ ...original });
    toast.info("Form reset to original values.");
  };

  // Group skills by category
  const categories = [
    { name: "Furniture Repair", count: 3 },
    { name: "Furniture Assembly", count: 4 },
    { name: "Wood Cutting", count: 3 },
    { name: "Measuring", count: 3 },
    { name: "Installation", count: 3 },
    { name: "Finishing", count: 4 },
  ];

  return (
    <div className="space-y-6 min-w-0">
      {/* Top Banner */}
      <AdminBanner
        titleDark="Skill Catalogue"
        titleOrange="Management"
        subtitle="Create, organize, and manage skills, categories, and AI mappings for worker profiles."
      />

      {/* 4 Metric Summary Cards matching Admin ui 6.png */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        {/* Active Skills */}
        <div className="p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-[#4D6354]">Active Skills</span>
            <div className="text-3xl font-extrabold text-[#112419]">1,286</div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="w-11 h-11 rounded-xl bg-[#E8F2EC] text-[#103B24] flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5 text-[#103B24]" />
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#103B24] bg-[#E8F2EC] px-2 py-0.5 rounded-full">
              <TrendingUp className="w-3 h-3 text-[#103B24]" />
              +8.4%
            </span>
          </div>
        </div>

        {/* Pending Changes */}
        <div className="p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-[#4D6354]">Pending Changes</span>
            <div className="text-3xl font-extrabold text-[#112419]">37</div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="w-11 h-11 rounded-xl bg-[#FBEFEA] text-[#D45B28] flex items-center justify-center shrink-0">
              <Layers className="w-5 h-5 text-[#D45B28]" />
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#D45B28] bg-[#FBEFEA] px-2 py-0.5 rounded-full">
              <TrendingUp className="w-3 h-3 text-[#D45B28]" />
              +12.1%
            </span>
          </div>
        </div>

        {/* Occupation Coverage */}
        <div className="p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-[#4D6354]">Occupation Coverage</span>
            <div className="text-3xl font-extrabold text-[#112419]">42</div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="w-11 h-11 rounded-xl bg-[#F4F3E8] text-[#5A681B] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-[#5A681B]" />
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#5A681B] bg-[#F4F3E8] px-2 py-0.5 rounded-full">
              <TrendingDown className="w-3 h-3 text-[#5A681B]" />
              +5.0%
            </span>
          </div>
        </div>

        {/* AI Mapping Rules */}
        <div className="p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-[#4D6354]">AI Mapping Rules</span>
            <div className="text-3xl font-extrabold text-[#112419]">2,943</div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="w-11 h-11 rounded-xl bg-[#F2F7EA] text-[#3D7427] flex items-center justify-center shrink-0">
              <Share2 className="w-5 h-5 text-[#3D7427]" />
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#3D7427] bg-[#F2F7EA] px-2 py-0.5 rounded-full">
              <TrendingUp className="w-3 h-3 text-[#3D7427]" />
              +9.7%
            </span>
          </div>
        </div>
      </div>

      {/* Main 2-Column Content matching Admin ui 6.png */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Column: Carpenter Skills Catalogue (7.5 cols) */}
        <div className="lg:col-span-8 p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#103B24]" />
                <h3 className="font-bold text-sm text-[#112419]">Carpenter Skills Catalogue</h3>
              </div>
              <p className="text-[11px] text-[#4D6354]">Manage all carpenter skills by category, status, and AI mapping.</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                className="py-1.5 px-3 rounded-xl border border-[#E8DEC8] bg-white text-xs font-semibold text-[#112419] flex items-center gap-1.5 hover:bg-[#FAF7F2] transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export ∨</span>
              </button>

              <button
                type="button"
                onClick={() => toast.info("Opening New Skill creation modal")}
                className="py-1.5 px-3.5 rounded-xl bg-[#103B24] hover:bg-[#154E30] text-white text-xs font-bold flex items-center gap-1.5 transition-colors shadow-2xs cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add New Skill</span>
              </button>
            </div>
          </div>

          {/* Search & Filter Bar matching Admin ui 6.png */}
          <div className="flex items-center gap-2 flex-wrap text-xs">
            <div className="relative grow sm:max-w-xs">
              <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-[#4D6354]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search skills (e.g., sanding, assembly, repair)..."
                className="w-full pl-8 pr-3 py-1.5 rounded-xl border border-[#E8DEC8] bg-[#FAF7F2] text-xs text-[#112419] placeholder:text-[#4D6354]/60 focus:outline-none focus:border-[#103B24]"
              />
            </div>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="py-1.5 px-3 rounded-xl border border-[#E8DEC8] bg-white font-medium text-[#112419] cursor-pointer"
            >
              <option value="All">Category: All ∨</option>
              <option value="Furniture Repair">Furniture Repair</option>
              <option value="Wood Cutting">Wood Cutting</option>
              <option value="Measuring">Measuring</option>
              <option value="Installation">Installation</option>
              <option value="Finishing">Finishing</option>
            </select>

            <select className="py-1.5 px-3 rounded-xl border border-[#E8DEC8] bg-white font-medium text-[#112419] cursor-pointer">
              <option>Status: All ∨</option>
              <option>Active</option>
              <option>Inactive</option>
            </select>

            <select className="py-1.5 px-3 rounded-xl border border-[#E8DEC8] bg-white font-medium text-[#112419] cursor-pointer">
              <option>Sort: Category ∨</option>
              <option>Sort: Name</option>
              <option>Sort: Usage Count</option>
            </select>
          </div>

          {/* Table Header */}
          <div className="grid grid-cols-12 gap-2 text-[11px] font-semibold text-[#4D6354] px-3 py-2 bg-[#FAF7F2] rounded-xl border border-[#E8DEC8]/80">
            <div className="col-span-4">Skill Name</div>
            <div className="col-span-2">Category</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-2">AI Slug</div>
            <div className="col-span-1 text-right">Usage Count</div>
            <div className="col-span-1 text-right">Action</div>
          </div>

          {/* Category Accordions & Skill Rows matching Admin ui 6.png */}
          <div className="space-y-3">
            {categories.map((cat) => {
              const isOpen = openCategories[cat.name];
              const categorySkills = skills.filter((s) => s.category === cat.name);

              return (
                <div key={cat.name} className="border border-[#E8DEC8] rounded-xl overflow-hidden bg-white">
                  {/* Category Header Row */}
                  <div
                    onClick={() => toggleCategory(cat.name)}
                    className="p-3 bg-[#FAF7F2] flex items-center justify-between cursor-pointer hover:bg-[#F2ECE1] transition-colors select-none"
                  >
                    <div className="flex items-center gap-2 font-bold text-xs text-[#112419]">
                      {isOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                      <Wrench className="w-3.5 h-3.5 text-[#103B24]" />
                      <span>{cat.name}</span>
                    </div>
                    <span className="text-[11px] font-semibold text-[#4D6354] bg-white border border-[#E8DEC8] px-2 py-0.5 rounded-md">
                      {cat.count} Skills
                    </span>
                  </div>

                  {/* Skills Rows inside Accordion */}
                  {isOpen && (
                    <div className="divide-y divide-[#E8DEC8]/60">
                      {categorySkills.length > 0 ? (
                        categorySkills.map((sk) => {
                          const isSelected = selectedSkillId === sk.id;
                          return (
                            <div
                              key={sk.id}
                              onClick={() => handleSelectSkill(sk)}
                              className={`grid grid-cols-12 gap-2 items-center px-3 py-2.5 text-xs cursor-pointer transition-colors ${
                                isSelected ? "bg-[#FAF5ED]" : "hover:bg-[#FAF7F2]/60"
                              }`}
                            >
                              <div className="col-span-4 font-semibold text-[#112419] flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#103B24]" />
                                <span>{sk.name}</span>
                              </div>

                              <div className="col-span-2">
                                <span className="text-[11px] text-[#4D6354] bg-[#FAF7F2] border border-[#E8DEC8] px-2 py-0.5 rounded-md">
                                  {sk.category}
                                </span>
                              </div>

                              <div className="col-span-2">
                                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#103B24]">
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#103B24]" />
                                  Active
                                </span>
                              </div>

                              <div className="col-span-2 font-mono text-[11px] text-[#4D6354]">
                                {sk.aiSlug}
                              </div>

                              <div className="col-span-1 text-right font-bold text-[#112419]">
                                {sk.usageCount.toLocaleString()}
                              </div>

                              <div className="col-span-1 text-right">
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleSelectSkill(sk);
                                  }}
                                  className="p-1.5 rounded-lg border border-[#E8DEC8] hover:bg-white text-[#103B24] transition-colors cursor-pointer"
                                >
                                  <Edit3 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          );
                        })
                      ) : (
                        <div className="p-3 text-xs text-[#4D6354] text-center">
                          {cat.count} skills registered in this taxonomy branch.
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Edit Skill Panel (4.5 cols) matching Admin ui 6.png */}
        <div className="lg:col-span-4 p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs space-y-4">
          <div className="flex items-center gap-3 border-b border-[#E8DEC8]/80 pb-3">
            <div className="w-9 h-9 rounded-xl bg-[#FAF5ED] border border-[#E8DEC8] flex items-center justify-center text-[#103B24] shrink-0">
              <Edit3 className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-[#112419]">Edit Skill</h3>
              <p className="text-[11px] text-[#4D6354]">Update skill details, category, and AI mapping.</p>
            </div>
          </div>

          {/* Form Fields */}
          <div className="space-y-3.5 text-xs">
            <div>
              <label className="block text-[11px] font-semibold text-[#112419] mb-1">
                Skill Name *
              </label>
              <input
                type="text"
                value={editForm.name}
                onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-[#E8DEC8] bg-[#FAF7F2] text-xs font-semibold text-[#112419] focus:outline-none focus:border-[#103B24]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#112419] mb-1">
                Category *
              </label>
              <select
                value={editForm.category}
                onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-[#E8DEC8] bg-white text-xs font-semibold text-[#112419] cursor-pointer"
              >
                <option value="Furniture Repair">Furniture Repair</option>
                <option value="Furniture Assembly">Furniture Assembly</option>
                <option value="Wood Cutting">Wood Cutting</option>
                <option value="Measuring">Measuring</option>
                <option value="Installation">Installation</option>
                <option value="Finishing">Finishing</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#112419] mb-1">
                Description
              </label>
              <textarea
                value={editForm.description}
                onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                rows={3}
                className="w-full p-2.5 rounded-xl border border-[#E8DEC8] bg-[#FAF7F2] text-xs text-[#112419] leading-relaxed focus:outline-none focus:border-[#103B24]"
              />
            </div>

            {/* Active Status Switch */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#FAF7F2] border border-[#E8DEC8]">
              <div>
                <div className="font-bold text-xs text-[#112419]">Active Status</div>
                <div className="text-[10px] text-[#4D6354]">Make this skill available for selection in worker profiles.</div>
              </div>
              <button
                type="button"
                onClick={() => setEditForm({ ...editForm, status: editForm.status === "Active" ? "Inactive" : "Active" })}
                className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${
                  editForm.status === "Active" ? "bg-[#103B24]" : "bg-gray-300"
                }`}
              >
                <span
                  className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-transform ${
                    editForm.status === "Active" ? "right-1" : "left-1"
                  }`}
                />
              </button>
            </div>

            {/* AI Mapping Keywords matching Admin ui 6.png */}
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-xs text-[#112419]">AI Mapping Keywords</span>
                <Info className="w-3.5 h-3.5 text-[#4D6354]" />
              </div>
              <p className="text-[10px] text-[#4D6354]">
                Keywords and variations used by AI to identify this skill in work records, descriptions, and evidence.
              </p>

              {/* Tag Pills */}
              <div className="flex items-center gap-1.5 flex-wrap pt-1">
                {editForm.keywords.map((kw, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FAF7F2] border border-[#E8DEC8] text-xs font-medium text-[#112419]"
                  >
                    <span>{kw}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveKeyword(kw)}
                      className="hover:text-rose-600 cursor-pointer"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>

              {/* Add keyword input */}
              <div className="pt-1">
                <input
                  type="text"
                  value={newKeywordInput}
                  onChange={(e) => setNewKeywordInput(e.target.value)}
                  onKeyDown={handleAddKeyword}
                  placeholder="Add keyword and press Enter..."
                  className="w-full px-3 py-1.5 rounded-xl border border-[#E8DEC8] bg-[#FAF7F2] text-xs text-[#112419] placeholder:text-[#4D6354]/60 focus:outline-none focus:border-[#103B24]"
                />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-2 pt-3 border-t border-[#E8DEC8]/80">
            <button
              type="button"
              onClick={handleSaveChanges}
              className="py-2.5 px-3 rounded-xl bg-[#103B24] hover:bg-[#154E30] text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-2xs transition-colors cursor-pointer"
            >
              <Save className="w-3.5 h-3.5 text-[#CDE447]" />
              <span>Save Changes</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="py-2.5 px-3 rounded-xl bg-white border border-[#E8DEC8] hover:bg-[#FAF7F2] text-[#112419] font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#103B24]" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
