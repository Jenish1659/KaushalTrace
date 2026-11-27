import React from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Sparkles, 
  ShieldCheck, 
  Layers, 
  HardHat, 
  TrendingUp, 
  Hammer, 
  Wrench, 
  ArrowRight, 
  Play, 
  Plus 
} from "lucide-react";
import { PhotoFrame, WorkshopPhoto } from "@/components/shared/curved-image";
import { ImagePlaceholder } from "@/components/shared/image-placeholder";

export const metadata = {
  title: "About Us | KaushalTrace",
  description: "Our mission is to turn real work into a verified, shareable skill profile — so skilled workers get the recognition, trust, and opportunities they deserve.",
};

export default function AboutPage() {
  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section with Organic SVG PhotoFrame */}
      <section className="relative overflow-hidden rounded-3xl bg-linear-to-br from-[#F5EADB] via-[#F8F1E7] to-[#E9DCB8] p-8 md:p-14 border border-[#E4D5BC]/60 shadow-sm hero--compact">
        <PhotoFrame variant="compact" src="/images/about-hero.png" alt="Traditional hand carving and wood joinery" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#103B24]/10 text-[#103B24] text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#C56317]" />
              About KaushalTrace
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#103B24] tracking-tight leading-[1.15]">
              About <span className="text-[#C56317]">KaushalTrace.</span>
            </h1>
            <p className="text-base md:text-lg text-[#103B24]/80 leading-relaxed max-w-xl">
              Our mission is to turn real work into a verified, shareable skill profile — so skilled workers get the recognition, trust, and opportunities they deserve.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/register"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#103B24] hover:bg-[#103B24]/90 text-white font-medium text-sm transition-all shadow-md hover:shadow-lg"
              >
                Create Your Skill Profile
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="#story"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/70 hover:bg-white text-[#103B24] border border-[#103B24]/20 font-medium text-sm transition-all"
              >
                <Play className="w-4 h-4 fill-current text-[#C56317]" />
                Watch Our Story
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[220px]" />
        </div>
      </section>

      {/* Our Story & Core Values */}
      <section id="story" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Story */}
        <div className="lg:col-span-5 p-8 rounded-3xl bg-white border border-[#E4D5BC] shadow-xs flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C56317]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C56317]" />
              Origin & Mission
            </div>
            <h2 className="text-2xl md:text-3xl font-serif text-[#103B24]">
              Our Story: Turning Real Work into Visible Skills.
            </h2>
            <p className="text-sm text-[#103B24]/75 leading-relaxed">
              KaushalTrace was built on a simple belief — skills gained through real work have real value. We saw how talented, hardworking people often lack a trusted way to show what they can do.
            </p>
            <p className="text-sm text-[#103B24]/75 leading-relaxed">
              So, we created KaushalTrace: a platform that makes work visible, verifiable, and open to new opportunities.
            </p>
          </div>
          <div className="pt-4 border-t border-[#E4D5BC]">
            <div className="relative rounded-xl overflow-hidden border border-[#E4D5BC]/60 bg-[#FAF5ED]">
              <Image
                src="/images/about-workbench.png"
                alt="Artisan Woodworking Workbench with Chisels and Hand Tools"
                width={697}
                height={174}
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="lg:col-span-7 p-8 rounded-3xl bg-linear-to-br from-[#103B24]/5 via-[#F8F1E7] to-transparent border border-[#E4D5BC] space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C56317]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C56317]" />
              Guiding Principles
            </div>
            <h2 className="text-2xl md:text-3xl font-serif text-[#103B24]">
              Our Core Values
            </h2>
            <p className="text-xs md:text-sm text-[#103B24]/75">
              The principles that guide everything we build at KaushalTrace.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                title: "Trust",
                desc: "Build verifiable, reliable skill profiles based on real work.",
                icon: ShieldCheck,
                color: "text-emerald-700 bg-emerald-50",
              },
              {
                title: "Simplicity",
                desc: "Make it easy for everyone to record, prove, and share skills.",
                icon: Layers,
                color: "text-amber-700 bg-amber-50",
              },
              {
                title: "Dignity of Work",
                desc: "Recognize and celebrate the value of hands-on, skilled work.",
                icon: HardHat,
                color: "text-rose-700 bg-rose-50",
              },
              {
                title: "Opportunity",
                desc: "Create more pathways to better work, income, and growth.",
                icon: TrendingUp,
                color: "text-blue-700 bg-blue-50",
              },
            ].map((val) => (
              <div
                key={val.title}
                className="p-5 rounded-2xl bg-white border border-[#E4D5BC] space-y-2"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${val.color}`}>
                  <val.icon className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-sm text-[#103B24]">{val.title}</h3>
                <p className="text-xs text-[#103B24]/70 leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Focus: Starting with Carpenters */}
      <section className="p-8 md:p-12 rounded-3xl bg-white border border-[#E4D5BC] shadow-xs space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C56317]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C56317]" />
              Phase 1 Focus
            </div>
            <h2 className="text-2xl md:text-3xl font-serif text-[#103B24]">
              Our Focus: Starting with <span className="text-[#C56317]">Carpenters.</span>
            </h2>
            <p className="text-sm text-[#103B24]/80 leading-relaxed">
              We are beginning with carpenters, a vital and highly skilled community, to build a strong, real-world foundation. From furniture making to wood cutting and assembly, KaushalTrace helps carpenters turn their everyday work into a verified, shareable skill profile.
            </p>
          </div>
          <div className="lg:col-span-4 p-6 rounded-2xl bg-[#103B24]/5 border border-[#103B24]/10 text-center space-y-2">
            <div className="w-12 h-12 rounded-full bg-[#103B24] text-[#CDE447] flex items-center justify-center mx-auto">
              <Hammer className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-sm text-[#103B24]">Carpenters First</h3>
            <p className="text-xs text-[#103B24]/70">
              A focused start with real impact for the carpenter community.
            </p>
          </div>
        </div>
      </section>

      {/* Our Vision: A Platform for All Skilled Trades */}
      <section className="p-8 md:p-12 rounded-3xl bg-linear-to-br from-[#FAF5ED] to-[#F1E4D0] border border-[#E4D5BC] space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-3">
            <h2 className="text-2xl md:text-3xl font-serif text-[#103B24]">
              Our Vision: A Platform for All Skilled Trades.
            </h2>
            <p className="text-sm text-[#103B24]/80 leading-relaxed">
              Carpenters are just the beginning. Our vision is to grow KaushalTrace into a trusted skill platform for many trades — helping more skilled workers across different occupations make their work visible and create better opportunities for the future.
            </p>
          </div>

          <div className="lg:col-span-6 space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#103B24]/70 block">
              Future Trades on KaushalTrace
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {[
                "Furniture Repair",
                "Table Assembly",
                "Wood Cutting",
                "Interior Woodwork",
                "Joinery & Carving",
              ].map((trade) => (
                <div
                  key={trade}
                  className="px-3 py-2.5 rounded-xl bg-white border border-[#E4D5BC] text-center text-xs font-medium text-[#103B24] shadow-2xs"
                >
                  {trade}
                </div>
              ))}
              <div className="px-3 py-2.5 rounded-xl bg-[#103B24] text-[#CDE447] text-center text-xs font-semibold flex items-center justify-center gap-1">
                <Plus className="w-3.5 h-3.5" />
                Many More Trades
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-[#103B24] p-8 md:p-12 text-white shadow-xl">
        <div className="absolute left-0 bottom-0 pointer-events-none opacity-40 hidden sm:block">
          <Image
            src="/images/about-footer-workshop.png"
            alt="Artisan carpentry workshop tools"
            width={470}
            height={84}
            className="h-20 w-auto object-contain"
          />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-serif">
              Be a Part of a More Visible, Respected Skilled Workforce.
            </h2>
            <p className="text-sm text-white/80">
              Join the movement that gives voice and verification to hands-on craftsmanship.
            </p>
          </div>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#CDE447] text-[#103B24] font-semibold text-sm hover:bg-[#d8ec5a] transition-colors shrink-0 shadow-md"
          >
            Create Your Skill Profile
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
