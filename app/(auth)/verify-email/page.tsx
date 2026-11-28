import React from "react";
import Link from "next/link";
import { MailCheck, ArrowRight } from "lucide-react";
import { ImagePlaceholder } from "@/components/shared/image-placeholder";
import { SecondaryAuthWrapper } from "@/components/auth/secondary-auth-wrapper";

export default function VerifyEmailPage() {
  return (
    <SecondaryAuthWrapper>
      <div className="lg:col-span-6 p-8 md:p-12 flex flex-col justify-center space-y-6">
        <div className="w-14 h-14 rounded-2xl bg-[#103B24]/10 text-[#103B24] flex items-center justify-center">
          <MailCheck className="w-8 h-8 text-[#C56317]" />
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl font-serif text-[#103B24]">Check Your Email</h1>
          <p className="text-sm text-[#103B24]/75 leading-relaxed">
            We've sent a verification link to your email address. Please click the link inside to verify your account and begin documenting your skills.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-[#FAF5ED] border border-[#E4D5BC] space-y-2 text-xs text-[#103B24]/80">
          <p className="font-semibold text-[#103B24]">Didn't receive the email?</p>
          <p>Check your spam folder or wait a moment for the email delivery.</p>
        </div>

        <div className="flex items-center gap-4 pt-2">
          <Link
            href="/login"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#103B24] text-white text-xs font-semibold hover:bg-[#103B24]/90 transition-colors"
          >
            Go to Login
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/"
            className="text-xs font-semibold text-[#103B24]/70 hover:text-[#103B24]"
          >
            Back to Home
          </Link>
        </div>
      </div>

      <div className="lg:col-span-6 relative p-8 md:p-12 flex flex-col justify-center items-center overflow-hidden bg-linear-to-br from-[#103B24] via-[#164e30] to-[#0d2a1b] text-white">
        <div className="absolute inset-0 opacity-15">
          <ImagePlaceholder label="Verification Background" className="w-full h-full" />
        </div>
        <div className="relative z-10 text-center max-w-sm space-y-3">
          <h3 className="font-serif text-2xl">Verified Identity</h3>
          <p className="text-xs text-white/70 leading-relaxed">
            Email verification ensures every craftsperson profile on KaushalTrace is authentic and trustworthy for clients.
          </p>
        </div>
      </div>
    </SecondaryAuthWrapper>
  );
}
