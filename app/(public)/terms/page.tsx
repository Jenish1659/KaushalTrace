import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Scale, FileText, CheckCircle2, AlertTriangle, Mail, ArrowLeft } from "lucide-react";
import { ROUTES } from "@/constants/routes";

export const metadata: Metadata = {
  title: "Terms and Conditions | KaushalTrace",
  description: "Terms and conditions of service for KaushalTrace artisan skill verification and portfolio platform.",
};

export default function TermsPage() {
  return (
    <div className="py-16 sm:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <div className="mb-8">
          <Link
            href={ROUTES.HOME}
            className="inline-flex items-center gap-2 text-xs font-bold text-[#103B24] hover:text-[#154E30] transition-colors bg-white px-3 py-1.5 rounded-xl border border-[#E8DEC8] shadow-2xs"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Header Header */}
        <div className="rounded-3xl bg-gradient-to-br from-[#103B24] to-[#154E30] text-[#FFFCF7] p-8 sm:p-12 mb-10 shadow-lg relative overflow-hidden">
          <div className="absolute right-0 top-0 w-96 h-96 bg-[#CDE447]/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
          <div className="relative z-10 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-xs border border-white/20 text-xs font-semibold text-[#CDE447]">
              <Scale className="w-3.5 h-3.5" />
              <span>Legal Terms & Artisan Agreement</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Terms & Conditions
            </h1>
            <p className="text-sm sm:text-base text-white/80 max-w-2xl leading-relaxed">
              Welcome to KaushalTrace. Please read these terms carefully before creating an artisan account or using our voice-first craftsmanship verification services.
            </p>
            <div className="text-xs text-white/60 pt-2 font-mono">
              Last Updated: November 2026 • Official Platform Standard
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="bg-white rounded-3xl border border-[#E8DEC8] p-8 sm:p-12 shadow-sm space-y-10 text-[#112419]">
          {/* Section 1 */}
          <section className="space-y-3">
            <div className="flex items-center gap-2.5 text-[#103B24]">
              <ShieldCheck className="w-5 h-5 text-[#103B24]" />
              <h2 className="text-lg font-bold">1. 100% Artisan Ownership & Data Sovereignty</h2>
            </div>
            <p className="text-sm text-[#4D6354] leading-relaxed">
              Every carpenter, craftsman, and tradesperson owns 100% of their voice recordings, work history records, project evidence, and digital portfolios created on KaushalTrace. KaushalTrace does not claim ownership of your work, photographs, or craftsmanship history. You maintain the absolute right to view, modify, export, or permanently delete your account and all associated data at any time.
            </p>
          </section>

          {/* Section 2 */}
          <section className="space-y-3">
            <div className="flex items-center gap-2.5 text-[#103B24]">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
              <h2 className="text-lg font-bold">2. Strict 18+ Age Restriction</h2>
            </div>
            <p className="text-sm text-[#4D6354] leading-relaxed">
              KaushalTrace is exclusively dedicated to legal adults who operate as independent artisans or formal apprentices. In strict compliance with youth protection and labor standards, individuals under the age of 18 are not permitted to register, create accounts, or provide voice submissions. Any account found to belong to an individual under 18 years of age will be immediately revoked.
            </p>
          </section>

          {/* Section 3 */}
          <section className="space-y-3">
            <div className="flex items-center gap-2.5 text-[#103B24]">
              <CheckCircle2 className="w-5 h-5 text-[#103B24]" />
              <h2 className="text-lg font-bold">3. Admin Verification & Approval Workflow</h2>
            </div>
            <p className="text-sm text-[#4D6354] leading-relaxed">
              Upon completing registration, each new artisan profile is assigned a unique sequential verification identification number (e.g., <code className="font-mono font-bold bg-[#FAF7F2] px-1.5 py-0.5 rounded text-[#103B24]">KT-VR-000000X</code>) and artisan ID (<code className="font-mono font-bold bg-[#FAF7F2] px-1.5 py-0.5 rounded text-[#103B24]">KT-ART-000000X</code>). 
              To prevent fraudulent accounts and maintain the highest standard of carpentry credibility:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#4D6354]">
              <li>Newly registered accounts are submitted to the Higher Authority verification queue for manual review within 24 hours.</li>
              <li>Pending review accounts remain locked to protect platform integrity until vetted and approved by an authorized administrator.</li>
              <li>Official approval notices are transmitted directly to your registered Gmail address from <span className="font-bold text-[#103B24]">Kaushal Trace</span>.</li>
            </ul>
          </section>

          {/* Section 4 */}
          <section className="space-y-3">
            <div className="flex items-center gap-2.5 text-[#103B24]">
              <FileText className="w-5 h-5 text-[#103B24]" />
              <h2 className="text-lg font-bold">4. Voice-First Transcription & AI Skill Extraction</h2>
            </div>
            <p className="text-sm text-[#4D6354] leading-relaxed">
              By using our voice input recording feature, you authorize KaushalTrace to transcribe your spoken language (English, Gujarati, Hindi, Marathi, etc.) using AI language models and extract work attributes (dimensions, tools, joinery techniques, and materials). Your voice recordings are processed solely for the generation of your verified craftsmanship records and are never sold or shared with third-party advertisers.
            </p>
          </section>

          {/* Section 5 */}
          <section className="space-y-3">
            <div className="flex items-center gap-2.5 text-[#103B24]">
              <ShieldCheck className="w-5 h-5 text-[#103B24]" />
              <h2 className="text-lg font-bold">5. Zero Commission & Direct Client Relationship</h2>
            </div>
            <p className="text-sm text-[#4D6354] leading-relaxed">
              KaushalTrace is a verification and skill-tracing infrastructure platform, not an employer or labor agency. When clients scan your QR code or inspect your public SkillTrace link, any subsequent work agreements, pricing, and payments remain 100% direct between you and your client. KaushalTrace charges 0% commission on carpenter earnings.
            </p>
          </section>

          {/* Section 6 */}
          <section className="space-y-3">
            <div className="flex items-center gap-2.5 text-[#103B24]">
              <AlertTriangle className="w-5 h-5 text-rose-600" />
              <h2 className="text-lg font-bold">6. Account Termination & Full Data Purge</h2>
            </div>
            <p className="text-sm text-[#4D6354] leading-relaxed">
              You maintain the absolute right to terminate your account at any time via your account settings. Deletion requires explicit verification by typing <span className="font-mono font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-200">delete my account</span> and stating a reason. Upon deletion, all records, evidence, credentials, and verification IDs are completely and permanently purged.
            </p>
          </section>

          {/* Customer Care Contact */}
          <section className="pt-6 border-t border-[#E8DEC8] space-y-3 bg-[#FAF7F2] p-6 rounded-2xl">
            <div className="flex items-center gap-2 text-[#103B24]">
              <Mail className="w-5 h-5 text-[#103B24]" />
              <h3 className="font-bold text-base text-[#112419]">Customer Care & Legal Contact</h3>
            </div>
            <p className="text-xs sm:text-sm text-[#4D6354] leading-relaxed">
              For any questions regarding these Terms & Conditions, account unlocking assistance, or verification inquiries, contact our official customer care desk:
            </p>
            <div className="flex items-center gap-2 pt-1 font-mono text-sm font-bold text-[#103B24]">
              <a href="mailto:kaushaltrace@gmail.com" className="hover:underline flex items-center gap-1.5">
                <span>✉️</span> kaushaltrace@gmail.com
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
