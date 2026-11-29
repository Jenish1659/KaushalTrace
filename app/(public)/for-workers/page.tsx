import type { Metadata } from "next";
import { cookies } from "next/headers";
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
import { lookupPhrase } from "@/lib/i18n/phrase-dictionary";
import { SupportedLanguage } from "@/lib/i18n/translations";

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

export default async function ForWorkersPage() {
  const cookieStore = await cookies();
  const lang = (cookieStore.get("kt_lang")?.value as SupportedLanguage) || "en";
  const t = (text: string) => lookupPhrase(text, lang);

  return (
    <MarketingPage active="/for-workers">
      {/* 1. COMPACT HERO SECTION WITH CARPENTER PHOTO */}
      <MarketingHero
        icon={HardHat}
        photo="carpenter"
        lang={lang}
        eyebrow={t("For Skilled Workers")}
        title={<>{t("Built for Skilled Workers.")}</>}
        description={<>{t("Record your real work, showcase your skills, and build a shareable profile — starting with carpentry and expanding to more skilled trades over time.")}</>}
        secondary={{ label: t("See How It Helps"), href: "#worker-benefits" }}
      />

      {/* 2. SECTION SURFACE WITH STRICT .page-width CONTAINMENT */}
      <div className="section-surface compact-content worker-content">
        {/* Worker Opportunities Intro */}
        <section className="page-width worker-intro">
          <SectionHeading 
            spark 
            lang={lang}
            title={<>{t("Build Your Profile from Your Real Work")}</>} 
            description={t("Turn the work you already do into a shareable skill profile that shows your abilities.")} 
          />
          <TileGrid 
            lang={lang}
            items={opportunities.map(o => ({
              ...o,
              title: t(o.title),
              description: t(o.description)
            }))} 
          />
        </section>

        {/* 3 Simple Steps (Numbered & Connected) */}
        <section className="page-width compact-section worker-steps">
          <SectionHeading 
            lang={lang}
            title={<>{t("Create Your Skill Profile in 3 Simple Steps")}</>} 
            description={t("Quick, voice-friendly, and built for workers.")} 
          />
          <TileGrid 
            lang={lang}
            items={workerSteps.map(w => ({
              ...w,
              title: t(w.title),
              description: t(w.description)
            }))} 
            variant="detail" 
            numbered 
            connect 
          />
        </section>

        {/* Split Sections: Opportunities & Authentic Photo Showcase */}
        <div className="page-width split-sections worker-split">
          <section>
            <h2>{t("A Trusted Profile for More Opportunities")}</h2>
            <p>{t("A shareable skill profile helps clients and employers understand your experience and see examples of your work.")}</p>
          </section>

          <section>
            <h2>{t("What You Can Showcase")}</h2>
            <div className="showcase-grid">
              <article>
                <div><WorkshopPhoto name="marking" decorative sizes="112px" /></div>
                <section>
                  <h3>{t("Hands-on projects")}</h3>
                  <p>{t("Record furniture repairs, installations, and custom work.")}</p>
                </section>
              </article>

              <article>
                <div><WorkshopPhoto name="bench-strip" decorative sizes="112px" /></div>
                <section>
                  <h3>{t("Tools and techniques")}</h3>
                  <p>{t("Show the materials and skills behind the finished job.")}</p>
                </section>
              </article>
            </div>
          </section>
        </div>

        {/* Worker Benefits Grid */}
        <section className="page-width compact-section worker-benefits" id="worker-benefits">
          <SectionHeading 
            lang={lang}
            title={<>{t("Worker-Friendly Benefits")}</>} 
            description={t("Designed around the way skilled workers describe and share their work.")} 
          />
          <TileGrid 
            lang={lang}
            items={benefits.map(b => ({
              ...b,
              title: t(b.title),
              description: t(b.description)
            }))} 
            variant="detail" 
          />
        </section>
      </div>

      {/* 3. SIGNATURE CLOSING CTA */}
      <CallToAction lang={lang}>{t("Showcase Your Skills. Grow Your Opportunities.")}</CallToAction>
    </MarketingPage>
  );
}
