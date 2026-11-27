"use client";

import React, { useState, useEffect } from "react";
import { BarChart3, TrendingUp, Users, Layers, ShieldCheck, ArrowRight, Inbox } from "lucide-react";

export default function AdminAnalyticsPage() {
  const [stats, setStats] = useState({
    totalWorkers: 0,
    totalRecords: 0,
    verifiedConnections: 0,
  });

  useEffect(() => {
    async function loadStats() {
      try {
        const res = await fetch("/api/admin/stats");
        if (res.ok) {
          const json = await res.json();
          if (json.success && json.data) {
            setStats({
              totalWorkers: json.data.totalWorkers || 0,
              totalRecords: json.data.totalRecords || 0,
              verifiedConnections: json.data.recordStatusDistribution?.approved || 0,
            });
          }
        }
      } catch (err) {
        console.warn("Failed to load analytics:", err);
      }
    }
    loadStats();
  }, []);

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-serif text-[#103B24]">
          Platform <span className="text-[#C56317]">Analytics</span>
        </h1>
        <p className="text-sm text-[#103B24]/70">
          Monitor aggregate usage, AI extraction accuracy, and skill growth metrics across KaushalTrace.
        </p>
      </div>

      {/* 3 Metric Cards - All start strictly from 0 */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs">
          <div className="text-xs text-[#103B24]/60">Total Records Processed</div>
          <div className="text-2xl font-bold text-[#103B24] mt-1">{stats.totalRecords}</div>
          <div className="text-[11px] text-[#103B24]/50 mt-0.5">
            {stats.totalRecords === 0 ? "No records processed" : "Voice and manual records"}
          </div>
        </div>
        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs">
          <div className="text-xs text-[#103B24]/60">Active Carpenters</div>
          <div className="text-2xl font-bold text-[#C56317] mt-1">{stats.totalWorkers}</div>
          <div className="text-[11px] text-[#103B24]/50 mt-0.5">
            {stats.totalWorkers === 0 ? "0 carpenters registered" : "Registered tradespeople"}
          </div>
        </div>
        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs">
          <div className="text-xs text-[#103B24]/60">Verified Skill Connections</div>
          <div className="text-2xl font-bold text-emerald-800 mt-1">{stats.verifiedConnections}</div>
          <div className="text-[11px] text-[#103B24]/50 mt-0.5">
            {stats.verifiedConnections === 0 ? "0 verified connections" : "In SkillTrace Graph"}
          </div>
        </div>
      </div>

      {stats.totalRecords === 0 && (
        <div className="p-12 rounded-2xl bg-white border border-dashed border-[#E4D5BC] flex flex-col items-center justify-center text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#FAF5ED] text-[#103B24] flex items-center justify-center">
            <Inbox className="w-6 h-6 text-[#103B24]/50" />
          </div>
          <div className="space-y-1">
            <h3 className="font-serif text-lg font-bold text-[#103B24]">Real-time analytics starting from 0</h3>
            <p className="text-xs text-[#103B24]/60 max-w-md">
              As workers use voice transcription to record carpentry jobs, extraction accuracy, skill acquisition rates, and geographic coverage will update live.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
