"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, ArrowRight, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { ImagePlaceholder } from "@/components/shared/image-placeholder";
import { SecondaryAuthWrapper } from "@/components/auth/secondary-auth-wrapper";
import { VoiceInputButton } from "@/components/ui/voice-input-button";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    toast.success("Password reset instructions sent", {
      description: `Check your inbox at ${email}`,
    });
  };

  return (
    <SecondaryAuthWrapper>
      <div className="lg:col-span-6 p-8 md:p-12 flex flex-col justify-center space-y-6">
        <Link
          href="/login"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#103B24] hover:text-[#C56317] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Login
        </Link>

        <div className="space-y-2">
          <h1 className="text-3xl font-serif text-[#103B24]">Forgot Password?</h1>
          <p className="text-sm text-[#103B24]/70">
            Enter the email address associated with your KaushalTrace account and we'll send you a link to reset your password.
          </p>
        </div>

        {submitted ? (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm space-y-2">
            <p className="font-semibold">Reset link sent!</p>
            <p className="text-xs">
              If an account exists for {email}, you will receive an email shortly.
            </p>
            <Link
              href="/login"
              className="inline-block mt-2 text-xs font-bold text-[#103B24] underline"
            >
              Return to Login
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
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
                  placeholder="Enter your registered email"
                  className="w-full pl-10 pr-10 py-3 rounded-xl bg-white border border-[#E4D5BC] text-[#103B24] placeholder:text-[#103B24]/40 text-sm focus:outline-none focus:ring-2 focus:ring-[#103B24]/20 focus:border-[#103B24] transition-all"
                />
                <div className="absolute right-2 top-1/2 -translate-y-1/2">
                  <VoiceInputButton
                    onTranscript={(txt) => setEmail(txt.replace(/\s+/g, "").toLowerCase())}
                    size="sm"
                    ariaLabel="Voice input for email"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 px-6 rounded-xl bg-[#103B24] hover:bg-[#103B24]/90 text-white font-medium text-sm transition-all shadow-md flex items-center justify-center gap-2 group cursor-pointer"
            >
              Send Reset Link
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </form>
        )}
      </div>

      <div className="lg:col-span-6 relative p-8 md:p-12 flex flex-col justify-center items-center overflow-hidden bg-linear-to-br from-[#103B24] via-[#164e30] to-[#0d2a1b] text-white">
        <div className="absolute inset-0 opacity-15">
          <ImagePlaceholder label="Woodworking Security Texture" className="w-full h-full" />
        </div>
        <div className="relative z-10 text-center max-w-sm space-y-3">
          <h3 className="font-serif text-2xl">Security & Peace of Mind</h3>
          <p className="text-xs text-white/70 leading-relaxed">
            Your skill records and evidence portfolio are protected with enterprise-grade encryption. Resetting your password takes less than a minute.
          </p>
        </div>
      </div>
    </SecondaryAuthWrapper>
  );
}
