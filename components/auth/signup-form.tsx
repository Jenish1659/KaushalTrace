"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  ArrowRight, 
  ArrowLeft, 
  Mail, 
  UserRound, 
  Phone, 
  MapPin, 
  Briefcase, 
  Hammer, 
  Check, 
  Plus, 
  Sparkles,
  Globe2,
  ShieldCheck,
  Award,
  Mic
} from "lucide-react";
import { toast } from "sonner";
import { PasswordField } from "./password-field";
import { useLanguage } from "@/lib/i18n/language-context";
import { useVoiceFormAssistant, FormFieldStep } from "@/lib/hooks/use-voice-form-assistant";
import { VoiceFormAssistantHUD } from "@/components/ui/voice-form-assistant-hud";
import { VoiceInputButton } from "@/components/ui/voice-input-button";

const MASTER_SKILLS = [
  "Table Assembly",
  "Furniture Repair",
  "Wood Cutting",
  "Installation",
  "Wood Finishing",
  "Custom Furniture",
  "Wardrobe Installation",
  "Wood Carving",
  "Dovetail Joinery",
  "Mortise & Tenon",
  "Cabinetry",
  "Chair Repair",
];

const OCCUPATIONS = [
  "Master Carpenter",
  "Furniture Maker",
  "Wood Carving Artisan",
  "Joinery & Framing Specialist",
  "Finishing & Polish Specialist",
  "Wood Designer",
];

const EXPERIENCE_OPTIONS = [
  "1-2 Years (Developing)",
  "3-5 Years (Practicing Artisan)",
  "6-9 Years (Skilled Craftsman)",
  "10+ Years (Master Craftsman)",
];

const LANGUAGES = [
  { code: "hi", name: "Hindi (हिन्दी)" },
  { code: "en", name: "English" },
  { code: "gu", name: "Gujarati (ગુજરાતી)" },
  { code: "mr", name: "Marathi (मराठी)" },
  { code: "bn", name: "Bengali (বাংলা)" },
];

