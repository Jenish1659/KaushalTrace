"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  BarChart2, 
  TrendingUp, 
  Users, 
  Layers, 
  ShieldCheck, 
  ArrowRight, 
  Sparkles,
  Calendar,
  Eye,
  Award
} from "lucide-react";
import { AdminBanner } from "@/components/admin/admin-banner";

export default function AdminAnalyticsPage() {
  const [timeRange, setTimeRange] = useState("Last 6 Months");

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <AdminBanner
        titleDark="Platform"
        titleOrange="Analytics"
        subtitle="Monitor aggregate usage, AI extraction accuracy, and skill growth metrics across KaushalTrace."
      />

      {/* 4 Metric Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-[#4D6354]">Total Records Processed</span>
            <div className="text-3xl font-extrabold text-[#112419]">9,736</div>
          </div>
          <div className="w-11 h-11 rounded-xl bg-[#E8F2EC] text-[#103B24] flex items-center justify-center">
            <Layers className="w-5 h-5" />
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-[#4D6354]">AI Extraction Precision</span>
            <div className="text-3xl font-extrabold text-[#112419]">94.2%</div>
          </div>
          <div className="w-11 h-11 rounded-xl bg-[#FBEFEA] text-[#D45B28] flex items-center justify-center">
            <Sparkles className="w-5 h-5" />
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-[#4D6354]">Verified Credentials</span>
            <div className="text-3xl font-extrabold text-[#112419]">6,659</div>
          </div>
          <div className="w-11 h-11 rounded-xl bg-[#F4F3E8] text-[#5A681B] flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-[#4D6354]">Monthly Profile Impressions</span>
            <div className="text-3xl font-extrabold text-[#112419]">18,736</div>
          </div>
          <div className="w-11 h-11 rounded-xl bg-[#F2F7EA] text-[#3D7427] flex items-center justify-center">
            <Eye className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Analytics Charts & Growth */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-sm text-[#112419]">Skill Verification Trajectory</h3>
              <p className="text-[11px] text-[#4D6354]">Monthly approved skill credentials vs submissions</p>
            </div>
            <span className="text-xs font-semibold text-[#103B24] bg-[#EDF5F0] px-2.5 py-1 rounded-lg">
              {timeRange}
            </span>
          </div>

          <div className="h-52 w-full pt-2">
            <svg viewBox="0 0 450 180" className="w-full h-full overflow-visible">
              <line x1="30" y1="30" x2="430" y2="30" stroke="#F0ECE3" strokeDasharray="3 3" />
              <line x1="30" y1="80" x2="430" y2="80" stroke="#F0ECE3" strokeDasharray="3 3" />
              <line x1="30" y1="130" x2="430" y2="130" stroke="#F0ECE3" strokeDasharray="3 3" />
              <path
                d="M 40 140 Q 120 110 200 90 T 360 40 T 420 30"
                fill="none"
                stroke="#103B24"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M 40 155 Q 120 140 200 120 T 360 80 T 420 65"
                fill="none"
                stroke="#D45B28"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <text x="40" y="170" fontSize="10" fill="#88988D">Aug</text>
              <text x="120" y="170" fontSize="10" fill="#88988D">Sep</text>
              <text x="200" y="170" fontSize="10" fill="#88988D">Oct</text>
              <text x="280" y="170" fontSize="10" fill="#88988D">Nov</text>
              <text x="360" y="170" fontSize="10" fill="#88988D">Dec</text>
              <text x="420" y="170" fontSize="10" fill="#88988D">Jan</text>
            </svg>
          </div>
          <div className="flex items-center justify-center gap-6 text-xs font-semibold">
            <div className="flex items-center gap-1.5 text-[#103B24]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#103B24]" />
              <span>Approved Credentials</span>
            </div>
            <div className="flex items-center gap-1.5 text-[#D45B28]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D45B28]" />
              <span>Submissions Received</span>
            </div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-sm text-[#112419]">Top Verified Trade Categories</h3>
              <p className="text-[11px] text-[#4D6354]">Worker specialization breakdown across India</p>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            {[
              { trade: "Furniture Making & Assembly", pct: 38, count: "1,460 workers" },
              { trade: "Joinery & Structural Carpentry", pct: 26, count: "998 workers" },
              { trade: "Wood Carving & Decorative Relief", pct: 18, count: "691 workers" },
              { trade: "Finishing & Polyurethane Restoration", pct: 12, count: "461 workers" },
              { trade: "Site Measurement & Precision Installation", pct: 6, count: "232 workers" },
            ].map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold text-[#112419]">
                  <span>{item.trade}</span>
                  <span className="text-[#4D6354]">{item.count} ({item.pct}%)</span>
                </div>
                <div className="h-2 w-full bg-[#FAF7F2] border border-[#E8DEC8] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#103B24] rounded-full"
                    style={{ width: `${item.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
