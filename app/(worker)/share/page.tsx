"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  QrCode, 
  Copy, 
  Share2, 
  Download, 
  CheckCircle2, 
  ShieldCheck, 
  ExternalLink, 
  Calendar, 
  Layers, 
  Clock, 
  Hammer 
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { ImagePlaceholder } from "@/components/shared/image-placeholder";
import { toast } from "sonner";

export default function ShareProfilePage() {
  const [profileUrl, setProfileUrl] = useState("");
  const [profileName, setProfileName] = useState("Craftsman");
  const [recordsCount, setRecordsCount] = useState(0);
  const [skillsCount, setSkillsCount] = useState(0);
  const [showBasic, setShowBasic] = useState(true);
  const [showSkills, setShowSkills] = useState(true);
  const [showHighlights, setShowHighlights] = useState(true);
  const [showSkillTrace, setShowSkillTrace] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const origin = typeof window !== "undefined" ? window.location.origin : "http://localhost:3000";
        const res = await fetch("/api/worker/stats");
        if (res.ok) {
          const json = await res.json();
          if (json.success && json.data) {
            const artisanId = json.data.artisanId || "KT-ART-0000001";
            setProfileName(json.data.profileName || "Craftsman");
            setRecordsCount(json.data.recordsCount || 0);
            setSkillsCount(json.data.verifiedSkillsCount || 0);
            setProfileUrl(`${origin}/p/${artisanId}`);
          }
        }
      } catch (err) {
        console.warn("Failed to load share data:", err);
      }
    }
    loadData();
  }, []);

  const copyUrl = () => {
    navigator.clipboard?.writeText(profileUrl);
    toast.success("Profile link copied to clipboard!");
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <QrCode className="w-5 h-5 text-[#C56317]" />
          <h1 className="text-3xl font-serif text-[#103B24]">
            Share <span className="text-[#C56317]">Profile</span>
          </h1>
        </div>
        <p className="text-sm text-[#103B24]/70">
          Share your verified carpenter profile and SkillTrace to get more work, build trust, and grow your opportunities.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: QR Code, Direct Links, Controls (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          {/* QR Code & Share Direct Link */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs items-center">
            {/* QR Card */}
            <div className="md:col-span-5 p-4 rounded-2xl bg-[#FAF5ED] border border-[#E4D5BC] flex flex-col items-center justify-center text-center space-y-3">
              <div className="p-3 rounded-2xl bg-white border border-[#E4D5BC] shadow-sm">
                <QRCodeSVG
                  value={profileUrl}
                  size={140}
                  level="H"
                  includeMargin={false}
                  imageSettings={{
                    src: "/images/hero-carpenter.png",
                    x: undefined,
                    y: undefined,
                    height: 24,
                    width: 24,
                    excavate: true,
                  }}
                />
              </div>
              <div className="text-xs font-bold text-[#103B24] flex items-center gap-1.5">
                <QrCode className="w-4 h-4 text-[#C56317]" />
                Scan to view my Verified Profile
              </div>
            </div>

            {/* Link Box & Buttons */}
            <div className="md:col-span-7 space-y-4">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Share Your Verified Profile
                </div>
                <p className="text-xs text-[#103B24]/70">
                  Give clients, employers, and partners a direct link to your verified profile, skills, work, and SkillTrace.
                </p>
              </div>

              {/* Copy URL Input */}
              <div className="flex items-center gap-2 p-1.5 rounded-xl border border-[#E4D5BC] bg-[#FAF5ED]">
                <input
                  type="text"
                  readOnly
                  value={profileUrl}
                  className="px-2 py-1 bg-transparent text-xs text-[#103B24] font-mono grow focus:outline-none"
                />
                <button
                  type="button"
                  onClick={copyUrl}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#103B24] text-white text-xs font-bold hover:bg-[#103B24]/90 transition-colors cursor-pointer shrink-0"
                >
                  <Copy className="w-3.5 h-3.5" />
                  Copy
                </button>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    window.open(
                      `https://wa.me/?text=${encodeURIComponent(
                        "Check out my verified carpenter skill profile on KaushalTrace: " + profileUrl
                      )}`,
                      "_blank"
                    );
                  }}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  Share on WhatsApp
                </button>
                <button
                  type="button"
                  onClick={() => toast.info("Opening system share...")}
                  className="px-4 py-2 rounded-xl bg-white border border-[#E4D5BC] hover:bg-[#FAF5ED] text-xs font-semibold text-[#103B24] transition-colors cursor-pointer"
                >
                  Share (Direct)
                </button>
                <button
                  type="button"
                  onClick={() => toast.success("Downloading PDF Profile Card...")}
                  className="px-4 py-2 rounded-xl bg-white border border-[#E4D5BC] hover:bg-[#FAF5ED] text-xs font-semibold text-[#103B24] transition-colors cursor-pointer"
                >
                  Download Profile Card
                </button>
              </div>
            </div>
          </div>

          {/* What Others Will See & Visibility Controls */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* What Others Will See */}
            <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-3">
              <div className="space-y-0.5">
                <h4 className="font-bold text-xs text-[#103B24]">What Others Will See</h4>
                <p className="text-[11px] text-[#103B24]/60">
                  A public, verified view of your profile, skills, work, and SkillTrace.
                </p>
              </div>

              <div className="space-y-2 pt-1 text-xs">
                {[
                  "Your verified carpenter profile",
                  "Linked and verified skills",
                  "Recent work highlights (with evidence)",
                  "Your SkillTrace (work growth & record)",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-[#103B24]/85">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Visibility Controls */}
            <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-3">
              <div className="space-y-0.5">
                <h4 className="font-bold text-xs text-[#103B24]">Visibility Controls</h4>
                <p className="text-[11px] text-[#103B24]/60">
                  Choose what to show on your public profile.
                </p>
              </div>

              <div className="space-y-2.5 pt-1 text-xs">
                {[
                  { label: "Show profile & basic details", state: showBasic, set: setShowBasic },
                  { label: "Show verified skills", state: showSkills, set: setShowSkills },
                  { label: "Show work highlights", state: showHighlights, set: setShowHighlights },
                  { label: "Show SkillTrace (work record)", state: showSkillTrace, set: setShowSkillTrace },
                ].map((ctrl) => (
                  <div key={ctrl.label} className="flex items-center justify-between">
                    <span className="text-[#103B24]/85 font-medium">{ctrl.label}</span>
                    <button
                      type="button"
                      onClick={() => ctrl.set(!ctrl.state)}
                      className={`w-9 h-5 rounded-full transition-colors relative cursor-pointer ${
                        ctrl.state ? "bg-[#103B24]" : "bg-gray-300"
                      }`}
                    >
                      <div
                        className={`w-3.5 h-3.5 rounded-full bg-white transition-transform absolute top-0.75 ${
                          ctrl.state ? "right-1" : "left-1"
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Public Profile Live Mockup Preview (4 cols) */}
        <div className="lg:col-span-4 p-5 rounded-3xl bg-white border-2 border-[#E4D5BC] shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-[#E4D5BC]">
            <span className="text-xs font-bold text-[#103B24]">Public Profile Preview</span>
            <span className="text-[10px] text-[#C56317] font-semibold flex items-center gap-1">
              👁 How it looks to others
            </span>
          </div>

          {/* Mini Phone Card */}
          <div className="rounded-2xl border border-[#E4D5BC] bg-[#FAF5ED] p-4 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-xs">
                <ImagePlaceholder label="Avatar" className="w-full h-full text-[8px]" />
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <h4 className="font-bold text-xs text-[#103B24]">{profileName}</h4>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                </div>
                <span className="text-[10px] text-emerald-800 font-bold block">
                  ◆ Verified Carpenter
                </span>
                <span className="text-[10px] text-[#103B24]/60">KaushalTrace Certified</span>
              </div>
            </div>

            <p className="text-[11px] text-[#103B24]/75 leading-relaxed">
              Skilled carpenter with verifiable work evidence and living SkillTrace record.
            </p>

            <div className="grid grid-cols-3 gap-1.5 text-center pt-1 border-t border-[#E4D5BC]/60">
              <div className="p-1.5 rounded-lg bg-white border border-[#E4D5BC]">
                <span className="block text-xs font-bold text-[#103B24]">{recordsCount}</span>
                <span className="text-[9px] text-[#103B24]/60">Records</span>
              </div>
              <div className="p-1.5 rounded-lg bg-white border border-[#E4D5BC]">
                <span className="block text-xs font-bold text-[#C56317]">{skillsCount}</span>
                <span className="text-[9px] text-[#103B24]/60">Skills</span>
              </div>
              <div className="p-1.5 rounded-lg bg-white border border-[#E4D5BC]">
                <span className="block text-xs font-bold text-emerald-700">0 Yrs</span>
                <span className="text-[9px] text-[#103B24]/60">Experience</span>
              </div>
            </div>

            {/* Work Highlights */}
            <div className="space-y-1.5 pt-1">
              <span className="text-[10px] font-bold text-[#103B24] block">Recent Work Highlights</span>
              <div className="grid grid-cols-3 gap-1.5">
                <div className="h-14 rounded-lg overflow-hidden border border-[#E4D5BC]">
                  <ImagePlaceholder label="P1" className="w-full h-full text-[6px]" />
                </div>
                <div className="h-14 rounded-lg overflow-hidden border border-[#E4D5BC]">
                  <ImagePlaceholder label="P2" className="w-full h-full text-[6px]" />
                </div>
                <div className="h-14 rounded-lg overflow-hidden border border-[#E4D5BC] bg-white">
                  <Image
                    src="/images/bottom-chair.png"
                    alt="Chair"
                    width={183}
                    height={202}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Mini SkillTrace Sparkline */}
            <div className="p-2 rounded-xl bg-white border border-[#E4D5BC] flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold text-[#103B24] block">My SkillTrace</span>
                <span className="text-[8px] text-[#103B24]/60">Verified work & skill growth</span>
              </div>
              <div className="w-16 h-4">
                <svg className="w-full h-full" viewBox="0 0 50 15">
                  <path d="M 0 12 Q 20 10, 30 5 T 50 2" fill="none" stroke="#287D46" strokeWidth="2" />
                </svg>
              </div>
            </div>

            <div className="text-center pt-1">
              <span className="inline-flex items-center gap-1 text-[9px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">
                <ShieldCheck className="w-3 h-3" /> Verified on KaushalTrace
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
