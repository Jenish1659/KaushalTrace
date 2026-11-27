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

export default function HomePage() {
  return (
    <div className="site site--home" id="site-top">
      {/* 1. HERO SECTION touching right edge & top corner */}
      <section className="hero hero--home">
        {/* Ambient warmth radial curve on the far left */}
        <div className="hero__left-curve" aria-hidden="true" />

        {/* Organic SVG Photo Frame pinned to top: 0, right: 0 of full-width hero */}
        <PhotoFrame variant="home" photo="marking" />

        <div className="page-width hero__inner">
          <div className="hero__copy">
            {/* AI-Powered Skill Platform Eyebrow */}
            <div className="hero__eyebrow">
              <Sparkles aria-hidden="true" className="w-4 h-4 text-[#C56317]" />
              <span>AI-Powered Skill Platform</span>
            </div>

            {/* Main Headline */}
            <h1>
              Your Work Speaks.<br />
              <em>Your Skills Become Visible.</em>
            </h1>

            {/* Gold artisan rule */}
            <span className="gold-rule" aria-hidden="true" />

            {/* Description */}
            <p>
              Turn your real-world work into a verifiable, shareable skill profile with the help of AI — starting with Carpenter services.
            </p>

            {/* Action Buttons */}
            <div className="hero__actions">
              <Link className="button button--green profile-button" href="/register">
                <Mic aria-hidden="true" />
                <span>Create Your Skill Profile</span>
                <ArrowRight aria-hidden="true" />
              </Link>
              <a className="button button--outline" href="#how-it-works">
                <CirclePlay aria-hidden="true" />
                <span>Watch Demo</span>
              </a>
            </div>

            {/* 3 Core Value Pillars with vertical dividers */}
            <ul className="home-highlights">
              <li>
                <Layers aria-hidden="true" />
                <div>
                  <strong>Work Records</strong>
                  <span>Keep your work history</span>
                </div>
              </li>
              <li>
                <Network aria-hidden="true" />
                <div>
                  <strong>Skill Mapping</strong>
                  <span>Turn work into skills</span>
                </div>
              </li>
              <li>
                <ShieldCheck aria-hidden="true" />
                <div>
                  <strong>Share Profile</strong>
                  <span>Build trust & get work</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Floating Carpenter Profile Card overlapping organic frame curve */}
          <aside className="profile-illustration" aria-label="Carpenter profile illustration">
            <div className="profile-illustration__title">
              <div className="flex items-center gap-2.5">
                <span className="icon-tile icon-tile--amber">
                  <HardHat aria-hidden="true" strokeWidth={1.8} />
                </span>
                <strong>Carpenter Profile</strong>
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
                <span>Furniture Repair</span>
              </li>
              <li>
                <span className="icon-tile icon-tile--amber">
                  <Armchair aria-hidden="true" strokeWidth={1.8} />
                </span>
                <span>Table Assembly</span>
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
                <span>Wood Cutting</span>
              </li>
            </ul>

            <p>+ 5 More Skills</p>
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
          <div className="section-heading">
            <span className="heading-spark" aria-hidden="true">
              <i /><i /><i />
            </span>
            <h2>How <em>KaushalTrace</em> Works?</h2>
            <p>From your voice to a professional skill profile in simple steps.</p>
          </div>

          {/* 5 Connected Process Step Cards */}
          <ul className="tile-grid tile-grid--5 tile-grid--vertical tile-grid--connected">
            {/* Step 1 */}
            <li className="tile tile--sage">
              <span className="icon-tile icon-tile--sage">
                <Mic aria-hidden="true" strokeWidth={1.8} />
              </span>
              <div className="tile__copy">
                <h3>Speak Your Work</h3>
                <p>Tell what you did in your own language.</p>
              </div>
              <span className="tile__connector" aria-hidden="true">
                <ArrowRight />
              </span>
            </li>

            {/* Step 2 */}
            <li className="tile tile--amber">
              <span className="icon-tile icon-tile--amber">
                <Sparkles aria-hidden="true" strokeWidth={1.8} />
              </span>
              <div className="tile__copy">
                <h3>AI Understands</h3>
                <p>Extracts the work details, tools, and skills.</p>
              </div>
              <span className="tile__connector" aria-hidden="true">
                <ArrowRight />
              </span>
            </li>

            {/* Step 3 */}
            <li className="tile tile--forest">
              <span className="icon-tile icon-tile--forest">
                <Layers aria-hidden="true" strokeWidth={1.8} />
              </span>
              <div className="tile__copy">
                <h3>Review & Confirm</h3>
                <p>Check, edit, and save your work record.</p>
              </div>
              <span className="tile__connector" aria-hidden="true">
                <ArrowRight />
              </span>
            </li>

            {/* Step 4 */}
            <li className="tile tile--clay">
              <span className="icon-tile icon-tile--clay">
                <Network aria-hidden="true" strokeWidth={1.8} />
              </span>
              <div className="tile__copy">
                <h3>See Your SkillTrace</h3>
                <p>View your skills connected with real work.</p>
              </div>
              <span className="tile__connector" aria-hidden="true">
                <ArrowRight />
              </span>
            </li>

            {/* Step 5 */}
            <li className="tile tile--sage">
              <span className="icon-tile icon-tile--sage">
                <QrCode aria-hidden="true" strokeWidth={1.8} />
              </span>
              <div className="tile__copy">
                <h3>Share Your Profile</h3>
                <p>Get a QR or link and showcase your skills.</p>
              </div>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
