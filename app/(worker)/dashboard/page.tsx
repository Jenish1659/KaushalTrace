"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { 
  Mic, 
  PlusCircle, 
  ArrowRight, 
  Wallet, 
  Layers, 
  Hammer, 
  Calendar, 
  Clock, 
  MapPin, 
  ChevronDown, 
  Check,
  Star,
  BarChart3,
  Target,
  MessageSquare,
  MoreHorizontal,
  User,
  ShieldCheck,
  Trash2,
  AlertOctagon,
  X,
  Loader2,
  Lock,
  Unlock,
  Sparkles,
  RefreshCw,
  Mail
} from "lucide-react";
import { toast } from "sonner";
import { useLanguage } from "@/lib/i18n/language-context";

interface WorkerDashboardStats {
  profileName: string;
  fullName: string;
  avatarUrl: string;
  occupation: string;
  isVerified?: boolean;
  artisanId?: string;
  email?: string;
  phone?: string;
  totalEarnings: number;
  recordsCount: number;
  verifiedSkillsCount: number;
  appointmentsCount: number;
  activeProjects: Array<{ id: string; title: string; desc: string; progress: number; status: string; image?: string }>;
  performanceBreakdown: Array<{ name: string; pct: number; color: string; count?: number }>;
  upcomingAppointments: Array<{ id: string; title: string; dateMonth?: string; dateDay?: string; dateStr: string; loc: string; time: string; client?: string }>;
  recentMessages: Array<{ id: string; sender: string; initials: string; initialsBg?: string; time: string; text: string; unread: boolean }>;
}

