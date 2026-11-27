import React from "react";
import Link from "next/link";
import { Play, Mic, Sparkles, CheckCircle2, ArrowRight } from "lucide-react";
import { ImagePlaceholder } from "@/components/shared/image-placeholder";

export const metadata = {
  title: "Interactive Demo | KaushalTrace",
  description: "Experience how KaushalTrace extracts skills from voice descriptions of carpentry work in real-time.",
};

export default function DemoPage() {
  return (
    <div className="space-y-16 pb-20 max-w-4xl mx-auto">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#103B24]/10 text-[#103B24] text-xs font-semibold uppercase tracking-wider">
          <Play className="w-3.5 h-3.5 text-[#C56317] fill-current" />
          Interactive Product Demo
        </div>
        <h1 className="text-4xl md:text-5xl font-serif text-[#103B24]">
          Watch KaushalTrace in Action
        </h1>
        <p className="text-[#103B24]/75 text-base max-w-xl mx-auto">
          See how a carpenter speaks naturally in Hindi or Gujarati and gets a structured, verified skill card in seconds.
        </p>
      </div>

      <div className="p-8 rounded-3xl bg-white border border-[#E4D5BC] shadow-md space-y-6">
        <div className="relative rounded-2xl overflow-hidden aspect-video border border-[#E4D5BC] bg-[#103B24]/5 flex items-center justify-center">
          <ImagePlaceholder label="Demo Video Player: Voice Input to SkillTrace Graph" aspectRatio="video" className="w-full h-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
          <div className="p-4 rounded-xl bg-[#FAF5ED] border border-[#E4D5BC] text-center space-y-1">
            <Mic className="w-5 h-5 mx-auto text-[#103B24]" />
            <h4 className="font-semibold text-xs text-[#103B24]">1. Audio Transcription</h4>
            <p className="text-[11px] text-[#103B24]/70">Whisper multilingual voice processing</p>
          </div>
          <div className="p-4 rounded-xl bg-[#FAF5ED] border border-[#E4D5BC] text-center space-y-1">
            <Sparkles className="w-5 h-5 mx-auto text-[#C56317]" />
            <h4 className="font-semibold text-xs text-[#103B24]">2. AI Entity Extraction</h4>
            <p className="text-[11px] text-[#103B24]/70">Standardized carpentry taxonomy mapping</p>
          </div>
          <div className="p-4 rounded-xl bg-[#FAF5ED] border border-[#E4D5BC] text-center space-y-1">
            <CheckCircle2 className="w-5 h-5 mx-auto text-emerald-700" />
            <h4 className="font-semibold text-xs text-[#103B24]">3. Verified Skill Graph</h4>
            <p className="text-[11px] text-[#103B24]/70">Permanent link between work and skill</p>
          </div>
        </div>

        <div className="text-center pt-4">
          <Link
            href="/register"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#103B24] text-white font-medium text-sm hover:bg-[#103B24]/90 transition-colors shadow-sm"
          >
            Try It Yourself Free
            <ArrowRight className="w-4 h-4 text-[#CDE447]" />
          </Link>
        </div>
      </div>
    </div>
  );
}
