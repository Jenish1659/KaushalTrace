import "server-only";
import { WorkRecordService } from "./work-record.service";
import { ProfileService } from "./profile.service";
import type { WorkerDashboardStats } from "@/types/worker-dashboard";

export async function getWorkerStats(workerId: string, { dashboard = false } = {}): Promise<WorkerDashboardStats> {
  const profileRequest = ProfileService.getProfile(workerId);
  const loadRecords = () => WorkRecordService.getAll(undefined, undefined, workerId);
  const recordsRequest = dashboard
    ? profileRequest.then((profile) => profile.is_verified ? loadRecords() : [])
    : loadRecords();
  const [records, profile] = await Promise.all([
    recordsRequest,
    profileRequest,
  ]);

  // Dynamic calculations from authentic database records
  const recordsCount = records.length;
  
  // Calculate dynamic earnings from verified records
  const totalEarnings = records
    .filter((r) => r.record_status === 'verified')
    .reduce((sum, r: any) => sum + (Number(r.earnings) || 0), 0);

  // Dynamic performance breakdown
  const categoryCounts: Record<string, number> = {};
  records.forEach((r) => {
    const cat = r.work_type || 'Other Work';
    categoryCounts[cat] = (categoryCounts[cat] || 0) + 1;
  });

  const categoryColorMap: Record<string, string> = {
    'Furniture Repair': '#103B24',
    'Table Assembly': '#7FA628',
    'Wood Cutting': '#C56317',
    'Installation': '#B84A29',
    'Other Work': '#CCA046',
  };

  const categoriesOrder = ['Furniture Repair', 'Table Assembly', 'Wood Cutting', 'Installation', 'Other Work'];

  const performanceBreakdown = categoriesOrder.map((name) => {
    const count = categoryCounts[name] || 0;
    const calculatedPct = recordsCount > 0 ? Math.round((count / recordsCount) * 100) : 0;
    return {
    name,
    pct: calculatedPct,
    color: categoryColorMap[name] || '#103B24',
      count,
    };
  });

  // Real active projects derived from pending/in-progress records
  const activeProjects = records
    .filter((r) => r.record_status === 'needs_review' || r.record_status === 'draft')
    .slice(0, 3)
    .map((r) => ({
      id: r.id,
      title: r.work_title,
      desc: r.description || 'Carpentry work in progress',
      progress: r.record_status === 'needs_review' ? 80 : 40,
      status: r.record_status === 'needs_review' ? 'Under Review' : 'In Progress',
      image: r.evidence_images?.[0] || (r as typeof r & { evidence_photos?: string[] }).evidence_photos?.[0] ||
        r.thumbnail || '/images/dashboard/project-dining-table.png',
    }));

  // Real appointments and messages initialized cleanly
  const upcomingAppointments: any[] = [];
  const recentMessages: any[] = [];

  const verifiedSkillsCount = profile.service_skills?.length || profile.skillsCount || 0;

  return {
    profileName: profile.display_name?.split(' ')[0] || 'Artisan',
    fullName: profile.display_name,
    avatarUrl: profile.avatar_url || profile.profile_photo_path || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(profile.display_name || 'Artisan')}`,
    occupation: profile.occupation || 'Carpenter',
    isVerified: !!profile.is_verified,
    artisanId: profile.id,
    email: profile.contact_email,
    phone: profile.contact_phone ?? undefined,
    totalEarnings,
    recordsCount,
    verifiedSkillsCount,
    appointmentsCount: upcomingAppointments.length,
    activeProjects,
    performanceBreakdown,
    upcomingAppointments,
    recentMessages,
  };
}
