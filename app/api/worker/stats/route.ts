import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { WorkRecordService } from '@/lib/services/work-record.service';
import { ProfileService } from '@/lib/services/profile.service';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const cookieStore = await cookies();
  const workerId = 
    searchParams.get('artisanId') || 
    cookieStore.get('kt_artisan_session')?.value || 
    cookieStore.get('kt_user_id')?.value || 
    undefined;

  const records = await WorkRecordService.getAll(undefined, undefined, workerId);
  const profile = await ProfileService.getProfile(workerId);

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
      image: (r as any).evidence_photos?.[0] || r.thumbnail || '/images/dashboard/project-dining-table.png',
    }));

  // Real appointments and messages initialized cleanly
  const upcomingAppointments: any[] = [];
  const recentMessages: any[] = [];

  const verifiedSkillsCount = profile.service_skills?.length || profile.skillsCount || 0;

  return NextResponse.json({
    success: true,
    data: {
      profileName: profile.display_name?.split(' ')[0] || 'Artisan',
      fullName: profile.display_name,
      avatarUrl: profile.avatar_url || profile.profile_photo_path || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(profile.display_name || 'Artisan')}`,
      occupation: profile.occupation || 'Carpenter',
      isVerified: !!profile.is_verified,
      artisanId: profile.id,
      email: profile.contact_email,
      phone: profile.contact_phone,
      totalEarnings,
      recordsCount,
      verifiedSkillsCount,
      appointmentsCount: upcomingAppointments.length,
      activeProjects,
      performanceBreakdown,
      upcomingAppointments,
      recentMessages,
    },
  });
}
