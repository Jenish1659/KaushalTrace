import React from "react";
import Link from "next/link";
import { FileCheck, ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Terms of Service | KaushalTrace",
  description: "Terms and conditions for using KaushalTrace.",
};

export default function TermsPage() {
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
          <FileCheck className="w-3.5 h-3.5 text-[#C56317]" />
          Platform Agreement
        </div>
        <h1 className="text-3xl md:text-4xl font-serif text-[#103B24]">Terms of Service</h1>
        <p className="text-xs text-[#103B24]/60">Last updated: November 2026</p>
      </div>

      <div className="p-8 rounded-3xl bg-white border border-[#E4D5BC] shadow-xs space-y-6 text-sm text-[#103B24]/80 leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-base font-bold text-[#103B24]">1. Agreement to Terms</h2>
          <p>
            By accessing or using KaushalTrace, you agree to be bound by these Terms of Service and our Community Guidelines for honest skill documentation.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-[#103B24]">2. Honest Work Documentation</h2>
          <p>
            KaushalTrace is founded on trust. Workers agree to submit genuine descriptions of work they personally executed or assisted with. Falsification of work or uploading non-original evidence compromises platform integrity and may result in account termination.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-[#103B24]">3. Intellectual Property</h2>
          <p>
            Workers retain all intellectual property rights to photographs and descriptions of their handmade work. By uploading, you grant KaushalTrace the non-exclusive license to format and display such content according to your privacy settings.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-[#103B24]">4. Limitation of Liability</h2>
          <p>
            KaushalTrace provides skill verification infrastructure. We do not guarantee employment, wage rates, or contractual outcomes between workers and hiring clients.
          </p>
        </section>
      </div>
    </div>
  );
}
