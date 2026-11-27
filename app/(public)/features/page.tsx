import React from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Mic, 
  Sparkles, 
  Layers, 
  Network, 
  BarChart3, 
  Image as ImageIcon, 
  Share2, 
  QrCode, 
  Languages, 
  Lock, 
  Check, 
  Minus, 
  ArrowRight, 
  Play 
} from "lucide-react";
import { PhotoFrame, WorkshopPhoto } from "@/components/shared/curved-image";
import { ImagePlaceholder } from "@/components/shared/image-placeholder";

export const metadata = {
  title: "Features | KaushalTrace",
  description: "Explore the powerful features built for skilled workers: voice capture, AI extraction, SkillTrace graph, evidence lockers, and QR sharing.",
};

export default function FeaturesPage() {
  const features = [
    {
      title: "Voice Work Capture",
      desc: "Record your work in your own language, naturally.",
      icon: Mic,
      color: "text-emerald-700 bg-emerald-50 border-emerald-200",
    },
    {
      title: "AI Skill Extraction",
      desc: "Automatically identifies your skills, tools, and work details from your voice.",
      icon: Sparkles,
      color: "text-amber-700 bg-amber-50 border-amber-200",
    },
    {
      title: "Work Records",
      desc: "Keep a clear, verifiable history of the work you've done over time.",
      icon: Layers,
      color: "text-blue-700 bg-blue-50 border-blue-200",
    },
    {
      title: "Skill Mapping",
      desc: "Turn your work into recognized skills (e.g., carpentry, furniture repair).",
      icon: Network,
      color: "text-purple-700 bg-purple-50 border-purple-200",
    },
    {
      title: "SkillTrace Graph",
      desc: "See your skill growth, work experience, and mastery over time visually.",
      icon: BarChart3,
      color: "text-emerald-800 bg-emerald-50 border-emerald-200",
    },
    {
      title: "Evidence Uploads",
      desc: "Add photos or short videos of your work as proof of your skills.",
      icon: ImageIcon,
      color: "text-rose-700 bg-rose-50 border-rose-200",
    },
    {
      title: "Shareable Profile",
      desc: "A professional skill profile that builds trust with employers and clients.",
      icon: Share2,
      color: "text-cyan-700 bg-cyan-50 border-cyan-200",
    },
    {
      title: "QR Sharing",
      desc: "Share your profile instantly with a QR code — online or offline.",
      icon: QrCode,
      color: "text-indigo-700 bg-indigo-50 border-indigo-200",
    },
    {
      title: "Multilingual Support",
      desc: "Use KaushalTrace in your preferred language, with voice and text support.",
      icon: Languages,
      color: "text-orange-700 bg-orange-50 border-orange-200",
    },
    {
      title: "Privacy Controls",
      desc: "You stay in control — choose what to show, share, or keep private.",
      icon: Lock,
      color: "text-teal-700 bg-teal-50 border-teal-200",
    },
  ];

  const comparisonRows = [
    { label: "Captures real, hands-on work", kt: true, resume: false },
    { label: "Builds a verified skill profile", kt: true, resume: false },
    { label: "Works in your own language", kt: true, resume: false },
    { label: "Showcases proof of work (photos/videos)", kt: true, resume: false },
    { label: "Easy to share with employers & clients", kt: true, resume: false },
  ];

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section with Organic SVG PhotoFrame */}
      <section className="relative overflow-hidden rounded-3xl bg-linear-to-br from-[#F5EADB] via-[#F8F1E7] to-[#E9DCB8] p-8 md:p-14 border border-[#E4D5BC]/60 shadow-sm hero--compact">
        <PhotoFrame variant="compact" src="/images/features-hero.png" alt="Precision woodcraft square ruler, measuring tape, and chisels" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#103B24]/10 text-[#103B24] text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#C56317]" />
              Platform Features
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#103B24] tracking-tight leading-[1.15]">
              Powerful Features for <span className="text-[#C56317]">Real Skills.</span>
            </h1>
            <p className="text-base md:text-lg text-[#103B24]/80 leading-relaxed max-w-xl">
              Everything you need to capture, verify, organize, and showcase real-world skills — built for skilled workers like you.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/register"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#103B24] hover:bg-[#103B24]/90 text-white font-medium text-sm transition-all shadow-md hover:shadow-lg"
              >
                <Mic className="w-4 h-4 text-[#CDE447]" />
                Create Your Skill Profile
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/demo"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/70 hover:bg-white text-[#103B24] border border-[#103B24]/20 font-medium text-sm transition-all"
              >
                <Play className="w-4 h-4 fill-current text-[#C56317]" />
                Watch Features Overview
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[220px]" />
        </div>
      </section>

      {/* All Features Grid */}
      <section className="space-y-10">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C56317]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C56317]" />
            Complete Capabilities
            <span className="w-1.5 h-1.5 rounded-full bg-[#C56317]" />
          </div>
          <h2 className="text-3xl md:text-4xl font-serif text-[#103B24]">
            All the Features You Need
          </h2>
          <p className="text-[#103B24]/75 text-sm md:text-base max-w-xl mx-auto">
            A complete set of tools to turn your everyday work into a trusted, shareable skill profile.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {features.map((feat) => (
            <div
              key={feat.title}
              className="p-5 rounded-2xl bg-white border border-[#E4D5BC] hover:border-[#103B24]/40 hover:shadow-md transition-all flex flex-col space-y-3"
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${feat.color}`}>
                <feat.icon className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-sm text-[#103B24]">{feat.title}</h3>
              <p className="text-xs text-[#103B24]/70 leading-relaxed grow">{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Comparison & How Features Work Together */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Why KaushalTrace Stands Out */}
        <div className="lg:col-span-7 p-8 rounded-3xl bg-white border border-[#E4D5BC] shadow-xs space-y-6">
          <div className="space-y-2">
            <h3 className="text-2xl font-serif text-[#103B24]">
              Why KaushalTrace Stands Out
            </h3>
            <p className="text-xs md:text-sm text-[#103B24]/75">
              More than a digital resume — a trustworthy, skill-first profile built for real workers.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#E4D5BC]">
                  <th className="py-3 font-semibold text-[#103B24]">What You Get</th>
                  <th className="py-3 px-4 font-semibold text-center bg-[#103B24] text-white rounded-t-xl">
                    KaushalTrace
                  </th>
                  <th className="py-3 px-4 font-medium text-center text-[#103B24]/60">
                    Traditional Resume
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4D5BC]/50">
                {comparisonRows.map((row) => (
                  <tr key={row.label} className="hover:bg-[#FAF5ED]/50 transition-colors">
                    <td className="py-3.5 pr-4 text-xs md:text-sm font-medium text-[#103B24]">
                      {row.label}
                    </td>
                    <td className="py-3.5 px-4 text-center bg-[#103B24]/5">
                      <div className="w-6 h-6 rounded-full bg-[#103B24] text-[#CDE447] flex items-center justify-center mx-auto">
                        <Check className="w-3.5 h-3.5 stroke-3" />
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <Minus className="w-4 h-4 text-gray-400 mx-auto" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* How Features Work Together */}
        <div className="lg:col-span-5 p-8 rounded-3xl bg-linear-to-br from-[#103B24]/5 via-[#F8F1E7] to-transparent border border-[#E4D5BC] space-y-6">
          <div className="space-y-2">
            <h3 className="text-2xl font-serif text-[#103B24]">
              How the Features Work Together
            </h3>
            <p className="text-xs md:text-sm text-[#103B24]/75">
              A simple, connected workflow that turns your everyday work into a trusted skill identity.
            </p>
          </div>

          <div className="space-y-3">
            {[
              {
                step: "Capture Work",
                desc: "Record what you did in your own language.",
                icon: Mic,
              },
              {
                step: "Extract Skills",
                desc: "AI understands your work and identifies skills.",
                icon: Sparkles,
              },
              {
                step: "Build Records",
                desc: "Your work, skills, and evidence are saved in one place.",
                icon: Layers,
              },
              {
                step: "Create Profile",
                desc: "Get a verified, shareable profile with your skill growth.",
                icon: QrCode,
              },
            ].map((st, i) => (
              <div
                key={st.step}
                className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white border border-[#E4D5BC]"
              >
                <div className="w-9 h-9 rounded-lg bg-[#103B24]/10 text-[#103B24] flex items-center justify-center shrink-0">
                  <st.icon className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-semibold text-xs text-[#103B24]">{st.step}</h4>
                  <p className="text-[11px] text-[#103B24]/65">{st.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-[#103B24] p-8 md:p-12 text-white shadow-xl">
        <div className="absolute left-0 bottom-0 pointer-events-none opacity-40 hidden sm:block">
          <Image
            src="/images/features-footer-chisel.png"
            alt="Artisan chisel and tools"
            width={599}
            height={109}
            className="h-24 w-auto object-contain"
          />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-serif">
              Start Using These Features Today.
            </h2>
            <p className="text-sm text-white/80">
              Transform your everyday craftsmanship into a verified, high-trust digital portfolio.
            </p>
          </div>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#CDE447] text-[#103B24] font-semibold text-sm hover:bg-[#d8ec5a] transition-colors shrink-0 shadow-md"
          >
            <Mic className="w-4 h-4" />
            Create Your Skill Profile
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
