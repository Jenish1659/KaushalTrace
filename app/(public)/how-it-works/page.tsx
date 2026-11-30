import type { Metadata } from "next";
import { 
  ArrowRight, 
  AudioLines, 
  Cpu, 
  Hammer, 
  IdCard, 
  Image as ImageIcon, 
  Layers, 
  Mic, 
  ScanLine, 
  Settings2 
} from "lucide-react";
import { 
  CallToAction, 
  MarketingHero, 
  MarketingPage, 
  SectionHeading, 
  steps, 
  TileGrid, 
  type TileContent 
} from "@/components/public/marketing";

export const metadata: Metadata = { 
  title: "How It Works | KaushalTrace",
  description: "Turn your real-world work into a verifiable, shareable skill profile with the help of AI — simple, fast, and built for skilled workers.",
};

const details = [
  "Describe a job you completed in your own words, such as assembling a table or repairing a door.",
  "AI looks for key details in what you said, including tasks, tools, materials, and skills.",
  "Review the suggested record, make any edits, and confirm it before saving.",
  "See how the work you save connects to specific skills in your SkillTrace.",
  "Share a link or QR code with employers, clients, or training partners.",
];

const extraction: TileContent[] = [
  { title: "Work Details", description: "What you did, from table making to repairs.", icon: Hammer },
  { title: "Tools", description: "Tools you used, such as a saw or plane.", icon: Settings2, tone: "amber" },
  { title: "Materials", description: "What you worked with, such as wood or plywood.", icon: ScanLine, tone: "amber" },
  { title: "Skills", description: "Skills you used, such as cutting or finishing.", icon: Layers },
  { title: "Evidence", description: "Optional photos of your work.", icon: ImageIcon, tone: "amber" },
];

export default function HowItWorksPage() {

  return (
    <MarketingPage active="/how-it-works">
      {/* 1. COMPACT HERO SECTION */}
      <MarketingHero
        photo="planing"
        eyebrow={"The KaushalTrace Process"}
        title={<>How <em>KaushalTrace</em> Works</>}
        description="Turn your real-world work into a verifiable, shareable skill profile with the help of AI — simple, fast, and built for skilled workers."
        secondary={{ label: "Watch How It Works", href: "#the-process" }}
      />

      {/* 2. SECTION SURFACE WITH STRICT .page-width CONTAINMENT */}
      <div className="section-surface compact-content">
        {/* 5-Step Connected Process */}
        <section className="page-width compact-process" id="the-process">
          <SectionHeading 
            spark 
            title="The 5-Step Process"
            description="From your voice to a professional skill profile — in just five simple steps."
          />
          <TileGrid 
            items={steps.map(s => ({
              ...s,
              title: s.title,
              description: s.description
            }))} 
            variant="vertical" 
            connect 
          />
        </section>

        {/* Closer Look at Each Step (Numbered) */}
        <section className="page-width compact-section">
          <SectionHeading 
            title="A Closer Look at Each Step"
            description="What happens at each stage of building your skill profile."
          />
          <TileGrid 
            items={steps.map((step, index) => ({ 
              ...step, 
              title: step.title,
              description: details[index]
            }))} 
            variant="detail" 
            numbered 
          />
        </section>

        {/* Split Sections: Voice Journey & AI Extraction */}
        <div className="page-width split-sections how-split">
          <section>
            <h2>{"The Voice to Skill Journey"}</h2>
            <p>{"See how your real work turns into a verifiable skill profile."}</p>
            <ol className="voice-journey">
              <li>
                <span><Mic /><AudioLines /></span>
                <strong>{"Your Voice"}</strong>
                <small>{"Real Work"}</small>
              </li>
              <li className="voice-journey__arrow" aria-hidden="true">
                <ArrowRight />
              </li>
              <li>
                <span><Cpu /></span>
                <strong>{"AI Analysis"}</strong>
                <small>{"Work · Tools · Skills"}</small>
              </li>
              <li className="voice-journey__arrow" aria-hidden="true">
                <ArrowRight />
              </li>
              <li>
                <span><IdCard /></span>
                <strong>{"Your Skill Profile"}</strong>
                <small>{"Ready to Share"}</small>
              </li>
            </ol>
          </section>

          <section>
            <h2>{"What AI Extracts from Your Work"}</h2>
            <p>{"AI turns a spoken description into a structured work record."}</p>
            <TileGrid 
              items={extraction.map(e => ({
                ...e,
                title: e.title,
                description: e.description
              }))} 
              variant="small" 
            />
          </section>
        </div>
      </div>

      {/* 3. SIGNATURE CLOSING CTA WITH BENCH-STRIP PHOTO */}
      <CallToAction>{"Turn Your Work into a Shareable Skill Profile."}</CallToAction>
    </MarketingPage>
  );
}
