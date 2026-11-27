import React from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Hammer, 
  Layers, 
  ShieldCheck, 
  Briefcase, 
  Mic, 
  Sparkles, 
  CheckCircle2, 
  FileText, 
  Camera, 
  Share2, 
  ArrowRight, 
  Play 
} from "lucide-react";
import { PhotoFrame, WorkshopPhoto } from "@/components/shared/curved-image";
import { ImagePlaceholder } from "@/components/shared/image-placeholder";

export const metadata = {
  title: "For Workers | KaushalTrace",
  description: "Built for carpenters and skilled trades. Record your work by voice, build verified evidence, and gain client trust.",
};

export default function ForWorkersPage() {
  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section with Organic SVG PhotoFrame */}
      <section className="relative overflow-hidden rounded-3xl bg-linear-to-br from-[#F5EADB] via-[#F8F1E7] to-[#E9DCB8] p-8 md:p-14 border border-[#E4D5BC]/60 shadow-sm hero--compact hero--carpenter">
        <PhotoFrame variant="compact" src="/images/workers-hero.png" alt="Master craftsman in apron holding solid wood plank" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#103B24]/10 text-[#103B24] text-xs font-semibold uppercase tracking-wider">
              <Hammer className="w-3.5 h-3.5 text-[#C56317]" />
              For Skilled Workers
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#103B24] tracking-tight leading-[1.15]">
              Built for <span className="text-[#C56317]">Skilled Workers.</span>
            </h1>
            <p className="text-base md:text-lg text-[#103B24]/80 leading-relaxed max-w-xl">
              Record your real work, showcase your skills, and build a trusted, shareable profile — starting with carpentry and expanding to more skilled trades for the future.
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
                href="#benefits"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/70 hover:bg-white text-[#103B24] border border-[#103B24]/20 font-medium text-sm transition-all"
              >
                <Play className="w-4 h-4 fill-current text-[#C56317]" />
                See How It Helps
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[220px]" />
        </div>
      </section>

      {/* Build Your Profile from Your Real Work */}
      <section className="space-y-10">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C56317]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C56317]" />
            Your Hands, Your Value
            <span className="w-1.5 h-1.5 rounded-full bg-[#C56317]" />
          </div>
          <h2 className="text-3xl md:text-4xl font-serif text-[#103B24]">
            Build Your Profile from Your <span className="text-[#C56317]">Real Work</span>
          </h2>
          <p className="text-[#103B24]/75 text-sm md:text-base max-w-xl mx-auto">
            Turn the work you already do into a verified, shareable skill profile that shows your true abilities.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              title: "Record Your Work",
              desc: "Tell what you did in your own words, in your own language.",
              icon: Hammer,
              color: "text-emerald-700 bg-emerald-50",
            },
            {
              title: "Build Your Profile",
              desc: "Turn your work details, tools, and skills into a structured profile.",
              icon: Layers,
              color: "text-amber-700 bg-amber-50",
            },
            {
              title: "Show Your Skills",
              desc: "Create a trusted record of your real, hands-on experience.",
              icon: ShieldCheck,
              color: "text-blue-700 bg-blue-50",
            },
            {
              title: "Get More Opportunities",
              desc: "Share your profile with employers, clients, or training partners.",
              icon: Briefcase,
              color: "text-purple-700 bg-purple-50",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="p-6 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs hover:shadow-md transition-shadow flex flex-col space-y-3"
            >
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${item.color}`}>
                <item.icon className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-base text-[#103B24]">{item.title}</h3>
              <p className="text-xs text-[#103B24]/70 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3 Simple Steps */}
      <section className="p-8 md:p-12 rounded-3xl bg-linear-to-br from-[#103B24]/5 via-[#F8F1E7] to-[#E9DCB8]/40 border border-[#E4D5BC] space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl md:text-3xl font-serif text-[#103B24]">
            Create Your Skill Profile in 3 Simple Steps
          </h2>
          <p className="text-xs md:text-sm text-[#103B24]/75">
            It's quick, voice-friendly, and made for workers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              step: "1",
              title: "Speak Your Work",
              desc: "Tell what you did — like \"I made a wooden table\" or \"I repaired a door.\"",
              icon: Mic,
            },
            {
              step: "2",
              title: "AI Understands & Organizes",
              desc: "Our AI turns your voice into clear work details, skills, tools, and materials.",
              icon: Sparkles,
            },
            {
              step: "3",
              title: "Review & Confirm",
              desc: "Check the information, make any edits, and save it to your profile.",
              icon: CheckCircle2,
            },
          ].map((st) => (
            <div
              key={st.step}
              className="p-6 rounded-2xl bg-white border border-[#E4D5BC] text-center space-y-3 relative shadow-xs"
            >
              <div className="w-12 h-12 rounded-full bg-[#103B24]/10 text-[#103B24] flex items-center justify-center mx-auto font-bold">
                <st.icon className="w-6 h-6 text-[#C56317]" />
              </div>
              <div className="inline-block px-2.5 py-0.5 rounded-full bg-[#103B24] text-white text-[11px] font-semibold">
                Step {st.step}
              </div>
              <h3 className="font-semibold text-base text-[#103B24]">{st.title}</h3>
              <p className="text-xs text-[#103B24]/70 leading-relaxed">{st.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C56317]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C56317]" />
            What Workers Say
            <span className="w-1.5 h-1.5 rounded-full bg-[#C56317]" />
          </div>
          <h2 className="text-2xl md:text-3xl font-serif text-[#103B24]">
            A Trusted Profile for More Opportunities
          </h2>
          <p className="text-xs md:text-sm text-[#103B24]/75 max-w-lg mx-auto">
            A verified skill profile helps you build trust, get noticed, and open doors to better work, bigger projects, and training in the future.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex items-center gap-5">
            <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0">
              <ImagePlaceholder label="Worker Avatar" className="w-full h-full text-[10px]" />
            </div>
            <div className="space-y-2">
              <p className="text-sm italic text-[#103B24]/85">
                "It was so easy to record my work with my voice. Now I have a proper profile to show my skills."
              </p>
              <div className="text-xs font-semibold text-[#103B24]">
                — Ramesh, <span className="font-normal text-[#C56317]">Carpenter</span>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex items-center gap-5">
            <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0">
              <ImagePlaceholder label="Worker Avatar" className="w-full h-full text-[10px]" />
            </div>
            <div className="space-y-2">
              <p className="text-sm italic text-[#103B24]/85">
                "My work is now in a verified record. It helps me get new projects and more trust from clients."
              </p>
              <div className="text-xs font-semibold text-[#103B24]">
                — Suresh, <span className="font-normal text-[#C56317]">Furniture Maker</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Worker-Friendly Benefits */}
      <section id="benefits" className="space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl md:text-3xl font-serif text-[#103B24]">
            Worker-Friendly Benefits
          </h2>
          <p className="text-xs md:text-sm text-[#103B24]/75">
            Designed for real work, real people, and real on-ground needs.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              title: "No Complex Forms",
              desc: "Just speak about your work. No long or difficult forms.",
              icon: FileText,
            },
            {
              title: "Multilingual Voice Input",
              desc: "Use your own language (Hindi, Gujarati, English) to describe your work.",
              icon: Mic,
            },
            {
              title: "Easy Evidence Upload",
              desc: "Add photos or a short video of your work, if available.",
              icon: Camera,
            },
            {
              title: "Shareable Skill Portfolio",
              desc: "Get a QR code or link to share your skills with anyone.",
              icon: Share2,
            },
          ].map((ben) => (
            <div
              key={ben.title}
              className="p-5 rounded-2xl bg-white border border-[#E4D5BC] space-y-2 text-center flex flex-col items-center"
            >
              <div className="w-10 h-10 rounded-xl bg-[#103B24]/10 text-[#103B24] flex items-center justify-center">
                <ben.icon className="w-5 h-5 text-[#C56317]" />
              </div>
              <h3 className="font-semibold text-sm text-[#103B24]">{ben.title}</h3>
              <p className="text-xs text-[#103B24]/70 leading-relaxed">{ben.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-[#103B24] p-8 md:p-12 text-white shadow-xl">
        <div className="absolute left-0 bottom-0 pointer-events-none opacity-40 hidden sm:block">
          <Image
            src="/images/workers-footer-chisel.png"
            alt="Artisan chisel and tools"
            width={571}
            height={82}
            className="h-20 w-auto object-contain"
          />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-serif">
              Showcase Your Skills. Grow Your Opportunities.
            </h2>
            <p className="text-sm text-white/80">
              Start your free profile in under 2 minutes using your voice.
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
