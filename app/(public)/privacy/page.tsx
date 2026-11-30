import type { Metadata } from "next";
import { Shield, Lock, EyeOff, Server, Mail, KeyRound, QrCode } from "lucide-react";
import { LegalPageLayout } from "@/components/public/legal-page-layout";

export const metadata: Metadata = {
  title: "Privacy Policy | KaushalTrace",
  description: "Privacy policy and data protection principles for KaushalTrace artisan skill verification platform.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      badgeIcon={<Shield className="w-3.5 h-3.5" />}
      badge="Artisan Privacy & Data Sovereignty"
      title="Privacy Policy"
      introduction="At KaushalTrace, we hold craftsmanship and personal privacy to the highest standard. We believe every artisan should have absolute control over their identity and proof of skill."
      date="Effective Date: November 2026 • Strict Artisan Sovereignty Standard"
    >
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
    </LegalPageLayout>
  );
}
