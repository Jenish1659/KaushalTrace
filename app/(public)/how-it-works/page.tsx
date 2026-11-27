import React from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Mic, 
  Sparkles, 
  Layers, 
  Network, 
  QrCode, 
  CheckCircle2, 
  ArrowRight, 
  Play, 
  Hammer, 
  Wrench, 
  TreePine, 
  Award, 
  Camera 
} from "lucide-react";
import { PhotoFrame, WorkshopPhoto } from "@/components/shared/curved-image";
import { ImagePlaceholder } from "@/components/shared/image-placeholder";

export const metadata = {
  title: "How It Works | KaushalTrace",
  description: "Turn your real-world work into a verified, shareable skill profile with the help of AI — simple, fast, and built for skilled workers.",
};

export default function HowItWorksPage() {
  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section with Organic SVG PhotoFrame */}
      <section className="relative overflow-hidden rounded-3xl bg-linear-to-br from-[#F5EADB] via-[#F8F1E7] to-[#E9DCB8] p-8 md:p-14 border border-[#E4D5BC]/60 shadow-sm hero--compact">
        <PhotoFrame variant="compact" src="/images/how-it-works-hero.png" alt="Carpenter smoothing timber with hand plane" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#103B24]/10 text-[#103B24] text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#C56317]" />
              The KaushalTrace Process
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#103B24] tracking-tight leading-[1.15]">
              How <span className="text-[#C56317]">KaushalTrace</span> Works
            </h1>
            <p className="text-base md:text-lg text-[#103B24]/80 leading-relaxed max-w-xl">
              Turn your real-world work into a verified, shareable skill profile with the help of AI — simple, fast, and built for skilled workers.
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
                Watch How It Works
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[220px]" />
        </div>
      </section>

      {/* The 5-Step Process */}
      <section className="space-y-10">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C56317]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C56317]" />
            Simple & Transparent
            <span className="w-1.5 h-1.5 rounded-full bg-[#C56317]" />
          </div>
          <h2 className="text-3xl md:text-4xl font-serif text-[#103B24]">
            The 5-Step Process
          </h2>
          <p className="text-[#103B24]/75 text-sm md:text-base max-w-xl mx-auto">
            From your voice to a professional skill profile — in just five simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {[
            {
              step: "1",
              title: "Speak Your Work",
              desc: "Tell what you did in your own language.",
              icon: Mic,
              color: "text-[#103B24] bg-[#103B24]/10",
              badge: "bg-[#103B24] text-white",
            },
            {
              step: "2",
              title: "AI Understands",
              desc: "Extracts the work details, tools, and skills.",
              icon: Sparkles,
              color: "text-[#C56317] bg-[#C56317]/10",
              badge: "bg-[#C56317] text-white",
            },
            {
              step: "3",
              title: "Review & Confirm",
              desc: "Check, edit, and save your work record.",
              icon: Layers,
              color: "text-emerald-700 bg-emerald-100",
              badge: "bg-emerald-700 text-white",
            },
            {
              step: "4",
              title: "See Your SkillTrace",
              desc: "View your skills connected with real work.",
              icon: Network,
              color: "text-amber-700 bg-amber-100",
              badge: "bg-amber-700 text-white",
            },
            {
              step: "5",
              title: "Share Your Profile",
              desc: "Get a QR or link and showcase your skills.",
              icon: QrCode,
              color: "text-teal-700 bg-teal-100",
              badge: "bg-teal-700 text-white",
            },
          ].map((item, idx) => (
            <div
              key={item.step}
              className="relative p-6 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs hover:shadow-md transition-shadow flex flex-col items-center text-center space-y-3"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${item.color}`}>
                <item.icon className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-base text-[#103B24]">
                {item.title}
              </h3>
              <p className="text-xs text-[#103B24]/70 leading-relaxed">
                {item.desc}
              </p>
              {idx < 4 && (
                <div className="hidden md:block absolute -right-2.5 top-1/2 -translate-y-1/2 z-10 w-5 h-5 rounded-full bg-[#FAF5ED] border border-[#E4D5BC] text-[#103B24]/40 text-[10px] leading-5 text-center">
                  →
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* A Closer Look at Each Step */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl md:text-3xl font-serif text-[#103B24]">
            A Closer Look at Each Step
          </h2>
          <p className="text-xs md:text-sm text-[#103B24]/75">
            Here's what happens at every stage and how it helps you build a trusted skill profile.
          </p>
        </div>

        <div className="space-y-4">
          {[
            {
              num: 1,
              title: "Speak Your Work",
              desc: "Share what work you did, such as \"built a wooden table\" or \"repaired a door,\" using your own voice in Hindi, Gujarati, or English. No complicated forms or typing needed.",
              icon: Mic,
            },
            {
              num: 2,
              title: "AI Understands",
              desc: "AI listens, analyzes your words, and extracts key details like work, tools (e.g. hand planer, circular saw), materials (teak wood, plywood, adhesive), and carpentry skills.",
              icon: Sparkles,
            },
            {
              num: 3,
              title: "Review & Confirm",
              desc: "See the extracted information clearly arranged in editable cards. You stay in full control — tweak any detail, add photos of the completed piece, and confirm when satisfied.",
              icon: Layers,
            },
            {
              num: 4,
              title: "See Your SkillTrace",
              desc: "Your verified work is added to your SkillTrace graph — a living visual network that connects real completed projects directly to mastered carpentry skills.",
              icon: Network,
            },
            {
              num: 5,
              title: "Share Your Profile",
              desc: "Generate an instant QR code or shareable web link to show employers, contractors, and clients your verified proof of competence — online or offline.",
              icon: QrCode,
            },
          ].map((step) => (
            <div
              key={step.num}
              className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-[#E4D5BC] hover:border-[#103B24]/30 transition-all shadow-xs"
            >
              <div className="w-10 h-10 rounded-xl bg-[#103B24]/10 text-[#103B24] flex items-center justify-center shrink-0 font-bold text-sm">
                {step.num}
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-base text-[#103B24]">{step.title}</h3>
                  <step.icon className="w-4 h-4 text-[#C56317]" />
                </div>
                <p className="text-sm text-[#103B24]/75 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Voice to Skill Journey & AI Extraction */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Journey Card */}
        <div className="p-8 rounded-3xl bg-linear-to-br from-[#103B24]/5 to-transparent border border-[#E4D5BC] space-y-6">
          <div className="space-y-2">
            <h3 className="text-2xl font-serif text-[#103B24]">
              The Voice to Skill Journey
            </h3>
            <p className="text-xs md:text-sm text-[#103B24]/75">
              See how your real work turns into a verified skill profile.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-6 rounded-2xl bg-white border border-[#E4D5BC]">
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="w-12 h-12 rounded-full bg-[#103B24]/10 text-[#103B24] flex items-center justify-center">
                <Mic className="w-6 h-6" />
              </div>
              <span className="text-xs font-semibold text-[#103B24]">Your Voice</span>
              <span className="text-[11px] text-[#103B24]/60">(Real Work)</span>
            </div>

            <div className="text-[#C56317] font-bold text-lg">→</div>

            <div className="flex flex-col items-center text-center space-y-2">
              <div className="w-12 h-12 rounded-full bg-[#C56317]/10 text-[#C56317] flex items-center justify-center">
                <Sparkles className="w-6 h-6" />
              </div>
              <span className="text-xs font-semibold text-[#103B24]">AI Analysis</span>
              <span className="text-[11px] text-[#103B24]/60">(Work • Tools • Skills)</span>
            </div>

            <div className="text-[#C56317] font-bold text-lg">→</div>

            <div className="flex flex-col items-center text-center space-y-2">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <span className="text-xs font-semibold text-[#103B24]">Skill Profile</span>
              <span className="text-[11px] text-[#103B24]/60">(Verified & Shareable)</span>
            </div>
          </div>
        </div>

        {/* What AI Extracts */}
        <div className="p-8 rounded-3xl bg-linear-to-br from-[#C56317]/5 to-transparent border border-[#E4D5BC] space-y-6">
          <div className="space-y-2">
            <h3 className="text-2xl font-serif text-[#103B24]">
              What AI Extracts from Your Work
            </h3>
            <p className="text-xs md:text-sm text-[#103B24]/75">
              AI turns your spoken work description into a structured, useful skill record.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {[
              {
                title: "Work Details",
                sub: "What you did (e.g. table making, repair, assembly).",
                icon: Hammer,
              },
              {
                title: "Tools",
                sub: "Tools you used (e.g. saw, drill, plane).",
                icon: Wrench,
              },
              {
                title: "Materials",
                sub: "Materials involved (e.g. teak, plywood, screws).",
                icon: TreePine,
              },
              {
                title: "Skills",
                sub: "The key skills (e.g. cutting, joining, finishing).",
                icon: Award,
              },
              {
                title: "Evidence",
                sub: "Optional photos of your work (if available).",
                icon: Camera,
              },
            ].map((box) => (
              <div
                key={box.title}
                className="p-3.5 rounded-xl bg-white border border-[#E4D5BC] text-center space-y-2 flex flex-col items-center"
              >
                <div className="w-8 h-8 rounded-lg bg-[#FAF5ED] text-[#C56317] flex items-center justify-center">
                  <box.icon className="w-4 h-4" />
                </div>
                <h4 className="font-semibold text-xs text-[#103B24]">{box.title}</h4>
                <p className="text-[10px] text-[#103B24]/65 leading-tight">{box.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-[#103B24] p-8 md:p-12 text-white shadow-xl">
        <div className="absolute left-0 bottom-0 pointer-events-none opacity-40 hidden sm:block">
          <Image
            src="/images/how-it-works-footer-chisel.png"
            alt="Carpenter chisel and tools"
            width={563}
            height={118}
            className="h-24 w-auto object-contain"
          />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-serif">
              Turn Your Work into a Verified Skill Profile Today.
            </h2>
            <p className="text-sm text-white/80">
              Join skilled carpenters building credibility and winning more high-paying work.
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
