"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { PhotoFrame } from "@/components/shared/curved-image";
import { 
  User, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  Image as ImageIcon, 
  ShieldCheck, 
  Briefcase, 
  Search 
} from "lucide-react";
import { ImagePlaceholder } from "@/components/shared/image-placeholder";
import { toast } from "sonner";

export default function RegisterPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    setLoading(true);
    toast.success("Account created successfully!", {
      description: "Welcome to KaushalTrace. Let's set up your profile...",
    });
    setTimeout(() => {
      router.push("/onboarding/language");
    }, 800);
  };

  return (
    <>
      {/* Left Column: Register Form (Reference: Signup page.png) */}
      <div className="lg:col-span-6 p-8 md:p-12 flex flex-col justify-center space-y-5">
        <div className="space-y-2">
          <h1 className="text-3xl md:text-4xl font-serif text-[#103B24]">
            Create Your <span className="text-[#C56317]">Account</span>
          </h1>
          <p className="text-sm text-[#103B24]/70">
            Start your journey to build a verified skill profile
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {/* Full Name input */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#103B24]">
              Full Name
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#103B24]/40">
                <User className="w-4 h-4" />
              </div>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Full Name"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#E4D5BC] text-[#103B24] placeholder:text-[#103B24]/40 text-sm focus:outline-none focus:ring-2 focus:ring-[#103B24]/20 focus:border-[#103B24] transition-all"
              />
            </div>
          </div>

          {/* Email input */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#103B24]">
              Email Address
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#103B24]/40">
                <Mail className="w-4 h-4" />
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#E4D5BC] text-[#103B24] placeholder:text-[#103B24]/40 text-sm focus:outline-none focus:ring-2 focus:ring-[#103B24]/20 focus:border-[#103B24] transition-all"
              />
            </div>
          </div>

          {/* Password input */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#103B24]">
              Create Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#103B24]/40">
                <Lock className="w-4 h-4" />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create Password"
                className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-white border border-[#E4D5BC] text-[#103B24] placeholder:text-[#103B24]/40 text-sm focus:outline-none focus:ring-2 focus:ring-[#103B24]/20 focus:border-[#103B24] transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[#103B24]/40 hover:text-[#103B24] transition-colors"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4 text-emerald-800" />}
              </button>
            </div>
          </div>

          {/* Confirm Password input */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#103B24]">
              Confirm Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#103B24]/40">
                <Lock className="w-4 h-4" />
              </div>
              <input
                type={showConfirmPassword ? "text" : "password"}
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm Password"
                className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-white border border-[#E4D5BC] text-[#103B24] placeholder:text-[#103B24]/40 text-sm focus:outline-none focus:ring-2 focus:ring-[#103B24]/20 focus:border-[#103B24] transition-all"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[#103B24]/40 hover:text-[#103B24] transition-colors"
              >
                {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4 text-emerald-800" />}
              </button>
            </div>
          </div>

          {/* Create Account Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-6 rounded-xl bg-[#103B24] hover:bg-[#103B24]/90 text-white font-medium text-sm transition-all shadow-md flex items-center justify-center gap-2 group cursor-pointer disabled:opacity-70 mt-2"
          >
            {loading ? "Creating Account..." : "Create Account"}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </form>

        {/* Link to Login */}
        <p className="text-center text-xs text-[#103B24]/70 pt-2">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-bold text-[#103B24] hover:text-[#C56317] transition-colors"
          >
            Login
          </Link>
        </p>
      </div>

      {/* Right Column: Artisan Feature Showcase Card (Reference: signup-workshop.png) */}
      <div className="lg:col-span-6 relative p-8 md:p-12 flex flex-col justify-center items-center overflow-hidden bg-[#103B24] text-white auth-panel min-h-[500px]">
        {/* Organic SVG Photo Frame from KaushalTrace@ */}
        <PhotoFrame
          variant="register"
          src="/images/signup-workshop.png"
          alt="Carpentry craft tools on workbench"
        />

        {/* Glassmorphism Feature Card */}
        <div className="relative z-10 w-full max-w-sm rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-6 space-y-4 shadow-2xl">
          <div className="flex items-center gap-3.5 p-3 rounded-xl bg-white/10 hover:bg-white/15 transition-colors">
            <div className="w-9 h-9 rounded-lg bg-[#CDE447] text-[#103B24] flex items-center justify-center shrink-0">
              <ImageIcon className="w-5 h-5" />
            </div>
            <div>
              <div className="font-semibold text-sm">Showcase Your Work</div>
              <div className="text-[11px] text-white/70">Upload photos of finished pieces</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-3 rounded-xl bg-white/10 hover:bg-white/15 transition-colors">
            <div className="w-9 h-9 rounded-lg bg-[#CDE447] text-[#103B24] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="font-semibold text-sm">Get Verified Skills</div>
              <div className="text-[11px] text-white/70">Verified by platform supervisors</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-3 rounded-xl bg-white/10 hover:bg-white/15 transition-colors">
            <div className="w-9 h-9 rounded-lg bg-[#CDE447] text-[#103B24] flex items-center justify-center shrink-0">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <div className="font-semibold text-sm">Build Your Portfolio</div>
              <div className="text-[11px] text-white/70">Living network of your craft</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-3 rounded-xl bg-white/10 hover:bg-white/15 transition-colors">
            <div className="w-9 h-9 rounded-lg bg-[#CDE447] text-[#103B24] flex items-center justify-center shrink-0">
              <Search className="w-5 h-5" />
            </div>
            <div>
              <div className="font-semibold text-sm">Find Better Opportunities</div>
              <div className="text-[11px] text-white/70">Attract premium clients & contracts</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
