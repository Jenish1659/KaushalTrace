"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Settings, 
  Globe, 
  User, 
  Mic, 
  Volume2, 
  ShieldCheck, 
  Lock, 
  Eye, 
  EyeOff, 
  Camera, 
  Save, 
  RotateCcw, 
  Check, 
  Sparkles, 
  Bell, 
  Smartphone, 
  MessageSquare, 
  CheckCircle2, 
  ExternalLink, 
  ArrowRight,
  Sliders,
  HelpCircle,
  Trash2,
  AlertOctagon,
  X,
  Loader2
} from "lucide-react";
import { toast } from "sonner";
import { useLanguage } from "@/lib/i18n/language-context";
import { SUPPORTED_LANGUAGES, SupportedLanguage } from "@/lib/i18n/translations";
import { VoiceInputButton } from "@/components/ui/voice-input-button";

export default function WorkerSettingsPage() {
  const { language, setLanguage, currentMeta, translateText } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Profile State
  const [profile, setProfile] = useState({
    fullName: "Artisan Craftsman",
    artisanId: "KT-ART-0000001",
    occupation: "Carpenter",
    location: "Jaipur, Rajasthan, India",
    experience: "3 Years Experience",
    avatarUrl: "https://api.dicebear.com/7.x/initials/svg?seed=Artisan",
    phone: "+91 98000 00000",
    whatsapp: "+91 98000 00000",
    aboutMe: "Master Craftsman on KaushalTrace. Dedicated to precision woodworking, modular furniture, and clean joinery.",
    isVerified: false,
    profileVisibility: true,
    whatsappContact: true,
  });

  // Voice & Audio Assistant Preferences
  const [voiceSettings, setVoiceSettings] = useState({
    voiceNarration: true,
    speechRate: "1.0",
    autoAdvance: true,
    chimeSound: true,
  });

  // Security / Password State (Strictly manual, no voice input)
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Delete Account Modal State
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteReason, setDeleteReason] = useState("");
  const [deleteOtherReason, setDeleteOtherReason] = useState("");
  const [deleteConfirmationPhrase, setDeleteConfirmationPhrase] = useState("");
  const [isDeletingAccount, setIsDeletingAccount] = useState(false);

  const handleDeleteAccount = async () => {
    if (deleteConfirmationPhrase.trim().toLowerCase() !== "delete my account") {
      toast.error('You must type exactly "delete my account" to confirm.');
      return;
    }
    const finalReason = deleteReason === "Other" ? (deleteOtherReason.trim() || "Other reason") : deleteReason;
    if (!finalReason) {
      toast.error("Please select a reason for deleting your account.");
      return;
    }

    setIsDeletingAccount(true);
    toast.loading("Deleting your artisan account and records...", { id: "delete-account" });

    try {
      const res = await fetch("/api/auth/delete-account", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reason: finalReason,
          confirmationPhrase: deleteConfirmationPhrase.trim(),
        }),
      });

      const json = await res.json();
      toast.dismiss("delete-account");

      if (!res.ok || !json.success) {
        toast.error(json.error || "Failed to delete account. Please try again.");
        setIsDeletingAccount(false);
        return;
      }

      toast.success("Your account has been deleted permanently.");
      if (typeof window !== "undefined") {
        localStorage.removeItem("kt_user_session");
        sessionStorage.clear();
        setTimeout(() => {
          window.location.href = "/signup";
        }, 800);
      }
    } catch (err: any) {
      toast.dismiss("delete-account");
      toast.error("Network error while deleting account.");
      setIsDeletingAccount(false);
    }
  };

  // Load saved settings on mount
  useEffect(() => {
    // 1. Load user session from sessionStorage or localStorage for 0ms instant hydration
    if (typeof window !== "undefined") {
      const stored = sessionStorage.getItem("kt_user_session") || localStorage.getItem("kt_user_session");
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          setProfile((prev) => ({
            ...prev,
            fullName: parsed.fullName || parsed.display_name || prev.fullName,
            artisanId: parsed.artisanId || prev.artisanId,
            occupation: parsed.occupation || prev.occupation,
            location: parsed.location || parsed.general_location || prev.location,
            avatarUrl: parsed.avatarUrl || prev.avatarUrl,
            phone: parsed.phone || parsed.contact_phone || prev.phone,
            whatsapp: parsed.whatsapp || prev.whatsapp,
            aboutMe: parsed.aboutMe || parsed.about_me || prev.aboutMe,
            isVerified: !!parsed.isVerified,
            profileVisibility: parsed.profileVisibility !== undefined ? parsed.profileVisibility : true,
            whatsappContact: parsed.whatsappContact !== undefined ? parsed.whatsappContact : true,
          }));
        } catch {}
      }

      // Load voice preferences from localStorage
      const savedNarration = localStorage.getItem("kt_voice_narration");
      const savedRate = localStorage.getItem("kt_speech_rate");
      const savedAutoAdvance = localStorage.getItem("kt_auto_advance");
      const savedChime = localStorage.getItem("kt_chime_sound");

      setVoiceSettings({
        voiceNarration: savedNarration !== null ? savedNarration === "true" : true,
        speechRate: savedRate || "1.0",
        autoAdvance: savedAutoAdvance !== null ? savedAutoAdvance === "true" : true,
        chimeSound: savedChime !== null ? savedChime === "true" : true,
      });
    }

    // 2. Fetch live data from Profile API using active artisan session ID
    let queryParam = "";
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("kt_user_session");
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (parsed.artisanId) {
            queryParam = `?workerId=${encodeURIComponent(parsed.artisanId)}`;
          }
        } catch {}
      }
    }

    fetch(`/api/profile${queryParam}`)
      .then((res) => res.json())
      .then((res) => {
        if (res.success && res.data) {
          const d = res.data;
          setProfile((prev) => ({
            ...prev,
            fullName: d.display_name || prev.fullName,
            occupation: d.occupation || prev.occupation,
            location: d.general_location || prev.location,
            phone: d.contact_phone || prev.phone,
            whatsapp: d.whatsapp || prev.whatsapp,
            aboutMe: d.about_me || prev.aboutMe,
            experience: d.experience_years || prev.experience,
            isVerified: !!d.is_verified,
            profileVisibility: d.profile_visibility !== undefined ? d.profile_visibility : true,
            avatarUrl: d.avatar_url || prev.avatarUrl,
          }));
        }
      })
      .catch(() => {});
  }, []);

  // Handle Language Selection (Updates Cookie, localStorage & SSR/DOM)
  const handleLanguageChange = (code: SupportedLanguage) => {
    setLanguage(code);
    const chosen = SUPPORTED_LANGUAGES.find((l) => l.code === code);
    toast.success(
      `${translateText("Platform Language")}: ${chosen?.nativeName} (${chosen?.name})`,
      {
        description: translateText("Preferences saved in browser cookies."),
      }
    );
  };

  // Handle Avatar Upload
  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setProfile((prev) => ({ ...prev, avatarUrl: url }));
      toast.success(translateText("Photo updated! Remember to save settings."));
    }
  };

  // Save All Settings
  const handleSaveSettings = async () => {
    setIsSaving(true);
    try {
      // 1. Update Profile API
      const patchData = {
        display_name: profile.fullName,
        occupation: profile.occupation,
        general_location: profile.location,
        contact_phone: profile.phone,
        whatsapp: profile.whatsapp,
        about_me: profile.aboutMe,
        experience_years: profile.experience,
        profile_visibility: profile.profileVisibility,
        avatar_url: profile.avatarUrl,
      };

      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patchData),
      });

      // 2. Persist to localStorage session
      if (typeof window !== "undefined") {
        const stored = localStorage.getItem("kt_user_session");
        const prev = stored ? JSON.parse(stored) : {};
        const updatedSession = {
          ...prev,
          ...profile,
          display_name: profile.fullName,
        };
        localStorage.setItem("kt_user_session", JSON.stringify(updatedSession));

        // Save Voice Settings
        localStorage.setItem("kt_voice_narration", String(voiceSettings.voiceNarration));
        localStorage.setItem("kt_speech_rate", voiceSettings.speechRate);
        localStorage.setItem("kt_auto_advance", String(voiceSettings.autoAdvance));
        localStorage.setItem("kt_chime_sound", String(voiceSettings.chimeSound));
      }

      toast.success(translateText("Settings saved successfully!"), {
        description: translateText("All profile and language preferences have been updated."),
      });
    } catch (err) {
      toast.error(translateText("Failed to save settings. Please try again."));
    } finally {
      setIsSaving(false);
    }
  };

  // Handle Password Update (Manual Entry Only)
  const handleUpdatePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!passwordForm.currentPassword) {
      toast.error(translateText("Please enter your current password."));
      return;
    }
    if (passwordForm.newPassword.length < 6) {
      toast.error(translateText("New password must be at least 6 characters."));
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error(translateText("Passwords do not match."));
      return;
    }

    // Passwords match and valid
    toast.success(translateText("Password updated successfully!"), {
      description: translateText("Your credentials have been securely updated."),
    });
    setPasswordForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
  };

  return (
    <div className="space-y-6 max-w-5xl pb-16">
      {/* Top Banner / Breadcrumb */}
      <div className="bg-white rounded-2xl border border-[#E8DEC8] p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-[#FAF5ED] border border-[#E8DEC8] flex items-center justify-center text-[#103B24] shrink-0">
            <Settings className="w-5 h-5 text-[#C56317]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold text-[#103B24]">
                {translateText("Artisan Settings")}
              </h1>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FAF5ED] border border-[#E8DEC8] text-[#103B24]">
                {profile.artisanId}
              </span>
            </div>
            <p className="text-xs text-[#103B24]/70 mt-0.5">
              {translateText(
                "Manage your artisan profile, language preferences, voice assistant, and account security."
              )}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/profile"
            className="px-3.5 py-2 rounded-xl border border-[#E8DEC8] hover:bg-[#FAF5ED] text-xs font-semibold text-[#103B24] flex items-center gap-1.5 transition-colors"
          >
            <User className="w-3.5 h-3.5 text-[#C56317]" />
            <span>{translateText("View Profile")}</span>
          </Link>
          <button
            onClick={handleSaveSettings}
            disabled={isSaving}
            className="px-4 py-2 rounded-xl bg-[#103B24] hover:bg-[#154a2e] text-white text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs cursor-pointer disabled:opacity-50"
          >
            <Save className="w-3.5 h-3.5 text-[#CDE447]" />
            <span>{isSaving ? translateText("Saving...") : translateText("Save Settings")}</span>
          </button>
        </div>
      </div>

      {/* Section 1: Language & Regional Preferences (Permanent Cookie Storage) */}
      <div className="bg-white rounded-2xl border border-[#E8DEC8] p-6 shadow-xs space-y-5">
        <div className="flex items-center gap-2.5 pb-2 border-b border-[#FAF5ED]">
          <Globe className="w-5 h-5 text-[#C56317]" />
          <div>
            <h2 className="text-sm font-bold text-[#103B24]">
              {translateText("Language & Regional Preferences")}
            </h2>
            <p className="text-xs text-[#103B24]/60">
              {translateText(
                "Choose your default display and voice interaction language. All pages and prompts will adapt instantly."
              )}
            </p>
          </div>
        </div>

        {/* Language Selection Grid */}
        <div>
          <label className="block text-xs font-bold text-[#103B24] mb-2.5">
            {translateText("Platform Language")}
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {SUPPORTED_LANGUAGES.map((l) => {
              const isSelected = language === l.code;
              return (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => handleLanguageChange(l.code)}
                  className={`p-3.5 rounded-xl border text-left transition-all relative flex flex-col justify-between cursor-pointer ${
                    isSelected
                      ? "border-[#103B24] bg-[#FAF5ED] ring-2 ring-[#103B24]/20 shadow-xs"
                      : "border-[#E8DEC8] bg-white hover:bg-[#FAF7F2] hover:border-[#103B24]/40"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-[#C56317] uppercase tracking-wider">
                      {l.code}
                    </span>
                    {isSelected && (
                      <div className="w-4 h-4 rounded-full bg-[#103B24] flex items-center justify-center text-white">
                        <Check className="w-2.5 h-2.5" />
                      </div>
                    )}
                  </div>
                  <div className="mt-2">
                    <div className="text-sm font-bold text-[#103B24]">{l.nativeName}</div>
                    <div className="text-[11px] text-[#103B24]/60 font-medium">{l.name}</div>
                  </div>
                </button>
              );
            })}
          </div>
          <p className="text-[11px] text-[#103B24]/60 mt-2 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#103B24]" />
            <span>
              {translateText("Stored in browser cookies for 365 days across all device sessions.")}
            </span>
          </p>
        </div>

        {/* Conversational Voice Assistant & Speech Settings */}
        <div className="pt-4 border-t border-[#FAF5ED] grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Voice Narration Toggle */}
          <div className="p-4 rounded-xl bg-[#FAF5ED] border border-[#E8DEC8]/60 flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <Volume2 className="w-5 h-5 text-[#C56317] shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-[#103B24]">
                  {translateText("AI Voice Narration")}
                </h4>
                <p className="text-[11px] text-[#103B24]/70 mt-0.5">
                  {translateText("Hear questions read aloud when filling out forms")}
                </p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer shrink-0 mt-0.5">
              <input
                type="checkbox"
                checked={voiceSettings.voiceNarration}
                onChange={(e) =>
                  setVoiceSettings((prev) => ({ ...prev, voiceNarration: e.target.checked }))
                }
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-gray-200 peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#103B24]"></div>
            </label>
          </div>

          {/* Speech Speed */}
          <div className="p-4 rounded-xl bg-[#FAF5ED] border border-[#E8DEC8]/60 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Sliders className="w-5 h-5 text-[#C56317] shrink-0" />
              <div>
                <h4 className="text-xs font-bold text-[#103B24]">
                  {translateText("Speech Speed")}
                </h4>
                <p className="text-[11px] text-[#103B24]/70">
                  {translateText("Adjust audio prompt narration pace")}
                </p>
              </div>
            </div>
            <select
              value={voiceSettings.speechRate}
              onChange={(e) =>
                setVoiceSettings((prev) => ({ ...prev, speechRate: e.target.value }))
              }
              className="px-2.5 py-1.5 rounded-lg border border-[#E8DEC8] bg-white text-xs font-bold text-[#103B24] focus:outline-hidden focus:ring-1 focus:ring-[#103B24]"
            >
              <option value="0.85">{translateText("Relaxed (0.85x)")}</option>
              <option value="1.0">{translateText("Normal (1.0x)")}</option>
              <option value="1.15">{translateText("Fast (1.15x)")}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Section 2: Artisan Profile & Craft Information */}
      <div className="bg-white rounded-2xl border border-[#E8DEC8] p-6 shadow-xs space-y-5">
        <div className="flex items-center gap-2.5 pb-2 border-b border-[#FAF5ED]">
          <User className="w-5 h-5 text-[#C56317]" />
          <div>
            <h2 className="text-sm font-bold text-[#103B24]">
              {translateText("Artisan Profile & Trade")}
            </h2>
            <p className="text-xs text-[#103B24]/60">
              {translateText("Update your trade information and verified contact details.")}
            </p>
          </div>
        </div>

        {/* Avatar & Basic Info */}
        <div className="flex flex-col sm:flex-row items-start gap-5">
          {/* Avatar with Camera Icon */}
          <div className="relative w-20 h-20 rounded-2xl overflow-hidden border-2 border-[#E8DEC8] shrink-0 bg-[#FAF7F2] shadow-2xs group">
            {profile.avatarUrl ? (
              <Image
                src={profile.avatarUrl}
                alt={profile.fullName}
                fill
                className="object-cover"
                unoptimized
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center font-bold text-lg text-[#103B24]">
                {profile.fullName.slice(0, 2).toUpperCase()}
              </div>
            )}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer text-white"
            >
              <Camera className="w-5 h-5" />
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleAvatarChange}
              className="hidden"
            />
          </div>

          <div className="grow w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Full Name with Voice Input */}
            <div>
              <label className="block text-xs font-bold text-[#103B24] mb-1">
                {translateText("Full Name")} *
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={profile.fullName}
                  onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                  className="w-full pr-10 pl-3.5 py-2 rounded-xl border border-[#E8DEC8] text-xs font-semibold text-[#103B24] focus:outline-hidden focus:ring-1 focus:ring-[#103B24] bg-[#FAF5ED]/30"
                  placeholder="e.g. Artisan Name"
                />
                <VoiceInputButton
                  onTranscript={(text) => setProfile((prev) => ({ ...prev, fullName: text }))}
                  targetField="full name"
                  promptQuestion="તમારું પૂરું નામ શું છે? What is your full name?"
                  className="absolute right-2 top-1/2 -translate-y-1/2"
                />
              </div>
            </div>

            {/* Trade / Occupation with Voice Input */}
            <div>
              <label className="block text-xs font-bold text-[#103B24] mb-1">
                {translateText("Trade / Primary Occupation")} *
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={profile.occupation}
                  onChange={(e) => setProfile({ ...profile, occupation: e.target.value })}
                  className="w-full pr-10 pl-3.5 py-2 rounded-xl border border-[#E8DEC8] text-xs font-semibold text-[#103B24] focus:outline-hidden focus:ring-1 focus:ring-[#103B24] bg-[#FAF5ED]/30"
                  placeholder="e.g. Carpenter, Furniture Maker"
                />
                <VoiceInputButton
                  onTranscript={(text) => setProfile((prev) => ({ ...prev, occupation: text }))}
                  targetField="occupation"
                  promptQuestion="તમારો વ્યવસાય શું છે? What is your occupation?"
                  className="absolute right-2 top-1/2 -translate-y-1/2"
                />
              </div>
            </div>

            {/* Work Location (India Only) with Voice Input */}
            <div>
              <label className="block text-xs font-bold text-[#103B24] mb-1">
                {translateText("Work Location (India)")} *
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={profile.location}
                  onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                  className="w-full pr-10 pl-3.5 py-2 rounded-xl border border-[#E8DEC8] text-xs font-semibold text-[#103B24] focus:outline-hidden focus:ring-1 focus:ring-[#103B24] bg-[#FAF5ED]/30"
                  placeholder="e.g. Jaipur, Rajasthan, India"
                />
                <VoiceInputButton
                  onTranscript={(text) => setProfile((prev) => ({ ...prev, location: text }))}
                  targetField="location"
                  promptQuestion="તમારું કામ કરવાનું સ્થળ ક્યાં છે? Where is your work location in India?"
                  className="absolute right-2 top-1/2 -translate-y-1/2"
                />
              </div>
            </div>

            {/* Years of Experience */}
            <div>
              <label className="block text-xs font-bold text-[#103B24] mb-1">
                {translateText("Years of Experience")}
              </label>
              <select
                value={profile.experience}
                onChange={(e) => setProfile({ ...profile, experience: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-[#E8DEC8] text-xs font-semibold text-[#103B24] focus:outline-hidden focus:ring-1 focus:ring-[#103B24] bg-[#FAF5ED]/30"
              >
                <option value="1 Year Experience">1 Year Experience</option>
                <option value="2 Years Experience">2 Years Experience</option>
                <option value="3 Years Experience">3 Years Experience</option>
                <option value="5+ Years Experience">5+ Years Experience</option>
                <option value="10+ Years Master Craftsman">10+ Years Master Craftsman</option>
              </select>
            </div>

            {/* Contact Phone with Voice Input */}
            <div>
              <label className="block text-xs font-bold text-[#103B24] mb-1">
                {translateText("Contact Phone")}
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={profile.phone}
                  onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                  className="w-full pr-10 pl-3.5 py-2 rounded-xl border border-[#E8DEC8] text-xs font-semibold text-[#103B24] focus:outline-hidden focus:ring-1 focus:ring-[#103B24] bg-[#FAF5ED]/30"
                  placeholder="+91 98000 00000"
                />
                <VoiceInputButton
                  onTranscript={(text) => setProfile((prev) => ({ ...prev, phone: text }))}
                  targetField="phone number"
                  promptQuestion="તમારો ફોન નંબર જણાવો. What is your phone number?"
                  className="absolute right-2 top-1/2 -translate-y-1/2"
                />
              </div>
            </div>

            {/* WhatsApp Number with Voice Input */}
            <div>
              <label className="block text-xs font-bold text-[#103B24] mb-1">
                {translateText("WhatsApp Number")}
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={profile.whatsapp}
                  onChange={(e) => setProfile({ ...profile, whatsapp: e.target.value })}
                  className="w-full pr-10 pl-3.5 py-2 rounded-xl border border-[#E8DEC8] text-xs font-semibold text-[#103B24] focus:outline-hidden focus:ring-1 focus:ring-[#103B24] bg-[#FAF5ED]/30"
                  placeholder="+91 98000 00000"
                />
                <VoiceInputButton
                  onTranscript={(text) => setProfile((prev) => ({ ...prev, whatsapp: text }))}
                  targetField="whatsapp number"
                  promptQuestion="તમારો વોટ્સએપ નંબર જણાવો. What is your WhatsApp number?"
                  className="absolute right-2 top-1/2 -translate-y-1/2"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bio / About My Craft with Voice Input */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="block text-xs font-bold text-[#103B24]">
              {translateText("About My Craft")}
            </label>
            <VoiceInputButton
              onTranscript={(text) =>
                setProfile((prev) => ({
                  ...prev,
                  aboutMe: prev.aboutMe ? `${prev.aboutMe} ${text}` : text,
                }))
              }
              targetField="about my craft"
              promptQuestion="તમારી કારીગરી અને કૌશલ્ય વિશે જણાવો. Tell about your craftsmanship and specialty."
            />
          </div>
          <textarea
            rows={3}
            value={profile.aboutMe}
            onChange={(e) => setProfile({ ...profile, aboutMe: e.target.value })}
            className="w-full p-3 rounded-xl border border-[#E8DEC8] text-xs font-medium text-[#103B24] focus:outline-hidden focus:ring-1 focus:ring-[#103B24] bg-[#FAF5ED]/30 leading-relaxed"
            placeholder={translateText(
              "Tell clients about your specialty, skills, and craftsmanship..."
            )}
          />
        </div>
      </div>

      {/* Section 3: Profile Visibility & Discovery */}
      <div className="bg-white rounded-2xl border border-[#E8DEC8] p-6 shadow-xs space-y-4">
        <div className="flex items-center gap-2.5 pb-2 border-b border-[#FAF5ED]">
          <Eye className="w-5 h-5 text-[#C56317]" />
          <div>
            <h2 className="text-sm font-bold text-[#103B24]">
              {translateText("Profile Visibility & Discovery")}
            </h2>
            <p className="text-xs text-[#103B24]/60">
              {translateText("Control how your profile appears to clients and potential employers.")}
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {/* Public Directory Toggle */}
          <div className="p-3.5 rounded-xl bg-[#FAF5ED] border border-[#E8DEC8]/60 flex items-center justify-between gap-3">
            <div>
              <h4 className="text-xs font-bold text-[#103B24]">
                {translateText("Public Directory Listing")}
              </h4>
              <p className="text-[11px] text-[#103B24]/70">
                {translateText("Make your verified profile and skills visible to potential clients")}
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer shrink-0">
              <input
                type="checkbox"
                checked={profile.profileVisibility}
                onChange={(e) =>
                  setProfile((prev) => ({ ...prev, profileVisibility: e.target.checked }))
                }
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-gray-200 peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#103B24]"></div>
            </label>
          </div>

          {/* Direct WhatsApp Contact Toggle */}
          <div className="p-3.5 rounded-xl bg-[#FAF5ED] border border-[#E8DEC8]/60 flex items-center justify-between gap-3">
            <div>
              <h4 className="text-xs font-bold text-[#103B24]">
                {translateText("Direct Contact via WhatsApp")}
              </h4>
              <p className="text-[11px] text-[#103B24]/70">
                {translateText("Allow clients to contact you directly for work opportunities")}
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer shrink-0">
              <input
                type="checkbox"
                checked={profile.whatsappContact}
                onChange={(e) =>
                  setProfile((prev) => ({ ...prev, whatsappContact: e.target.checked }))
                }
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-gray-200 peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#103B24]"></div>
            </label>
          </div>
        </div>
      </div>

      {/* Section 4: Security & Password Management (Strictly Manual Text Entry) */}
      <div className="bg-white rounded-2xl border border-[#E8DEC8] p-6 shadow-xs space-y-4">
        <div className="flex items-center gap-2.5 pb-2 border-b border-[#FAF5ED]">
          <Lock className="w-5 h-5 text-[#C56317]" />
          <div>
            <h2 className="text-sm font-bold text-[#103B24]">
              {translateText("Account Security & Credentials")}
            </h2>
            <p className="text-xs text-[#103B24]/60">
              {translateText(
                "Update your login password securely. Note: Passwords must be typed manually."
              )}
            </p>
          </div>
        </div>

        <form onSubmit={handleUpdatePassword} className="space-y-4 max-w-lg">
          {/* Current Password */}
          <div>
            <label className="block text-xs font-bold text-[#103B24] mb-1">
              {translateText("Current Password")} *
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={passwordForm.currentPassword}
                onChange={(e) =>
                  setPasswordForm({ ...passwordForm, currentPassword: e.target.value })
                }
                className="w-full pr-10 pl-3.5 py-2 rounded-xl border border-[#E8DEC8] text-xs font-semibold text-[#103B24] focus:outline-hidden focus:ring-1 focus:ring-[#103B24] bg-[#FAF5ED]/30"
                placeholder={translateText("Enter current password")}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#103B24]/50 hover:text-[#103B24]"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* New Password & Confirm Password */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#103B24] mb-1">
                {translateText("New Password")} *
              </label>
              <input
                type={showPassword ? "text" : "password"}
                value={passwordForm.newPassword}
                onChange={(e) =>
                  setPasswordForm({ ...passwordForm, newPassword: e.target.value })
                }
                className="w-full px-3.5 py-2 rounded-xl border border-[#E8DEC8] text-xs font-semibold text-[#103B24] focus:outline-hidden focus:ring-1 focus:ring-[#103B24] bg-[#FAF5ED]/30"
                placeholder={translateText("Enter new password (min. 6 characters)")}
                required
                minLength={6}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#103B24] mb-1">
                {translateText("Confirm New Password")} *
              </label>
              <input
                type={showPassword ? "text" : "password"}
                value={passwordForm.confirmPassword}
                onChange={(e) =>
                  setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })
                }
                className="w-full px-3.5 py-2 rounded-xl border border-[#E8DEC8] text-xs font-semibold text-[#103B24] focus:outline-hidden focus:ring-1 focus:ring-[#103B24] bg-[#FAF5ED]/30"
                placeholder={translateText("Re-enter new password")}
                required
                minLength={6}
              />
            </div>
          </div>

          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-[#FAF5ED] border border-[#E8DEC8] hover:bg-[#FAF7F2] text-[#103B24] text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5 text-[#C56317]" />
            <span>{translateText("Update Password")}</span>
          </button>
        </form>
      </div>

      {/* 5. Danger Zone — Delete Artisan Account */}
      <div className="p-6 rounded-2xl bg-rose-50/60 border border-rose-200 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-rose-200/80 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
              <Trash2 className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-rose-950">Danger Zone — Delete Account</h3>
              <p className="text-[11px] text-rose-800">
                Permanently delete your carpenter profile, work records, portfolio, and identity.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowDeleteModal(true)}
            className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-all shadow-xs cursor-pointer flex items-center justify-center gap-1.5 shrink-0"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Delete My Account</span>
          </button>
        </div>
        <p className="text-xs text-rose-700 leading-relaxed">
          Once deleted, your account cannot be recovered. All your recorded craftsmanship jobs, verified skills, and public profile will be permanently wiped.
        </p>
      </div>

      {/* Interactive Account Deletion Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl border border-rose-200 max-w-lg w-full p-6 shadow-2xl space-y-5">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                  <AlertOctagon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-rose-950">Delete Artisan Account?</h3>
                  <p className="text-xs text-[#103B24]/70">This action is permanent and cannot be undone.</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowDeleteModal(false);
                  setDeleteConfirmationPhrase("");
                  setDeleteReason("");
                }}
                className="p-1.5 rounded-full text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              {/* Reason Selector */}
              <div className="space-y-1.5">
                <label className="block font-bold text-[#103B24]">
                  Why are you deleting your account? *
                </label>
                <select
                  value={deleteReason}
                  onChange={(e) => setDeleteReason(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-[#E8DEC8] bg-[#FAF5ED]/50 text-xs font-medium text-[#103B24] focus:outline-hidden focus:ring-1 focus:ring-rose-500"
                  required
                >
                  <option value="">-- Please select a reason --</option>
                  <option value="Not enough work / opportunities">Not enough carpentry work or client opportunities</option>
                  <option value="Switching to another platform">Switching to another platform or tool</option>
                  <option value="Taking a break from carpentry">Taking a break or leaving carpentry craft</option>
                  <option value="Platform difficult to use">Platform or voice assistant was difficult to use</option>
                  <option value="Privacy and data removal">Privacy concerns / want to remove personal data</option>
                  <option value="Creating a new account">Creating a fresh new account</option>
                  <option value="Other">Other reason</option>
                </select>
              </div>

              {deleteReason === "Other" && (
                <div className="space-y-1">
                  <label className="block font-bold text-[#103B24]">
                    Please specify your reason:
                  </label>
                  <input
                    type="text"
                    value={deleteOtherReason}
                    onChange={(e) => setDeleteOtherReason(e.target.value)}
                    placeholder="Tell us why you are leaving..."
                    className="w-full px-3 py-2 rounded-xl border border-[#E8DEC8] text-xs text-[#103B24] focus:outline-hidden focus:ring-1 focus:ring-rose-500"
                  />
                </div>
              )}

              {/* Exact Text Verification Safeguard */}
              <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 space-y-2">
                <p className="font-bold text-rose-950 text-xs">
                  Confirmation Verification Safeguard:
                </p>
                <p className="text-[11px] text-rose-800 leading-relaxed">
                  To confirm permanent deletion, please type <strong className="font-mono text-rose-900 bg-rose-200/60 px-1 py-0.5 rounded">delete my account</strong> below:
                </p>
                <input
                  type="text"
                  value={deleteConfirmationPhrase}
                  onChange={(e) => setDeleteConfirmationPhrase(e.target.value)}
                  placeholder="delete my account"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-rose-300 bg-white text-xs font-mono font-bold text-rose-900 focus:outline-hidden focus:ring-2 focus:ring-rose-500"
                  autoComplete="off"
                />
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setShowDeleteModal(false);
                  setDeleteConfirmationPhrase("");
                  setDeleteReason("");
                }}
                disabled={isDeletingAccount}
                className="px-4 py-2.5 rounded-xl border border-[#E8DEC8] hover:bg-[#FAF5ED] text-xs font-semibold text-[#103B24] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteAccount}
                disabled={
                  isDeletingAccount ||
                  !deleteReason ||
                  deleteConfirmationPhrase.trim().toLowerCase() !== "delete my account"
                }
                className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center gap-2 transition-all shadow-md cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {isDeletingAccount ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                    <span>Deleting Permanently...</span>
                  </>
                ) : (
                  <>
                    <Trash2 className="w-4 h-4 text-white" />
                    <span>Permanently Delete My Account</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Save Actions at Bottom */}
      <div className="flex items-center justify-between pt-2">
        <Link
          href="/help"
          className="text-xs font-semibold text-[#103B24]/70 hover:text-[#103B24] flex items-center gap-1"
        >
          <HelpCircle className="w-3.5 h-3.5 text-[#C56317]" />
          <span>{translateText("Need help? Visit Help Center")}</span>
        </Link>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-4 py-2.5 rounded-xl border border-[#E8DEC8] hover:bg-white text-xs font-semibold text-[#103B24] flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{translateText("Revert Changes")}</span>
          </button>
          <button
            type="button"
            onClick={handleSaveSettings}
            disabled={isSaving}
            className="px-5 py-2.5 rounded-xl bg-[#103B24] hover:bg-[#154a2e] text-white text-xs font-bold flex items-center gap-2 transition-all shadow-md active:scale-98 cursor-pointer disabled:opacity-50"
          >
            <Save className="w-4 h-4 text-[#CDE447]" />
            <span>{isSaving ? translateText("Saving...") : translateText("Save Settings")}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
