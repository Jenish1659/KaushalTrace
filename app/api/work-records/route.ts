import { NextResponse } from 'next/server';
import { WorkRecordService } from '@/lib/services/work-record.service';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const status = searchParams.get('status') || undefined;
  const search = searchParams.get('search') || undefined;

  const records = await WorkRecordService.getAll(status, search);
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
