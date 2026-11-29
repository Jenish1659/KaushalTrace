"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  User, 
  Camera, 
  Edit3, 
  Eye, 
  Phone, 
  Mail, 
  MessageSquare, 
  Globe, 
  Check, 
  CheckCircle2, 
  ExternalLink, 
  Star, 
  ShieldCheck, 
  Hammer, 
  MapPin, 
  Calendar, 
  Wrench, 
  Scissors, 
  Box, 
  Armchair, 
  Sparkles, 
  X, 
  Save,
  Share2 
} from "lucide-react";
import { toast } from "sonner";
import { VoiceInputButton } from "@/components/ui/voice-input-button";
import { useLanguage } from "@/lib/i18n/language-context";

export default function WorkerProfilePage() {
  const { translateText } = useLanguage();
  const avatarInputRef = useRef<HTMLInputElement>(null);
  const portfolioInputRef = useRef<HTMLInputElement>(null);

  // Real Artisan Profile State
  const [profile, setProfile] = useState({
    name: "Artisan Craftsman",
    artisanId: "KT-ART-0000001",
    occupation: "Carpenter",
    location: "Rajasthan, India",
    experience: "3 Years Experience",
    avatar: "https://api.dicebear.com/7.x/initials/svg?seed=Artisan",
    aboutMe: "Craftsman practicing woodworking trade with pride in quality, durability, and clean finishing.",
    phone: "",
    email: "",
    whatsapp: "",
    languages: "English, Hindi",
    services: [] as Array<{ name: string; icon: any }>,
    skills: [] as string[],
    portfolio: [] as Array<{ id: string; title: string; image: string }>,
    visibility: true,
    completion: 85,
    strength: "Under Review",
  });

  // Modal edit states
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [tempData, setTempData] = useState<any>({});
  const [showSkillManagerModal, setShowSkillManagerModal] = useState(false);
  const [newSkillToAdd, setNewSkillToAdd] = useState("");

  const handleRemoveSkill = async (skillToRemove: string) => {
    const updated = profile.skills.filter((s) => s !== skillToRemove);
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ service_skills: updated, services_offered: updated }),
      });
      if (res.ok) {
        setProfile((prev) => ({
          ...prev,
          skills: updated,
          services: updated.map((s) => ({ name: s, icon: Hammer })),
        }));
        toast.success(`Removed "${skillToRemove}".`);
      }
    } catch {
      toast.error("Failed to remove skill.");
    }
  };

  const handleAddNewSkill = async () => {
    const trimmed = newSkillToAdd.trim();
    if (!trimmed) {
      toast.error("Please enter a skill name.");
      return;
    }
    if (profile.skills.some((s) => s.toLowerCase() === trimmed.toLowerCase())) {
      toast.info(`"${trimmed}" is already added.`);
      return;
    }
    const updated = [...profile.skills, trimmed];
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ service_skills: updated, services_offered: updated }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        toast.error(json.error || "Failed to add skill.");
        return;
      }
      setProfile((prev) => ({
        ...prev,
        skills: updated,
        services: updated.map((s) => ({ name: s, icon: Hammer })),
      }));
      setNewSkillToAdd("");
      toast.success(`Skill "${trimmed}" added successfully!`);
    } catch {
      toast.error("Failed to add skill.");
    }
  };

  useEffect(() => {
    // 1. Try local session first for instant responsiveness (0ms hydration)
    if (typeof window !== "undefined") {
      const stored = sessionStorage.getItem("kt_user_session") || localStorage.getItem("kt_user_session");
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          setProfile((prev) => ({
            ...prev,
            name: parsed.fullName || parsed.display_name || prev.name,
            artisanId: parsed.artisanId || prev.artisanId,
            occupation: parsed.occupation || prev.occupation,
            phone: parsed.phone || prev.phone,
            email: parsed.email || prev.email,
            location: parsed.location || prev.location,
            experience: parsed.experience || prev.experience,
            aboutMe: parsed.bio || prev.aboutMe,
            avatar: parsed.avatarUrl || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(parsed.fullName || "Artisan")}`,
            skills: parsed.skills && parsed.skills.length > 0 ? parsed.skills : prev.skills,
          }));
        } catch {}
      }
    }

    // 2. Fetch live profile and authentic portfolio from API
    async function loadProfile() {
      try {
        const res = await fetch("/api/profile");
        if (res.ok) {
          const json = await res.json();
          if (json.success && json.data) {
            setProfile((prev) => ({
              ...prev,
              name: json.data.display_name || prev.name,
              artisanId: json.data.worker_id || json.data.id || prev.artisanId,
              aboutMe: json.data.about_me || json.data.introduction || prev.aboutMe,
              phone: json.data.contact_phone || prev.phone,
              email: json.data.contact_email || prev.email,
              location: json.data.general_location || prev.location,
              experience: json.data.experience_years || prev.experience,
              avatar: json.data.avatar_url || prev.avatar,
              skills: Array.isArray(json.data.service_skills) ? json.data.service_skills : (Array.isArray(prev.skills) ? prev.skills : []),
              services: (Array.isArray(json.data.service_skills) ? json.data.service_skills : []).map((sk: string) => ({
                name: sk,
                icon: Hammer,
              })),
              portfolio: json.data.recent_portfolio || [],
            }));
          }
        }
      } catch (err) {
        console.warn("Failed to load profile:", err);
      }
    }
    loadProfile();
  }, []);

  // Avatar upload
  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setProfile((prev) => ({ ...prev, avatar: url }));
      toast.success("Profile photo updated!");
    }
  };

  // Portfolio image upload
  const handlePortfolioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      const newWork = {
        id: `p-${Date.now()}`,
        title: file.name.replace(/\.[^/.]+$/, ""),
        image: url,
      };
      setProfile((prev) => ({
        ...prev,
        portfolio: [newWork, ...prev.portfolio],
      }));
      toast.success(`Added "${newWork.title}" to portfolio!`);
    }
  };

  const openModal = (type: string, initial: any) => {
    setActiveModal(type);
    setTempData(initial);
  };

  const saveModalData = async () => {
    if (!activeModal) return;

    let updated = { ...profile };

    if (activeModal === "about") {
      updated.aboutMe = tempData.aboutMe;
    } else if (activeModal === "contact") {
      updated.phone = tempData.phone;
      updated.email = tempData.email;
      updated.whatsapp = tempData.whatsapp;
    } else if (activeModal === "languages") {
      updated.languages = tempData.languages;
    } else if (activeModal === "profile") {
      updated.name = tempData.name;
      updated.location = tempData.location;
      updated.experience = tempData.experience;
    }

    setProfile(updated);
    setActiveModal(null);

    // Save to backend
    try {
      await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          display_name: updated.name,
          about_me: updated.aboutMe,
          contact_phone: updated.phone,
          contact_email: updated.email,
          general_location: updated.location,
          experience_years: updated.experience,
        }),
      });
      toast.success("Profile updated and persisted successfully!");
    } catch {
      toast.error("Error saving profile changes.");
    }
  };

  const handleGlobalSave = async () => {
    try {
      await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          display_name: profile.name,
          about_me: profile.aboutMe,
          contact_phone: profile.phone,
          contact_email: profile.email,
          general_location: profile.location,
          experience_years: profile.experience,
          profile_visibility: profile.visibility,
        }),
      });
      toast.success("All profile changes saved to database!");
    } catch {
      toast.error("Failed to save changes.");
    }
  };

  return (
    <div className="space-y-6 max-w-[1520px] mx-auto pb-16">
      {/* Hidden File Inputs */}
      <input
        ref={avatarInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleAvatarChange}
      />
      <input
        ref={portfolioInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handlePortfolioUpload}
      />

      {/* 1. Header matching carpernter UI 9.png */}
      <div className="space-y-1">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-[#EBF3D3] text-[#103B24] flex items-center justify-center shrink-0">
            <User className="w-4 h-4 stroke-[2]" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif text-[#103B24] tracking-tight">{translateText("My Profile")}</h1>
        </div>
        <p className="text-xs sm:text-sm text-[#103B24]/80 font-normal leading-relaxed">
          Manage your public profile, showcase your skills, work and contact details.
        </p>
      </div>

      {/* 2. Profile Hero Banner matching carpernter UI 9.png */}
      <section className="relative overflow-hidden rounded-3xl bg-linear-to-r from-[#FAF5ED] via-[#F8F1E7] to-[#E9DCB8] border border-[#E8DEC8] shadow-xs p-6 sm:p-7 flex flex-col justify-center min-h-[165px]">
        <div className="relative z-10 max-w-full lg:max-w-[58%] flex flex-col sm:flex-row items-center sm:items-start gap-5">
          {/* Avatar with Camera Button */}
          <div className="relative shrink-0">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-4 border-white shadow-md relative bg-[#FAF5ED]">
              <Image src={profile.avatar} alt={profile.name} fill className="object-cover" priority unoptimized />
            </div>
            <button
              type="button"
              onClick={() => avatarInputRef.current?.click()}
              className="absolute right-0 bottom-1 w-8 h-8 rounded-full bg-[#103B24] hover:bg-[#0c2e1c] text-white flex items-center justify-center shadow-md cursor-pointer transition-transform hover:scale-105 active:scale-95"
              title="Upload new profile photo"
            >
              <Camera className="w-4 h-4 text-[#CDE447]" />
            </button>
          </div>

          {/* Details & Actions */}
          <div className="space-y-3 grow text-center sm:text-left">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
              <h2 className="text-2xl sm:text-3xl font-serif text-[#103B24] font-bold tracking-tight">
                {profile.name}
              </h2>
              <button
                type="button"
                onClick={() => openModal("profile", { name: profile.name, location: profile.location, experience: profile.experience })}
                className="p-1 rounded-full text-[#103B24]/70 hover:text-[#103B24] hover:bg-white/50 cursor-pointer"
                title="Edit Name & Experience"
              >
                <Edit3 className="w-4 h-4 text-[#166534]" />
              </button>
            </div>

            {/* Badges */}
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 text-xs">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EBF3D3] text-[#103B24] font-bold">
                <Hammer className="w-3.5 h-3.5" />
                <span>{profile.occupation}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 text-[#103B24] font-semibold border border-[#E8DEC8]">
                <MapPin className="w-3.5 h-3.5 text-[#C56317]" />
                <span>{profile.location}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 text-[#103B24] font-semibold border border-[#E8DEC8]">
                <Calendar className="w-3.5 h-3.5 text-[#103B24]" />
                <span>{profile.experience}</span>
              </span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => openModal("profile", { name: profile.name, location: profile.location, experience: profile.experience })}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#103B24] hover:bg-[#0c2e1c] text-white font-bold text-xs transition-all shadow-sm active:scale-98 cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5 text-[#CDE447]" />
                <span>Edit Profile</span>
              </button>
              <Link
                href="/p/wp-primary"
                target="_blank"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-[#FAF5ED] text-[#103B24] border border-[#103B24]/30 font-semibold text-xs transition-all cursor-pointer shadow-2xs active:scale-98"
              >
                <Eye className="w-3.5 h-3.5 text-[#103B24]" />
                <span>Preview Public</span>
              </Link>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText("https://kaushaltrace.vercel.app/p/wp-primary");
                  toast.success("Profile link copied: https://kaushaltrace.vercel.app/p/wp-primary");
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#EBF3D3] hover:bg-[#dcedbe] text-[#103B24] border border-[#103B24]/20 font-semibold text-xs transition-all cursor-pointer shadow-2xs active:scale-98"
                title="Copy shareable link"
              >
                <Share2 className="w-3.5 h-3.5 text-[#103B24]" />
                <span>Share Link</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Curved Carpenter Photo with Green Swoop cleanly framed on the right */}
        <div className="absolute right-0 top-0 bottom-0 pointer-events-none hidden lg:flex items-center justify-end overflow-hidden w-[40%] max-w-[390px]">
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

      {/* 3. Main 3-Column Layout matching carpernter UI 9.png */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Column: About Me, Contact Details, Language Preference (~30% / 4 cols) */}
        <div className="lg:col-span-4 space-y-5">
          {/* About Me */}
          <div className="p-5 sm:p-6 rounded-3xl bg-white border border-[#E8DEC8] shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm text-[#103B24]">About Me</h3>
              <button
                type="button"
                onClick={() => openModal("about", { aboutMe: profile.aboutMe })}
                className="p-1 rounded-full text-gray-400 hover:text-[#103B24] cursor-pointer"
              >
                <Edit3 className="w-4 h-4 text-[#166534]" />
              </button>
            </div>
            <p className="text-xs text-[#103B24]/80 leading-relaxed font-normal">
              {profile.aboutMe}
            </p>
          </div>

          {/* Contact Details */}
          <div className="p-5 sm:p-6 rounded-3xl bg-white border border-[#E8DEC8] shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm text-[#103B24]">Contact Details</h3>
              <button
                type="button"
                onClick={() => openModal("contact", { phone: profile.phone, email: profile.email, whatsapp: profile.whatsapp })}
                className="p-1 rounded-full text-gray-400 hover:text-[#103B24] cursor-pointer"
              >
                <Edit3 className="w-4 h-4 text-[#166534]" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-[#103B24]">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#FAF5ED] text-[#103B24] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-[#103B24]" />
                </div>
                <span className="font-bold">{profile.phone}</span>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#FAF5ED] text-[#103B24] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-[#103B24]" />
                </div>
                <span className="font-bold truncate">{profile.email}</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#FAF5ED] text-[#103B24] flex items-center justify-center shrink-0">
                    <MessageSquare className="w-4 h-4 text-[#103B24]" />
                  </div>
                  <span className="font-bold">{profile.whatsapp}</span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-[#E8F5D8] text-[#166534] font-bold text-[10px]">
                  WhatsApp
                </span>
              </div>
            </div>
          </div>

          {/* Language Preference */}
          <div className="p-5 sm:p-6 rounded-3xl bg-white border border-[#E8DEC8] shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm text-[#103B24]">Language Preference</h3>
              <button
                type="button"
                onClick={() => openModal("languages", { languages: profile.languages })}
                className="p-1 rounded-full text-gray-400 hover:text-[#103B24] cursor-pointer"
              >
                <Edit3 className="w-4 h-4 text-[#166534]" />
              </button>
            </div>
            <div className="p-3 rounded-2xl bg-[#FAF5ED] border border-[#E8DEC8] flex items-center justify-between text-xs font-bold text-[#103B24]">
              <span>{profile.languages}</span>
              <Globe className="w-4 h-4 text-[#103B24]/50" />
            </div>
          </div>
        </div>

        {/* Middle Column: Services Offered, Service Skills, Recent Work Portfolio (~44% / 5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          {/* Services Offered */}
          <div className="p-5 sm:p-6 rounded-3xl bg-white border border-[#E8DEC8] shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm text-[#103B24]">Services Offered</h3>
              <button
                type="button"
                onClick={() => toast.info("Managing services list...")}
                className="p-1 rounded-full text-gray-400 hover:text-[#103B24] cursor-pointer"
              >
                <Edit3 className="w-4 h-4 text-[#166534]" />
              </button>
            </div>

            <div className="grid grid-cols-5 gap-2 text-center">
              {profile.services.map((srv) => (
                <div
                  key={srv.name}
                  className="p-2.5 rounded-2xl bg-[#FAF5ED] border border-[#E8DEC8]/80 flex flex-col items-center justify-center space-y-1 hover:border-[#103B24] transition-colors"
                >
                  <srv.icon className="w-5 h-5 text-[#C56317] stroke-[1.75]" />
                  <span className="text-[10px] font-bold text-[#103B24] leading-tight">
                    {srv.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Service Skills (Your Key Skills) */}
          <div className="p-5 sm:p-6 rounded-3xl bg-white border border-[#E8DEC8] shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm text-[#103B24]">Service Skills <span className="text-xs text-[#103B24]/60 font-normal">(Your Key Skills)</span></h3>
              <button
                type="button"
                onClick={() => setShowSkillManagerModal(true)}
                className="p-1 rounded-full text-gray-400 hover:text-[#103B24] cursor-pointer"
                title="Manage Key Skills"
              >
                <Edit3 className="w-4 h-4 text-[#166534]" />
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {profile.skills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#EBF3D3] text-[#103B24] font-bold text-xs shadow-2xs"
                >
                  <span>{skill}</span>
                  <Check className="w-3.5 h-3.5 text-[#166534] stroke-3" />
                </span>
              ))}
            </div>
          </div>

          {/* Recent Work Portfolio */}
          <div className="p-5 sm:p-6 rounded-3xl bg-white border border-[#E8DEC8] shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm text-[#103B24]">Recent Work Portfolio</h3>
              <div className="flex items-center gap-2">
                <Link href="/records" className="text-xs font-bold text-[#103B24] hover:underline">
                  View All Work →
                </Link>
                <button
                  type="button"
                  onClick={() => portfolioInputRef.current?.click()}
                  className="p-1 rounded-full text-gray-400 hover:text-[#103B24] cursor-pointer"
                  title="Add Photo to Portfolio"
                >
                  <Edit3 className="w-4 h-4 text-[#166534]" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {profile.portfolio.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl overflow-hidden border border-[#E8DEC8] bg-[#FAF5ED] group relative shadow-2xs"
                >
                  <div className="relative h-24 w-full bg-white">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="p-2 bg-white text-[10px] font-bold text-[#103B24] truncate">
                    {item.title}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Profile Completion, Profile Strength, Public Visibility (~28% / 3 cols) */}
        <div className="lg:col-span-3 space-y-5">
          {/* Profile Completion */}
          <div className="p-5 sm:p-6 rounded-3xl bg-white border border-[#E8DEC8] shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm text-[#103B24]">Profile Completion</h3>
              <span className="font-bold text-base text-[#103B24]">{profile.completion}%</span>
            </div>

            <div className="w-full h-2 rounded-full bg-[#FAF5ED] overflow-hidden border border-[#E8DEC8]">
              <div className="h-full bg-[#166534] rounded-full w-full" />
            </div>

            <div className="grid grid-cols-2 gap-2 text-[11px] text-[#103B24] pt-2">
              {[
                "Basic Information",
                "About Me",
                "Services & Skills",
                "Work Portfolio",
                "Contact Details",
                "Language Preference",
              ].map((item) => (
                <div key={item} className="flex items-center gap-1.5 font-medium truncate">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#166534] shrink-0" />
                  <span className="truncate">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Profile Strength */}
          <div className="p-5 sm:p-6 rounded-3xl bg-[#FAF5ED] border border-[#E8DEC8] shadow-xs space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#FDEBD9] text-[#C56317] flex items-center justify-center shrink-0">
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <h4 className="font-bold text-xs text-[#103B24]">Profile Strength</h4>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-[#E8F5D8] text-[#166534] font-bold text-xs">
                {profile.strength}
              </span>
            </div>
            <p className="text-[11px] text-[#103B24]/80 leading-relaxed font-normal">
              Your profile is complete, detailed and ready to attract more work opportunities.
            </p>
          </div>

          {/* Public Visibility Toggle */}
          <div className="p-5 sm:p-6 rounded-3xl bg-white border border-[#E8DEC8] shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4 text-[#103B24]" />
                <h4 className="font-bold text-xs text-[#103B24]">Public Visibility</h4>
              </div>
              {/* Toggle Switch */}
              <button
                type="button"
                onClick={() => setProfile((prev) => ({ ...prev, visibility: !prev.visibility }))}
                className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${
                  profile.visibility ? "bg-[#166534]" : "bg-gray-300"
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform absolute top-0.5 ${
                    profile.visibility ? "right-0.5" : "left-0.5"
                  }`}
                />
              </button>
            </div>
            <p className="text-[11px] text-[#103B24]/70 leading-relaxed">
              Your profile is live and visible to clients on KaushalTrace.
            </p>
            <button
              type="button"
              onClick={() => toast.info("Opening public profile view")}
              className="w-full py-2 px-3 rounded-full bg-white hover:bg-[#FAF5ED] border border-[#103B24]/30 text-[#103B24] text-xs font-bold flex items-center justify-center gap-1.5 shadow-2xs active:scale-98 cursor-pointer"
            >
              <span>View Public Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. Bottom Action Bar matching carpernter UI 9.png */}
      <section className="flex items-center justify-end gap-3 pt-4 border-t border-[#E8DEC8]">
        <button
          type="button"
          onClick={() => toast.info("Changes canceled.")}
          className="px-6 py-2.5 rounded-full bg-white hover:bg-[#FAF5ED] text-[#103B24] border border-[#E8DEC8] text-xs font-bold shadow-2xs transition-all cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleGlobalSave}
          className="inline-flex items-center gap-2 px-7 py-2.5 rounded-full bg-[#103B24] hover:bg-[#0c2e1c] text-white text-xs font-bold shadow-sm transition-all active:scale-98 cursor-pointer"
        >
          <Check className="w-4 h-4 text-[#CDE447] stroke-3" />
          <span>{translateText("Save Changes")}</span>
        </button>
      </section>

      {/* 5. Interactive Edit Modals */}
      {activeModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-[#E8DEC8] shadow-2xl w-full max-w-md p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#E8DEC8]">
              <div className="flex items-center gap-2">
                <Edit3 className="w-5 h-5 text-[#C56317]" />
                <h3 className="text-lg font-serif text-[#103B24]">
                  {activeModal === "about" && "Edit About Me"}
                  {activeModal === "contact" && "Edit Contact Details"}
                  {activeModal === "languages" && "Edit Languages"}
                  {activeModal === "profile" && "Edit Profile Basics"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="p-1 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3.5 text-xs text-[#103B24]">
              {activeModal === "about" && (
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="font-bold">About Me Summary</label>
                    <VoiceInputButton
                      onTranscript={(txt) => setTempData((prev: any) => ({ ...prev, aboutMe: prev.aboutMe ? `${prev.aboutMe} ${txt}` : txt }))}
                      size="sm"
                      ariaLabel="Voice input for about me"
                    />
                  </div>
                  <textarea
                    rows={5}
                    value={tempData.aboutMe}
                    onChange={(e) => setTempData({ ...tempData, aboutMe: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-[#E8DEC8] focus:border-[#103B24] outline-hidden leading-relaxed"
                  />
                </div>
              )}

              {activeModal === "contact" && (
                <>
                  <div>
                    <label className="font-bold block mb-1">Phone Number</label>
                    <div className="relative">
                      <input
                        type="text"
                        value={tempData.phone}
                        onChange={(e) => setTempData({ ...tempData, phone: e.target.value })}
                        className="w-full p-2.5 pr-9 rounded-xl border border-[#E8DEC8] focus:border-[#103B24] outline-hidden"
                      />
                      <div className="absolute right-1.5 top-1/2 -translate-y-1/2">
                        <VoiceInputButton
                          onTranscript={(txt) => setTempData((prev: any) => ({ ...prev, phone: txt.replace(/\s+/g, "") }))}
                          size="sm"
                          ariaLabel="Voice input for phone"
                        />
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="font-bold block mb-1">Email Address</label>
                    <div className="relative">
                      <input
                        type="email"
                        value={tempData.email}
                        onChange={(e) => setTempData({ ...tempData, email: e.target.value })}
                        className="w-full p-2.5 pr-9 rounded-xl border border-[#E8DEC8] focus:border-[#103B24] outline-hidden"
                      />
                      <div className="absolute right-1.5 top-1/2 -translate-y-1/2">
                        <VoiceInputButton
                          onTranscript={(txt) => setTempData((prev: any) => ({ ...prev, email: txt.replace(/\s+/g, "").toLowerCase() }))}
                          size="sm"
                          ariaLabel="Voice input for email"
                        />
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="font-bold block mb-1">WhatsApp Number</label>
                    <div className="relative">
                      <input
                        type="text"
                        value={tempData.whatsapp}
                        onChange={(e) => setTempData({ ...tempData, whatsapp: e.target.value })}
                        className="w-full p-2.5 pr-9 rounded-xl border border-[#E8DEC8] focus:border-[#103B24] outline-hidden"
                      />
                      <div className="absolute right-1.5 top-1/2 -translate-y-1/2">
                        <VoiceInputButton
                          onTranscript={(txt) => setTempData((prev: any) => ({ ...prev, whatsapp: txt.replace(/\s+/g, "") }))}
                          size="sm"
                          ariaLabel="Voice input for whatsapp"
                        />
                      </div>
                    </div>
                  </div>
                </>
              )}

              {activeModal === "languages" && (
                <div>
                  <label className="font-bold block mb-1">Preferred Languages (comma-separated)</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={tempData.languages}
                      onChange={(e) => setTempData({ ...tempData, languages: e.target.value })}
                      className="w-full p-2.5 pr-9 rounded-xl border border-[#E8DEC8] focus:border-[#103B24] outline-hidden"
                    />
                    <div className="absolute right-1.5 top-1/2 -translate-y-1/2">
                      <VoiceInputButton
                        onTranscript={(txt) => setTempData((prev: any) => ({ ...prev, languages: txt }))}
                        size="sm"
                        ariaLabel="Voice input for languages"
                      />
                    </div>
                  </div>
                </div>
              )}

              {activeModal === "profile" && (
                <>
                  <div>
                    <label className="font-bold block mb-1">Full Name</label>
                    <div className="relative">
                      <input
                        type="text"
                        value={tempData.name}
                        onChange={(e) => setTempData({ ...tempData, name: e.target.value })}
                        className="w-full p-2.5 pr-9 rounded-xl border border-[#E8DEC8] focus:border-[#103B24] outline-hidden"
                      />
                      <div className="absolute right-1.5 top-1/2 -translate-y-1/2">
                        <VoiceInputButton
                          onTranscript={(txt) => setTempData((prev: any) => ({ ...prev, name: txt }))}
                          size="sm"
                          ariaLabel="Voice input for full name"
                        />
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="font-bold block mb-1">General Location</label>
                    <div className="relative">
                      <input
                        type="text"
                        value={tempData.location}
                        onChange={(e) => setTempData({ ...tempData, location: e.target.value })}
                        className="w-full p-2.5 pr-9 rounded-xl border border-[#E8DEC8] focus:border-[#103B24] outline-hidden"
                      />
                      <div className="absolute right-1.5 top-1/2 -translate-y-1/2">
                        <VoiceInputButton
                          onTranscript={(txt) => setTempData((prev: any) => ({ ...prev, location: txt }))}
                          size="sm"
                          ariaLabel="Voice input for location"
                        />
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="font-bold block mb-1">Experience</label>
                    <div className="relative">
                      <input
                        type="text"
                        value={tempData.experience}
                        onChange={(e) => setTempData({ ...tempData, experience: e.target.value })}
                        className="w-full p-2.5 pr-9 rounded-xl border border-[#E8DEC8] focus:border-[#103B24] outline-hidden"
                      />
                      <div className="absolute right-1.5 top-1/2 -translate-y-1/2">
                        <VoiceInputButton
                          onTranscript={(txt) => setTempData((prev: any) => ({ ...prev, experience: txt }))}
                          size="sm"
                          ariaLabel="Voice input for experience"
                        />
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-[#E8DEC8]">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="px-4 py-2 rounded-xl border border-[#E8DEC8] text-xs font-semibold text-[#103B24] hover:bg-[#FAF5ED] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={saveModalData}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#103B24] hover:bg-[#0c2e1c] text-white text-xs font-bold shadow-sm cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                Apply Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Skill Manager Modal */}
      {showSkillManagerModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-[#E8DEC8] space-y-5">
            <div className="flex items-center justify-between border-b border-[#E8DEC8] pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#FAF5ED] border border-[#E8DEC8] flex items-center justify-center text-[#103B24]">
                  <Hammer className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-[#103B24]">Manage Key Skills</h3>
                  <p className="text-xs text-[#103B24]/70">Add or remove skills displayed on your artisan profile.</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowSkillManagerModal(false)}
                className="p-1 rounded-full text-gray-400 hover:text-gray-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Current Skills list */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#103B24] block">Your Current Trade Skills:</label>
              <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto p-2 bg-[#FAF5ED] rounded-2xl border border-[#E8DEC8]">
                {profile.skills.length === 0 ? (
                  <p className="text-xs text-[#103B24]/60 italic p-2">No skills added yet. Add your trade skills below.</p>
                ) : (
                  profile.skills.map((sk) => (
                    <span
                      key={sk}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E8DEC8] text-[#103B24] text-xs font-semibold shadow-2xs"
                    >
                      <span>{sk}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveSkill(sk)}
                        className="text-gray-400 hover:text-rose-600 cursor-pointer font-bold ml-1 text-sm"
                        title="Remove Skill"
                      >
                        ×
                      </button>
                    </span>
                  ))
                )}
              </div>
            </div>

            {/* Add New Skill Input */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#103B24] block">Add New Skill:</label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="e.g. Wood Carving, Wardrobe Assembly..."
                  value={newSkillToAdd}
                  onChange={(e) => setNewSkillToAdd(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddNewSkill();
                    }
                  }}
                  className="grow px-3.5 py-2.5 rounded-xl border border-[#E8DEC8] text-xs text-[#103B24] bg-white focus:outline-none focus:border-[#103B24]"
                />
                <button
                  type="button"
                  onClick={handleAddNewSkill}
                  className="px-4 py-2.5 rounded-xl bg-[#103B24] hover:bg-[#0c2e1c] text-white text-xs font-bold shadow-xs transition-colors shrink-0 cursor-pointer"
                >
                  Add Skill
                </button>
              </div>
            </div>

            <div className="pt-2 border-t border-[#E8DEC8] flex justify-end">
              <button
                type="button"
                onClick={() => setShowSkillManagerModal(false)}
                className="px-5 py-2 rounded-xl bg-[#FAF5ED] border border-[#E8DEC8] text-xs font-bold text-[#103B24] hover:bg-[#E8DEC8] transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
