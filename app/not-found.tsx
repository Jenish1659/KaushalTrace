import React from "react";
import Link from "next/link";
import { Hammer, ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#F8F1E7] flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-md w-full space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-[#103B24] text-[#CDE447] flex items-center justify-center mx-auto shadow-lg">
          <Hammer className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#C56317]">
            404 — Page Not Found
          </span>
          <h1 className="text-4xl font-serif text-[#103B24]">
            Lost in the Workshop?
          </h1>
          <p className="text-sm text-[#103B24]/70 leading-relaxed">
            The page or workbench you are looking for doesn't exist or has been moved to another station.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#103B24] hover:bg-[#103B24]/90 text-white font-medium text-sm transition-all shadow-md"
          >
            <Home className="w-4 h-4 text-[#CDE447]" />
            Return Home
          </Link>
          <Link
            href="/dashboard"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-[#FAF5ED] text-[#103B24] border border-[#E4D5BC] font-medium text-sm transition-all"
          >
            <ArrowLeft className="w-4 h-4 text-[#C56317]" />
            Go to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
