"use client";

import React from "react";
import Link from "next/link";
import { 
  Mic, 
  Sparkles, 
  Layers, 
  Network, 
  ShieldCheck, 
  QrCode, 
  ArrowRight, 
  CirclePlay,
  HardHat, 
  Hammer, 
  Armchair,
  CheckCircle2 
} from "lucide-react";
import { PhotoFrame } from "@/components/shared/curved-image";
import { LanguageSelectionModal } from "@/components/shared/language-selection-modal";
import { useLanguage } from "@/lib/i18n/language-context";

export default function HomePage() {
  const { translateText } = useLanguage();

  return (
    <div className="site site--home" id="site-top">
      {/* First-Visit Multilingual Language Modal */}
      <LanguageSelectionModal />

      {/* 1. HERO SECTION touching right edge & top corner */}
      <section className="hero hero--home">
        {/* Ambient warmth radial curve on the far left */}
        <div className="hero__left-curve" aria-hidden="true" />

        {/* Organic SVG Photo Frame pinned to top: 0, right: 0 of full-width hero */}
        <PhotoFrame variant="home" photo="marking" />

        <div className="page-width hero__inner">
          <div className="hero__copy">
            {/* AI-Powered Skill Platform Eyebrow */}
            <div className="hero__eyebrow animate-kt-fade-in-down">
              <Sparkles aria-hidden="true" className="w-4 h-4 text-[#C56317] animate-kt-badge-ping" />
              <span>{translateText("AI-Powered Skill Platform")}</span>
            </div>

            {/* Main Headline */}
            <h1 className="animate-kt-fade-in-up">
              {translateText("Your Work Speaks.")}<br />
              <em className="animate-kt-text-gradient">{translateText("Your Skills Become Visible.")}</em>
            </h1>

            {/* Gold artisan rule */}
            <span className="gold-rule animate-kt-border-shimmer" aria-hidden="true" />

            {/* Description */}
            <p className="animate-kt-fade-in-up">
              {translateText("Turn your real-world work into a verifiable, shareable skill profile with the help of AI — starting with Carpenter services.")}
            </p>

            {/* Action Buttons */}
            <div className="hero__actions animate-kt-fade-in-up">
              <Link className="button button--green profile-button hover-kt-card-lift active-kt-scale-press" href="/register">
                <Mic aria-hidden="true" className="animate-kt-pulse-glow" />
                <span>{translateText("Create Your Skill Profile")}</span>
                <ArrowRight aria-hidden="true" />
              </Link>
              <a className="button button--outline hover-kt-card-lift active-kt-scale-press" href="#how-it-works">
                <CirclePlay aria-hidden="true" />
                <span>{translateText("Watch Demo")}</span>
              </a>
            </div>

            {/* 3 Core Value Pillars with vertical dividers */}
            <ul className="home-highlights animate-kt-fade-in-up">
              <li className="hover-kt-card-lift">
                <Layers aria-hidden="true" />
                <div>
                  <strong>{translateText("Work Records")}</strong>
                  <span>{translateText("Keep your work history")}</span>
                </div>
              </li>
              <li className="hover-kt-card-lift">
                <Network aria-hidden="true" />
                <div>
                  <strong>{translateText("Skill Mapping")}</strong>
                  <span>{translateText("Turn work into skills")}</span>
                </div>
              </li>
              <li className="hover-kt-card-lift">
                <ShieldCheck aria-hidden="true" />
                <div>
                  <strong>{translateText("Share Profile")}</strong>
                  <span>{translateText("Build trust & get work")}</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Floating Carpenter Profile Card overlapping organic frame curve */}
          <aside className="profile-illustration animate-kt-float-slow hover-kt-card-lift" aria-label="Carpenter profile illustration">
            <div className="profile-illustration__title">
              <div className="flex items-center gap-2.5">
                <span className="icon-tile icon-tile--amber">
                  <HardHat aria-hidden="true" strokeWidth={1.8} />
                </span>
                <strong>{translateText("Carpenter Profile")}</strong>
              </div>
              <span className="profile-illustration__check">
                <CheckCircle2 aria-hidden="true" className="w-5 h-5 text-emerald-600 fill-emerald-100" />
              </span>
            </div>

            <ul>
              <li>
                <span className="icon-tile icon-tile--sage">
                  <Hammer aria-hidden="true" strokeWidth={1.8} />
                </span>
                <span>{translateText("Furniture Repair")}</span>
              </li>
              <li>
                <span className="icon-tile icon-tile--amber">
                  <Armchair aria-hidden="true" strokeWidth={1.8} />
                </span>
                <span>{translateText("Table Assembly")}</span>
              </li>
              <li>
                <span className="icon-tile icon-tile--forest">
                  <svg 
                    className="w-5 h-5" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="1.8" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    aria-hidden="true"
                  >
                    <path d="M14 6l7 7-4 4-7-7" />
                    <path d="M3 17l2 2 3-1 1 1 3-1 1 1 3-3-6-6-7 7z" />
                  </svg>
                </span>
                <span>{translateText("Wood Cutting")}</span>
              </li>
            </ul>

            <p>{translateText("+ 5 More Skills")}</p>
          </aside>
        </div>
      </section>

      {/* 2. HOW KAUSHALTRACE WORKS SECTION matching reference image */}
      <section className="home-process section-surface" id="how-it-works">
        {/* Bottom Right Wave Background SVG from reference */}
        <div className="absolute right-0 bottom-0 pointer-events-none hidden lg:block -z-0">
          <svg width="450" height="260" viewBox="0 0 450 260" fill="none">
            <path
              d="M0 260 C150 240, 220 120, 450 60 L450 260 Z"
              fill="#103B24"
            />
            <path
              d="M0 260 C150 240, 220 120, 450 60"
              stroke="#CDE447"
              strokeWidth="2.5"
              strokeOpacity="0.4"
            />
          </svg>
        </div>

        <div className="page-width relative z-10">
          {/* Section Heading with 3 sparks */}
          <div className="section-heading animate-kt-fade-in-up">
            <span className="heading-spark animate-kt-pulse-glow" aria-hidden="true">
              <i /><i /><i />
            </span>
            <h2>{translateText("How KaushalTrace Works?")}</h2>
            <p>{translateText("From your voice to a professional skill profile in simple steps.")}</p>
          </div>

          {/* 5 Connected Process Step Cards */}
          <ul className="tile-grid tile-grid--5 tile-grid--vertical tile-grid--connected">
            {/* Step 1 */}
            <li className="tile tile--sage hover-kt-card-lift hover-kt-icon-wiggle animate-kt-fade-in-up">
              <span className="icon-tile icon-tile--sage">
                <Mic aria-hidden="true" strokeWidth={1.8} />
              </span>
              <div className="tile__copy">
                <h3>{translateText("Speak Your Work")}</h3>
                <p>{translateText("Tell what you did in your own language.")}</p>
              </div>
              <span className="tile__connector animate-kt-bounce-subtle" aria-hidden="true">
                <ArrowRight />
              </span>
            </li>

            {/* Step 2 */}
            <li className="tile tile--amber hover-kt-card-lift hover-kt-icon-wiggle animate-kt-fade-in-up" style={{ animationDelay: '100ms' }}>
              <span className="icon-tile icon-tile--amber">
                <Sparkles aria-hidden="true" strokeWidth={1.8} />
              </span>
              <div className="tile__copy">
                <h3>{translateText("AI Understands")}</h3>
                <p>{translateText("Extracts the work details, tools, and skills.")}</p>
              </div>
              <span className="tile__connector animate-kt-bounce-subtle" aria-hidden="true">
                <ArrowRight />
              </span>
            </li>

            {/* Step 3 */}
            <li className="tile tile--forest hover-kt-card-lift hover-kt-icon-wiggle animate-kt-fade-in-up" style={{ animationDelay: '200ms' }}>
              <span className="icon-tile icon-tile--forest">
                <Layers aria-hidden="true" strokeWidth={1.8} />
              </span>
              <div className="tile__copy">
                <h3>{translateText("Review & Confirm")}</h3>
                <p>{translateText("Check, edit, and save your work record.")}</p>
              </div>
              <span className="tile__connector animate-kt-bounce-subtle" aria-hidden="true">
                <ArrowRight />
              </span>
            </li>

            {/* Step 4 */}
            <li className="tile tile--clay hover-kt-card-lift hover-kt-icon-wiggle animate-kt-fade-in-up" style={{ animationDelay: '300ms' }}>
              <span className="icon-tile icon-tile--clay">
                <Network aria-hidden="true" strokeWidth={1.8} />
              </span>
              <div className="tile__copy">
                <h3>{translateText("See Your SkillTrace")}</h3>
                <p>{translateText("View your skills connected with real work.")}</p>
              </div>
              <span className="tile__connector animate-kt-bounce-subtle" aria-hidden="true">
                <ArrowRight />
              </span>
            </li>

            {/* Step 5 */}
            <li className="tile tile--sage hover-kt-card-lift hover-kt-icon-wiggle animate-kt-fade-in-up" style={{ animationDelay: '400ms' }}>
              <span className="icon-tile icon-tile--sage">
                <QrCode aria-hidden="true" strokeWidth={1.8} />
              </span>
              <div className="tile__copy">
                <h3>{translateText("Share Your Profile")}</h3>
                <p>{translateText("Get a QR or link and showcase your skills.")}</p>
              </div>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
