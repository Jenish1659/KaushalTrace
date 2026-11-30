import { privateAdminJson, requireAdminApi } from '@/lib/services/admin-access';
import { NextResponse } from 'next/server';
import { ProfileService } from '@/lib/services/profile.service';

export async function GET() {
  const denied = await requireAdminApi();
  if (denied) return denied;

  try {
    const workers = await ProfileService.getAllWorkers();
    return privateAdminJson({ success: true, data: workers });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const denied = await requireAdminApi();
  if (denied) return denied;

  try {
    const body = await req.json();
    const registered = await ProfileService.registerWorker(body);
    return NextResponse.json({ success: true, data: registered });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}

export async function PATCH(req: Request) {
  const denied = await requireAdminApi();
  if (denied) return denied;

  try {
    const body = await req.json();
    const { id, is_verified } = body;
    if (!id) {
      return NextResponse.json({ success: false, error: 'Worker ID is required' }, { status: 400 });
    }
    const updated = await ProfileService.verifyWorker(id, is_verified ?? true);
    if (!updated) {
      return NextResponse.json({ success: false, error: 'Worker not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
