"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { PhotoFrame } from "@/components/shared/curved-image";
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  ClipboardCheck, 
  Layers, 
  ShieldCheck, 
  Share2 
} from "lucide-react";
import { ImagePlaceholder } from "@/components/shared/image-placeholder";
import { toast } from "sonner";

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("ramesh.kumar@example.com");
  const [password, setPassword] = useState("••••••••");
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    toast.success("Welcome back, Ramesh!", {
      description: "Redirecting to your carpenter dashboard...",
    });
    setTimeout(() => {
      router.push("/dashboard");
    }, 700);
  };

  return (
    <>
      {/* Left Column: Form */}
      <div className="lg:col-span-6 p-8 md:p-12 flex flex-col justify-center space-y-6">
        <div className="space-y-2">
          <h1 className="text-3xl md:text-4xl font-serif text-[#103B24]">
            Welcome Back
          </h1>
          <p className="text-sm text-[#103B24]/70">
            Login to continue to your skill profile
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email input */}
          <div className="space-y-1.5">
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
                placeholder="Enter your email"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-[#E4D5BC] text-[#103B24] placeholder:text-[#103B24]/40 text-sm focus:outline-none focus:ring-2 focus:ring-[#103B24]/20 focus:border-[#103B24] transition-all"
              />
            </div>
          </div>

          {/* Password input */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#103B24]">
              Password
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
                placeholder="Enter your password"
                className="w-full pl-10 pr-10 py-3 rounded-xl bg-white border border-[#E4D5BC] text-[#103B24] placeholder:text-[#103B24]/40 text-sm focus:outline-none focus:ring-2 focus:ring-[#103B24]/20 focus:border-[#103B24] transition-all"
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

          {/* Remember me & Forgot Password */}
          <div className="flex items-center justify-between text-xs pt-1">
            <label className="flex items-center gap-2 cursor-pointer text-[#103B24]/80">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded-md border-[#E4D5BC] text-[#103B24] focus:ring-[#103B24]"
              />
              Remember me
            </label>
            <Link
              href="/forgot-password"
              className="font-semibold text-[#103B24] hover:text-[#C56317] transition-colors"
            >
              Forgot Password?
            </Link>
          </div>

          {/* Login Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-6 rounded-xl bg-[#103B24] hover:bg-[#103B24]/90 text-white font-medium text-sm transition-all shadow-md flex items-center justify-center gap-2 group cursor-pointer disabled:opacity-70"
          >
            {loading ? "Logging in..." : "Login"}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </form>

        {/* Divider */}
        <div className="relative flex items-center justify-center">
          <div className="border-t border-[#E4D5BC] w-full" />
          <span className="bg-white px-3 text-xs text-[#103B24]/50 shrink-0">
            or continue with
          </span>
          <div className="border-t border-[#E4D5BC] w-full" />
        </div>

        {/* Google OAuth Button */}
        <button
          type="button"
          onClick={() => {
            toast.info("Connecting to Google OAuth via Supabase...");
            setTimeout(() => router.push("/dashboard"), 800);
          }}
          className="w-full py-3 px-4 rounded-xl bg-white hover:bg-[#FAF5ED] border border-[#E4D5BC] text-[#103B24] text-xs font-semibold flex items-center justify-center gap-2.5 transition-all shadow-2xs cursor-pointer"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
            />
          </svg>
          Continue with Google
        </button>

        {/* Link to Register */}
        <p className="text-center text-xs text-[#103B24]/70">
          Don't have an account?{" "}
          <Link
            href="/register"
            className="font-bold text-[#103B24] hover:text-[#C56317] transition-colors"
          >
            Get Started
          </Link>
        </p>
      </div>

      {/* Right Column: Artisan Feature Showcase Card (Reference: login-workshop.png) */}
      <div className="lg:col-span-6 relative p-8 md:p-12 flex flex-col justify-center items-center overflow-hidden bg-[#103B24] text-white auth-panel min-h-[500px]">
        {/* Organic SVG Photo Frame from KaushalTrace@ */}
        <PhotoFrame
          variant="login"
          src="/images/login-workshop.png"
          alt="Artisan woodworking workshop atmosphere"
        />

        {/* Glassmorphism Feature Card */}
        <div className="relative z-10 w-full max-w-sm rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-6 space-y-4 shadow-2xl">
          <div className="flex items-center gap-3.5 p-3 rounded-xl bg-white/10 hover:bg-white/15 transition-colors">
            <div className="w-9 h-9 rounded-lg bg-[#CDE447] text-[#103B24] flex items-center justify-center shrink-0">
              <ClipboardCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="font-semibold text-sm">Record Your Work</div>
              <div className="text-[11px] text-white/70">Speak in your language</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-3 rounded-xl bg-white/10 hover:bg-white/15 transition-colors">
            <div className="w-9 h-9 rounded-lg bg-[#CDE447] text-[#103B24] flex items-center justify-center shrink-0">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <div className="font-semibold text-sm">Build Your Skills</div>
              <div className="text-[11px] text-white/70">Structured skill taxonomy</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-3 rounded-xl bg-white/10 hover:bg-white/15 transition-colors">
            <div className="w-9 h-9 rounded-lg bg-[#CDE447] text-[#103B24] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="font-semibold text-sm">Get Verified</div>
              <div className="text-[11px] text-white/70">Evidence-backed credibility</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-3 rounded-xl bg-white/10 hover:bg-white/15 transition-colors">
            <div className="w-9 h-9 rounded-lg bg-[#CDE447] text-[#103B24] flex items-center justify-center shrink-0">
              <Share2 className="w-5 h-5" />
            </div>
            <div>
              <div className="font-semibold text-sm">Share Your Profile</div>
              <div className="text-[11px] text-white/70">Instant QR code sharing</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
