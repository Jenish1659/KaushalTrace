import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ROUTES } from "@/constants/routes";

interface LegalPageLayoutProps {
  badgeIcon: ReactNode;
  badge: string;
  title: string;
  introduction: string;
  date: string;
  children: ReactNode;
}

export function LegalPageLayout({
  badgeIcon,
  badge,
  title,
  introduction,
  date,
  children,
}: LegalPageLayoutProps) {
  return (
    <div className="py-16 sm:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link
            href={ROUTES.HOME}
            className="inline-flex items-center gap-2 text-xs font-bold text-[#103B24] hover:text-[#154E30] transition-colors bg-white px-3 py-1.5 rounded-xl border border-[#E8DEC8] shadow-2xs"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>

        <div className="rounded-3xl bg-gradient-to-br from-[#103B24] to-[#154E30] text-[#FFFCF7] p-8 sm:p-12 mb-10 shadow-lg relative overflow-hidden">
          <div className="absolute right-0 top-0 w-96 h-96 bg-[#CDE447]/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
          <div className="relative z-10 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-xs border border-white/20 text-xs font-semibold text-[#CDE447]">
              {badgeIcon}
              <span>{badge}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">{title}</h1>
            <p className="text-sm sm:text-base text-white/80 max-w-2xl leading-relaxed">{introduction}</p>
            <div className="text-xs text-white/60 pt-2 font-mono">{date}</div>
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-[#E8DEC8] p-8 sm:p-12 shadow-sm space-y-10 text-[#112419]">
          {children}
        </div>
      </div>
    </div>
  );
}
