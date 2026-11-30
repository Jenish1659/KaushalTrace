import type { Metadata } from "next";
import { 
  ChartNoAxesColumnIncreasing, 
  Check, 
  Image as ImageIcon, 
  Languages, 
  Layers, 
  LockKeyhole, 
  Mic, 
  Network, 
  QrCode, 
  ShieldCheck, 
  Sparkles, 
  UserRound 
} from "lucide-react";
import { 
  CallToAction, 
  MarketingHero, 
  MarketingPage, 
  SectionHeading, 
  TileGrid, 
  type TileContent 
} from "@/components/public/marketing";

export const metadata: Metadata = { 
  title: "Features | KaushalTrace",
  description: "Everything you need to capture, organize, and showcase real-world skills — built for skilled workers like you.",
};

const features: TileContent[] = [
  { title: "Voice Work Capture", description: "Describe your work in your own language, naturally.", icon: Mic },
  { title: "AI Skill Extraction", description: "Identify skills, tools, and work details from your description.", icon: Sparkles, tone: "amber" },
  { title: "Work Records", description: "Keep a clear history of the work you have done.", icon: Layers, tone: "forest" },
  { title: "Skill Mapping", description: "Connect your work to skills like furniture repair.", icon: Network, tone: "clay" },
  { title: "SkillTrace Graph", description: "See how your work and skills connect over time.", icon: ChartNoAxesColumnIncreasing },
  { title: "Evidence Uploads", description: "Add photos or short videos to document your work.", icon: ImageIcon, tone: "amber" },
  { title: "Shareable Profile", description: "Show employers and clients what you can do.", icon: ShieldCheck },
  { title: "QR Sharing", description: "Share access to your skill profile with a QR code.", icon: QrCode },
  { title: "Multilingual Support", description: "Describe work in your preferred language by voice or text.", icon: Languages, tone: "amber" },
  { title: "Privacy Controls", description: "Choose which parts of a profile to share or keep private.", icon: LockKeyhole },
];

const workflow: TileContent[] = [
  { title: "Capture Work", description: "Describe what you did in your own language.", icon: Mic },
  { title: "Extract Skills", description: "AI suggests skills connected to the work.", icon: Sparkles, tone: "amber" },
  { title: "Build Records", description: "Review and save your work, skills, and evidence.", icon: Layers, tone: "clay" },
  { title: "Create Profile", description: "Share a profile built from your work history.", icon: UserRound, tone: "forest" },
];

const comparison = [
  "Captures hands-on work as you do it",
  "Connects demonstrated skills to work records",
  "Supports voice entry in your own language",
  "Keeps photos or videos alongside work records",
  "Offers a shareable link and QR code",
];

export default function FeaturesPage() {

  return (
    <MarketingPage active="/features">
      {/* 1. COMPACT HERO SECTION */}
      <MarketingHero
        photo="planing"
        eyebrow={"Platform Features"}
        title="Powerful Features for Real Skills."
        description="Everything you need to capture, organize, and showcase real-world skills — built for skilled workers like you."
        secondary={{ label: "Watch Features Overview", href: "#platform-features" }}
      />

      {/* 2. SECTION SURFACE WITH STRICT .page-width CONTAINMENT */}
      <div className="section-surface compact-content">
        {/* 10 Contained Feature Tiles */}
        <section className="page-width feature-list" id="platform-features">
          <SectionHeading 
            spark 
            title="All the Features You Need"
            description="Tools to turn your everyday work into a shareable skill profile."
          />
          <TileGrid 
            items={features.map(f => ({
              ...f,
              title: f.title,
              description: f.description
            }))} 
          />
        </section>

        {/* Split Sections: Resume Comparison Table & Workflow Tiles */}
        <div className="page-width split-sections feature-split">
          <section>
            <h2>{"Why KaushalTrace Stands Out"}</h2>
            <p>{"A skill-first profile built around work you can show."}</p>
            <table className="feature-comparison" aria-label="KaushalTrace and the traditional resume format">
              <thead>
                <tr>
                  <th scope="col">{"What You Get"}</th>
                  <th scope="col">KaushalTrace</th>
                  <th scope="col">{"Traditional Resume"}</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((item) => (
                  <tr key={item}>
                    <th scope="row">{item}</th>
                    <td><Check aria-label="Built in" /></td>
                    <td aria-label="Not built in">—</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section>
            <h2>{"How the Features Work Together"}</h2>
            <p>{"A connected workflow from everyday work to a shareable profile."}</p>
            <TileGrid 
              items={workflow.map(w => ({
                ...w,
                title: w.title,
                description: w.description
              }))} 
              variant="small" 
              connect 
            />
          </section>
        </div>
      </div>

      {/* 3. SIGNATURE CLOSING CTA */}
      <CallToAction>{"Start Using These Features Today."}</CallToAction>
    </MarketingPage>
  );
}
