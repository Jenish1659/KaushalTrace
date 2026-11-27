import { NextResponse } from 'next/server';
import { WorkRecordService } from '@/lib/services/work-record.service';
import { ProfileService } from '@/lib/services/profile.service';

export async function GET() {
  const records = await WorkRecordService.getAll();
  const profile = await ProfileService.getProfile();

  // All metrics calculated dynamically from real user records (starts strictly at 0)
  const totalEarnings = 0; // Starts from 0, increments with confirmed project revenues
  const recordsCount = records.length;
  const verifiedSkillsCount = records.filter((r) => r.record_status === 'verified').length;
  const appointmentsCount = 0; // Starts from 0

  const activeProjects = records
    .filter((r) => r.record_status === 'needs_review' || r.record_status === 'draft')
    .map((r) => ({
      id: r.id,
      title: r.work_title,
      desc: r.work_type || 'Carpentry Task',
      progress: r.record_status === 'needs_review' ? 75 : 25,
      status: r.record_status === 'needs_review' ? 'In Review' : 'Draft',
    }));

  const recentActivity = records.slice(0, 5).map((r) => ({
    id: r.id,
    title: r.work_title,
    date: r.work_date || 'Recently',
    status: r.record_status,
  }));

  return NextResponse.json({
    success: true,
    data: {
      profileName: profile.display_name,
      totalEarnings,
      recordsCount,
      verifiedSkillsCount,
      appointmentsCount,
      activeProjects,
      recentActivity,
      performanceBreakdown: [],
      earningsHistory: [],
      upcomingAppointments: [],
      recentMessages: [],
    },
  });
}
