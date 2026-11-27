import React from "react";
import Link from "next/link";
import { ShieldCheck, Lock, ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Privacy Policy | KaushalTrace",
  description: "Privacy policy and data governance for KaushalTrace workers and users.",
};

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-20">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-xs font-semibold text-[#103B24] hover:text-[#C56317] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Home
      </Link>

      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#103B24]/10 text-[#103B24] text-xs font-semibold">
          <Lock className="w-3.5 h-3.5 text-[#C56317]" />
          Privacy & Data Protection
        </div>
        <h1 className="text-3xl md:text-4xl font-serif text-[#103B24]">Privacy Policy</h1>
        <p className="text-xs text-[#103B24]/60">Last updated: November 2026</p>
      </div>

      <div className="p-8 rounded-3xl bg-white border border-[#E4D5BC] shadow-xs space-y-6 text-sm text-[#103B24]/80 leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-base font-bold text-[#103B24]">1. Worker Privacy First</h2>
          <p>
            At KaushalTrace, we hold worker privacy as a sacred tenet. Your voice recordings, uploaded work images, and personal identity documents remain strictly yours. We never sell your personal or work data to third-party advertising brokers.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-[#103B24]">2. Information We Collect</h2>
          <p>
            We collect the information you choose to provide: full name, contact information, spoken voice descriptions of carpentry tasks, photographs of completed woodworking projects, and skill self-assessments.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-[#103B24]">3. How Voice Recordings Are Processed</h2>
          <p>
            Voice recordings are transcribed using AI to extract structured details (tools, materials, tasks). Audio clips are processed securely and discarded or stored strictly according to your account retention preferences.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-[#103B24]">4. Public vs Private Sharing</h2>
          <p>
            You control what is shared. When you generate a shareable QR code or link, only the skills, verified projects, and public photos you have specifically toggled "public" will be accessible to contractors or clients.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-[#103B24]">5. Contact Us</h2>
          <p>
            For privacy inquiries or data deletion requests, email us at <span className="font-semibold text-[#103B24]">privacy@kaushaltrace.org</span>.
          </p>
        </section>
      </div>
    </div>
  );
}
