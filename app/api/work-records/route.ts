import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { WorkRecordService } from '@/lib/services/work-record.service';
import { getWorkerSession } from '@/lib/services/worker-session';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  if (id) {
    const worker = await getWorkerSession();
    if (!worker) {
      return NextResponse.json({ success: false, error: 'Sign in to view this record.' }, { status: 401 });
    }
    const record = await WorkRecordService.getById(id, worker.artisanId);
    if (!record) {
      return NextResponse.json({ success: false, error: 'Record not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: record }, {
      headers: { 'Cache-Control': 'private, no-store' },
    });
  }

  const status = searchParams.get('status') || undefined;
  const search = searchParams.get('search') || undefined;
  const cookieStore = await cookies();
  const workerId = searchParams.get('workerId') || cookieStore.get('kt_artisan_session')?.value || undefined;

  const records = await WorkRecordService.getAll(status, search, workerId);
  return NextResponse.json({ success: true, data: records });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const created = await WorkRecordService.create(body);
    return NextResponse.json({ success: true, data: created });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const { id, ...updates } = body;
    if (!id) {
      return NextResponse.json({ success: false, error: 'Missing record id' }, { status: 400 });
    }
    const updated = await WorkRecordService.updateRecord(id, updates);
    if (!updated) {
      return NextResponse.json({ success: false, error: 'Record not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: updated });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ success: false, error: 'Missing record id' }, { status: 400 });
    }
    const deleted = await WorkRecordService.deleteRecord(id);
    return NextResponse.json({ success: deleted });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
