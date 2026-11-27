"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Users, 
  Layers, 
  ShieldCheck, 
  Share2, 
  ArrowRight, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  Check, 
  Sparkles,
  Inbox
} from "lucide-react";
import { toast } from "sonner";

interface AdminStats {
  totalWorkers: number;
  pendingReviews: number;
  pendingVerifications: number;
  activeProfiles: number;
  totalRecords: number;
  recordStatusDistribution: {
    approved: number;
    underReview: number;
    flagged: number;
    draft: number;
    total: number;
  };
  flaggedRecords: Array<{
    id: string;
    worker: string;
    skill: string;
    issue: string;
    issueColor: string;
    submitted: string;
  }>;
  workerGrowth: Array<{ month: string; count: number }>;
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<AdminStats>({
    totalWorkers: 0,
    pendingReviews: 0,
    pendingVerifications: 0,
    activeProfiles: 0,
    totalRecords: 0,
    recordStatusDistribution: { approved: 0, underReview: 0, flagged: 0, draft: 0, total: 0 },
    flaggedRecords: [],
    workerGrowth: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      try {
        const res = await fetch("/api/admin/stats");
        if (res.ok) {
          const json = await res.json();
          if (json.success && json.data) {
            setStats(json.data);
          }
        }
      } catch (err) {
        console.warn("Failed to fetch admin stats:", err);
      } finally {
        setLoading(false);
      }
    }
    loadStats();
  }, []);

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-linear-to-r from-white via-[#FAF5ED] to-[#E9DCB8]/40 border border-[#E4D5BC] p-6 shadow-xs">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8 space-y-1">
            <h1 className="text-3xl font-serif text-[#103B24]">
              Admin <span className="text-[#C56317]">Dashboard</span>
            </h1>
            <p className="text-sm text-[#103B24]/70">
              Manage workers, records, and verification across KaushalTrace.
            </p>
          </div>
          <div className="md:col-span-4 flex md:justify-end">
            <div className="relative h-20 w-full max-w-[280px] rounded-xl overflow-hidden border border-[#E4D5BC] bg-[#103B24]">
              <Image
                src="/images/admin-hero.png"
                alt="Wood craft admin overview"
                width={869}
                height={208}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 4 Metric Summary Cards - Real Data Starting Strictly at 0 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Workers */}
        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center shrink-0">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-[#103B24]">{stats.totalWorkers}</div>
            <div className="text-xs text-[#103B24]/70">Total Workers</div>
            <div className="text-[11px] text-[#103B24]/50 pt-0.5">
              {stats.totalWorkers === 0 ? "No workers registered" : "Registered across trades"}
            </div>
          </div>
        </div>

        {/* Pending Record Reviews */}
        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-[#C56317] flex items-center justify-center shrink-0">
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-[#103B24]">{stats.pendingReviews}</div>
            <div className="text-xs text-[#103B24]/70">Pending Record Reviews</div>
            <div className="text-[11px] text-[#103B24]/50 pt-0.5">
              {stats.pendingReviews === 0 ? "Inbox is clear" : "Awaiting supervisor review"}
            </div>
          </div>
        </div>

        {/* Pending Verifications */}
        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#103B24]/10 text-[#103B24] flex items-center justify-center shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-[#103B24]">{stats.pendingVerifications}</div>
            <div className="text-xs text-[#103B24]/70">Pending Verifications</div>
            <div className="text-[11px] text-[#103B24]/50 pt-0.5">
              {stats.pendingVerifications === 0 ? "All verified" : "Skill credentials in queue"}
            </div>
          </div>
        </div>

        {/* Active Public Profiles */}
        <div className="p-5 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-800 flex items-center justify-center shrink-0">
            <Share2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-[#103B24]">{stats.activeProfiles}</div>
            <div className="text-xs text-[#103B24]/70">Active Public Profiles</div>
            <div className="text-[11px] text-[#103B24]/50 pt-0.5">
              {stats.activeProfiles === 0 ? "None shared publicly" : "Public profile links"}
            </div>
          </div>
        </div>
      </div>

      {/* Middle Row: Worker Growth, Record Status Donut, Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Worker Growth (5 cols) */}
        <div className="lg:col-span-5 p-6 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-bold text-xs text-[#103B24]">Worker Growth</h4>
              <p className="text-[11px] text-[#103B24]/60">Total registered workers over time</p>
            </div>
            <span className="text-xs font-semibold text-[#103B24]/70 px-2.5 py-1 rounded-lg border border-[#E4D5BC] bg-[#FAF5ED]">
              All Time
            </span>
          </div>

          {stats.totalWorkers === 0 ? (
            <div className="h-44 w-full rounded-xl bg-[#FAF5ED]/50 border border-dashed border-[#E4D5BC] flex flex-col items-center justify-center text-center p-4 space-y-2">
              <Users className="w-8 h-8 text-[#103B24]/40" />
              <p className="text-xs font-bold text-[#103B24]">No worker registrations yet</p>
              <p className="text-[11px] text-[#103B24]/60 max-w-xs">
                As skilled tradespeople register on KaushalTrace, worker growth trajectories will populate here.
              </p>
            </div>
          ) : (
            <div className="h-44 w-full flex items-center justify-center">
              <p className="text-xs text-[#103B24]/70 font-semibold">{stats.totalWorkers} Workers Registered</p>
            </div>
          )}
        </div>

        {/* Record Status (4 cols) */}
        <div className="lg:col-span-4 p-6 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-4">
          <div>
            <h4 className="font-bold text-xs text-[#103B24]">Record Status</h4>
            <p className="text-[11px] text-[#103B24]/60">All work records ({stats.totalRecords} total)</p>
          </div>

          {stats.totalRecords === 0 ? (
            <div className="h-44 w-full rounded-xl bg-[#FAF5ED]/50 border border-dashed border-[#E4D5BC] flex flex-col items-center justify-center text-center p-4 space-y-2">
              <Layers className="w-8 h-8 text-[#103B24]/40" />
              <p className="text-xs font-bold text-[#103B24]">0 Work Records</p>
              <p className="text-[11px] text-[#103B24]/60 max-w-xs">
                When workers submit evidence and voice records, status breakdowns will appear here.
              </p>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="w-24 h-24 rounded-full bg-[#FAF5ED] border border-[#E4D5BC] flex items-center justify-center text-center">
                <span className="font-bold text-sm text-[#103B24]">{stats.totalRecords} Records</span>
              </div>
              <div className="space-y-1.5 text-xs grow">
                <div className="flex justify-between text-[#103B24]/80">
                  <span>Approved:</span> <span className="font-bold">{stats.recordStatusDistribution.approved}</span>
                </div>
                <div className="flex justify-between text-[#103B24]/80">
                  <span>Under Review:</span> <span className="font-bold">{stats.recordStatusDistribution.underReview}</span>
                </div>
                <div className="flex justify-between text-[#103B24]/80">
                  <span>Flagged:</span> <span className="font-bold">{stats.recordStatusDistribution.flagged}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Quick Actions (3 cols) */}
        <div className="lg:col-span-3 p-6 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-3 flex flex-col justify-between">
          <div className="space-y-1">
            <h4 className="font-bold text-xs text-[#103B24]">Quick Actions</h4>
            <p className="text-[11px] text-[#103B24]/60">Platform administration</p>
          </div>

          <div className="space-y-2">
            <Link
              href="/admin/records"
              className="w-full py-2.5 px-3 rounded-xl bg-[#103B24] hover:bg-[#103B24]/90 text-white font-bold text-xs flex items-center justify-between transition-colors cursor-pointer"
            >
              <span>Review New Records</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#CDE447]" />
            </Link>

            <Link
              href="/admin/verification"
              className="w-full py-2.5 px-3 rounded-xl bg-white border border-[#E4D5BC] hover:bg-[#FAF5ED] text-[#103B24] font-bold text-xs flex items-center justify-between transition-colors cursor-pointer"
            >
              <span>Approve Verifications</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#C56317]" />
            </Link>

            <Link
              href="/admin/skills"
              className="w-full py-2.5 px-3 rounded-xl bg-white border border-[#E4D5BC] hover:bg-[#FAF5ED] text-[#103B24] font-bold text-xs flex items-center justify-between transition-colors cursor-pointer"
            >
              <span>Manage Skills</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#103B24]/60" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Row: Recent Flagged Submissions & Artisan Callout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Recent Flagged Submissions Table (9 cols) */}
        <div className="lg:col-span-9 p-6 rounded-2xl bg-white border border-[#E4D5BC] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-[#C56317]" />
                <h4 className="font-bold text-sm text-[#103B24]">Recent Flagged Submissions</h4>
              </div>
              <p className="text-[11px] text-[#103B24]/60">Work records flagged by AI verification or supervisors</p>
            </div>
            <Link href="/admin/records" className="text-xs font-bold text-[#103B24] hover:underline">
              View All →
            </Link>
          </div>

          {stats.flaggedRecords.length === 0 ? (
            <div className="py-12 rounded-xl bg-[#FAF5ED]/50 border border-dashed border-[#E4D5BC] flex flex-col items-center justify-center text-center p-4 space-y-2">
              <CheckCircle2 className="w-8 h-8 text-emerald-600" />
              <p className="text-xs font-bold text-[#103B24]">No flagged submissions</p>
              <p className="text-[11px] text-[#103B24]/60 max-w-sm">
                All submitted work records are currently verified or clean. Flagged records will appear here if evidence discrepancies arise.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#FAF5ED] border-b border-[#E4D5BC] text-[#103B24]/70 font-semibold text-[10px] uppercase">
                  <tr>
                    <th className="py-2.5 px-3">Record ID</th>
                    <th className="py-2.5 px-3">Worker</th>
                    <th className="py-2.5 px-3">Skill</th>
                    <th className="py-2.5 px-3">Issue</th>
                    <th className="py-2.5 px-3">Submitted On</th>
                    <th className="py-2.5 px-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4D5BC]/60">
                  {stats.flaggedRecords.map((r) => (
                    <tr key={r.id} className="hover:bg-[#FAF5ED]/50 transition-colors">
                      <td className="py-3 px-3 font-mono font-bold text-[#103B24]">{r.id}</td>
                      <td className="py-3 px-3 font-semibold text-[#103B24]">{r.worker}</td>
                      <td className="py-3 px-3">{r.skill}</td>
                      <td className="py-3 px-3">
                        <span className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${r.issueColor}`}>
                          {r.issue}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-[#103B24]/70 text-[11px]">{r.submitted}</td>
                      <td className="py-3 px-3 text-right">
                        <Link
                          href={`/admin/records`}
                          className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-[#103B24] text-white font-bold text-[11px]"
                        >
                          Review →
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Showcase Verified Skills Callout (3 cols) */}
        <div className="lg:col-span-3 p-6 rounded-2xl bg-[#103B24] text-white shadow-md flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <span className="text-[10px] font-bold text-[#CDE447] tracking-wider uppercase">
              Artisan Standards
            </span>
            <h3 className="text-xl font-serif">Showcase Verified Skills</h3>
            <p className="text-xs text-white/70 leading-relaxed">
              Help skilled workers get noticed with rich, verified work portfolios.
            </p>
          </div>

          <div className="h-28 rounded-xl overflow-hidden border border-white/20 bg-white/10 flex items-center justify-center p-1">
            <Image
              src="/images/admin-wood-carving-card.png"
              alt="Wood Carving Portfolio Standards"
              width={417}
              height={319}
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
