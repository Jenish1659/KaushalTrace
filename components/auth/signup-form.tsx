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
  Award
} from "lucide-react";
import { toast } from "sonner";
import { PasswordField } from "./password-field";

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
            Artisan Registration • Step {step} of 4
          </span>
          <span className="text-xs font-semibold text-[#4D6354]">
            {step === 1 && "Identity"}
            {step === 2 && "Trade & City"}
            {step === 3 && "Craft Skills"}
            {step === 4 && "Language & Bio"}
          </span>
        </div>

        <h1 id="auth-title" className="text-2xl sm:text-3xl font-extrabold text-[#112419] tracking-tight">
          {step === 1 && <>Create Your <em>Artisan Account</em></>}
          {step === 2 && <>Your <em>Craft & Location</em></>}
          {step === 3 && <>Tag Your <em>Craft Skills</em></>}
          {step === 4 && <>Final <em>Craft Details</em></>}
        </h1>

        <p className="auth-card__intro text-xs sm:text-sm text-[#4D6354]">
          {step === 1 && "Turn your authentic daily woodworking projects into verified skills."}
          {step === 2 && "Where do you practice your woodworking trade?"}
          {step === 3 && "Select skills to submit for official craftsman verification."}
          {step === 4 && "Set your primary working language and craftsmanship bio."}
        </p>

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
            <div className="auth-field">
              <label className="sr-only" htmlFor="full-name">Full Name</label>
              <UserRound aria-hidden="true" className="w-5 h-5 text-[#103B24]" />
              <input 
                id="full-name" 
                placeholder="Your Full Name (e.g. Mohan Lal, Rajesh Sharma)" 
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required 
              />
            </div>

            <div className="auth-field">
              <label className="sr-only" htmlFor="phone-number">Mobile / WhatsApp Number</label>
              <Phone aria-hidden="true" className="w-5 h-5 text-[#103B24]" />
              <input 
                id="phone-number" 
                type="tel"
                placeholder="Mobile / WhatsApp (+91 98765 43210)" 
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required 
              />
            </div>

            <div className="auth-field">
              <label className="sr-only" htmlFor="signup-email">Email Address</label>
              <Mail aria-hidden="true" className="w-5 h-5 text-[#103B24]" />
              <input 
                id="signup-email" 
                type="email" 
                placeholder="Email Address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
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
            <span>Next: Trade & Location</span>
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
                <span>Primary Occupation / Trade</span>
              </label>
              <select
                value={occupation}
                onChange={(e) => setOccupation(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl bg-white border border-[#E8DEC8] text-xs font-bold text-[#112419] focus:outline-hidden focus:border-[#103B24] shadow-2xs cursor-pointer"
              >
                {OCCUPATIONS.map((occ) => (
                  <option key={occ} value={occ}>{occ}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="text-xs font-bold text-[#112419] mb-1.5 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#103B24]" />
                  <span>City</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Jaipur"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-white border border-[#E8DEC8] text-xs font-bold text-[#112419] focus:outline-hidden focus:border-[#103B24]"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#112419] mb-1.5 flex items-center gap-1.5">
                  <Globe2 className="w-4 h-4 text-[#103B24]" />
                  <span>State</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Rajasthan"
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
                <span>Years of Woodworking Experience</span>
              </label>
              <select
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl bg-white border border-[#E8DEC8] text-xs font-bold text-[#112419] focus:outline-hidden focus:border-[#103B24] shadow-2xs cursor-pointer"
              >
                {EXPERIENCE_OPTIONS.map((exp) => (
                  <option key={exp} value={exp}>{exp}</option>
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
              <span>Back</span>
            </button>
            <button 
              type="submit" 
              className="grow py-3 px-5 rounded-2xl bg-[#103B24] hover:bg-[#0c2e1c] text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md active:scale-98 cursor-pointer"
            >
              <span>Next: Select Skills ({selectedSkills.length})</span>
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
                Select Skills You Practice ({selectedSkills.length} selected):
              </span>
              <span className="text-[11px] text-[#4D6354]">Tap to toggle</span>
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
                    <span>{skill}</span>
                  </button>
                );
              })}
            </div>

            {/* Add Custom Skill */}
            <form onSubmit={handleAddCustomSkill} className="flex items-center gap-2 pt-1">
              <input
                type="text"
                placeholder="Add other woodworking skill..."
                value={customSkill}
                onChange={(e) => setCustomSkill(e.target.value)}
                className="grow px-3.5 py-2 rounded-xl bg-white border border-[#E8DEC8] text-xs text-[#112419] placeholder:text-[#4D6354]/60 focus:outline-hidden focus:border-[#103B24]"
              />
              <button
                type="submit"
                className="px-3.5 py-2 rounded-xl bg-[#FAF7F2] hover:bg-[#F2ECE1] border border-[#E8DEC8] text-xs font-bold text-[#112419] cursor-pointer"
              >
                + Add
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
              <span>Back</span>
            </button>
            <button 
              type="button"
              onClick={handleStep3Next}
              className="grow py-3 px-5 rounded-2xl bg-[#103B24] hover:bg-[#0c2e1c] text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md active:scale-98 cursor-pointer"
            >
              <span>Next: Language & Bio</span>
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
                <span>Preferred Working Language</span>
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
              <label className="text-xs font-bold text-[#112419] mb-1.5 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#C56317]" />
                <span>Craft Bio / Introduction (Optional)</span>
              </label>
              <textarea
                rows={3}
                placeholder="Tell clients about your craft (e.g. Master carpenter with 8+ years making custom teak tables, modular wardrobes, and traditional joinery)."
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full p-3.5 rounded-2xl bg-white border border-[#E8DEC8] text-xs text-[#112419] focus:outline-hidden focus:border-[#103B24] leading-relaxed resize-none"
              />
            </div>

            {/* Verification Notice Card */}
            <div className="p-3.5 rounded-2xl bg-[#EDF5F0] border border-[#103B24]/20 flex items-start gap-2.5 text-xs text-[#103B24]">
              <ShieldCheck className="w-4 h-4 text-[#103B24] shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <span className="font-bold">Real Admin Verification Pipeline:</span>
                <p className="text-[11px] text-[#103B24]/80 leading-normal">
                  Your registration will immediately dispatch a real verification request to the Admin Queue. Your brand-new dashboard will initialize at zero data ready for your work records.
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
              <span>Back</span>
            </button>
            <button 
              type="submit" 
              disabled={loading}
              className="grow py-3 px-5 rounded-2xl bg-[#103B24] hover:bg-[#0c2e1c] text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md active:scale-98 cursor-pointer disabled:opacity-70"
            >
              <span>{loading ? "Registering & Dispatching Request..." : "Complete Signup & Enter Dashboard"}</span>
              <ArrowRight className="w-4 h-4 text-[#CDE447]" />
            </button>
          </div>
        </form>
      )}

      {/* Switch to login */}
      <p className="auth-card__switch text-xs text-[#4D6354] text-center mt-4">
        Already have an artisan account? <Link href="/login" className="text-[#103B24] font-bold hover:underline">Login</Link>
      </p>
    </>
  );
}
