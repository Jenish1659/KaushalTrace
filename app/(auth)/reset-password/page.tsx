"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { ImagePlaceholder } from "@/components/shared/image-placeholder";
import { SecondaryAuthWrapper } from "@/components/auth/secondary-auth-wrapper";

export default function ResetPasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    toast.success("Password updated successfully!", {
      description: "You can now log in with your new credentials.",
    });
    setTimeout(() => router.push("/login"), 800);
  };

  return (
    <SecondaryAuthWrapper>
      <div className="lg:col-span-6 p-8 md:p-12 flex flex-col justify-center space-y-6">
        <div className="space-y-2">
          <h1 className="text-3xl font-serif text-[#103B24]">Set New Password</h1>
          <p className="text-sm text-[#103B24]/70">
            Create a secure new password for your KaushalTrace account.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#103B24]">New Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#103B24]/40">
                <Lock className="w-4 h-4" />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter new password"
                className="w-full pl-10 pr-10 py-3 rounded-xl bg-white border border-[#E4D5BC] text-[#103B24] text-sm focus:outline-none focus:ring-2 focus:ring-[#103B24]/20 focus:border-[#103B24]"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[#103B24]/40 hover:text-[#103B24]"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#103B24]">Confirm New Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#103B24]/40">
                <Lock className="w-4 h-4" />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                className="w-full pl-10 pr-10 py-3 rounded-xl bg-white border border-[#E4D5BC] text-[#103B24] text-sm focus:outline-none focus:ring-2 focus:ring-[#103B24]/20 focus:border-[#103B24]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 px-6 rounded-xl bg-[#103B24] hover:bg-[#103B24]/90 text-white font-medium text-sm transition-all shadow-md flex items-center justify-center gap-2"
          >
            Update Password
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>

      <div className="lg:col-span-6 relative p-8 md:p-12 flex flex-col justify-center items-center overflow-hidden bg-linear-to-br from-[#103B24] via-[#164e30] to-[#0d2a1b] text-white">
        <div className="absolute inset-0 opacity-15">
          <ImagePlaceholder label="Security Vault" className="w-full h-full" />
        </div>
        <div className="relative z-10 text-center max-w-sm space-y-3">
          <h3 className="font-serif text-2xl">Strong Credentials</h3>
          <p className="text-xs text-white/70 leading-relaxed">
            Protect your earned credentials and verified work history. Choose a password that is unique to KaushalTrace.
          </p>
        </div>
      </div>
    </SecondaryAuthWrapper>
  );
}
