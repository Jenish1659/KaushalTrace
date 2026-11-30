import { privateAdminJson, requireAdminApi } from '@/lib/services/admin-access';
import { WorkRecordService } from '@/lib/services/work-record.service';
import { supabaseAdmin } from '@/lib/supabase/admin';

export async function GET() {
  const denied = await requireAdminApi();
  if (denied) return denied;

  const records = await WorkRecordService.getAll();

  let totalWorkers = 0; // Starts at 0
  if (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY !== 'public-anon-key-placeholder') {
    try {
      const { count } = await supabaseAdmin.from('worker_profiles').select('*', { count: 'exact', head: true });
      totalWorkers = count || 0;
    } catch {}
  }

  const approvedCount = records.filter((r) => r.record_status === 'verified').length;
  const underReviewCount = records.filter((r) => r.record_status === 'needs_review').length;
  const flaggedCount = records.filter((r) => r.risk_flag === 'High' || r.risk_flag === 'Medium').length;
  const draftCount = records.filter((r) => r.record_status === 'draft').length;
  const totalRecords = records.length;

  const flaggedRecords = records
    .filter((r) => r.risk_flag === 'High' || r.risk_flag === 'Medium')
    .map((r) => ({
      id: r.id,
      worker: r.worker_profile_id || 'Registered Worker',
      skill: r.work_type || 'Carpentry',
      issue: r.risk_flag === 'High' ? 'High risk review' : 'Flagged detail check',
      issueColor: r.risk_flag === 'High' ? 'bg-rose-100 text-rose-800 border-rose-200' : 'bg-amber-100 text-[#C56317] border-amber-200',
      submitted: r.created_at ? new Date(r.created_at).toLocaleDateString() : 'Recent',
    }));

  return privateAdminJson({
    success: true,
    data: {
      totalWorkers,
      pendingReviews: underReviewCount,
      pendingVerifications: underReviewCount,
      activeProfiles: 0,
      totalRecords,
      recordStatusDistribution: {
        approved: approvedCount,
        underReview: underReviewCount,
        flagged: flaggedCount,
        draft: draftCount,
        total: totalRecords,
      },
      flaggedRecords,
      workerGrowth: [],
    },
  });
}
