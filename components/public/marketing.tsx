import React from "react";
import Link from "next/link";
import type { ReactNode } from "react";
import { cookies } from "next/headers";
import { 
  ArrowRight, 
  CirclePlay, 
  Layers, 
  Mic, 
  Network, 
  QrCode, 
  Sparkles, 
  type LucideIcon 
} from "lucide-react";
import { PhotoFrame, WorkshopPhoto, type PhotoName } from "../shared/curved-image";
import { lookupPhrase } from "@/lib/i18n/phrase-dictionary";
import { SupportedLanguage } from "@/lib/i18n/translations";

export function MarketingPage({ 
  active, 
  children 
}: { 
  active: string; 
  children: ReactNode; 
}) {
  return (
    <div className={`site site--${active === "/" ? "home" : active.slice(1)}`} id="site-top">
      {children}
    </div>
  );
}

export async function CreateProfile({ highlight = false, lang }: { highlight?: boolean; lang?: SupportedLanguage }) {
  const resolvedLang = lang || ((await cookies()).get("kt_lang")?.value as SupportedLanguage) || "en";
  return (
    <Link className={`button ${highlight ? "button--lime" : "button--green"} profile-button`} href="/register">
      <Mic aria-hidden="true" />
      <span>{lookupPhrase("Create Your Skill Profile", resolvedLang)}</span>
      <ArrowRight aria-hidden="true" />
    </Link>
  );
}

export async function MarketingHero({ 
  eyebrow, 
  icon: Icon = Sparkles, 
  title, 
  description, 
  secondary, 
  photo = "planing", 
  home = false,
  lang,
}: {
  eyebrow: string;
  icon?: LucideIcon;
  title: ReactNode;
  description: ReactNode;
  secondary: { href: `#${string}`; label: string };
  photo?: PhotoName;
  home?: boolean;
  lang?: SupportedLanguage;
}) {
  const resolvedLang = lang || ((await cookies()).get("kt_lang")?.value as SupportedLanguage) || "en";

  return (
    <section className={`hero ${home ? "hero--home" : "hero--compact"} hero--${photo} animate-kt-fade-blur`}>
      <div className="hero__left-curve" aria-hidden="true" />
      <PhotoFrame variant={home ? "home" : "compact"} photo={photo} />
      <div className="page-width hero__inner">
        <div className="hero__copy">
          <div className="hero__eyebrow animate-kt-fade-in-down">
            <Icon aria-hidden="true" className="animate-kt-badge-ping" />
            <span>{typeof eyebrow === "string" ? lookupPhrase(eyebrow, resolvedLang) : eyebrow}</span>
          </div>
          <h1 className="animate-kt-fade-in-up">{typeof title === "string" ? lookupPhrase(title, resolvedLang) : title}</h1>
          <span className="gold-rule animate-kt-border-shimmer" aria-hidden="true" />
          <p className="animate-kt-fade-in-up">{typeof description === "string" ? lookupPhrase(description, resolvedLang) : description}</p>
          <div className="hero__actions animate-kt-fade-in-up">
            <CreateProfile lang={resolvedLang} />
            <a className="button button--outline hover-kt-card-lift active-kt-scale-press" href={secondary.href}>
              <CirclePlay aria-hidden="true" />
              <span>{lookupPhrase(secondary.label, resolvedLang)}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export type Tone = "sage" | "amber" | "clay" | "forest";

export type TileContent = { 
  title: string; 
  description: string; 
  icon: LucideIcon; 
  tone?: Tone; 
};

export function IconTile({ icon: Icon, tone = "sage" }: { icon: LucideIcon; tone?: Tone }) {
  return (
    <span className={`icon-tile icon-tile--${tone}`}>
      <Icon aria-hidden="true" strokeWidth={1.8} />
    </span>
  );
}

export const steps: TileContent[] = [
  { title: "Speak Your Work", description: "Tell what you did in your own language.", icon: Mic },
  { title: "AI Understands", description: "Extracts the work details, tools, and skills.", icon: Sparkles, tone: "amber" },
  { title: "Review & Confirm", description: "Check, edit, and save your work record.", icon: Layers, tone: "forest" },
  { title: "See Your SkillTrace", description: "View your skills connected with real work.", icon: Network, tone: "clay" },
  { title: "Share Your Profile", description: "Get a QR or link and showcase your skills.", icon: QrCode },
];

export async function TileGrid({ 
  items, 
  variant = "horizontal", 
  connect = false, 
  numbered = false,
  lang,
}: {
  items: TileContent[];
  variant?: "horizontal" | "vertical" | "detail" | "small";
  connect?: boolean;
  numbered?: boolean;
  lang?: SupportedLanguage;
}) {
  const resolvedLang = lang || ((await cookies()).get("kt_lang")?.value as SupportedLanguage) || "en";
  const columns = `tile-grid--${items.length === 10 ? 5 : items.length}`;

  return (
    <ul className={`tile-grid ${columns} tile-grid--${variant}${connect ? " tile-grid--connected" : ""}`}>
      {items.map(({ title, description, icon, tone = "sage" }, index) => (
        <li 
          key={title} 
          className={`tile tile--${tone} hover-kt-card-lift animate-kt-fade-in-up hover-kt-icon-wiggle`}
          style={{ animationDelay: `${index * 90}ms` }}
        >
          <IconTile icon={icon} tone={tone} />
          <div className="tile__copy">
            <h3>
              {numbered && <span className="tile__number" aria-hidden="true">{index + 1}</span>}
              {lookupPhrase(title, resolvedLang)}
            </h3>
            <p>{lookupPhrase(description, resolvedLang)}</p>
          </div>
          {connect && index < items.length - 1 && (
            <span className="tile__connector animate-kt-bounce-subtle" aria-hidden="true">
              <ArrowRight />
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

export async function SectionHeading({ 
  title, 
  description, 
  spark = false,
  lang,
}: { 
  title: ReactNode; 
  description?: string; 
  spark?: boolean; 
  lang?: SupportedLanguage;
}) {
  const resolvedLang = lang || (description ? (((await cookies()).get("kt_lang")?.value as SupportedLanguage) || "en") : "en");

  return (
    <div className="section-heading animate-kt-fade-in-up">
      {spark && (
        <span className="heading-spark animate-kt-pulse-glow" aria-hidden="true">
          <i /><i /><i />
        </span>
      )}
      <h2>{typeof title === "string" ? lookupPhrase(title, resolvedLang) : title}</h2>
      {description && <p>{lookupPhrase(description, resolvedLang)}</p>}
    </div>
  );
}

export async function CallToAction({ children, lang }: { children: ReactNode; lang?: SupportedLanguage }) {
  const resolvedLang = lang || (typeof children === "string" ? (((await cookies()).get("kt_lang")?.value as SupportedLanguage) || "en") : "en");

  return (
    <section className="closing-cta hover-kt-card-lift animate-kt-fade-in-up">
      <div className="closing-cta__photo">
        <WorkshopPhoto name="bench-strip" decorative sizes="(max-width: 700px) 100vw, 29vw" />
      </div>
      <div className="page-width closing-cta__inner">
        <h2>{typeof children === "string" ? lookupPhrase(children, resolvedLang) : children}</h2>
        <CreateProfile highlight lang={resolvedLang} />
      </div>
    </section>
  );
}