export function SignupForm() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  // Step 1: Credentials & Identity
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Step 2: Trade & Location
  const [occupation, setOccupation] = useState("Master Carpenter");
  const [city, setCity] = useState("Jaipur");
  const [stateName, setStateName] = useState("Rajasthan");
  const [experience, setExperience] = useState("3-5 Years (Practicing Artisan)");

  // Step 3: Skills
  const [selectedSkills, setSelectedSkills] = useState<string[]>([
    "Table Assembly",
    "Furniture Repair",
    "Wood Cutting",
    "Installation",
  ]);
  const [customSkill, setCustomSkill] = useState("");

  // Step 4: Language & Bio
  const [language, setLanguage] = useState("hi");
  const [bio, setBio] = useState("");

  const { t, questions, translateText } = useLanguage();
  const assistant = useVoiceFormAssistant();

  const signupVoiceSteps: FormFieldStep[] = [
    {
      id: "full-name",
      label: t("lblFullName"),
      question: questions.fullName,
      value: fullName,
      onValueRecorded: (val) => setFullName(val),
    },
    {
      id: "phone-number",
      label: t("lblPhone"),
      question: questions.phone,
      value: phone,
      onValueRecorded: (val) => setPhone(val.replace(/\D/g, "")),
    },
    {
      id: "signup-email",
      label: t("lblEmail"),
      question: questions.email,
      value: email,
      onValueRecorded: (val) => setEmail(val.toLowerCase().replace(/\s/g, "")),
    },
    {
      id: "new-password",
      label: t("lblPassword"),
      question: questions.passwordNotice,
      isPassword: true,
      onValueRecorded: () => {},
    },
    {
      id: "city-input",
      label: t("lblCity"),
      question: questions.city,
      value: city,
      onValueRecorded: (val) => setCity(val),
    },
    {
      id: "state-input",
      label: t("lblState"),
      question: questions.state,
      value: stateName,
      onValueRecorded: (val) => setStateName(val),
    },
    {
      id: "bio-input",
      label: t("lblBio"),
      question: questions.bio,
      value: bio,
      onValueRecorded: (val) => setBio(val),
    },
  ];

  const toggleSkill = (skill: string) => {
    if (selectedSkills.includes(skill)) {
      if (selectedSkills.length === 1) {
        toast.info("Please keep at least 1 primary skill.");
        return;
      }
      setSelectedSkills(selectedSkills.filter((s) => s !== skill));
    } else {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  const handleAddCustomSkill = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = customSkill.trim();
    if (!trimmed) return;
    if (selectedSkills.some((s) => s.toLowerCase() === trimmed.toLowerCase())) {
      toast.info("Skill already added.");
      return;
    }
    setSelectedSkills([...selectedSkills, trimmed]);
    setCustomSkill("");
  };

  const handleStep1Next = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      toast.error("Please enter your full name.");
      return;
    }
    if (!phone.trim()) {
      toast.error("Please enter your mobile/WhatsApp number.");
      return;
    }
    if (!email.trim()) {
      toast.error("Please enter your email address.");
      return;
    }
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters.");
      return;
    }
    if (password !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }
    setStep(2);
  };

  const handleStep2Next = (e: React.FormEvent) => {
    e.preventDefault();
    if (!city.trim() || !stateName.trim()) {
      toast.error("Please enter your city and state.");
      return;
    }
    setStep(3);
  };

  const handleStep3Next = () => {
    if (selectedSkills.length === 0) {
      toast.error("Please select at least 1 craft skill.");
      return;
    }
    setStep(4);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const location = `${city.trim()}, ${stateName.trim()}`;
      const defaultBio = bio.trim() || `Professional ${occupation} based in ${location} with ${experience}. Specializing in ${selectedSkills.slice(0, 3).join(", ")}.`;

      const payload = {
        fullName: fullName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        password,
        occupation,
        city: city.trim(),
        state: stateName.trim(),
        experience,
        skills: selectedSkills,
        bio: defaultBio,
      };

      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Registration failed on server.");
      }

      if (typeof window !== "undefined") {
        localStorage.setItem("kt_user_session", JSON.stringify(data.user));
      }

      const assignedId = data.user?.artisanId || "KT-ART-0000001";
      toast.success("Artisan Account Created!", {
        description: `Your unique Artisan ID is ${assignedId}. Opening your dashboard...`,
      });

      setTimeout(() => {
        router.push("/dashboard");
      }, 800);
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Could not complete registration. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Header and Step Progress */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold tracking-wider uppercase text-[#103B24] bg-[#E8F2EC] px-2.5 py-0.5 rounded-full">
            {translateText("Artisan Registration")} • {translateText("Step")} {step} {translateText("of")} 4
          </span>
          <span className="text-xs font-semibold text-[#4D6354]">
            {step === 1 && translateText("Identity")}
            {step === 2 && translateText("Trade & City")}
            {step === 3 && translateText("Craft Skills")}
            {step === 4 && translateText("Language & Bio")}
          </span>
        </div>

        <h1 id="auth-title" className="text-2xl sm:text-3xl font-extrabold text-[#112419] tracking-tight">
          {step === 1 && <>{translateText("Create Your")} <em>{translateText("Artisan Account")}</em></>}
          {step === 2 && <>{translateText("Your")} <em>{translateText("Craft & Location")}</em></>}
          {step === 3 && <>{translateText("Tag Your")} <em>{translateText("Craft Skills")}</em></>}
          {step === 4 && <>{translateText("Final")} <em>{translateText("Craft Details")}</em></>}
        </h1>

        <p className="auth-card__intro text-xs sm:text-sm text-[#4D6354]">
          {step === 1 && translateText("Turn your authentic daily woodworking projects into verified skills.")}
          {step === 2 && translateText("Where do you practice your woodworking trade?")}
          {step === 3 && translateText("Select skills to submit for official craftsman verification.")}
          {step === 4 && translateText("Set your primary working language and craftsmanship bio.")}
        </p>

        {/* Fill with Voice Assistant Banner */}
        <div className="p-3 rounded-2xl bg-linear-to-r from-[#103B24]/10 via-[#FAF5ED] to-[#C56317]/10 border border-[#E8DEC8] flex items-center justify-between gap-3 shadow-xs mt-3">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-[#103B24] text-[#CDE447] flex items-center justify-center shrink-0">
              <Mic className="w-3.5 h-3.5" />
            </div>
            <div className="space-y-0.5">
              <p className="text-xs font-bold text-[#103B24]">{t("voiceAssistantTitle")}</p>
              <p className="text-[10px] text-[#103B24]/70">{t("voiceAssistantSubtitle")}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => assistant.startAssistant(signupVoiceSteps)}
            className="px-3 py-1.5 rounded-xl bg-[#103B24] hover:bg-[#0c2f1c] text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer shrink-0"
          >
            <Sparkles className="w-3 h-3 text-[#CDE447]" />
            <span>{t("startVoiceAssistant")}</span>
          </button>
        </div>

        {/* 4-Step Progress Bar */}
        <div className="w-full bg-[#E8DEC8]/50 h-1.5 rounded-full overflow-hidden mt-2">
          <div 
            className="bg-[#103B24] h-full transition-all duration-300 rounded-full"
            style={{ width: `${(step / 4) * 100}%` }}
          />
        </div>
      </div>

      {/* STEP 1: Account Credentials & Identity */}
      {step === 1 && (
        <form className="auth-form mt-4 space-y-3.5" onSubmit={handleStep1Next}>
          <div className="auth-fields space-y-2.5">
            <div className="auth-field relative">
              <label className="sr-only" htmlFor="full-name">{translateText("Full Name")}</label>
              <UserRound aria-hidden="true" className="w-5 h-5 text-[#103B24]" />
              <input 
                id="full-name" 
                placeholder={translateText("Your Full Name (e.g. Mohan Lal, Rajesh Sharma)")} 
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required 
                className="pr-10"
              />
              <div className="absolute right-2 inset-y-0 flex items-center">
                <VoiceInputButton onTranscript={(txt) => setFullName(txt)} size="sm" />
              </div>
            </div>

            <div className="auth-field relative">
              <label className="sr-only" htmlFor="phone-number">{translateText("Mobile / WhatsApp Number")}</label>
              <Phone aria-hidden="true" className="w-5 h-5 text-[#103B24]" />
              <input 
                id="phone-number" 
                type="tel"
                placeholder={translateText("Mobile / WhatsApp (+91 98765 43210)")} 
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required 
                className="pr-10"
              />
              <div className="absolute right-2 inset-y-0 flex items-center">
                <VoiceInputButton onTranscript={(txt) => setPhone(txt.replace(/\D/g, ""))} size="sm" />
              </div>
            </div>

            <div className="auth-field relative">
              <label className="sr-only" htmlFor="signup-email">{translateText("Email Address")}</label>
              <Mail aria-hidden="true" className="w-5 h-5 text-[#103B24]" />
              <input 
                id="signup-email" 
                type="email" 
                placeholder={translateText("Email Address")} 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
                className="pr-10"
              />
              <div className="absolute right-2 inset-y-0 flex items-center">
                <VoiceInputButton onTranscript={(txt) => setEmail(txt.toLowerCase().replace(/\s/g, ""))} size="sm" />
              </div>
            </div>

            <PasswordField 
              id="new-password" 
              label="New password" 
              placeholder="Create Password (min 6 chars)" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <PasswordField 
              id="confirm-password" 
              label="Password confirmation" 
              placeholder="Confirm Password" 
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>

          <button 
            type="submit" 
            className="w-full py-3.5 px-5 rounded-2xl bg-[#103B24] hover:bg-[#0c2e1c] text-white font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-md active:scale-98 cursor-pointer"
          >
            <span>{translateText("Next")}: {translateText("Trade & Location")}</span>
            <ArrowRight className="w-4 h-4 text-[#CDE447]" />
          </button>
        </form>
      )}

      {/* STEP 2: Trade & Location */}
      {step === 2 && (
        <form className="auth-form mt-4 space-y-4" onSubmit={handleStep2Next}>
          <div className="space-y-3">
            <div>
              <label className="text-xs font-bold text-[#112419] mb-1.5 flex items-center gap-1.5">
                <Briefcase className="w-4 h-4 text-[#C56317]" />
                <span>{translateText("Primary Occupation / Trade")}</span>
              </label>
              <select
                value={occupation}
                onChange={(e) => setOccupation(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl bg-white border border-[#E8DEC8] text-xs font-bold text-[#112419] focus:outline-hidden focus:border-[#103B24] shadow-2xs cursor-pointer"
              >
                {OCCUPATIONS.map((occ) => (
                  <option key={occ} value={occ}>{translateText(occ)}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-[#112419] flex items-center gap-1.5" htmlFor="city-input">
                    <MapPin className="w-4 h-4 text-[#103B24]" />
                    <span>{translateText("City")}</span>
                  </label>
                  <VoiceInputButton onTranscript={(txt) => setCity(txt)} size="sm" />
                </div>
                <input
                  id="city-input"
                  type="text"
                  placeholder={translateText("e.g. Jaipur")}
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-white border border-[#E8DEC8] text-xs font-bold text-[#112419] focus:outline-hidden focus:border-[#103B24]"
                  required
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-[#112419] flex items-center gap-1.5" htmlFor="state-input">
                    <Globe2 className="w-4 h-4 text-[#103B24]" />
                    <span>{translateText("State")}</span>
                  </label>
                  <VoiceInputButton onTranscript={(txt) => setStateName(txt)} size="sm" />
                </div>
                <input
                  id="state-input"
                  type="text"
                  placeholder={translateText("e.g. Rajasthan")}
                  value={stateName}
                  onChange={(e) => setStateName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-white border border-[#E8DEC8] text-xs font-bold text-[#112419] focus:outline-hidden focus:border-[#103B24]"
                  required
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-[#112419] mb-1.5 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-[#7FA628]" />
                <span>{translateText("Years of Woodworking Experience")}</span>
              </label>
              <select
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl bg-white border border-[#E8DEC8] text-xs font-bold text-[#112419] focus:outline-hidden focus:border-[#103B24] shadow-2xs cursor-pointer"
              >
                {EXPERIENCE_OPTIONS.map((exp) => (
                  <option key={exp} value={exp}>{translateText(exp)}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center gap-2 pt-2">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="py-3 px-4 rounded-2xl border border-[#E8DEC8] bg-white text-[#112419] font-bold text-xs flex items-center gap-1.5 hover:bg-[#FAF7F2] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{translateText("Back")}</span>
            </button>
            <button 
              type="submit" 
              className="grow py-3 px-5 rounded-2xl bg-[#103B24] hover:bg-[#0c2e1c] text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md active:scale-98 cursor-pointer"
            >
              <span>{translateText("Next")}: {translateText("Select Skills")} ({selectedSkills.length})</span>
              <ArrowRight className="w-4 h-4 text-[#CDE447]" />
            </button>
          </div>
        </form>
      )}

      {/* STEP 3: Skills Intake */}
      {step === 3 && (
        <div className="auth-form mt-4 space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#112419]">
                {translateText("Select Skills You Practice")} ({selectedSkills.length} {translateText("selected")}):
              </span>
              <span className="text-[11px] text-[#4D6354]">{translateText("Tap to toggle")}</span>
            </div>

            {/* Interactive Skill Chips */}
            <div className="flex flex-wrap gap-2 max-h-56 overflow-y-auto pr-1">
              {MASTER_SKILLS.map((skill) => {
                const isSelected = selectedSkills.includes(skill);
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => toggleSkill(skill)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#103B24] text-white shadow-xs border border-[#103B24]"
                        : "bg-white text-[#112419] border border-[#E8DEC8] hover:bg-[#FAF7F2]"
                    }`}
                  >
                    {isSelected ? (
                      <Check className="w-3.5 h-3.5 text-[#CDE447]" />
                    ) : (
                      <Plus className="w-3.5 h-3.5 text-[#4D6354]" />
                    )}
                    <span>{translateText(skill)}</span>
                  </button>
                );
              })}
            </div>

            {/* Add Custom Skill */}
            <form onSubmit={handleAddCustomSkill} className="flex items-center gap-2 pt-1 relative">
              <input
                id="custom-skill-input"
                type="text"
                placeholder={translateText("Add other woodworking skill...")}
                value={customSkill}
                onChange={(e) => setCustomSkill(e.target.value)}
                className="grow pl-3.5 pr-10 py-2 rounded-xl bg-white border border-[#E8DEC8] text-xs text-[#112419] placeholder:text-[#4D6354]/60 focus:outline-hidden focus:border-[#103B24]"
              />
              <div className="absolute right-18 inset-y-0 flex items-center">
                <VoiceInputButton onTranscript={(txt) => setCustomSkill(txt)} size="sm" />
              </div>
              <button
                type="submit"
                className="px-3.5 py-2 rounded-xl bg-[#FAF7F2] hover:bg-[#F2ECE1] border border-[#E8DEC8] text-xs font-bold text-[#112419] cursor-pointer"
              >
                + {translateText("Add")}
              </button>
            </form>
          </div>

          <div className="flex items-center gap-2 pt-2">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="py-3 px-4 rounded-2xl border border-[#E8DEC8] bg-white text-[#112419] font-bold text-xs flex items-center gap-1.5 hover:bg-[#FAF7F2] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{translateText("Back")}</span>
            </button>
            <button 
              type="button"
              onClick={handleStep3Next}
              className="grow py-3 px-5 rounded-2xl bg-[#103B24] hover:bg-[#0c2e1c] text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md active:scale-98 cursor-pointer"
            >
              <span>{translateText("Next")}: {translateText("Language & Bio")}</span>
              <ArrowRight className="w-4 h-4 text-[#CDE447]" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: Language & Bio + Submit */}
      {step === 4 && (
        <form className="auth-form mt-4 space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-3">
            <div>
              <label className="text-xs font-bold text-[#112419] mb-1.5 flex items-center gap-1.5">
                <Globe2 className="w-4 h-4 text-[#103B24]" />
                <span>{translateText("Preferred Working Language")}</span>
              </label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl bg-white border border-[#E8DEC8] text-xs font-bold text-[#112419] focus:outline-hidden focus:border-[#103B24] shadow-2xs cursor-pointer"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>{lang.name}</option>
                ))}
              </select>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-bold text-[#112419] flex items-center gap-1.5" htmlFor="bio-input">
                  <Sparkles className="w-4 h-4 text-[#C56317]" />
                  <span>{translateText("Craft Bio / Introduction (Optional)")}</span>
                </label>
                <VoiceInputButton onTranscript={(txt) => setBio(bio ? `${bio} ${txt}` : txt)} size="sm" />
              </div>
              <textarea
                id="bio-input"
                rows={3}
                placeholder={translateText("Tell clients about your craft (e.g. Master carpenter with 8+ years making custom teak tables, modular wardrobes, and traditional joinery).")}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full p-3.5 rounded-2xl bg-white border border-[#E8DEC8] text-xs text-[#112419] focus:outline-hidden focus:border-[#103B24] leading-relaxed resize-none"
              />
            </div>

            {/* Verification Notice Card */}
            <div className="p-3.5 rounded-2xl bg-[#EDF5F0] border border-[#103B24]/20 flex items-start gap-2.5 text-xs text-[#103B24]">
              <ShieldCheck className="w-4 h-4 text-[#103B24] shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <span className="font-bold">{translateText("Real Admin Verification Pipeline")}:</span>
                <p className="text-[11px] text-[#103B24]/80 leading-normal">
                  {translateText("Your registration will immediately dispatch a real verification request to the Admin Queue. Your brand-new dashboard will initialize at zero data ready for your work records.")}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 pt-2">
            <button
              type="button"
              onClick={() => setStep(3)}
              className="py-3 px-4 rounded-2xl border border-[#E8DEC8] bg-white text-[#112419] font-bold text-xs flex items-center gap-1.5 hover:bg-[#FAF7F2] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{translateText("Back")}</span>
            </button>
            <button 
              type="submit" 
              disabled={loading}
              className="grow py-3 px-5 rounded-2xl bg-[#103B24] hover:bg-[#0c2e1c] text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md active:scale-98 cursor-pointer disabled:opacity-70"
            >
              <span>{loading ? "..." : translateText("Complete Registration")}</span>
              <ArrowRight className="w-4 h-4 text-[#CDE447]" />
            </button>
          </div>
        </form>
      )}

      {/* Switch to login */}
      <p className="auth-card__switch text-xs text-[#4D6354] text-center mt-4">
        {translateText("Already have an account?")} <Link href="/login" className="text-[#103B24] font-bold hover:underline">{translateText("Login")}</Link>
      </p>

      {/* Floating Conversational Voice Form Assistant HUD */}
      <VoiceFormAssistantHUD {...assistant} />
    </>
  );
}
