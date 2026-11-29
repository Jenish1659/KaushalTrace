import type { Metadata } from "next";
import { cookies } from "next/headers";
import { 
  Armchair, 
  Hammer, 
  HardHat, 
  Layers, 
  PaintRoller, 
  ShieldCheck, 
  Sprout, 
  Wrench 
} from "lucide-react";
import { 
  CallToAction, 
  IconTile, 
  MarketingHero, 
  MarketingPage, 
  TileGrid, 
  type TileContent 
} from "@/components/public/marketing";
import { WorkshopPhoto } from "@/components/shared/curved-image";
import { lookupPhrase } from "@/lib/i18n/phrase-dictionary";
import { SupportedLanguage } from "@/lib/i18n/translations";

export const metadata: Metadata = { 
  title: "About | KaushalTrace",
  description: "Our mission is to turn real work into a shareable skill profile so skilled workers get the recognition, trust, and opportunities they deserve.",
};

const values: TileContent[] = [
  { title: "Trust", description: "Build reliable skill profiles based on real work.", icon: ShieldCheck },
  { title: "Simplicity", description: "Make it easy to record, show, and share skills.", icon: Layers, tone: "amber" },
  { title: "Dignity of Work", description: "Recognize the value of hands-on, skilled work.", icon: HardHat, tone: "clay" },
  { title: "Opportunity", description: "Help skilled workers show what they can do.", icon: Sprout },
];

const focus = [
  { label: "Furniture Repair", icon: Wrench }, 
  { label: "Table Assembly", icon: Armchair },
  { label: "Wood Cutting", icon: Hammer }, 
  { label: "Interior Woodwork", icon: PaintRoller },
];

export default async function AboutPage() {
  const cookieStore = await cookies();
  const lang = (cookieStore.get("kt_lang")?.value as SupportedLanguage) || "en";
  const t = (text: string) => lookupPhrase(text, lang);

  return (
    <MarketingPage active="/about">
      {/* 1. COMPACT HERO SECTION */}
      <MarketingHero
        lang={lang}
        photo="planing"
        eyebrow={t("About KaushalTrace")}
        title={<>{t("About")} <em>KaushalTrace</em>.</>}
        description={<>{t("Our mission is to turn real work into a shareable skill profile so skilled workers get the recognition, trust, and opportunities they deserve.")}</>}
        secondary={{ label: t("Watch Our Story"), href: "#our-story" }}
      />

      {/* 2. SECTION SURFACE WITH STRICT .page-width CONTAINMENT */}
      <div className="section-surface compact-content about-content">
        {/* Our Story Split Section */}
        <div className="page-width split-sections about-story" id="our-story">
          <section>
            <h2>{t("Our Story: Turning Real Work into Visible Skills.")}</h2>
            <span className="gold-rule" aria-hidden="true" />
            <p>
              {t("KaushalTrace was built on a simple idea: skills gained through real work deserve recognition. Talented workers need a way to show what they can do. KaushalTrace brings their work and skills together in a profile they can share.")}
            </p>
          </section>

          <section>
            <h2>{t("Our Core Values")}</h2>
            <p>{t("The principles that guide KaushalTrace.")}</p>
            <TileGrid 
              lang={lang}
              items={values.map(v => ({
                ...v,
                title: t(v.title),
                description: t(v.description)
              }))} 
              variant="vertical" 
            />
          </section>
        </div>

        {/* Carpenters Focus Section with Photo Spotlight */}
        <section className="about-focus">
          <div className="about-focus__photo">
            <WorkshopPhoto name="bench-strip" decorative sizes="(max-width: 700px) 94vw, 32vw" />
          </div>
          <div className="page-width about-focus__inner">
            <div>
              <h2>{t("Our Focus: Starting with Carpenters.")}</h2>
              <p>
                {t("We are beginning with carpenters. From furniture making to cutting and assembly, KaushalTrace helps carpenters document the work they do and share the skills behind it.")}
              </p>
            </div>
            <aside>
              <IconTile icon={Hammer} />
              <div>
                <h3>{t("Carpenters First")}</h3>
                <p>{t("Starting with practical needs in the carpenter community.")}</p>
              </div>
            </aside>
          </div>
        </section>

        {/* Vision Split Section with Expansion Trade List */}
        <div className="page-width split-sections about-vision">
          <section>
            <h2>{t("Our Vision: A Platform for All Skilled Trades.")}</h2>
            <span className="gold-rule" aria-hidden="true" />
            <p>
              {t("Carpenters are the beginning. We want more skilled workers across different trades to make their work visible and create new opportunities.")}
            </p>
          </section>

          <section>
            <h2>{t("Skills You Can Showcase")}</h2>
            <p>{t("We plan to expand to more skilled trades over time.")}</p>
            <ul className="trade-list">
              {focus.map(({ label, icon: Icon }) => (
                <li key={label}>
                  <Icon aria-hidden="true" />
                  <strong>{t(label)}</strong>
                </li>
              ))}
              <li className="trade-list__more">{t("+ More Skills")}</li>
            </ul>
          </section>
        </div>
      </div>

      {/* 3. SIGNATURE CLOSING CTA */}
      <CallToAction lang={lang}>{t("Be a Part of a More Visible, Respected Skilled Workforce.")}</CallToAction>
    </MarketingPage>
  );
}
