"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Mic, 
  Plus, 
  ArrowRight, 
  Wallet, 
  Layers, 
  Hammer, 
  Calendar, 
  TrendingUp, 
  Clock, 
  MapPin, 
  ChevronRight, 
  MessageSquare, 
  Sparkles, 
  Network,
  Inbox,
  FolderOpen,
  CalendarDays
} from "lucide-react";
import { ROUTES } from "@/constants/routes";

interface WorkerDashboardStats {
  profileName: string;
  totalEarnings: number;
  recordsCount: number;
  verifiedSkillsCount: number;
  appointmentsCount: number;
  activeProjects: Array<{ id: string; title: string; desc: string; progress: number; status: string }>;
  recentActivity: Array<{ id: string; title: string; date: string; status: string }>;
  performanceBreakdown: Array<{ name: string; pct: number; color: string }>;
  earningsHistory: Array<{ month: string; amount: number }>;
  upcomingAppointments: Array<{ title: string; date: string; loc: string; time: string }>;
  recentMessages: Array<{ sender: string; time: string; text: string }>;
}

export default function WorkerDashboardPage() {
  const [stats, setStats] = useState<WorkerDashboardStats>({
    profileName: "Carpenter",
    totalEarnings: 0,
    recordsCount: 0,
    verifiedSkillsCount: 0,
    appointmentsCount: 0,
    activeProjects: [],
    recentActivity: [],
    performanceBreakdown: [],
    earningsHistory: [],
    upcomingAppointments: [],
    recentMessages: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      try {
        const res = await fetch("/api/worker/stats");
        if (res.ok) {
          const json = await res.json();
          if (json.success && json.data) {
            setStats(json.data);
          }
        }
      } catch (err) {
        console.warn("Failed to load worker stats:", err);
      } finally {
        setLoading(false);
      }
    }
    loadStats();
  }, []);

  return (
    <div className="space-y-6">
      {/* Hero Welcome Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-linear-to-r from-[#FAF5ED] via-[#F8F1E7] to-[#E9DCB8] p-6 sm:p-8 border border-[#E4D5BC] shadow-xs">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-4">
            <h1 className="text-3xl sm:text-4xl font-serif text-[#103B24]">
              Welcome back, <span className="text-[#C56317]">{stats.profileName}</span>! 👋
            </h1>
            <p className="text-sm text-[#103B24]/75">
              Keep building your verifiable work record and grow your carpenter profile.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/voice"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#103B24] hover:bg-[#103B24]/90 text-white font-medium text-xs sm:text-sm transition-all shadow-sm"
              >
                <Mic className="w-4 h-4 text-[#CDE447]" />
                Record New Work
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/voice/manual"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white hover:bg-[#FAF5ED] text-[#103B24] border border-[#E4D5BC] font-medium text-xs sm:text-sm transition-all"
              >
                <Plus className="w-4 h-4 text-[#C56317]" />
                Add Manually
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 flex justify-end">
            <div className="relative w-full max-w-sm h-32 sm:h-36 rounded-2xl overflow-hidden border-2 border-white shadow-md bg-[#103B24]">
              <Image
                src="/images/carpenter-hero.png"
                alt="Master Carpenter Measuring Wood Joint"
                width={806}
                height={259}
                className="w-full h-full object-cover object-right"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4 Metric Summary Cards - All start strictly from 0 */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Earnings */}
        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
            <Wallet className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-[#103B24]">
              ₹ {stats.totalEarnings.toLocaleString("en-IN")}
            </div>
            <div className="text-xs text-[#103B24]/70">Total Earnings</div>
            <div className="text-[11px] text-[#103B24]/50 pt-0.5">
              {stats.totalEarnings === 0 ? "Starts with first job" : "Documented revenue"}
            </div>
          </div>
        </div>

        {/* Work Records */}
        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-[#C56317] flex items-center justify-center shrink-0">
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-[#103B24]">{stats.recordsCount}</div>
            <div className="text-xs text-[#103B24]/70">Work Records</div>
            <div className="text-[11px] text-[#103B24]/50 pt-0.5">
              {stats.recordsCount === 0 ? "No records yet" : `${stats.recordsCount} total records`}
            </div>
          </div>
        </div>

        {/* Verified Skills */}
        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#103B24]/10 text-[#103B24] flex items-center justify-center shrink-0">
            <Hammer className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-[#103B24]">{stats.verifiedSkillsCount}</div>
            <div className="text-xs text-[#103B24]/70">Verified Skills</div>
            <div className="text-[11px] text-[#103B24]/50 pt-0.5">
              {stats.verifiedSkillsCount === 0 ? "Verified by evidence" : "Verified across trades"}
            </div>
          </div>
        </div>

        {/* Upcoming Appointments */}
        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-[#103B24]">{stats.appointmentsCount}</div>
            <div className="text-xs text-[#103B24]/70">Upcoming Appointments</div>
            <div className="text-[11px] text-[#103B24]/50 pt-0.5">
              {stats.appointmentsCount === 0 ? "None scheduled" : "Scheduled this week"}
            </div>
          </div>
        </div>
      </section>

      {/* Middle Row: Earnings Overview, Work Performance Donut, Upcoming Appointments */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Earnings Overview */}
        <div className="lg:col-span-5 p-6 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-[#103B24]/70">Earnings Overview</span>
              </div>
              <div className="text-2xl font-bold text-[#103B24]">
                ₹ {stats.totalEarnings.toLocaleString("en-IN")}
              </div>
              <div className="text-[11px] text-[#103B24]/60">Documented job earnings</div>
            </div>
            <div className="text-xs font-semibold text-[#103B24]/70 px-2.5 py-1 rounded-lg border border-[#E4D5BC] bg-[#FAF5ED]">
              All Time
            </div>
          </div>

          {/* Clean Zero / Informative State when no revenue logged */}
          {stats.totalEarnings === 0 ? (
            <div className="h-44 w-full rounded-xl bg-[#FAF5ED]/50 border border-dashed border-[#E4D5BC] flex flex-col items-center justify-center text-center p-4 space-y-2">
              <div className="w-10 h-10 rounded-full bg-amber-50 text-[#C56317] flex items-center justify-center">
                <Wallet className="w-5 h-5" />
              </div>
              <div className="space-y-0.5">
                <p className="text-xs font-bold text-[#103B24]">No earnings recorded yet</p>
                <p className="text-[11px] text-[#103B24]/60 max-w-xs">
                  Document your completed carpentry jobs to track earnings and project revenues automatically.
                </p>
              </div>
              <Link
                href="/voice"
                className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#C56317] hover:underline pt-1"
              >
                <Mic className="w-3.5 h-3.5" />
                Record your first job →
              </Link>
            </div>
          ) : (
            <div className="h-44 w-full relative pt-6 flex items-center justify-center">
              <p className="text-xs text-[#103B24]/70 font-medium">
                Earnings data logged: ₹ {stats.totalEarnings.toLocaleString("en-IN")}
              </p>
            </div>
          )}
        </div>

        {/* Work Performance Donut */}
        <div className="lg:col-span-4 p-6 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-4">
          <div className="text-xs font-semibold text-[#103B24]/70">Work Performance</div>
          
          {stats.recordsCount === 0 ? (
            <div className="h-44 w-full rounded-xl bg-[#FAF5ED]/50 border border-dashed border-[#E4D5BC] flex flex-col items-center justify-center text-center p-4 space-y-2">
              <div className="w-10 h-10 rounded-full bg-[#103B24]/10 text-[#103B24] flex items-center justify-center">
                <Hammer className="w-5 h-5" />
              </div>
              <div className="space-y-0.5">
                <p className="text-xs font-bold text-[#103B24]">0 Total Works</p>
                <p className="text-[11px] text-[#103B24]/60 max-w-xs">
                  As you record carpentry jobs, your skill distribution across furniture repair, assembly, and cutting will appear here.
                </p>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-full bg-[#FAF5ED] border border-[#E4D5BC] flex items-center justify-center text-center">
                <span className="font-bold text-sm text-[#103B24]">{stats.recordsCount} Works</span>
              </div>
              <p className="text-xs text-[#103B24]/70">Performance distribution logged.</p>
            </div>
          )}
        </div>

        {/* Upcoming Appointments */}
        <div className="lg:col-span-3 p-6 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#103B24]/70">Upcoming Appointments</span>
            <Link href="/records" className="text-[11px] font-bold text-[#103B24] hover:underline">
              View All →
            </Link>
          </div>

          {stats.upcomingAppointments.length === 0 ? (
            <div className="h-44 w-full rounded-xl bg-[#FAF5ED]/50 border border-dashed border-[#E4D5BC] flex flex-col items-center justify-center text-center p-4 space-y-2">
              <CalendarDays className="w-8 h-8 text-[#103B24]/40" />
              <p className="text-xs font-bold text-[#103B24]">No appointments</p>
              <p className="text-[11px] text-[#103B24]/60">
                Scheduled client site visits and carpentry jobs will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {stats.upcomingAppointments.map((app, idx) => (
                <div key={idx} className="p-2.5 rounded-xl bg-[#FAF5ED] border border-[#E4D5BC]/60">
                  <h4 className="font-bold text-xs text-[#103B24]">{app.title}</h4>
                  <p className="text-[10px] text-[#103B24]/60">{app.loc} • {app.time}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Bottom Row: Active Projects, Recent Messages, SkillTrace Callout */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Active Projects */}
        <div className="lg:col-span-5 p-6 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#103B24]/70">Active Projects</span>
            <Link href="/records" className="text-[11px] font-bold text-[#103B24] hover:underline">
              View All →
            </Link>
          </div>

          {stats.activeProjects.length === 0 ? (
            <div className="py-8 rounded-xl bg-[#FAF5ED]/50 border border-dashed border-[#E4D5BC] flex flex-col items-center justify-center text-center p-4 space-y-2">
              <FolderOpen className="w-8 h-8 text-[#103B24]/40" />
              <p className="text-xs font-bold text-[#103B24]">No active projects</p>
              <p className="text-[11px] text-[#103B24]/60">
                Start logging your carpentry work to track active fabrication, assembly, or repairs.
              </p>
              <Link
                href="/voice"
                className="mt-1 px-3 py-1.5 rounded-lg bg-[#103B24] text-white text-[11px] font-medium"
              >
                Start New Project
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {stats.activeProjects.map((prj) => (
                <div key={prj.id} className="p-3 rounded-xl bg-[#FAF5ED] border border-[#E4D5BC]/60 space-y-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-xs text-[#103B24]">{prj.title}</h4>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-100 text-[#C56317] font-semibold">
                      {prj.status}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#103B24]/60">{prj.desc}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Messages */}
        <div className="lg:col-span-4 p-6 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#103B24]/70">Recent Messages</span>
            <span className="text-[11px] font-bold text-[#103B24] hover:underline cursor-pointer">
              View All →
            </span>
          </div>

          {stats.recentMessages.length === 0 ? (
            <div className="py-8 rounded-xl bg-[#FAF5ED]/50 border border-dashed border-[#E4D5BC] flex flex-col items-center justify-center text-center p-4 space-y-2">
              <Inbox className="w-8 h-8 text-[#103B24]/40" />
              <p className="text-xs font-bold text-[#103B24]">No messages yet</p>
              <p className="text-[11px] text-[#103B24]/60">
                Customer job inquiries and platform notifications will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {stats.recentMessages.map((msg, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-[#FAF5ED] border border-[#E4D5BC]/60">
                  <div className="flex justify-between font-bold text-xs text-[#103B24]">
                    <span>{msg.sender}</span>
                    <span className="text-[10px] text-[#103B24]/50">{msg.time}</span>
                  </div>
                  <p className="text-xs text-[#103B24]/75 truncate">{msg.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Your SkillTrace Widget */}
        <div className="lg:col-span-3 relative overflow-hidden p-6 rounded-2xl bg-linear-to-br from-[#103B24] via-[#124229] to-[#17482f] text-white shadow-md flex flex-col justify-between min-h-[220px]">
          <div className="relative z-10 space-y-2 max-w-[62%]">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 text-[#CDE447] text-[10px] font-bold">
              <Network className="w-3.5 h-3.5" />
              Living Network
            </div>
            <h3 className="text-xl font-serif text-white">Your SkillTrace</h3>
            <p className="text-xs text-white/75 leading-relaxed">
              See how your work connects to your verified skills and builds a strong, shareable portfolio.
            </p>
          </div>

          <div className="relative z-10 pt-4">
            <Link
              href="/skilltrace"
              className="inline-flex items-center gap-2 py-2 px-4 rounded-full bg-[#CDE447] hover:bg-[#d9ed5c] text-[#103B24] font-bold text-xs transition-colors shadow-sm"
            >
              View SkillTrace
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Right-aligned Handcrafted Wooden Chair Image from carpernter UI 1.png */}
          <div className="absolute right-0 bottom-0 top-0 w-36 pointer-events-none flex items-end justify-end">
            <Image
              src="/images/bottom-chair.png"
              alt="Handcrafted Wooden Chair"
              width={183}
              height={202}
              className="w-full h-full object-contain object-bottom-right"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
