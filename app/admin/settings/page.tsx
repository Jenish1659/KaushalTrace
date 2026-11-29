"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  User, 
  ShieldCheck, 
  AlertTriangle, 
  Sparkles, 
  Bell, 
  Lock, 
  BookOpen, 
  ArrowRight, 
  Camera, 
  Plus, 
  MoreVertical, 
  Save, 
  RotateCcw,
  Check,
  X
} from "lucide-react";
import { toast } from "sonner";
import { AdminBanner } from "@/components/admin/admin-banner";
import { AdminService, AdminSettingsData } from "@/lib/services/admin.service";
import { VoiceInputButton } from "@/components/ui/voice-input-button";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<AdminSettingsData>({ ...AdminService.settings });

  const handleProfileImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setSettings((prev) => ({
        ...prev,
        profile: { ...prev.profile, avatar: url },
      }));
      toast.success("Admin photo updated! Click Save Profile to apply.");
    }
  };

  const handleSaveProfile = () => {
    AdminService.updateSettings({ profile: settings.profile });
    toast.success("Admin Profile saved successfully!");
  };

  const handleSaveAllSettings = () => {
    AdminService.updateSettings(settings);
    toast.success("All platform settings successfully saved!");
  };

  const handleResetSettings = () => {
    setSettings({ ...AdminService.settings });
    toast.info("Settings reverted to saved values.");
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <AdminBanner
        titleDark="Admin"
        titleOrange="Settings"
        subtitle="Manage your profile, access controls, moderation, AI extraction, notifications, and security for KaushalTrace."
      />

      {/* Main Grid: Settings Cards (8-9 cols) + Help Documentation (3-4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left & Middle: Settings Cards (9 cols) */}
        <div className="lg:col-span-9 space-y-5">
          {/* Row 1: Admin Profile & Roles & Permissions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Card 1: Admin Profile matching Admin ui 8.png */}
            <div className="p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs space-y-4">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-[#103B24]" />
                <div>
                  <h3 className="font-bold text-sm text-[#112419]">Admin Profile</h3>
                  <p className="text-[11px] text-[#4D6354]">Update your admin account details and preferences.</p>
                </div>
              </div>

              <div className="flex items-start gap-4 pt-1">
                {/* Avatar with Camera Uploader */}
                <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-[#E8DEC8] shrink-0 bg-[#FAF7F2]">
                  <Image src={settings.profile.avatar} alt="Admin" fill className="object-cover" />
                  <label className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity cursor-pointer">
                    <Camera className="w-5 h-5 text-white" />
                    <input type="file" accept="image/*" onChange={handleProfileImageUpload} className="hidden" />
                  </label>
                </div>

                <div className="grow space-y-2.5 text-xs">
                  <div>
                    <label className="block text-[11px] font-semibold text-[#112419] mb-1">Full Name *</label>
                    <div className="relative">
                      <input
                        type="text"
                        value={settings.profile.fullName}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            profile: { ...settings.profile, fullName: e.target.value },
                          })
                        }
                        className="w-full pl-3 pr-8 py-1.5 rounded-xl border border-[#E8DEC8] bg-[#FAF7F2] font-semibold text-xs text-[#112419]"
                      />
                      <div className="absolute right-1 top-1/2 -translate-y-1/2">
                        <VoiceInputButton
                          onTranscript={(txt) =>
                            setSettings((prev) => ({
                              ...prev,
                              profile: { ...prev.profile, fullName: txt },
                            }))
                          }
                          size="sm"
                          ariaLabel="Voice input for full name"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-[#112419] mb-1">Email *</label>
                    <div className="relative">
                      <input
                        type="email"
                        value={settings.profile.email}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            profile: { ...settings.profile, email: e.target.value },
                          })
                        }
                        className="w-full pl-3 pr-8 py-1.5 rounded-xl border border-[#E8DEC8] bg-[#FAF7F2] font-semibold text-xs text-[#112419]"
                      />
                      <div className="absolute right-1 top-1/2 -translate-y-1/2">
                        <VoiceInputButton
                          onTranscript={(txt) =>
                            setSettings((prev) => ({
                              ...prev,
                              profile: { ...prev.profile, email: txt.replace(/\s+/g, "").toLowerCase() },
                            }))
                          }
                          size="sm"
                          ariaLabel="Voice input for email"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-[11px] font-semibold text-[#112419] mb-1">Designation</label>
                  <select
                    value={settings.profile.designation}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        profile: { ...settings.profile, designation: e.target.value },
                      })
                    }
                    className="w-full px-3 py-1.5 rounded-xl border border-[#E8DEC8] bg-white font-medium text-xs text-[#112419] cursor-pointer"
                  >
                    <option>System Administrator</option>
                    <option>Operations Supervisor</option>
                    <option>Quality Auditor</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#112419] mb-1">Time Zone</label>
                  <select
                    value={settings.profile.timeZone}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        profile: { ...settings.profile, timeZone: e.target.value },
                      })
                    }
                    className="w-full px-3 py-1.5 rounded-xl border border-[#E8DEC8] bg-white font-medium text-xs text-[#112419] cursor-pointer"
                  >
                    <option>(GMT+05:30) India Standard Time</option>
                    <option>(GMT+00:00) UTC</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#E8DEC8]/80">
                <button
                  type="button"
                  onClick={handleResetSettings}
                  className="px-3 py-1.5 rounded-xl border border-[#E8DEC8] text-xs font-semibold text-[#4D6354] hover:bg-[#FAF7F2]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSaveProfile}
                  className="px-3.5 py-1.5 rounded-xl bg-[#103B24] hover:bg-[#154E30] text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  ✓ Save Profile
                </button>
              </div>
            </div>

            {/* Card 2: Roles & Permissions matching Admin ui 8.png */}
            <div className="p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-sm text-[#112419]">Roles & Permissions</h3>
                  <p className="text-[11px] text-[#4D6354]">Manage roles, permissions, and access levels for your organization.</p>
                </div>
                <button
                  type="button"
                  onClick={() => toast.info("Opening Create Role dialogue")}
                  className="text-xs font-bold text-[#103B24] border border-[#E8DEC8] px-2.5 py-1 rounded-lg hover:bg-[#FAF7F2] cursor-pointer flex items-center gap-1"
                >
                  <Plus className="w-3 h-3" />
                  <span>Create Role</span>
                </button>
              </div>

              <div className="overflow-x-auto pt-1">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#FAF7F2] border-b border-[#E8DEC8] text-[#4D6354] font-semibold text-[10px]">
                    <tr>
                      <th className="py-2 px-2.5">Role</th>
                      <th className="py-2 px-2.5">Users</th>
                      <th className="py-2 px-2.5">Key Permissions</th>
                      <th className="py-2 px-1 text-center"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8DEC8]/60">
                    {settings.roles.map((r, idx) => (
                      <tr key={idx} className="hover:bg-[#FAF7F2]/50">
                        <td className="py-2 px-2.5 font-bold text-[#112419]">
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold ${
                            r.isPrimary ? "bg-[#EDF5F0] text-[#103B24]" : "bg-[#FAF7F2] text-[#4D6354]"
                          }`}>
                            {r.isPrimary && <ShieldCheck className="w-3 h-3 text-[#103B24]" />}
                            {r.name}
                          </span>
                        </td>
                        <td className="py-2 px-2.5 font-semibold text-[#112419]">{r.userCount}</td>
                        <td className="py-2 px-2.5 text-[#4D6354] text-[11px]">{r.keyPermissions}</td>
                        <td className="py-2 px-1 text-center text-[#4D6354]">
                          <MoreVertical className="w-3 h-3" />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Row 2: Moderation Rules & AI Extraction Settings */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Card 3: Moderation Rules */}
            <div className="p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs space-y-3.5 text-xs">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-[#D45B28]" />
                <div>
                  <h3 className="font-bold text-sm text-[#112419]">Moderation Rules</h3>
                  <p className="text-[11px] text-[#4D6354]">Configure how records are reviewed, flagged, and approved.</p>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#112419] mb-1">Auto-flag criteria</label>
                <div className="flex items-center gap-1.5 flex-wrap p-2 rounded-xl border border-[#E8DEC8] bg-[#FAF7F2]">
                  {settings.moderationRules.autoFlagCriteria.map((c, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded-md bg-white border border-[#E8DEC8] text-[#D45B28] font-semibold text-[11px] flex items-center gap-1">
                      {c} ×
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#112419] mb-1">Default review queue filters</label>
                <div className="flex items-center gap-1.5 flex-wrap p-2 rounded-xl border border-[#E8DEC8] bg-[#FAF7F2]">
                  {settings.moderationRules.defaultQueueFilters.map((f, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded-md bg-white border border-[#E8DEC8] text-[#103B24] font-semibold text-[11px] flex items-center gap-1">
                      {f} ×
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="font-medium text-[#112419]">Require reviewer comment on rejection</span>
                <button
                  type="button"
                  onClick={() =>
                    setSettings({
                      ...settings,
                      moderationRules: {
                        ...settings.moderationRules,
                        requireCommentOnRejection: !settings.moderationRules.requireCommentOnRejection,
                      },
                    })
                  }
                  className={`w-9 h-5 rounded-full transition-colors relative cursor-pointer ${
                    settings.moderationRules.requireCommentOnRejection ? "bg-[#103B24]" : "bg-gray-300"
                  }`}
                >
                  <span
                    className={`w-3.5 h-3.5 rounded-full bg-white absolute top-0.5 transition-transform ${
                      settings.moderationRules.requireCommentOnRejection ? "right-0.5" : "left-0.5"
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <span className="font-medium text-[#112419]">Auto-approve low-risk records</span>
                <button
                  type="button"
                  onClick={() =>
                    setSettings({
                      ...settings,
                      moderationRules: {
                        ...settings.moderationRules,
                        autoApproveLowRisk: !settings.moderationRules.autoApproveLowRisk,
                      },
                    })
                  }
                  className={`w-9 h-5 rounded-full transition-colors relative cursor-pointer ${
                    settings.moderationRules.autoApproveLowRisk ? "bg-[#103B24]" : "bg-gray-300"
                  }`}
                >
                  <span
                    className={`w-3.5 h-3.5 rounded-full bg-white absolute top-0.5 transition-transform ${
                      settings.moderationRules.autoApproveLowRisk ? "right-0.5" : "left-0.5"
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Card 4: AI Extraction Settings */}
            <div className="p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs space-y-3.5 text-xs">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#103B24]" />
                <div>
                  <h3 className="font-bold text-sm text-[#112419]">AI Extraction Settings</h3>
                  <p className="text-[11px] text-[#4D6354]">Configure AI behavior for extracting skills, work details, and mappings.</p>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#112419] mb-1">Extraction mode</label>
                <select
                  value={settings.aiExtraction.extractionMode}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      aiExtraction: { ...settings.aiExtraction, extractionMode: e.target.value },
                    })
                  }
                  className="w-full px-3 py-1.5 rounded-xl border border-[#E8DEC8] bg-white font-medium text-xs text-[#112419] cursor-pointer"
                >
                  <option>Balanced (Recommended)</option>
                  <option>Strict (Precision First)</option>
                  <option>Flexible (Recall First)</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#112419] mb-1">Skill mapping preference</label>
                <select
                  value={settings.aiExtraction.skillMappingPreference}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      aiExtraction: { ...settings.aiExtraction, skillMappingPreference: e.target.value },
                    })
                  }
                  className="w-full px-3 py-1.5 rounded-xl border border-[#E8DEC8] bg-white font-medium text-xs text-[#112419] cursor-pointer"
                >
                  <option>Map to existing skills (with suggestion)</option>
                  <option>Strict exact match only</option>
                </select>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-[#112419]">Prompt safety</div>
                  <div className="text-[10px] text-[#4D6354]">Enable safety filters (block unsafe or irrelevant content)</div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setSettings({
                      ...settings,
                      aiExtraction: { ...settings.aiExtraction, promptSafety: !settings.aiExtraction.promptSafety },
                    })
                  }
                  className={`w-9 h-5 rounded-full transition-colors relative cursor-pointer ${
                    settings.aiExtraction.promptSafety ? "bg-[#103B24]" : "bg-gray-300"
                  }`}
                >
                  <span
                    className={`w-3.5 h-3.5 rounded-full bg-white absolute top-0.5 transition-transform ${
                      settings.aiExtraction.promptSafety ? "right-0.5" : "left-0.5"
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-[#112419]">Allow new skill suggestions</div>
                  <div className="text-[10px] text-[#4D6354]">Let AI suggest new skills for review</div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setSettings({
                      ...settings,
                      aiExtraction: {
                        ...settings.aiExtraction,
                        allowNewSkillSuggestions: !settings.aiExtraction.allowNewSkillSuggestions,
                      },
                    })
                  }
                  className={`w-9 h-5 rounded-full transition-colors relative cursor-pointer ${
                    settings.aiExtraction.allowNewSkillSuggestions ? "bg-[#103B24]" : "bg-gray-300"
                  }`}
                >
                  <span
                    className={`w-3.5 h-3.5 rounded-full bg-white absolute top-0.5 transition-transform ${
                      settings.aiExtraction.allowNewSkillSuggestions ? "right-0.5" : "left-0.5"
                    }`}
                  />
                </button>
              </div>

              <div className="space-y-1 pt-1">
                <div className="flex items-center justify-between font-semibold text-[11px]">
                  <span>Confidence threshold</span>
                  <span className="font-mono text-[#103B24]">{settings.aiExtraction.confidenceThreshold}</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="0.95"
                  step="0.05"
                  value={settings.aiExtraction.confidenceThreshold}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      aiExtraction: {
                        ...settings.aiExtraction,
                        confidenceThreshold: parseFloat(e.target.value),
                      },
                    })
                  }
                  className="w-full accent-[#103B24]"
                />
              </div>
            </div>
          </div>

          {/* Row 3: Notification Preferences & Security */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Card 5: Notification Preferences */}
            <div className="p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs space-y-3.5 text-xs">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-[#103B24]" />
                <div>
                  <h3 className="font-bold text-sm text-[#112419]">Notification Preferences</h3>
                  <p className="text-[11px] text-[#4D6354]">Control email alerts and in-app notifications for key events.</p>
                </div>
              </div>

              <div className="space-y-2.5 pt-1">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-[#112419]">Email alerts for flagged records</div>
                    <div className="text-[10px] text-[#4D6354]">Receive an email when a record is flagged for review.</div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setSettings({
                        ...settings,
                        notifications: {
                          ...settings.notifications,
                          emailAlertsFlagged: !settings.notifications.emailAlertsFlagged,
                        },
                      })
                    }
                    className={`w-9 h-5 rounded-full transition-colors relative cursor-pointer ${
                      settings.notifications.emailAlertsFlagged ? "bg-[#103B24]" : "bg-gray-300"
                    }`}
                  >
                    <span className={`w-3.5 h-3.5 rounded-full bg-white absolute top-0.5 ${
                      settings.notifications.emailAlertsFlagged ? "right-0.5" : "left-0.5"
                    }`} />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-[#112419]">Review queue updates</div>
                    <div className="text-[10px] text-[#4D6354]">Email summary of new items in your review queue.</div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setSettings({
                        ...settings,
                        notifications: {
                          ...settings.notifications,
                          reviewQueueUpdates: !settings.notifications.reviewQueueUpdates,
                        },
                      })
                    }
                    className={`w-9 h-5 rounded-full transition-colors relative cursor-pointer ${
                      settings.notifications.reviewQueueUpdates ? "bg-[#103B24]" : "bg-gray-300"
                    }`}
                  >
                    <span className={`w-3.5 h-3.5 rounded-full bg-white absolute top-0.5 ${
                      settings.notifications.reviewQueueUpdates ? "right-0.5" : "left-0.5"
                    }`} />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-[#112419]">Verification status changes</div>
                    <div className="text-[10px] text-[#4D6354]">Notify on approvals, rejections, or requests for more evidence.</div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setSettings({
                        ...settings,
                        notifications: {
                          ...settings.notifications,
                          verificationStatusChanges: !settings.notifications.verificationStatusChanges,
                        },
                      })
                    }
                    className={`w-9 h-5 rounded-full transition-colors relative cursor-pointer ${
                      settings.notifications.verificationStatusChanges ? "bg-[#103B24]" : "bg-gray-300"
                    }`}
                  >
                    <span className={`w-3.5 h-3.5 rounded-full bg-white absolute top-0.5 ${
                      settings.notifications.verificationStatusChanges ? "right-0.5" : "left-0.5"
                    }`} />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-[#112419]">Daily summary digest</div>
                    <div className="text-[10px] text-[#4D6354]">A daily email with key activity (flagged, reviewed, verified).</div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setSettings({
                        ...settings,
                        notifications: {
                          ...settings.notifications,
                          dailySummaryDigest: !settings.notifications.dailySummaryDigest,
                        },
                      })
                    }
                    className={`w-9 h-5 rounded-full transition-colors relative cursor-pointer ${
                      settings.notifications.dailySummaryDigest ? "bg-[#103B24]" : "bg-gray-300"
                    }`}
                  >
                    <span className={`w-3.5 h-3.5 rounded-full bg-white absolute top-0.5 ${
                      settings.notifications.dailySummaryDigest ? "right-0.5" : "left-0.5"
                    }`} />
                  </button>
                </div>
              </div>
            </div>

            {/* Card 6: Security */}
            <div className="p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs space-y-3.5 text-xs">
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-[#103B24]" />
                <div>
                  <h3 className="font-bold text-sm text-[#112419]">Security</h3>
                  <p className="text-[11px] text-[#4D6354]">Manage session controls, authentication, and access security.</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="block text-[11px] font-semibold text-[#112419] mb-1">Session timeout</label>
                  <select
                    value={settings.security.sessionTimeout}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        security: { ...settings.security, sessionTimeout: e.target.value },
                      })
                    }
                    className="w-full px-3 py-1.5 rounded-xl border border-[#E8DEC8] bg-white font-medium text-xs text-[#112419] cursor-pointer"
                  >
                    <option>30 minutes</option>
                    <option>1 hour</option>
                    <option>4 hours</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#112419] mb-1">Max concurrent sessions</label>
                  <select
                    value={settings.security.maxConcurrentSessions}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        security: { ...settings.security, maxConcurrentSessions: e.target.value },
                      })
                    }
                    className="w-full px-3 py-1.5 rounded-xl border border-[#E8DEC8] bg-white font-medium text-xs text-[#112419] cursor-pointer"
                  >
                    <option>3 sessions</option>
                    <option>5 sessions</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-[#112419]">Require two-factor authentication (2FA)</div>
                  <div className="text-[10px] text-[#4D6354]">Add an extra layer of security for admin accounts.</div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setSettings({
                      ...settings,
                      security: { ...settings.security, require2FA: !settings.security.require2FA },
                    })
                  }
                  className={`w-9 h-5 rounded-full transition-colors relative cursor-pointer ${
                    settings.security.require2FA ? "bg-[#103B24]" : "bg-gray-300"
                  }`}
                >
                  <span className={`w-3.5 h-3.5 rounded-full bg-white absolute top-0.5 ${
                    settings.security.require2FA ? "right-0.5" : "left-0.5"
                  }`} />
                </button>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#112419] mb-1">Supported languages</label>
                <div className="flex items-center gap-1.5 flex-wrap p-2 rounded-xl border border-[#E8DEC8] bg-[#FAF7F2]">
                  {settings.security.supportedLanguages.map((lang, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded-md bg-white border border-[#E8DEC8] text-[#103B24] font-semibold text-[11px]">
                      {lang} ×
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Help & Documentation Card (3 cols) matching Admin ui 8.png */}
        <div className="lg:col-span-3 space-y-4">
          <div className="rounded-2xl overflow-hidden border border-[#E8DEC8] shadow-xs relative bg-[#261E1A] text-white p-5 space-y-4">
            <div className="space-y-1.5 z-10">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center mb-1">
                <BookOpen className="w-4 h-4 text-[#CDE447]" />
              </div>
              <h4 className="font-bold text-base">Help & Documentation</h4>
              <p className="text-xs text-white/75 leading-relaxed">
                Guides, best practices, and configuration help for KaushalTrace admins.
              </p>
            </div>

            <div className="space-y-2 z-10 relative pt-2">
              {[
                "Admin Guide",
                "AI Extraction Guide",
                "Moderation & Review",
                "Security & Access",
                "API & Integrations",
              ].map((guide) => (
                <button
                  key={guide}
                  type="button"
                  onClick={() => toast.info(`Opening documentation for ${guide}`)}
                  className="w-full py-2.5 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs flex items-center justify-between transition-colors cursor-pointer"
                >
                  <span>{guide}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#CDE447]" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Global Settings Action Bar */}
      <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#E8DEC8]">
        <button
          type="button"
          onClick={handleResetSettings}
          className="px-4 py-2.5 rounded-xl border border-[#E8DEC8] bg-white hover:bg-[#FAF7F2] text-xs font-bold text-[#4D6354] transition-colors cursor-pointer"
        >
          Discard Changes
        </button>
        <button
          type="button"
          onClick={handleSaveAllSettings}
          className="px-5 py-2.5 rounded-xl bg-[#103B24] hover:bg-[#154E30] text-white text-xs font-bold flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
        >
          <Check className="w-4 h-4 text-[#CDE447]" />
          <span>Save Settings</span>
        </button>
      </div>
    </div>
  );
}
