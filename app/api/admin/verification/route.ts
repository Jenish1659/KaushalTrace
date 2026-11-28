import { NextResponse } from 'next/server';
import { ProfileService } from '@/lib/services/profile.service';
import { WorkRecordService } from '@/lib/services/work-record.service';

interface VerificationItem {
  id: string;
  type: 'worker' | 'record';
  workerName: string;
  trade: string;
  skill: string;
  status: 'pending' | 'approved' | 'flagged';
  location: string;
  submittedAt: string;
  notes: string;
  targetId: string;
}

// In-memory verification queue for live decisions
let customQueue: VerificationItem[] = [
  {
    id: 'req-init-1',
    type: 'worker',
    workerName: 'Ramesh Kumar',
    trade: 'Carpentry',
    skill: 'Master Furniture Assembly & Joinery',
    status: 'pending',
    location: 'Jaipur, Rajasthan',
    submittedAt: 'Today',
    notes: 'New carpenter registration requesting profile accreditation and skill certification.',
    targetId: 'wp-primary',
  }
];

export async function GET() {
  const workers = await ProfileService.getAllWorkers();
  const records = await WorkRecordService.getAll();

  // Dynamically sync unverified workers into the queue
  const pendingWorkers = workers.filter((w) => !w.is_verified);
  for (const w of pendingWorkers) {
    if (!customQueue.some((q) => q.targetId === w.id)) {
      customQueue.unshift({
        id: `req-w-${w.id}`,
        type: 'worker',
        workerName: w.display_name,
        trade: w.occupation || 'Carpenter',
        skill: `${w.experience_years || '3'} Years Experience Accreditation`,
        status: 'pending',
        location: w.general_location || 'Jaipur, Rajasthan',
        submittedAt: 'Just now',
        notes: `New carpenter request from ${w.display_name}.`,
        targetId: w.id,
      });
    }
  }

  // Also sync any records in needs_review
  const reviewRecords = records.filter((r) => r.record_status === 'needs_review');
  for (const r of reviewRecords) {
    if (!customQueue.some((q) => q.targetId === r.id)) {
      customQueue.unshift({
        id: `req-r-${r.id}`,
        type: 'record',
        workerName: 'Ramesh Kumar',
        trade: 'Carpentry',
        skill: r.work_title,
        status: 'pending',
        location: r.location || 'Jaipur',
        submittedAt: 'Recent',
        notes: r.description || 'Work record submitted for skill verification.',
        targetId: r.id,
      });
    }
  }

  const pendingCount = customQueue.filter((q) => q.status === 'pending').length;
  const approvedCount = customQueue.filter((q) => q.status === 'approved').length;
  const flaggedCount = customQueue.filter((q) => q.status === 'flagged').length;

  return NextResponse.json({
    success: true,
    data: {
      requests: customQueue,
      stats: {
        pending: pendingCount,
        approved: approvedCount,
        flagged: flaggedCount,
        avgTurnaround: '1.2 hrs',
      },
    },
  });
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const { id, action } = body; // action: 'approve' | 'flag' | 'reject'

    const item = customQueue.find((q) => q.id === id);
    if (!item) {
      return NextResponse.json({ success: false, error: 'Request not found' }, { status: 404 });
    }

    if (action === 'approve') {
      item.status = 'approved';
      if (item.type === 'worker') {
        await ProfileService.verifyWorker(item.targetId, true);
      }
    } else if (action === 'flag') {
      item.status = 'flagged';
    } else if (action === 'reject') {
      customQueue = customQueue.filter((q) => q.id !== id);
    }

    return NextResponse.json({ success: true, data: item });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