export default function WorkerDashboardPage() {
  const router = useRouter();
  const { translateText } = useLanguage();
  const [stats, setStats] = useState<WorkerDashboardStats>({
    profileName: "Artisan",
    fullName: "Artisan Profile",
    avatarUrl: "https://api.dicebear.com/7.x/initials/svg?seed=Artisan",
    occupation: "Carpenter",
    totalEarnings: 0,
    recordsCount: 0,
    verifiedSkillsCount: 0,
    appointmentsCount: 0,
    activeProjects: [],
    performanceBreakdown: [
      { name: "Furniture Repair", pct: 0, color: "#103B24" },
      { name: "Table Assembly", pct: 0, color: "#7FA628" },
      { name: "Wood Cutting", pct: 0, color: "#C56317" },
      { name: "Installation", pct: 0, color: "#B84A29" },
      { name: "Other Work", pct: 0, color: "#CCA046" },
    ],
    upcomingAppointments: [],
    recentMessages: [],
  });

  const [timeRange, setTimeRange] = useState("Last 6 Months");
  const [showTimeDropdown, setShowTimeDropdown] = useState(false);
  const [loading, setLoading] = useState(true);
  const [checkingStatus, setCheckingStatus] = useState(false);
  const [unlockCelebrating, setUnlockCelebrating] = useState(false);

  const loadStats = async (isManualCheck = false) => {
    if (isManualCheck) setCheckingStatus(true);
    try {
      let queryParam = "";
      if (typeof window !== "undefined") {
        const sessionRaw = sessionStorage.getItem("kt_user_session") || localStorage.getItem("kt_user_session");
        if (sessionRaw) {
          try {
            const parsed = JSON.parse(sessionRaw);
            if (parsed.artisanId) {
              queryParam = `?artisanId=${encodeURIComponent(parsed.artisanId)}`;
            }
          } catch {}
        }
      }

      const res = await fetch(`/api/worker/stats${queryParam}`);
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          const newData = {
            ...json.data,
            activeProjects: json.data.activeProjects || [],
            upcomingAppointments: json.data.upcomingAppointments || [],
            recentMessages: json.data.recentMessages || [],
          };
          setStats(newData);

          if (isManualCheck) {
            if (newData.isVerified) {
              toast.success(translateText("Your account has been approved by the higher authority!"));
            } else {
              toast.info(translateText("Your account is still under review. We will notify you via email once approved."));
            }
          }
        }
      }
    } catch (err) {
      console.warn("Failed to load worker stats:", err);
      if (isManualCheck) toast.error("Could not refresh status right now.");
    } finally {
      setLoading(false);
      if (isManualCheck) setCheckingStatus(false);
    }
  };

  useEffect(() => {
    // 1. Check session existence. If browser was closed and session expired, redirect to /login
    if (typeof window !== "undefined") {
      const stored = sessionStorage.getItem("kt_user_session") || localStorage.getItem("kt_user_session");
      const hasCookie = document.cookie.includes("kt_artisan_session=");
      if (!stored && !hasCookie) {
        router.replace("/login");
        return;
      }

      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          setStats((prev) => ({
            ...prev,
            profileName: parsed.fullName?.split(" ")[0] || parsed.display_name?.split(" ")[0] || prev.profileName,
            fullName: parsed.fullName || parsed.display_name || prev.fullName,
            artisanId: parsed.artisanId || prev.artisanId,
            occupation: parsed.occupation || prev.occupation,
            email: parsed.email || prev.email,
            phone: parsed.phone || prev.phone,
            isVerified: parsed.isVerified !== undefined ? !!parsed.isVerified : prev.isVerified,
            avatarUrl: parsed.avatarUrl || prev.avatarUrl,
          }));
        } catch {}
      }
    }
    // 2. Fetch live database state
    loadStats();
  }, [router]);

  useEffect(() => {
    if (stats.isVerified && stats.artisanId) {
      const storageKey = `kt_celebrated_${stats.artisanId}`;
      if (typeof window !== "undefined" && !sessionStorage.getItem(storageKey)) {
        sessionStorage.setItem(storageKey, "true");
        setUnlockCelebrating(true);
        toast.success(translateText("🎉 Congratulations! Your dashboard has been unlocked!"), {
          duration: 4000,
        });
        const timer = setTimeout(() => {
          setUnlockCelebrating(false);
        }, 3200);
        return () => clearTimeout(timer);
      }
    }
  }, [stats.isVerified, stats.artisanId]);

  const toggleMessageRead = (id: string) => {
    setStats((prev) => ({
      ...prev,
      recentMessages: prev.recentMessages.map((m) =>
        m.id === id ? { ...m, unread: !m.unread } : m
      ),
    }));
  };

  // Delete Account Modal State
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteReason, setDeleteReason] = useState("");
  const [deleteOtherReason, setDeleteOtherReason] = useState("");
  const [deleteConfirmationPhrase, setDeleteConfirmationPhrase] = useState("");
  const [isDeletingAccount, setIsDeletingAccount] = useState(false);

  const handleDeleteAccount = async () => {
    if (deleteConfirmationPhrase.trim().toLowerCase() !== "delete my account") {
      toast.error('You must type exactly "delete my account" to confirm.');
      return;
    }
    const finalReason = deleteReason === "Other" ? (deleteOtherReason.trim() || "Other reason") : deleteReason;
    if (!finalReason) {
      toast.error("Please select a reason for deleting your account.");
      return;
    }

    setIsDeletingAccount(true);
    toast.loading("Deleting your artisan account and records...", { id: "delete-account" });

    try {
      const res = await fetch("/api/auth/delete-account", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reason: finalReason,
          confirmationPhrase: deleteConfirmationPhrase.trim(),
        }),
      });

      const json = await res.json();
      toast.dismiss("delete-account");

      if (!res.ok || !json.success) {
        toast.error(json.error || "Failed to delete account. Please try again.");
        setIsDeletingAccount(false);
        return;
      }

      toast.success("Your account has been deleted permanently.");
      if (typeof window !== "undefined") {
        localStorage.removeItem("kt_user_session");
        sessionStorage.clear();
        setTimeout(() => {
          window.location.href = "/signup";
        }, 800);
      }
    } catch (err: any) {
      toast.dismiss("delete-account");
      toast.error("Network error while deleting account.");
      setIsDeletingAccount(false);
    }
  };

  return (
    <div className="space-y-5 sm:space-y-6 max-w-[1520px] mx-auto pb-8">
      {/* PURE LOCKED DASHBOARD STATE (Shown ONLY when !stats.isVerified) */}
      {!stats.isVerified ? (
        <section className="min-h-[72vh] flex flex-col items-center justify-center py-6 px-2">
          <div className="w-full max-w-2xl bg-white rounded-3xl border-2 border-[#E8DEC8] shadow-xl overflow-hidden animate-kt-scale-in">
            {/* Top Amber Lock Header */}
            <div className="bg-linear-to-r from-[#103B24] via-[#154d2f] to-[#103B24] p-6 sm:p-7 text-center text-white relative overflow-hidden">
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#CDE447_1px,transparent_1px)] [background-size:16px_16px]" />
              <div className="relative z-10 flex flex-col items-center space-y-3">
                <div className="w-16 h-16 rounded-2xl bg-[#C56317]/25 border-2 border-[#C56317] flex items-center justify-center text-[#CDE447] shadow-lg animate-kt-lock-shake">
                  <Lock className="w-8 h-8 text-[#CDE447]" />
                </div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold border border-amber-500/30">
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                  <span>{translateText("Status: Under Review")}</span>
                </div>
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white max-w-lg">
                  {translateText("Your account is under review of higher authority")}
                </h1>
              </div>
            </div>

            {/* Core Message Body */}
            <div className="p-6 sm:p-8 space-y-6">
              <div className="p-5 rounded-2xl bg-[#FAF5ED] border border-[#E8DEC8] space-y-2.5 text-center sm:text-left">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#103B24]/10 text-[#103B24] flex items-center justify-center shrink-0 mt-0.5">
                    <Clock className="w-5 h-5 text-[#C56317]" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-bold text-[#103B24]">
                      {translateText("Account Verification in Progress")}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#103B24]/90 leading-relaxed font-semibold">
                      {translateText("your account is under reviewe of higher autority and it will be opens within 24 hours and we will send u email when your account will be unloacked the email is sended at the registed account")}
                    </p>
                  </div>
                </div>
              </div>

              {/* Artisan Registration Details Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-2xl bg-[#F9F7F2] border border-[#E8DEC8] flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white border border-[#E8DEC8] flex items-center justify-center text-[#103B24] shrink-0">
                    <User className="w-4 h-4" />
                  </div>
                  <div className="truncate">
                    <span className="text-[10px] text-[#103B24]/60 block font-semibold">{translateText("Artisan ID")}</span>
                    <span className="font-mono font-bold text-[#103B24]">{stats.artisanId || "KT-ART-0000001"}</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#F9F7F2] border border-[#E8DEC8] flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white border border-[#E8DEC8] flex items-center justify-center text-[#C56317] shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="truncate">
                    <span className="text-[10px] text-[#103B24]/60 block font-semibold">{translateText("Registered Email")}</span>
                    <span className="font-mono font-bold text-[#103B24] truncate block">{stats.email || "artisan@gmail.com"}</span>
                  </div>
                </div>
              </div>

              {/* Customer Care Email Direct Banner */}
              <div className="p-3.5 rounded-2xl bg-[#EDF5F0] border border-[#103B24]/20 flex items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2.5">
                  <span className="text-lg">✉️</span>
                  <div>
                    <span className="font-bold text-[#103B24] block">{translateText("Customer Care Support")}</span>
                    <a href="mailto:kaushaltrace@gmail.com" className="font-mono text-[#103B24] hover:underline font-semibold">
                      kaushaltrace@gmail.com
                    </a>
                  </div>
                </div>
                <span className="text-[11px] text-[#103B24]/70 hidden sm:inline-block">24/7 Support</span>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => loadStats(true)}
                  disabled={checkingStatus}
                  className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-[#103B24] hover:bg-[#0c2e1c] text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md active:scale-98 cursor-pointer disabled:opacity-60"
                >
                  <RefreshCw className={`w-3.5 h-3.5 text-[#CDE447] ${checkingStatus ? "animate-spin" : ""}`} />
                  <span>{checkingStatus ? translateText("Checking Status...") : translateText("Check Verification Status")}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowDeleteModal(true)}
                  className="w-full sm:w-auto px-4 py-3 rounded-2xl border border-rose-200 text-rose-700 hover:bg-rose-50 font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{translateText("Delete My Account")}</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      ) : (
        /* ACTIVE UNLOCKED DASHBOARD (Rendered ONLY when stats.isVerified === true) */
        <>
          {/* Unlock Celebration Overlay */}
          {unlockCelebrating && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-kt-fade-in pointer-events-none">
              <div className="relative text-center p-8 max-w-md mx-4 bg-[#103B24] rounded-3xl border-2 border-[#CDE447] shadow-2xl text-white animate-kt-unlock-burst">
                <div className="w-20 h-20 mx-auto rounded-3xl bg-[#CDE447] text-[#103B24] flex items-center justify-center shadow-lg animate-kt-lock-spring mb-4">
                  <Unlock className="w-10 h-10" />
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#CDE447]/20 text-[#CDE447] text-xs font-bold mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{translateText("Verified & Approved")}</span>
                </div>
                <h2 className="text-2xl font-bold tracking-tight text-white mb-2">
                  {translateText("Dashboard Unlocked!")}
                </h2>
                <p className="text-xs text-white/80 leading-relaxed">
                  {translateText("Your craftsmanship profile is officially verified. Welcome to your KaushalTrace artisan portal!")}
                </p>
              </div>
            </div>
          )}

          {/* 1. Hero Welcome Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-linear-to-r from-[#FAF5ED] via-[#F8F1E7] to-[#E9DCB8] border border-[#E8DEC8] shadow-xs min-h-[155px]">
        {/* Left Text & CTA Buttons with ample right-hand clearance */}
        <div className="relative z-10 p-5 sm:p-7 max-w-[440px] flex flex-col justify-center space-y-2.5">
          <h1 className="text-2xl sm:text-3xl font-serif text-[#103B24] tracking-tight">
            Welcome back, <span className="text-[#C56317] font-semibold">{stats.profileName}!</span> 👋
          </h1>
          <p className="text-xs sm:text-sm text-[#103B24]/80 font-normal leading-relaxed">
            Keep building your work record and grow your carpenter profile.
          </p>
          <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
            <Link
              href="/voice"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#103B24] hover:bg-[#0c2e1c] text-white font-bold text-xs transition-all shadow-sm group cursor-pointer active:scale-98"
            >
              <Mic className="w-3.5 h-3.5 text-[#CDE447]" />
              <span className="text-white">Record New Work</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#CDE447] transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/voice"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-[#FAF5ED] text-[#103B24] border border-[#103B24]/30 font-semibold text-xs transition-all cursor-pointer shadow-xs active:scale-98"
            >
              <PlusCircle className="w-3.5 h-3.5 text-[#103B24]" />
              <span>{translateText("Add Manually")}</span>
            </Link>
          </div>
        </div>

        {/* Right Curved Carpenter Photo */}
        <div className="absolute right-0 top-0 bottom-0 pointer-events-none hidden md:flex items-center justify-end overflow-hidden">
          <Image
            src="/images/dashboard/carpenter-banner-transparent.png"
            alt="Master Carpenter at Work Bench"
            width={715}
            height={199}
            className="h-full w-auto object-contain object-right"
            priority
          />
        </div>
      </section>

      {/* 2. 4 Metric Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {/* Total Earnings */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex items-center gap-4 hover:shadow-sm transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-[#EBF3D3] text-[#103B24] flex items-center justify-center shrink-0">
            <Wallet className="w-6 h-6 stroke-[1.75]" />
          </div>
          <div className="space-y-0.5 min-w-0">
            <div className="text-2xl font-bold text-[#103B24] tracking-tight">
              ₹ {stats.totalEarnings.toLocaleString("en-IN")}
            </div>
            <div className="text-xs text-[#103B24]/70 font-medium">{translateText("Total Earnings")}</div>
            <div className="text-[11px] text-[#166534] font-semibold flex items-center gap-1">
              <span>{stats.totalEarnings > 0 ? "↑ Active earnings" : "Starting baseline"}</span>
            </div>
          </div>
        </div>

        {/* Work Records */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex items-center gap-4 hover:shadow-sm transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-[#FDEBD9] text-[#C56317] flex items-center justify-center shrink-0">
            <Layers className="w-6 h-6 stroke-[1.75]" />
          </div>
          <div className="space-y-0.5 min-w-0">
            <div className="text-2xl font-bold text-[#103B24] tracking-tight">
              {stats.recordsCount}
            </div>
            <div className="text-xs text-[#103B24]/70 font-medium">{translateText("Work Records")}</div>
            <div className="text-[11px] text-[#166534] font-semibold flex items-center gap-1">
              <span>{stats.recordsCount > 0 ? `↑ ${stats.recordsCount} verified works` : "0 recorded jobs"}</span>
            </div>
          </div>
        </div>

        {/* Verified Skills */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex items-center gap-4 hover:shadow-sm transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-[#EBF3D3] text-[#103B24] flex items-center justify-center shrink-0">
            <Hammer className="w-6 h-6 stroke-[1.75]" />
          </div>
          <div className="space-y-0.5 min-w-0">
            <div className="text-2xl font-bold text-[#103B24] tracking-tight">
              {stats.verifiedSkillsCount}
            </div>
            <div className="text-xs text-[#103B24]/70 font-medium">{translateText("Verified Skills")}</div>
            <div className="text-[11px] text-[#166534] font-semibold flex items-center gap-1">
              <span>{stats.verifiedSkillsCount > 0 ? "Portfolio skills" : "Awaiting skills"}</span>
            </div>
          </div>
        </div>

        {/* Upcoming Appointments */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex items-center gap-4 hover:shadow-sm transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-[#EBF3D3] text-[#103B24] flex items-center justify-center shrink-0">
            <Calendar className="w-6 h-6 stroke-[1.75]" />
          </div>
          <div className="space-y-0.5 min-w-0">
            <div className="text-2xl font-bold text-[#103B24] tracking-tight">
              {stats.appointmentsCount}
            </div>
            <div className="text-xs text-[#103B24]/70 font-medium">{translateText("Upcoming Appointments")}</div>
            <div className="text-[11px] text-[#103B24]/60 font-medium">
              This week
            </div>
          </div>
        </div>
      </section>

      {/* 3. Middle Row: Earnings Overview, Work Performance Donut, Upcoming Appointments */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Earnings Overview (5 of 12 cols) */}
        <div className="lg:col-span-5 p-5 sm:p-6 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex flex-col justify-between space-y-4">
          <div className="flex items-start justify-between gap-2">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-[#103B24]" />
                <span className="text-sm font-bold text-[#103B24]">{translateText("Earnings Overview")}</span>
              </div>
              <div className="flex items-center gap-2 pt-1 whitespace-nowrap">
                <span className="text-2xl font-bold text-[#103B24] tracking-tight">
                  ₹ {stats.totalEarnings.toLocaleString("en-IN")}
                </span>
                {stats.totalEarnings > 0 && (
                  <span className="text-xs font-bold text-[#166534] bg-[#E8F5D8] px-2 py-0.5 rounded-full shrink-0">
                    ↑ Active
                  </span>
                )}
              </div>
              <p className="text-[11px] text-[#103B24]/60 font-medium">Total earnings (Jan – Jun)</p>
            </div>

            {/* Timeframe Dropdown */}
            <div className="relative shrink-0">
              <button
                type="button"
                onClick={() => setShowTimeDropdown(!showTimeDropdown)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#E8DEC8] bg-[#FAF5ED] text-xs font-semibold text-[#103B24] hover:bg-white transition-colors cursor-pointer"
              >
                <span>{timeRange}</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#103B24]/60" />
              </button>
              {showTimeDropdown && (
                <div className="absolute right-0 mt-1 w-36 rounded-xl bg-white border border-[#E8DEC8] shadow-lg py-1 z-20">
                  {["Last 3 Months", "Last 6 Months", "This Year"].map((t) => (
                    <button
                      key={t}
                      onClick={() => {
                        setTimeRange(t);
                        setShowTimeDropdown(false);
                      }}
                      className="w-full text-left px-3 py-1.5 text-xs text-[#103B24] hover:bg-[#FAF5ED] flex items-center justify-between cursor-pointer"
                    >
                      {t}
                      {timeRange === t && <Check className="w-3.5 h-3.5 text-emerald-600" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* SVG Smooth Earnings Area Chart */}
          <div className="relative h-44 w-full pt-2">
            <svg viewBox="0 0 400 150" className="w-full h-full overflow-visible">
              <defs>
                <linearGradient id="earnings-gradient-ref" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8FB838" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#8FB838" stopOpacity="0.02" />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              <line x1="32" y1="20" x2="390" y2="20" stroke="#EFE8DC" strokeDasharray="3 3" />
              <line x1="32" y1="45" x2="390" y2="45" stroke="#EFE8DC" strokeDasharray="3 3" />
              <line x1="32" y1="70" x2="390" y2="70" stroke="#EFE8DC" strokeDasharray="3 3" />
              <line x1="32" y1="95" x2="390" y2="95" stroke="#EFE8DC" strokeDasharray="3 3" />
              <line x1="32" y1="120" x2="390" y2="120" stroke="#EFE8DC" strokeDasharray="3 3" />

              {/* Y-Axis Labels */}
              <text x="8" y="24" fontSize="9" fill="#103B24" opacity="0.6">5,000</text>
              <text x="8" y="49" fontSize="9" fill="#103B24" opacity="0.6">4,000</text>
              <text x="8" y="74" fontSize="9" fill="#103B24" opacity="0.6">3,000</text>
              <text x="8" y="99" fontSize="9" fill="#103B24" opacity="0.6">2,000</text>
              <text x="8" y="124" fontSize="9" fill="#103B24" opacity="0.6">1,000</text>
              <text x="20" y="138" fontSize="9" fill="#103B24" opacity="0.6">0</text>

              {stats.totalEarnings > 0 ? (
                <>
                  {/* Area fill under curve */}
                  <path
                    d="M 50 120 C 90 115, 110 102, 130 96 C 170 90, 190 85, 220 78 C 260 70, 280 58, 310 52 C 340 46, 360 44, 372 44 L 372 132 L 50 132 Z"
                    fill="url(#earnings-gradient-ref)"
                  />
                  {/* Green Trendline Curve */}
                  <path
                    d="M 50 120 C 90 115, 110 102, 130 96 C 170 90, 190 85, 220 78 C 260 70, 280 58, 310 52 C 340 46, 360 44, 372 44"
                    fill="none"
                    stroke="#5B871A"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  {/* Month Data Dots */}
                  <circle cx="50" cy="120" r="3.5" fill="#5B871A" stroke="#FFFFFF" strokeWidth="1.5" />
                  <circle cx="114" cy="100" r="3.5" fill="#5B871A" stroke="#FFFFFF" strokeWidth="1.5" />
                  <circle cx="178" cy="87" r="3.5" fill="#5B871A" stroke="#FFFFFF" strokeWidth="1.5" />
                  <circle cx="242" cy="74" r="3.5" fill="#5B871A" stroke="#FFFFFF" strokeWidth="1.5" />
                  <circle cx="306" cy="52" r="3.5" fill="#5B871A" stroke="#FFFFFF" strokeWidth="1.5" />
                  <circle cx="372" cy="44" r="4.5" fill="#7FA628" stroke="#103B24" strokeWidth="2" />
                  {/* Tooltip badge */}
                  <g transform="translate(330, 20)">
                    <rect width="64" height="18" rx="5" fill="#C56317" />
                    <text x="32" y="12.5" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="bold">
                      ₹ {stats.totalEarnings.toLocaleString("en-IN")}
                    </text>
                  </g>
                </>
              ) : (
                <>
                  {/* Clean zero baseline */}
                  <line x1="50" y1="132" x2="372" y2="132" stroke="#5B871A" strokeWidth="2" strokeDasharray="4 4" />
                  <circle cx="50" cy="132" r="3" fill="#5B871A" />
                  <circle cx="114" cy="132" r="3" fill="#5B871A" />
                  <circle cx="178" cy="132" r="3" fill="#5B871A" />
                  <circle cx="242" cy="132" r="3" fill="#5B871A" />
                  <circle cx="306" cy="132" r="3" fill="#5B871A" />
                  <circle cx="372" cy="132" r="4" fill="#7FA628" stroke="#103B24" strokeWidth="1.5" />
                  <g transform="translate(330, 102)">
                    <rect width="64" height="18" rx="5" fill="#103B24" />
                    <text x="32" y="12.5" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="bold">
                      ₹ 0
                    </text>
                  </g>
                </>
              )}

              {/* Month X-Axis labels */}
              <text x="50" y="145" textAnchor="middle" fontSize="9" fill="#103B24" opacity="0.7">Jan</text>
              <text x="114" y="145" textAnchor="middle" fontSize="9" fill="#103B24" opacity="0.7">Feb</text>
              <text x="178" y="145" textAnchor="middle" fontSize="9" fill="#103B24" opacity="0.7">Mar</text>
              <text x="242" y="145" textAnchor="middle" fontSize="9" fill="#103B24" opacity="0.7">Apr</text>
              <text x="306" y="145" textAnchor="middle" fontSize="9" fill="#103B24" opacity="0.7">May</text>
              <text x="372" y="145" textAnchor="middle" fontSize="9" fill="#103B24" opacity="0.7">Jun</text>
            </svg>
          </div>
        </div>

        {/* Work Performance Donut (4 of 12 cols) */}
        <div className="lg:col-span-4 p-5 sm:p-6 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex flex-col justify-between space-y-4">
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4 text-[#103B24]" />
            <h3 className="text-sm font-bold text-[#103B24]">Work Performance</h3>
          </div>

          <div className="flex items-center justify-between gap-3 py-2 my-auto">
            {/* SVG Donut Chart with center label */}
            <div className="relative w-30 h-30 shrink-0 flex items-center justify-center">
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                {stats.recordsCount > 0 ? (
                  <>
                    <circle cx="50" cy="50" r="38" fill="none" stroke="#103B24" strokeWidth="15" strokeDasharray="95.5 143.2" strokeDashoffset="0" />
                    <circle cx="50" cy="50" r="38" fill="none" stroke="#7FA628" strokeWidth="15" strokeDasharray="52.5 186.2" strokeDashoffset="-95.5" />
                    <circle cx="50" cy="50" r="38" fill="none" stroke="#C56317" strokeWidth="15" strokeDasharray="40.6 198.1" strokeDashoffset="-148" />
                    <circle cx="50" cy="50" r="38" fill="none" stroke="#B84A29" strokeWidth="15" strokeDasharray="26.3 212.4" strokeDashoffset="-188.6" />
                    <circle cx="50" cy="50" r="38" fill="none" stroke="#CCA046" strokeWidth="15" strokeDasharray="23.8 214.9" strokeDashoffset="-214.9" />
                  </>
                ) : (
                  <circle cx="50" cy="50" r="38" fill="none" stroke="#E8DEC8" strokeWidth="14" />
                )}
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                <span className="text-xl font-bold text-[#103B24] leading-none">
                  {stats.recordsCount}
                </span>
                <span className="text-[10px] text-[#103B24]/70 font-semibold mt-0.5">Total Works</span>
              </div>
            </div>

            {/* Donut Legend */}
            <div className="space-y-1.5 grow min-w-0 text-xs">
              {stats.performanceBreakdown.map((item) => (
                <div key={item.name} className="flex items-center justify-between text-xs gap-1.5">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                    <span className="text-[#103B24] font-medium text-[11px] whitespace-nowrap">{item.name}</span>
                  </div>
                  <span className="font-bold text-[#103B24] shrink-0 text-xs">{item.pct}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Upcoming Appointments (3 of 12 cols) */}
        <div className="lg:col-span-3 p-5 sm:p-6 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#103B24]" />
              <h3 className="text-sm font-bold text-[#103B24]">Upcoming Appointments</h3>
            </div>
            <Link href="/records" className="text-xs font-bold text-[#103B24] hover:underline shrink-0">
              View All →
            </Link>
          </div>

          <div className="space-y-2.5 my-auto">
            {stats.upcomingAppointments.length > 0 ? (
              stats.upcomingAppointments.slice(0, 3).map((app) => (
                <div
                  key={app.id}
                  className="p-2.5 rounded-xl bg-[#FAF5ED] border border-[#E8DEC8]/80 flex items-center justify-between gap-2 group hover:bg-[#f5ede0] transition-colors"
                >
                  <div className="flex items-center gap-2 min-w-0 grow">
                    <div className="w-9 h-9 rounded-lg bg-white border border-[#E8DEC8] flex flex-col items-center justify-center shrink-0 shadow-2xs">
                      <span className="text-[9px] font-semibold text-[#C56317] uppercase leading-none">
                        {app.dateMonth || app.dateStr.split(" ")[0]}
                      </span>
                      <span className="text-xs font-bold text-[#103B24] leading-tight">
                        {app.dateDay || app.dateStr.split(" ")[1]}
                      </span>
                    </div>
                    <div className="space-y-0.5 min-w-0 grow">
                      <h4 className="font-bold text-[11px] text-[#103B24] leading-tight">{app.title}</h4>
                      <p className="text-[10px] text-[#103B24]/70 flex items-center gap-1">
                        <MapPin className="w-2.5 h-2.5 text-[#C56317] shrink-0" />
                        <span className="truncate">{app.loc}</span>
                      </p>
                      <p className="text-[9px] text-[#103B24]/60 flex items-center gap-1">
                        <Clock className="w-2.5 h-2.5 shrink-0" />
                        <span>{app.time}</span>
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => toast.info(`Appointment: ${app.title} at ${app.time}`)}
                    className="w-6 h-6 rounded-full bg-white border border-[#E8DEC8] flex items-center justify-center text-[#103B24] hover:bg-[#103B24] hover:text-white transition-colors shrink-0 cursor-pointer shadow-2xs"
                  >
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              ))
            ) : (
              <div className="p-4 rounded-xl bg-[#FAF5ED] border border-[#E8DEC8]/80 text-center space-y-1.5">
                <Calendar className="w-6 h-6 text-[#C56317] mx-auto opacity-70" />
                <p className="text-xs font-bold text-[#103B24]">No upcoming appointments</p>
                <p className="text-[10px] text-[#103B24]/60">Client bookings will appear here.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. Bottom Row: Active Projects, Recent Messages, SkillTrace Callout */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Active Projects (5 of 12 cols) */}
        <div className="lg:col-span-5 p-5 sm:p-6 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#103B24]" />
              <h3 className="text-sm font-bold text-[#103B24]">Active Projects</h3>
            </div>
            <Link href="/records" className="text-xs font-bold text-[#103B24] hover:underline">
              View All →
            </Link>
          </div>

          <div className="space-y-3 my-auto">
            {stats.activeProjects.length > 0 ? (
              stats.activeProjects.map((prj) => (
                <div
                  key={prj.id}
                  className="p-3 rounded-xl bg-[#FAF5ED] border border-[#E8DEC8]/80 flex items-center gap-3 group hover:bg-[#f5ede0] transition-colors"
                >
                  <div className="w-13 h-13 rounded-xl overflow-hidden border border-[#E8DEC8] shrink-0 bg-white relative shadow-2xs">
                    <Image
                      src={prj.image || "/images/dashboard/project-dining-table.png"}
                      alt={prj.title}
                      width={52}
                      height={52}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="grow min-w-0 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-bold text-xs text-[#103B24] truncate">{prj.title}</h4>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#EBF3D3] text-[#103B24] font-semibold">
                          {prj.status}
                        </span>
                        <button
                          type="button"
                          onClick={() => toast.info(`Project details: ${prj.title}`)}
                          className="p-0.5 text-[#103B24]/50 hover:text-[#103B24] cursor-pointer"
                        >
                          <MoreHorizontal className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[11px] text-[#103B24]/70 truncate">{prj.desc}</p>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <div className="w-16 sm:w-20 h-1.5 bg-white rounded-full overflow-hidden border border-[#E8DEC8]">
                          <div
                            className="h-full bg-[#7FA628] rounded-full transition-all"
                            style={{ width: `${prj.progress}%` }}
                          />
                        </div>
                        <span className="text-[10px] font-bold text-[#103B24]">{prj.progress}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-4 rounded-xl bg-[#FAF5ED] border border-[#E8DEC8]/80 text-center space-y-2">
                <Layers className="w-6 h-6 text-[#103B24] mx-auto opacity-60" />
                <p className="text-xs font-bold text-[#103B24]">No active projects logged</p>
                <p className="text-[10px] text-[#103B24]/60">Record your current carpentry jobs to track them here.</p>
                <Link
                  href="/voice"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#103B24] text-[#CDE447] text-[11px] font-bold hover:bg-[#0c2e1c] transition-all cursor-pointer"
                >
                  <PlusCircle className="w-3.5 h-3.5" />
                  <span>Record First Job</span>
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Recent Messages (4 of 12 cols) */}
        <div className="lg:col-span-4 p-5 sm:p-6 rounded-2xl bg-white border border-[#E8DEC8] shadow-xs flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-[#103B24]" />
              <h3 className="text-sm font-bold text-[#103B24]">Recent Messages</h3>
            </div>
            <span
              onClick={() => toast.info("Opening inquiries folder")}
              className="text-xs font-bold text-[#103B24] hover:underline cursor-pointer"
            >
              View All →
            </span>
          </div>

          <div className="space-y-3 my-auto">
            {stats.recentMessages.length > 0 ? (
              stats.recentMessages.map((msg) => (
                <div
                  key={msg.id}
                  onClick={() => toggleMessageRead(msg.id)}
                  className="p-3 rounded-xl bg-[#FAF5ED] border border-[#E8DEC8]/80 flex items-start gap-3 cursor-pointer hover:bg-[#f5ede0] transition-colors"
                >
                  <div
                    className="w-9 h-9 rounded-full text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-2xs"
                    style={{ backgroundColor: msg.initialsBg || "#7A8C28" }}
                  >
                    {msg.initials}
                  </div>
                  <div className="grow space-y-0.5 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-[#103B24]">{msg.sender}</span>
                      <span className="text-[10px] text-[#103B24]/60 font-medium">{msg.time}</span>
                    </div>
                    <p className="text-xs text-[#103B24]/80 truncate">{msg.text}</p>
                  </div>
                  {msg.unread && (
                    <span className="w-2.5 h-2.5 rounded-full bg-[#C56317] shrink-0 mt-1.5" />
                  )}
                </div>
              ))
            ) : (
              <div className="p-4 rounded-xl bg-[#FAF5ED] border border-[#E8DEC8]/80 text-center space-y-1">
                <MessageSquare className="w-6 h-6 text-[#103B24] mx-auto opacity-60" />
                <p className="text-xs font-bold text-[#103B24]">No client inquiries yet</p>
                <p className="text-[10px] text-[#103B24]/60">Inquiries from your public profile will arrive here.</p>
              </div>
            )}
          </div>
        </div>

        {/* Your SkillTrace Card Widget */}
        <div className="lg:col-span-3 relative overflow-hidden p-5 sm:p-6 rounded-2xl bg-linear-to-br from-[#103B24] via-[#124229] to-[#17482f] text-white shadow-md flex flex-col justify-between min-h-[200px]">
          <div className="relative z-10 space-y-2 max-w-[55%]">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 text-[#CDE447] text-[10px] font-bold">
              <Star className="w-3 h-3 fill-current" />
              Your SkillTrace
            </div>
            <h3 className="text-xl font-serif text-white tracking-tight">Your SkillTrace</h3>
            <p className="text-[11px] text-white/80 leading-relaxed font-light">
              See how your work connects to your skills and build a strong portfolio.
            </p>
          </div>

          <div className="relative z-10 pt-4">
            <Link
              href="/skilltrace"
              className="inline-flex items-center gap-1.5 py-2 px-4 rounded-full bg-[#CDE447] hover:bg-[#d9ed5c] text-[#103B24] font-bold text-xs transition-all shadow-sm active:scale-98"
            >
              <span className="text-[#103B24]">View SkillTrace</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#103B24]" />
            </Link>
          </div>

          {/* Right-aligned Handcrafted Wooden Chair Image */}
          <div className="absolute right-0 bottom-0 pointer-events-none w-28 h-32 flex items-end justify-end">
            <Image
              src="/images/bottom-chair.png"
              alt="Handcrafted Wooden Chair"
              width={140}
              height={160}
              className="w-full h-full object-contain object-bottom-right"
              priority
            />
          </div>
        </div>
      </section>

      {/* Account Deletion & Danger Zone Card */}
      <section className="p-5 sm:p-6 rounded-2xl bg-rose-50/50 border border-rose-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
            <Trash2 className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-sm text-rose-950">Carpenter Account Settings</h4>
            <p className="text-xs text-rose-800/80">
              Need to close or permanently delete your artisan account? This will wipe your profile and records.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setShowDeleteModal(true)}
          className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-xs cursor-pointer shrink-0"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Delete Account</span>
        </button>
      </section>
        </>
      )}

      {/* Interactive Account Deletion Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl border border-rose-200 max-w-lg w-full p-6 shadow-2xl space-y-5">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                  <AlertOctagon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-rose-950">Delete Artisan Account?</h3>
                  <p className="text-xs text-[#103B24]/70">This action is permanent and cannot be undone.</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowDeleteModal(false);
                  setDeleteConfirmationPhrase("");
                  setDeleteReason("");
                }}
                className="p-1.5 rounded-full text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              {/* Reason Selector */}
              <div className="space-y-1.5">
                <label className="block font-bold text-[#103B24]">
                  Why are you deleting your account? *
                </label>
                <select
                  value={deleteReason}
                  onChange={(e) => setDeleteReason(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-[#E8DEC8] bg-[#FAF5ED]/50 text-xs font-medium text-[#103B24] focus:outline-hidden focus:ring-1 focus:ring-rose-500"
                  required
                >
                  <option value="">-- Please select a reason --</option>
                  <option value="Not enough work / opportunities">Not enough carpentry work or client opportunities</option>
                  <option value="Switching to another platform">Switching to another platform or tool</option>
                  <option value="Taking a break from carpentry">Taking a break or leaving carpentry craft</option>
                  <option value="Platform difficult to use">Platform or voice assistant was difficult to use</option>
                  <option value="Privacy and data removal">Privacy concerns / want to remove personal data</option>
                  <option value="Creating a new account">Creating a fresh new account</option>
                  <option value="Other">Other reason</option>
                </select>
              </div>

              {deleteReason === "Other" && (
                <div className="space-y-1">
                  <label className="block font-bold text-[#103B24]">
                    Please specify your reason:
                  </label>
                  <input
                    type="text"
                    value={deleteOtherReason}
                    onChange={(e) => setDeleteOtherReason(e.target.value)}
                    placeholder="Tell us why you are leaving..."
                    className="w-full px-3 py-2 rounded-xl border border-[#E8DEC8] text-xs text-[#103B24] focus:outline-hidden focus:ring-1 focus:ring-rose-500"
                  />
                </div>
              )}

              {/* Exact Text Verification Safeguard */}
              <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 space-y-2">
                <p className="font-bold text-rose-950 text-xs">
                  Confirmation Verification Safeguard:
                </p>
                <p className="text-[11px] text-rose-800 leading-relaxed">
                  To confirm permanent deletion, please type <strong className="font-mono text-rose-900 bg-rose-200/60 px-1 py-0.5 rounded">delete my account</strong> below:
                </p>
                <input
                  type="text"
                  value={deleteConfirmationPhrase}
                  onChange={(e) => setDeleteConfirmationPhrase(e.target.value)}
                  placeholder="delete my account"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-rose-300 bg-white text-xs font-mono font-bold text-rose-900 focus:outline-hidden focus:ring-2 focus:ring-rose-500"
                  autoComplete="off"
                />
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setShowDeleteModal(false);
                  setDeleteConfirmationPhrase("");
                  setDeleteReason("");
                }}
                disabled={isDeletingAccount}
                className="px-4 py-2.5 rounded-xl border border-[#E8DEC8] hover:bg-[#FAF5ED] text-xs font-semibold text-[#103B24] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteAccount}
                disabled={
                  isDeletingAccount ||
                  !deleteReason ||
                  deleteConfirmationPhrase.trim().toLowerCase() !== "delete my account"
                }
                className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center gap-2 transition-all shadow-md cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {isDeletingAccount ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                    <span>Deleting Permanently...</span>
                  </>
                ) : (
                  <>
                    <Trash2 className="w-4 h-4 text-white" />
                    <span>Permanently Delete My Account</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
