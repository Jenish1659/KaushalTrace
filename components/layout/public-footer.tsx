import React from 'react';
import Link from 'next/link';
import { Logo } from '@/components/branding/logo';
import { ROUTES } from '@/constants/routes';

export function PublicFooter() {
  return (
    <footer className="w-full bg-[#103B24] text-[#FFFCF7] pt-16 pb-12 border-t border-[#CDE447]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          <div className="space-y-4 md:col-span-1">
            <Logo variant="light" />
            <p className="text-sm text-[#FFFCF7]/70 leading-relaxed pt-2">
              Transforming informal practical craftsmanship into verified, shareable digital skill profiles through voice-first AI.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase text-[#CDE447] mb-4">Platform</h4>
            <ul className="space-y-2.5 text-sm text-[#FFFCF7]/80">
              <li><Link href={ROUTES.HOME} className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href={ROUTES.HOW_IT_WORKS} className="hover:text-white transition-colors">How It Works</Link></li>
              <li><Link href={ROUTES.FEATURES} className="hover:text-white transition-colors">Features</Link></li>
              <li><Link href={ROUTES.FOR_WORKERS} className="hover:text-white transition-colors">For Workers</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase text-[#CDE447] mb-4">Portals</h4>
            <ul className="space-y-2.5 text-sm text-[#FFFCF7]/80">
              <li><Link href={ROUTES.WORKER_DASHBOARD} className="hover:text-white transition-colors">Carpenter Dashboard</Link></li>
              <li><Link href={ROUTES.WORKER_VOICE} className="hover:text-white transition-colors">Voice Work Entry</Link></li>
              <li><Link href={ROUTES.WORKER_SKILLTRACE} className="hover:text-white transition-colors">SkillTrace Graph</Link></li>
              <li><Link href={ROUTES.ADMIN_DASHBOARD} className="hover:text-white transition-colors">Admin Portal</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase text-[#CDE447] mb-4">Privacy & Ethics</h4>
            <p className="text-xs text-[#FFFCF7]/60 mb-3 leading-relaxed">
              Worker privacy is guaranteed. All records, evidence, and public profile shares are controlled 100% by the tradesperson.
            </p>
            <div className="text-xs text-[#CDE447]">
              Supabase Project: <code className="bg-black/30 px-1.5 py-0.5 rounded">pufokhylcmvnfkmsywcl</code>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#FFFCF7]/60 gap-4">
          <p>© {new Date().getFullYear()} KaushalTrace. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href={ROUTES.PRIVACY} className="hover:underline">Privacy Policy</Link>
            <Link href={ROUTES.TERMS} className="hover:underline">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
