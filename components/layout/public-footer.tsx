"use client";

import React from 'react';
import Link from 'next/link';
import { Logo } from '@/components/branding/logo';
import { ROUTES } from '@/constants/routes';
import { useLanguage } from '@/lib/i18n/language-context';

export function PublicFooter() {
  const { translateText } = useLanguage();

  return (
    <footer className="w-full bg-[#103B24] text-[#FFFCF7] pt-16 pb-12 border-t border-[#CDE447]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          <div className="space-y-4 md:col-span-1">
            <Logo variant="light" />
            <p className="text-sm text-[#FFFCF7]/70 leading-relaxed pt-2">
              {translateText("Transforming informal practical craftsmanship into verified, shareable digital skill profiles through voice-first AI.")}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase text-[#CDE447] mb-4">
              {translateText("Platform")}
            </h4>
            <ul className="space-y-2.5 text-sm text-[#FFFCF7]/80">
              <li><Link href={ROUTES.HOME} className="hover:text-white transition-colors">{translateText("Home")}</Link></li>
              <li><Link href={ROUTES.HOW_IT_WORKS} className="hover:text-white transition-colors">{translateText("How It Works")}</Link></li>
              <li><Link href={ROUTES.FEATURES} className="hover:text-white transition-colors">{translateText("Features")}</Link></li>
              <li><Link href={ROUTES.FOR_WORKERS} className="hover:text-white transition-colors">{translateText("For Workers")}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase text-[#CDE447] mb-4">
              {translateText("Portals")}
            </h4>
            <ul className="space-y-2.5 text-sm text-[#FFFCF7]/80">
              <li><Link href={ROUTES.WORKER_DASHBOARD} className="hover:text-white transition-colors">{translateText("Carpenter Dashboard")}</Link></li>
              <li><Link href={ROUTES.WORKER_VOICE} className="hover:text-white transition-colors">{translateText("Add Work")}</Link></li>
              <li><Link href={ROUTES.WORKER_SKILLTRACE} className="hover:text-white transition-colors">{translateText("SkillTrace")}</Link></li>
              <li><Link href={ROUTES.ADMIN_DASHBOARD} className="hover:text-white transition-colors">Admin Portal</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase text-[#CDE447] mb-4">
              {translateText("Privacy & Ethics")}
            </h4>
            <p className="text-xs text-[#FFFCF7]/60 mb-3 leading-relaxed">
              {translateText("Worker privacy is guaranteed. All records, evidence, and public profile shares are controlled 100% by the tradesperson.")}
            </p>
            <div className="mt-4 pt-3 border-t border-white/10">
              <h5 className="text-xs font-semibold tracking-wider uppercase text-[#CDE447] mb-1.5">
                {translateText("Customer Care Support")}
              </h5>
              <a 
                href="mailto:kaushaltrace@gmail.com" 
                className="inline-flex items-center gap-1.5 text-xs text-[#FFFCF7]/90 hover:text-[#CDE447] transition-colors font-mono font-medium"
              >
                <span>✉️</span> kaushaltrace@gmail.com
              </a>
              <p className="text-[11px] text-[#FFFCF7]/50 mt-1">
                {translateText("Available for worker verification & technical assistance")}
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#FFFCF7]/70 gap-4">
          <p>© {new Date().getFullYear()} KaushalTrace. {translateText("All rights reserved.")}</p>
          <div className="flex items-center gap-6">
            <Link 
              href={ROUTES.TERMS} 
              className="text-[#FFFCF7]/80 hover:text-[#CDE447] transition-colors underline-offset-4 hover:underline font-medium"
            >
              {translateText("Terms and Conditions")}
            </Link>
            <span className="text-[#FFFCF7]/30">•</span>
            <Link 
              href={ROUTES.PRIVACY} 
              className="text-[#FFFCF7]/80 hover:text-[#CDE447] transition-colors underline-offset-4 hover:underline font-medium"
            >
              {translateText("Privacy Policy")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
