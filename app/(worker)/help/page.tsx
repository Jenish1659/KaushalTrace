"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  HelpCircle, 
  Mic, 
  Sparkles, 
  Image as ImageIcon, 
  QrCode, 
  Globe, 
  MessageCircle, 
  Phone, 
  ChevronDown, 
  ChevronUp, 
  Search, 
  CheckCircle2, 
  ExternalLink,
  ShieldCheck,
  Hammer
} from "lucide-react";
import { useLanguage } from "@/lib/i18n/language-context";

export default function WorkerHelpPage() {
  const { translateText } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const guides = [
    {
      title: "How to Record Work Using Voice",
      icon: Mic,
      description: "Press the microphone, speak naturally about the job done, and let AI structure it.",
      href: "/voice",
      badge: "Voice AI",
    },
    {
      title: "How AI Extracts Woodworking Skills",
      icon: Sparkles,
      description: "AI identifies authentic carpentry tools, materials, and joint types from your description.",
      href: "/skills",
      badge: "SkillTrace",
    },
    {
      title: "Uploading Real Work Photos",
      icon: ImageIcon,
      description: "Add 3 genuine photos of your completed furniture or joinery to boost trust.",
      href: "/evidence",
      badge: "Evidence Vault",
    },
    {
      title: "Sharing Your QR Profile",
      icon: QrCode,
      description: "Show clients your verified SkillTrace QR code on site or share via WhatsApp.",
      href: "/share",
      badge: "Share & Grow",
    },
  ];

  const faqs = [
    {
      q: "Can I speak in Gujarati or Hindi when recording my work?",
      a: "Yes! KaushalTrace fully supports Gujarati, Hindi, Marathi, Bengali, and English voice input. You can describe your carpentry work in your comfortable mother tongue and AI will accurately extract all technical details.",
    },
    {
      q: "Why does the AI reject non-carpentry or foreign work?",
      a: "KaushalTrace focuses strictly on authentic, verified skilled trades in India. If a voice log describes unrelated tasks or work outside India, AI will prompt you to provide genuine carpentry project details.",
    },
    {
      q: "How do clients verify my SkillTrace records?",
      a: "Every work record you submit includes genuine photos, your original voice memo, and AI-verified skill tags. Clients can scan your QR code or open your public profile link to verify everything instantly.",
    },
    {
      q: "What if I don't have internet on the job site?",
      a: "You can take project photos on your phone camera and record a voice memo. Once you have an active internet connection, open KaushalTrace and submit your work record.",
    },
    {
      q: "How do I change my language permanently?",
      a: "Go to Settings from the sidebar or click the language switcher in the top bar. Choose your preferred language (Gujarati, Hindi, Marathi, Bengali, or English). Your selection is stored permanently in cookies for 365 days.",
    },
  ];

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.a.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 max-w-5xl pb-16">
      {/* Banner */}
      <div className="bg-white rounded-2xl border border-[#E8DEC8] p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-[#FAF5ED] border border-[#E8DEC8] flex items-center justify-center text-[#103B24] shrink-0">
            <HelpCircle className="w-5 h-5 text-[#C56317]" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-[#103B24]">
              {translateText("Help & Support Center")}
            </h1>
            <p className="text-xs text-[#103B24]/70 mt-0.5">
              {translateText(
                "Need assistance? Learn how to record work, verify skills, and grow your artisan profile."
              )}
            </p>
          </div>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 text-[#103B24]/40 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={translateText("Search help guides, topics, and FAQs...")}
            className="w-full pl-9 pr-3.5 py-2 rounded-xl border border-[#E8DEC8] text-xs font-semibold text-[#103B24] placeholder:text-[#103B24]/40 focus:outline-hidden focus:ring-1 focus:ring-[#103B24] bg-[#FAF5ED]/30"
          />
        </div>
      </div>

      {/* Quick Start Guides */}
      <div className="space-y-3">
        <h2 className="text-sm font-bold text-[#103B24] px-1">
          {translateText("How-To Guides for Artisans")}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {guides.map((g, idx) => (
            <Link
              key={idx}
              href={g.href}
              className="p-4 rounded-2xl bg-white border border-[#E8DEC8] hover:border-[#103B24] transition-all hover:shadow-xs group flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-xl bg-[#FAF5ED] border border-[#E8DEC8] flex items-center justify-center text-[#103B24] group-hover:bg-[#103B24] group-hover:text-white transition-colors">
                    <g.icon className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FAF5ED] text-[#C56317] border border-[#E8DEC8]">
                    {g.badge}
                  </span>
                </div>
                <div>
                  <h3 className="text-xs font-bold text-[#103B24] group-hover:text-[#C56317] transition-colors">
                    {translateText(g.title)}
                  </h3>
                  <p className="text-[11px] text-[#103B24]/70 mt-1 leading-relaxed">
                    {translateText(g.description)}
                  </p>
                </div>
              </div>

              <div className="mt-3 pt-2 border-t border-[#FAF5ED] flex items-center text-[11px] font-bold text-[#103B24] gap-1 group-hover:translate-x-0.5 transition-transform">
                <span>{translateText("Open Tool")}</span>
                <ExternalLink className="w-3 h-3 text-[#C56317]" />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* FAQs */}
      <div className="bg-white rounded-2xl border border-[#E8DEC8] p-6 shadow-xs space-y-4">
        <div className="flex items-center gap-2 pb-2 border-b border-[#FAF5ED]">
          <Sparkles className="w-4 h-4 text-[#C56317]" />
          <h2 className="text-sm font-bold text-[#103B24]">
            {translateText("Frequently Asked Questions")}
          </h2>
        </div>

        <div className="space-y-2.5">
          {filteredFaqs.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div
                key={index}
                className="rounded-xl border border-[#E8DEC8] overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className="w-full p-3.5 text-left flex items-center justify-between gap-3 bg-[#FAF5ED]/40 hover:bg-[#FAF5ED] transition-colors cursor-pointer"
                >
                  <span className="text-xs font-bold text-[#103B24]">
                    {translateText(faq.q)}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-[#103B24]/60 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#103B24]/60 shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="p-3.5 bg-white text-xs text-[#103B24]/80 leading-relaxed border-t border-[#E8DEC8]/60">
                    {translateText(faq.a)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Support Contact Channels */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-[#FAF5ED] to-white border border-[#E8DEC8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="text-xs font-bold text-[#103B24]">
            {translateText("Need Direct Support?")}
          </h3>
          <p className="text-[11px] text-[#103B24]/70">
            {translateText(
              "Our artisan support team is available on WhatsApp and phone Monday to Saturday, 9 AM - 7 PM."
            )}
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="https://wa.me/919800000000"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-bold flex items-center gap-1.5 transition-colors shadow-2xs"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>{translateText("Chat on WhatsApp")}</span>
          </a>
          <a
            href="tel:+919800000000"
            className="px-3.5 py-2 rounded-xl border border-[#E8DEC8] hover:bg-white text-xs font-bold text-[#103B24] flex items-center gap-1.5 transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#C56317]" />
            <span>{translateText("Call Support Helpline")}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
