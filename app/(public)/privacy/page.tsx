import type { Metadata } from "next";
import Link from "next/link";
import { Shield, Lock, EyeOff, Server, Mail, ArrowLeft, KeyRound, QrCode } from "lucide-react";
import { ROUTES } from "@/constants/routes";

export const metadata: Metadata = {
  title: "Privacy Policy | KaushalTrace",
  description: "Privacy policy and data protection principles for KaushalTrace artisan skill verification platform.",
};

export default function PrivacyPolicyPage() {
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

        {/* Header Banner */}
        <div className="rounded-3xl bg-gradient-to-br from-[#103B24] to-[#154E30] text-[#FFFCF7] p-8 sm:p-12 mb-10 shadow-lg relative overflow-hidden">
          <div className="absolute right-0 top-0 w-96 h-96 bg-[#CDE447]/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
          <div className="relative z-10 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-xs border border-white/20 text-xs font-semibold text-[#CDE447]">
              <Shield className="w-3.5 h-3.5" />
              <span>Artisan Privacy & Data Sovereignty</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Privacy Policy
            </h1>
            <p className="text-sm sm:text-base text-white/80 max-w-2xl leading-relaxed">
              At KaushalTrace, we hold craftsmanship and personal privacy to the highest standard. We believe every artisan should have absolute control over their identity and proof of skill.
            </p>
            <div className="text-xs text-white/60 pt-2 font-mono">
              Effective Date: November 2026 • Strict Artisan Sovereignty Standard
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="bg-white rounded-3xl border border-[#E8DEC8] p-8 sm:p-12 shadow-sm space-y-10 text-[#112419]">
          {/* Section 1 */}
          <section className="space-y-3">
            <div className="flex items-center gap-2.5 text-[#103B24]">
              <Lock className="w-5 h-5 text-[#103B24]" />
              <h2 className="text-lg font-bold">1. Information We Collect</h2>
            </div>
            <p className="text-sm text-[#4D6354] leading-relaxed">
              We collect only the essential details necessary to verify your craftsmanship and build your portable digital career record:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#4D6354]">
              <li><strong className="text-[#112419]">Artisan Profile Information:</strong> Full name, verified mobile number, registered Gmail address, workshop/operating location, and your self-selected primary trade skills.</li>
              <li><strong className="text-[#112419]">Voice Input & Audio Transcripts:</strong> Audio recordings recorded via microphone during work logs, along with natural language text transcripts in your preferred language.</li>
              <li><strong className="text-[#112419]">Work Verification Evidence:</strong> Optional project photographs, dimensions, materials, and pricing entries you choose to add.</li>
              <li><strong className="text-[#112419]">Verification Identity:</strong> Sequential IDs (<code className="font-mono text-xs bg-[#FAF7F2] px-1 py-0.5 rounded text-[#103B24]">KT-ART-000000X</code> and <code className="font-mono text-xs bg-[#FAF7F2] px-1 py-0.5 rounded text-[#103B24]">KT-VR-000000X</code>) generated for administrative authenticity verification.</li>
            </ul>
          </section>

          {/* Section 2 */}
          <section className="space-y-3">
            <div className="flex items-center gap-2.5 text-[#103B24]">
              <EyeOff className="w-5 h-5 text-[#103B24]" />
              <h2 className="text-lg font-bold">2. Zero Sale of Artisan Data</h2>
            </div>
            <p className="text-sm text-[#4D6354] leading-relaxed">
              We never sell, rent, monetize, or lease your personal information, phone numbers, or work logs to third-party marketing companies, advertisers, or lead brokers. Your work remains your intellectual property.
            </p>
          </section>

          {/* Section 3 */}
          <section className="space-y-3">
            <div className="flex items-center gap-2.5 text-[#103B24]">
              <QrCode className="w-5 h-5 text-[#103B24]" />
              <h2 className="text-lg font-bold">3. Public QR Code Sharing & Client Access</h2>
            </div>
            <p className="text-sm text-[#4D6354] leading-relaxed">
              KaushalTrace generates a cryptographic, authentic QR code for your profile. When scanned by prospective customers or employers, only the work records, verified badges, and carpentry skills that you have approved will be displayed. Sensitive personal credentials (passwords, admin audit logs) are never exposed via QR codes.
            </p>
          </section>

          {/* Section 4 */}
          <section className="space-y-3">
            <div className="flex items-center gap-2.5 text-[#103B24]">
              <KeyRound className="w-5 h-5 text-[#103B24]" />
              <h2 className="text-lg font-bold">4. Session Security & Storage Policies</h2>
            </div>
            <p className="text-sm text-[#4D6354] leading-relaxed">
              To safeguard your account from unauthorized device access:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#4D6354]">
              <li>Active sessions are protected with session-scoped authentication. Closing your web browser automatically terminates your active session.</li>
              <li>Passwords are strictly validated with matching confirmation and cryptographically protected.</li>
              <li>You may request complete account deletion and immediate data destruction at any time.</li>
            </ul>
          </section>

          {/* Section 5 */}
          <section className="space-y-3">
            <div className="flex items-center gap-2.5 text-[#103B24]">
              <Server className="w-5 h-5 text-[#103B24]" />
              <h2 className="text-lg font-bold">5. Brevo Email Communications</h2>
            </div>
            <p className="text-sm text-[#4D6354] leading-relaxed">
              We send transaction-critical notifications (verification approvals, account status updates, security confirmations) directly to your registered Gmail address from <span className="font-bold text-[#103B24]">Kaushal Trace</span> using the Brevo transactional email infrastructure. We do not send unsolicited marketing blasts.
            </p>
          </section>

          {/* Customer Care Contact */}
          <section className="pt-6 border-t border-[#E8DEC8] space-y-3 bg-[#FAF7F2] p-6 rounded-2xl">
            <div className="flex items-center gap-2 text-[#103B24]">
              <Mail className="w-5 h-5 text-[#103B24]" />
              <h3 className="font-bold text-base text-[#112419]">Privacy Officer & Customer Care Desk</h3>
            </div>
            <p className="text-xs sm:text-sm text-[#4D6354] leading-relaxed">
              If you have any questions or data access requests regarding this Privacy Policy, please reach out directly:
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
