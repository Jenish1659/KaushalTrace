import React from "react";
import Link from "next/link";
import { Logo } from "@/components/branding/logo";

export function SecondaryAuthWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#F8F1E7] flex flex-col justify-between">
      <header className="p-6 md:px-12 flex items-center justify-between">
        <Logo />
        <Link
          href="/"
          className="text-xs font-semibold text-[#103B24] hover:text-[#C56317] transition-colors"
        >
          ← Back to website
        </Link>
      </header>
      <main className="grow flex items-center justify-center p-4 md:p-8">
        <div className="w-full max-w-5xl rounded-3xl overflow-hidden bg-white/70 backdrop-blur-md border border-[#E4D5BC] shadow-xl grid grid-cols-1 lg:grid-cols-12 min-h-[580px]">
          {children}
        </div>
      </main>
      <footer className="p-6 text-center text-xs text-[#103B24]/60">
        © KaushalTrace. Empowering skilled artisans with AI.
      </footer>
    </div>
  );
}
