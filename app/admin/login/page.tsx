"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { 
  ShieldCheck, 
  Lock, 
  User, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  Loader2, 
  AlertCircle,
  KeyRound,
  ArrowLeft
} from "lucide-react";
import { Logo } from "@/components/branding/logo";
import { toast } from "sonner";
import { VoiceInputButton } from "@/components/ui/voice-input-button";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!username.trim() || !password) {
      setErrorMessage("Please enter both username and password.");
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: username.trim(),
          password: password,
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        toast.success("Welcome back, Administrator!", {
          description: "Authenticated successfully. Loading Admin Console...",
        });
        // Redirect to main admin dashboard
        router.push("/admin");
        router.refresh();
      } else {
        setErrorMessage(data.error || "Invalid administrator credentials. Access denied.");
        toast.error("Access Denied", {
          description: data.error || "Please verify your username and password.",
        });
      }
    } catch (err: any) {
      setErrorMessage("Network error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const fillQuickCredentials = () => {
    setUsername("admin");
    setPassword("admin123");
    setErrorMessage(null);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] relative overflow-hidden flex flex-col justify-center items-center p-4 sm:p-6 antialiased text-[#1A2E22]">
      {/* Ambient background refraction orbs */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-linear-to-br from-[#D45B28]/10 via-[#F5A623]/8 to-transparent blur-3xl" />
        <div className="absolute top-1/4 -right-40 w-[30rem] h-[30rem] rounded-full bg-linear-to-bl from-[#103B24]/10 via-[#CDE447]/8 to-transparent blur-3xl" />
        <div className="absolute -bottom-32 left-1/3 w-[28rem] h-[28rem] rounded-full bg-linear-to-tr from-[#D45B28]/8 via-[#B45309]/6 to-transparent blur-3xl" />
      </div>

      {/* Main Glassmorphic Card Container */}
      <div className="w-full max-w-md relative z-10 space-y-6">
        {/* Top Back Navigation Link */}
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#103B24]/70 hover:text-[#103B24] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to KaushalTrace
          </Link>
          <span className="text-[11px] font-mono text-[#103B24]/50">
            SECURE CONSOLE v2.4
          </span>
        </div>

        {/* Card */}
        <div className="p-7 sm:p-8 rounded-3xl bg-white/80 backdrop-blur-2xl border border-white/70 shadow-[0_8px_32px_0_rgba(16,59,36,0.08)] space-y-6">
          {/* Header & Logo */}
          <div className="space-y-3 text-center flex flex-col items-center">
            <div className="px-3 py-1.5 rounded-xl bg-white/90 border border-white/80 shadow-2xs">
              <Logo variant="dark" />
            </div>

            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#103B24]/10 border border-[#103B24]/20 text-[#103B24] text-[11px] font-bold uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C56317]" />
                Admin Portal
              </div>
              <h1 className="text-2xl font-serif text-[#103B24] font-bold">
                Administrator Sign In
              </h1>
              <p className="text-xs text-[#103B24]/70">
                Authorized staff login to verify artisan records and supervise craft data.
              </p>
            </div>
          </div>

          {/* Error Message Box */}
          {errorMessage && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 flex items-center gap-2.5 text-xs text-rose-800 shadow-2xs animate-in fade-in slide-in-from-top-1">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            {/* Username / Email Field */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#103B24] flex items-center gap-1">
                <User className="w-3.5 h-3.5 text-[#C56317]" />
                Username or Admin Email
              </label>
              <div className="relative flex items-center">
                <input
                  type="text"
                  required
                  placeholder="e.g. admin or admin@kaushaltrace.org"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-3.5 pr-10 py-2.5 rounded-xl bg-white border border-[#E8DEC8] text-xs text-[#103B24] placeholder:text-[#103B24]/40 focus:outline-none focus:ring-2 focus:ring-[#103B24]/20 focus:border-[#103B24] transition-all"
                  autoComplete="username"
                  autoFocus
                />
                <div className="absolute right-2 inset-y-0 flex items-center">
                  <VoiceInputButton onTranscript={(txt) => setUsername(txt.replace(/\s+/g, ""))} size="sm" />
                </div>
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-[#103B24] flex items-center gap-1">
                  <Lock className="w-3.5 h-3.5 text-[#C56317]" />
                  Admin Password
                </label>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="Enter administrator password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-3.5 pr-10 py-2.5 rounded-xl bg-white border border-[#E8DEC8] text-xs text-[#103B24] placeholder:text-[#103B24]/40 focus:outline-none focus:ring-2 focus:ring-[#103B24]/20 focus:border-[#103B24] transition-all"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#103B24]/40 hover:text-[#103B24] cursor-pointer"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-4 rounded-xl bg-linear-to-r from-[#103B24] to-[#154E30] hover:from-[#0c2f1c] hover:to-[#103B24] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed mt-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#CDE447]" />
                  <span>Verifying Credentials...</span>
                </>
              ) : (
                <>
                  <KeyRound className="w-4 h-4 text-[#CDE447]" />
                  <span>Sign In as Administrator</span>
                  <ArrowRight className="w-4 h-4 text-[#CDE447] ml-0.5" />
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Credentials Info Card */}
          <div className="p-3.5 rounded-2xl bg-[#FAF5ED] border border-[#E8DEC8] space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-[#103B24]">Default Administrator Credentials:</span>
              <button
                type="button"
                onClick={fillQuickCredentials}
                className="text-[10px] font-bold text-[#C56317] hover:underline cursor-pointer"
              >
                Auto-fill
              </button>
            </div>
            <div className="text-[11px] font-mono text-[#103B24]/80 space-y-0.5">
              <p>Username: <strong className="text-[#103B24]">admin</strong></p>
              <p>Password: <strong className="text-[#103B24]">admin123</strong></p>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <p className="text-center text-[11px] text-[#103B24]/50">
          Protected by KaushalTrace Two-Factor Role-Based Access Control
        </p>
      </div>
    </div>
  );
}
