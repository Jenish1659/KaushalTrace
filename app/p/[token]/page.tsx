import React from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  ShieldCheck, 
  MapPin, 
  Calendar, 
  Phone, 
  CheckCircle2, 
  ExternalLink,
  Inbox
} from "lucide-react";
import { Logo } from "@/components/branding/logo";
import { WorkRecordService } from "@/lib/services/work-record.service";
import { ProfileService } from "@/lib/services/profile.service";
import { AuthService } from "@/lib/services/auth.service";

export default async function PublicProfilePage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;

  // Resolve artisan by token / artisanId
  let resolvedId: string | null = null;
  const acc = AuthService.getAccountById(token);
  if (acc) {
    resolvedId = acc.artisanId;
  } else {
    const allWorkers = await ProfileService.getAllWorkers();
    const matched = allWorkers.find(
      (w) => w.id.toLowerCase() === token.toLowerCase() || w.user_id.toLowerCase() === token.toLowerCase()
    );
    if (matched) {
      resolvedId = matched.id;
    } else {
      try {
        const { AdminService } = require('@/lib/services/admin.service');
        const share = AdminService.shareLinks.find((s: any) => s.token.toLowerCase() === token.toLowerCase());
        if (share) {
          const w = allWorkers.find((wk) => wk.display_name === share.workerName);
          if (w) resolvedId = w.id;
        }
      } catch {}
    }
  }

  if (!resolvedId) {
    return (
      <div className="min-h-screen bg-[#F8F1E7] text-[#103B24] flex flex-col justify-between">
        <header className="p-4 px-6 md:px-12 flex items-center justify-between border-b border-[#E4D5BC] bg-white/70 backdrop-blur-md">
          <Link href="/">
            <Logo variant="dark" />
          </Link>
        </header>

        <main className="max-w-md mx-auto p-6 text-center space-y-4 my-auto">
          <div className="w-16 h-16 rounded-3xl bg-amber-100 flex items-center justify-center text-2xl mx-auto shadow-xs">
            🔍
          </div>
          <h1 className="text-xl font-bold text-[#103B24]">Artisan Profile Not Found</h1>
          <p className="text-xs text-[#103B24]/70">
            The profile link or QR code you followed ({token}) is either invalid or has expired.
          </p>
          <Link
            href="/"
            className="inline-block px-5 py-2.5 rounded-xl bg-[#103B24] text-white text-xs font-bold shadow-md hover:bg-[#103B24]/90 transition-all"
          >
            Return to Homepage
          </Link>
        </main>

        <footer className="p-6 text-center text-xs text-[#103B24]/60 border-t border-[#E4D5BC]">
          Powered by KaushalTrace • Verified Proof of Work Platform
        </footer>
      </div>
    );
  }

  const profile = await ProfileService.getProfile(resolvedId);
  const records = await WorkRecordService.getAll(undefined, undefined, resolvedId);

  const totalRecords = records.length;
  const verifiedRecords = records.filter((r) => r.record_status === "verified");

  return (
    <div className="min-h-screen bg-[#F8F1E7] text-[#103B24]">
      {/* Top Public Header */}
      <header className="p-4 px-6 md:px-12 flex items-center justify-between border-b border-[#E4D5BC] bg-white/70 backdrop-blur-md sticky top-0 z-20">
        <Link href="/">
          <Logo variant="dark" />
        </Link>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
          <ShieldCheck className="w-4 h-4 text-emerald-700" />
          {profile.is_verified ? "Verified Artisan Profile" : "Under Admin Review"}
        </span>
      </header>

      {/* Main Profile Container */}
      <main className="max-w-4xl mx-auto p-4 md:p-8 space-y-6">
        {/* Hero Card */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E4D5BC] shadow-lg flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
          <div className="w-24 h-24 rounded-3xl overflow-hidden border-4 border-white shadow-md bg-amber-50 shrink-0 flex items-center justify-center">
            {profile.avatar_url ? (
              <Image
                src={profile.avatar_url}
                alt={profile.display_name}
                width={96}
                height={96}
                className="w-full h-full object-cover"
                unoptimized
              />
            ) : (
              <span className="text-3xl font-serif text-[#103B24]">🔨</span>
            )}
          </div>

          <div className="space-y-2 grow">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h1 className="text-2xl sm:text-3xl font-serif text-[#103B24]">
                {profile.display_name}
              </h1>
              <span className="px-3 py-1 rounded-full bg-[#103B24] text-[#CDE447] text-xs font-bold self-center sm:self-auto">
                {profile.occupation || "Artisan"}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 text-xs text-[#103B24]/75">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#C56317]" /> {profile.general_location || "India"}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-emerald-700" /> {profile.experience_years || "0 Years"} Experience
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" /> ID: {profile.id}
              </span>
            </div>

            <p className="text-xs text-[#103B24]/80 leading-relaxed pt-1">
              {profile.about_me || profile.introduction || `Professional ${profile.occupation} registered on KaushalTrace.`}
            </p>
          </div>
        </div>

        {/* 3 Metric Summary Boxes - Real Data Starting from 0 */}
        <div className="grid grid-cols-3 gap-3">
          <div className="p-4 rounded-2xl bg-white border border-[#E4D5BC] text-center shadow-xs">
            <div className="text-xl sm:text-2xl font-bold text-[#103B24]">{totalRecords}</div>
            <div className="text-xs text-[#103B24]/70">Documented Projects</div>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-[#E4D5BC] text-center shadow-xs">
            <div className="text-xl sm:text-2xl font-bold text-[#C56317]">{profile.service_skills?.length || 0}</div>
            <div className="text-xs text-[#103B24]/70">Verified Skills</div>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-[#E4D5BC] text-center shadow-xs">
            <div className="text-xl sm:text-2xl font-bold text-emerald-700">{profile.is_verified ? "100%" : "Pending"}</div>
            <div className="text-xs text-[#103B24]/70">Authentic Proof</div>
          </div>
        </div>

        {/* Verified Craft Skills */}
        {profile.service_skills && profile.service_skills.length > 0 && (
          <div className="p-6 rounded-3xl bg-white border border-[#E4D5BC] shadow-xs space-y-3">
            <h2 className="text-base font-serif text-[#103B24] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              <span>Registered Craft Skills & Specialties</span>
            </h2>
            <div className="flex flex-wrap gap-2">
              {profile.service_skills.map((skill: string) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 rounded-full bg-[#FAF5ED] text-[#103B24] text-xs font-semibold border border-[#E4D5BC] flex items-center gap-1.5 shadow-2xs"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                  <span>{skill}</span>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Work Evidence Highlights */}
        <div className="p-6 rounded-3xl bg-white border border-[#E4D5BC] shadow-xs space-y-4">
          <h2 className="text-lg font-serif text-[#103B24]">Recent Work Highlights</h2>
          {records.length === 0 ? (
            <div className="py-8 rounded-2xl bg-[#FAF5ED]/50 border border-dashed border-[#E4D5BC] text-center space-y-1">
              <Inbox className="w-8 h-8 text-[#103B24]/40 mx-auto" />
              <p className="text-xs font-bold text-[#103B24]">No documented projects yet</p>
              <p className="text-[11px] text-[#103B24]/60">Projects logged by this craftsman will appear here with authentic proof of work.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {records.slice(0, 3).map((r) => (
                <div key={r.id} className="p-3 rounded-2xl bg-[#FAF5ED] border border-[#E4D5BC] space-y-1">
                  <h4 className="font-bold text-xs text-[#103B24]">{r.work_title}</h4>
                  <p className="text-[10px] text-[#103B24]/60">{r.description || "Carpentry job"}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <footer className="p-6 text-center text-xs text-[#103B24]/60 border-t border-[#E4D5BC] mt-12">
        Powered by KaushalTrace • Verified Proof of Work Platform
      </footer>
    </div>
  );
}
