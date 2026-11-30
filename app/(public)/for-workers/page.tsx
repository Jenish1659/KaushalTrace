import type { Metadata } from "next";
import { 
  BriefcaseBusiness, 
  FilePenLine, 
  Hammer, 
  HardHat, 
  Image as ImageIcon, 
  Layers, 
  Mic, 
  Share2, 
  ShieldCheck, 
  Sparkles 
} from "lucide-react";
import { 
  CallToAction, 
  MarketingHero, 
  MarketingPage, 
  SectionHeading, 
  TileGrid, 
  type TileContent 
} from "@/components/public/marketing";
import { WorkshopPhoto } from "@/components/shared/curved-image";

export const metadata: Metadata = { 
  title: "For Workers | KaushalTrace",
  description: "Record your real work, showcase your skills, and build a shareable profile — starting with carpentry and expanding to more skilled trades over time.",
};

const opportunities: TileContent[] = [
  { title: "Record Your Work", description: "Tell what you did in your own words, in your own language.", icon: Hammer },
  { title: "Build Your Profile", description: "Turn work details, tools, and skills into a structured profile.", icon: Layers, tone: "amber" },
  { title: "Show Your Skills", description: "Create a record of your real, hands-on experience.", icon: ShieldCheck },
  { title: "Share Your Experience", description: "Show your profile to employers, clients, or training partners.", icon: BriefcaseBusiness, tone: "clay" },
];

const workerSteps: TileContent[] = [
  { title: "Speak Your Work", description: "Describe what you made, installed, or repaired.", icon: Mic },
  { title: "AI Understands & Organizes", description: "Find the work details, skills, tools, and materials in your description.", icon: Sparkles, tone: "amber" },
  { title: "Review & Confirm", description: "Check the details, make edits, and save the work to your profile.", icon: Layers, tone: "clay" },
];

const benefits: TileContent[] = [
  { title: "No Complex Forms", description: "Start by describing the work you did.", icon: FilePenLine },
  { title: "Multilingual Voice Input", description: "Use your own language to describe your work.", icon: Mic, tone: "amber" },
  { title: "Easy Evidence Upload", description: "Add photos or a short video of your work, if available.", icon: ImageIcon },
  { title: "Shareable Skill Portfolio", description: "Use a link or QR code to share your skills.", icon: Share2, tone: "amber" },
];

export default function ForWorkersPage() {

  return (
    <MarketingPage active="/for-workers">
      {/* 1. COMPACT HERO SECTION WITH CARPENTER PHOTO */}
      <MarketingHero
        icon={HardHat}
        photo="carpenter"
        eyebrow={"For Skilled Workers"}
        title="Built for Skilled Workers."
        description="Record your real work, showcase your skills, and build a shareable profile — starting with carpentry and expanding to more skilled trades over time."
        secondary={{ label: "See How It Helps", href: "#worker-benefits" }}
      />

      {/* 2. SECTION SURFACE WITH STRICT .page-width CONTAINMENT */}
      <div className="section-surface compact-content worker-content">
        {/* Worker Opportunities Intro */}
        <section className="page-width worker-intro">
          <SectionHeading 
            spark 
            title="Build Your Profile from Your Real Work"
            description="Turn the work you already do into a shareable skill profile that shows your abilities."
          />
          <TileGrid 
            items={opportunities.map(o => ({
              ...o,
              title: o.title,
              description: o.description
            }))} 
          />
        </section>

        {/* 3 Simple Steps (Numbered & Connected) */}
        <section className="page-width compact-section worker-steps">
          <SectionHeading 
            title="Create Your Skill Profile in 3 Simple Steps"
            description="Quick, voice-friendly, and built for workers."
          />
          <TileGrid 
            items={workerSteps.map(w => ({
              ...w,
              title: w.title,
              description: w.description
            }))} 
            variant="detail" 
            numbered 
            connect 
          />
        </section>

        {/* Split Sections: Opportunities & Authentic Photo Showcase */}
        <div className="page-width split-sections worker-split">
          <section>
            <h2>{"A Trusted Profile for More Opportunities"}</h2>
            <p>{"A shareable skill profile helps clients and employers understand your experience and see examples of your work."}</p>
          </section>

          <section>
            <h2>{"What You Can Showcase"}</h2>
            <div className="showcase-grid">
              <article>
                <div><WorkshopPhoto name="marking" decorative sizes="112px" /></div>
                <section>
                  <h3>{"Hands-on projects"}</h3>
                  <p>{"Record furniture repairs, installations, and custom work."}</p>
                </section>
              </article>

              <article>
                <div><WorkshopPhoto name="bench-strip" decorative sizes="112px" /></div>
                <section>
                  <h3>{"Tools and techniques"}</h3>
                  <p>{"Show the materials and skills behind the finished job."}</p>
                </section>
              </article>
            </div>
          </section>
        </div>

        {/* Worker Benefits Grid */}
        <section className="page-width compact-section worker-benefits" id="worker-benefits">
          <SectionHeading 
            title="Worker-Friendly Benefits"
            description="Designed around the way skilled workers describe and share their work."
          />
          <TileGrid 
            items={benefits.map(b => ({
              ...b,
              title: b.title,
              description: b.description
            }))} 
            variant="detail" 
          />
        </section>
      </div>

      {/* 3. SIGNATURE CLOSING CTA */}
      <CallToAction>{"Showcase Your Skills. Grow Your Opportunities."}</CallToAction>
    </MarketingPage>
  );
}
