import React from "react";
import Link from "next/link";
import type { ReactNode } from "react";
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

export function CreateProfile({ highlight = false }: { highlight?: boolean }) {
  return (
    <Link className={`button ${highlight ? "button--lime" : "button--green"} profile-button`} href="/register">
      <Mic aria-hidden="true" />
      <span>Create Your Skill Profile</span>
      <ArrowRight aria-hidden="true" />
    </Link>
  );
}

export function MarketingHero({ 
  eyebrow, 
  icon: Icon = Sparkles, 
  title, 
  description, 
  secondary, 
  photo = "planing", 
  home = false 
}: {
  eyebrow: string;
  icon?: LucideIcon;
  title: ReactNode;
  description: ReactNode;
  secondary: { href: `#${string}`; label: string };
  photo?: PhotoName;
  home?: boolean;
}) {
  return (
    <section className={`hero ${home ? "hero--home" : "hero--compact"} hero--${photo}`}>
      <div className="hero__left-curve" aria-hidden="true" />
      <PhotoFrame variant={home ? "home" : "compact"} photo={photo} />
      <div className="page-width hero__inner">
        <div className="hero__copy">
          <div className="hero__eyebrow">
            <Icon aria-hidden="true" />
            <span>{eyebrow}</span>
          </div>
          <h1>{title}</h1>
          <span className="gold-rule" aria-hidden="true" />
          <p>{description}</p>
          <div className="hero__actions">
            <CreateProfile />
            <a className="button button--outline" href={secondary.href}>
              <CirclePlay aria-hidden="true" />
              <span>{secondary.label}</span>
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

export function TileGrid({ 
  items, 
  variant = "horizontal", 
  connect = false, 
  numbered = false 
}: {
  items: TileContent[];
  variant?: "horizontal" | "vertical" | "detail" | "small";
  connect?: boolean;
  numbered?: boolean;
}) {
  const columns = `tile-grid--${items.length === 10 ? 5 : items.length}`;
  return (
    <ul className={`tile-grid ${columns} tile-grid--${variant}${connect ? " tile-grid--connected" : ""}`}>
      {items.map(({ title, description, icon, tone = "sage" }, index) => (
        <li key={title} className={`tile tile--${tone}`}>
          <IconTile icon={icon} tone={tone} />
          <div className="tile__copy">
            <h3>
              {numbered && <span className="tile__number" aria-hidden="true">{index + 1}</span>}
              {title}
            </h3>
            <p>{description}</p>
          </div>
          {connect && index < items.length - 1 && (
            <span className="tile__connector" aria-hidden="true">
              <ArrowRight />
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

export function SectionHeading({ 
  title, 
  description, 
  spark = false 
}: { 
  title: ReactNode; 
  description?: string; 
  spark?: boolean; 
}) {
  return (
    <div className="section-heading">
      {spark && (
        <span className="heading-spark" aria-hidden="true">
          <i /><i /><i />
        </span>
      )}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

export function CallToAction({ children }: { children: ReactNode }) {
  return (
    <section className="closing-cta">
      <div className="closing-cta__photo">
        <WorkshopPhoto name="bench-strip" decorative sizes="(max-width: 700px) 100vw, 29vw" />
      </div>
      <div className="page-width closing-cta__inner">
        <h2>{children}</h2>
        <CreateProfile highlight />
      </div>
    </section>
  );
}
