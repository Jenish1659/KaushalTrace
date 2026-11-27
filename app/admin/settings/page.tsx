"use client";

import React, { useState } from "react";
import { 
  Settings, 
  User, 
  ShieldCheck, 
  Sliders, 
  Bell, 
  Lock, 
  Save, 
  BookOpen, 
  ArrowRight 
} from "lucide-react";
import { toast } from "sonner";

export default function AdminSettingsPage() {
  const [adminName, setAdminName] = useState("Admin");
  const [adminEmail, setAdminEmail] = useState("admin@kaushaltrace.org");
  const [confidenceThreshold, setConfidenceThreshold] = useState(0.75);
  const [autoApproveLowRisk, setAutoApproveLowRisk] = useState(false);
  const [sessionTimeout, setSessionTimeout] = useState("30 minutes");

  const handleSave = () => {
    toast.success("Admin configuration saved successfully!");
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="space-y-1">
        <h1 className="text-3xl font-serif text-[#103B24]">
          Admin <span className="text-[#C56317]">Settings</span>
        </h1>
        <p className="text-sm text-[#103B24]/70">
          Manage your profile, access controls, moderation, AI extraction, notifications, and security for KaushalTrace.
        </p>
      </div>

      {/* Grid: 2 Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Admin Profile */}
        <div className="p-6 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-[#E4D5BC]">
            <User className="w-4 h-4 text-[#C56317]" />
            <h3 className="font-bold text-xs text-[#103B24]">Admin Profile</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="space-y-1">
              <label className="font-semibold text-[#103B24]">Full Name *</label>
              <input
                type="text"
                value={adminName}
                onChange={(e) => setAdminName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#E4D5BC] bg-white text-[#103B24] focus:outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-[#103B24]">Email *</label>
              <input
                type="email"
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#E4D5BC] bg-white text-[#103B24] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Roles & Permissions */}
        <div className="p-6 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-[#E4D5BC]">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              <h3 className="font-bold text-xs text-[#103B24]">Roles & Permissions</h3>
            </div>
            <span className="text-[10px] font-bold text-[#C56317]">+ Create Role</span>
          </div>

          <div className="space-y-2 text-xs">
            {[
              { role: "Admin", users: 3, perm: "Full access (manage users, settings, data)" },
              { role: "Supervisor", users: 12, perm: "Review, verify, moderate, manage queues" },
              { role: "Reviewer", users: 28, perm: "Review records, flag issues, add comments" },
              { role: "Viewer", users: 47, perm: "View records, skills, and public profiles" },
            ].map((r) => (
              <div key={r.role} className="flex items-center justify-between p-2 rounded-lg bg-[#FAF5ED]">
                <span className="font-bold text-[#103B24]">{r.role} ({r.users})</span>
                <span className="text-[10px] text-[#103B24]/70">{r.perm}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Moderation Rules */}
        <div className="p-6 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-[#E4D5BC]">
            <Sliders className="w-4 h-4 text-[#103B24]" />
            <h3 className="font-bold text-xs text-[#103B24]">Moderation Rules</h3>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-semibold text-[#103B24] block">Auto-approve low-risk records</span>
                <span className="text-[10px] text-[#103B24]/60">Automatically approve high-confidence standard projects</span>
              </div>
              <button
                type="button"
                onClick={() => setAutoApproveLowRisk(!autoApproveLowRisk)}
                className={`w-9 h-5 rounded-full transition-colors relative cursor-pointer ${
                  autoApproveLowRisk ? "bg-[#103B24]" : "bg-gray-300"
                }`}
              >
                <div
                  className={`w-3.5 h-3.5 rounded-full bg-white transition-transform absolute top-0.75 ${
                    autoApproveLowRisk ? "right-1" : "left-1"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* AI Extraction Settings */}
        <div className="p-6 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-[#E4D5BC]">
            <Sliders className="w-4 h-4 text-[#C56317]" />
            <h3 className="font-bold text-xs text-[#103B24]">AI Extraction Settings</h3>
          </div>

          <div className="space-y-3 text-xs">
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-[#103B24]">Confidence Threshold</span>
                <span className="font-bold text-[#103B24]">{confidenceThreshold}</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="0.95"
                step="0.05"
                value={confidenceThreshold}
                onChange={(e) => setConfidenceThreshold(parseFloat(e.target.value))}
                className="w-full"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Save Changes Bar */}
      <div className="p-4 rounded-2xl bg-white border border-[#E4D5BC] shadow-md flex items-center justify-end gap-3">
        <button
          type="button"
          onClick={() => toast.info("Discarded unsaved changes")}
          className="px-5 py-2.5 rounded-xl border border-[#E4D5BC] text-xs font-semibold text-[#103B24] hover:bg-[#FAF5ED] transition-colors cursor-pointer"
        >
          Discard Changes
        </button>
        <button
          type="button"
          onClick={handleSave}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#103B24] hover:bg-[#103B24]/90 text-white font-bold text-xs shadow-md transition-all cursor-pointer"
        >
          <Save className="w-4 h-4 text-[#CDE447]" />
          Save Settings
        </button>
      </div>
    </div>
  );
}
