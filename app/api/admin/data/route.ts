import { privateAdminJson, requireAdminApi } from '@/lib/services/admin-access';
import { NextResponse } from 'next/server';
import { AdminService } from '@/lib/services/admin.service';
import { ProfileService } from '@/lib/services/profile.service';
import { getAdminWorkers } from '@/lib/services/admin-workers';

export async function GET(req: Request) {
  const denied = await requireAdminApi();
  if (denied) return denied;

  const { searchParams } = new URL(req.url);
  const resource = searchParams.get('resource');

  if (resource === 'skills' || !resource) {
    AdminService.syncSkillUsage(ProfileService.getWorkersStore());
  }

  switch (resource) {
    case 'workers':
      return privateAdminJson({ success: true, data: await getAdminWorkers() });
    case 'records':
      return privateAdminJson({ success: true, data: AdminService.records });
    case 'verification':
      return privateAdminJson({ success: true, data: AdminService.verificationRequests });
    case 'evidence':
      return privateAdminJson({ success: true, data: AdminService.evidenceItems });
    case 'skills':
      return privateAdminJson({ success: true, data: AdminService.skills });
    case 'shares':
      return privateAdminJson({ success: true, data: AdminService.shareLinks });
    case 'settings':
      return privateAdminJson({ success: true, data: AdminService.settings });
    default:
      return privateAdminJson({
        success: true,
        data: {
          workers: AdminService.workers,
          records: AdminService.records,
          verification: AdminService.verificationRequests,
          evidence: AdminService.evidenceItems,
          skills: AdminService.skills,
          shares: AdminService.shareLinks,
          settings: AdminService.settings,
        },
      });
  }
}

export async function PATCH(req: Request) {
  const denied = await requireAdminApi();
  if (denied) return denied;

  try {
    const body = await req.json();
    const { resource, id, updates } = body;

    if (!resource || !updates) {
      return NextResponse.json({ success: false, error: 'Resource and updates required' }, { status: 400 });
    }

    let updated = null;
    switch (resource) {
      case 'worker':
        updated = AdminService.updateWorker(id, updates);
        break;
      case 'record':
        updated = AdminService.updateRecord(id, updates);
        break;
      case 'verification':
        updated = AdminService.updateVerification(id, updates);
        break;
      case 'evidence':
        updated = AdminService.updateEvidence(id, updates);
        break;
      case 'skill':
        if (updates.status === 'Banned') {
          updated = AdminService.banSkill(id, updates.bannedReason);
        } else if (updates.status === 'Active') {
          updated = AdminService.unbanSkill(id);
        } else {
          updated = AdminService.updateSkill(id, updates);
        }
        break;
      case 'share':
        updated = AdminService.updateShare(id, updates);
        break;
      case 'settings':
        updated = AdminService.updateSettings(updates);
        break;
      default:
        return NextResponse.json({ success: false, error: 'Unknown resource' }, { status: 400 });
    }

    return NextResponse.json({ success: true, data: updated });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const denied = await requireAdminApi();
  if (denied) return denied;

  try {
    const body = await req.json();
    const { resource, item } = body;

    if (resource === 'evidence') {
      const created = AdminService.addEvidence(item);
      return NextResponse.json({ success: true, data: created });
    }
    if (resource === 'skill') {
      const created = AdminService.addSkill(item);
      return NextResponse.json({ success: true, data: created });
    }

    return NextResponse.json({ success: false, error: 'Unsupported POST resource' }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const denied = await requireAdminApi();
  if (denied) return denied;

  try {
    const { searchParams } = new URL(req.url);
    const resource = searchParams.get('resource');
    if (resource === 'skills') {
      AdminService.clearSkills();
      return NextResponse.json({ success: true, message: 'Skills catalogue cleared to zero data.' });
    }
    return NextResponse.json({ success: false, error: 'Unsupported DELETE resource' }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
