"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from '@/components/branding/logo';
import { ROUTES } from '@/constants/routes';
import { ArrowRight, Menu, X } from 'lucide-react';
import { LanguageSwitcher } from '@/components/shared/language-switcher';
import { useLanguage } from '@/lib/i18n/language-context';

const navLinks = [
  { href: ROUTES.HOME, label: 'Home' },
  { href: ROUTES.HOW_IT_WORKS, label: 'How It Works' },
  { href: ROUTES.FEATURES, label: 'Features' },
  { href: ROUTES.FOR_WORKERS, label: 'For Workers' },
  { href: ROUTES.ABOUT, label: 'About' },
];

export function PublicNavbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { translateText } = useLanguage();

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#F8F1E7]/90 backdrop-blur-md border-b border-[#DED8CB]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Logo />

        {/* Desktop Navigation Pill - Dynamically highlights active route */}
        <nav className="hidden md:flex items-center gap-1 bg-[#EEE3D3]/60 p-1.5 rounded-full border border-[#DED8CB]/80">
          {navLinks.map((link) => {
            const isActive = link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`px-4 py-2 text-sm font-semibold rounded-full transition-all ${
                  isActive
                    ? "bg-[#103B24] text-white shadow-xs"
                    : "text-[#172D20] hover:text-[#103B24] hover:bg-[#F8F1E7]/80"
                }`}
              >
                {translateText(link.label)}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Auth Actions */}
        <div className="hidden md:flex items-center gap-3">
          <LanguageSwitcher />
          <Link
            href={ROUTES.LOGIN}
            className="px-5 py-2.5 text-sm font-medium rounded-full text-[#103B24] border border-[#103B24]/40 hover:bg-[#103B24]/5 transition-all"
          >
            {translateText("Login")}
          </Link>
          <Link
            href={ROUTES.REGISTER}
            className="px-5 py-2.5 text-sm font-medium rounded-full bg-[#C56317] hover:bg-[#AD481F] text-white shadow-sm flex items-center gap-2 transition-all group"
          >
            <span>{translateText("Get Started")}</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 rounded-xl text-[#103B24] hover:bg-[#103B24]/10 transition-colors cursor-pointer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#DED8CB]/80 bg-[#F8F1E7] px-4 pt-4 pb-6 space-y-4 shadow-xl animate-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => {
              const isActive = link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`px-4 py-3 rounded-2xl text-sm font-semibold transition-colors flex items-center justify-between ${
                    isActive
                      ? "bg-[#103B24] text-white"
                      : "text-[#103B24] hover:bg-[#EEE3D3]/60"
                  }`}
                >
                  <span>{translateText(link.label)}</span>
                  {isActive && <span className="w-2 h-2 rounded-full bg-[#CDE447]" />}
                </Link>
              );
            })}
          </nav>

          <div className="pt-2 border-t border-[#DED8CB]/60 flex flex-col gap-2.5">
            <div className="flex items-center justify-between px-2">
              <span className="text-xs font-semibold text-[#103B24]/70">Language / ભાષા</span>
              <LanguageSwitcher />
            </div>
            <Link
              href={ROUTES.LOGIN}
              onClick={() => setMobileOpen(false)}
              className="w-full py-2.5 rounded-full text-center text-sm font-semibold text-[#103B24] border border-[#103B24]/40 hover:bg-[#103B24]/5 transition-all"
            >
              {translateText("Login")}
            </Link>
            <Link
              href={ROUTES.REGISTER}
              onClick={() => setMobileOpen(false)}
              className="w-full py-2.5 rounded-full text-center text-sm font-semibold bg-[#C56317] hover:bg-[#AD481F] text-white shadow-sm flex items-center justify-center gap-2 transition-all"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
