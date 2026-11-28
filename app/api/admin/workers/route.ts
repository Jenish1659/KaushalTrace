import { NextResponse } from 'next/server';
import { ProfileService } from '@/lib/services/profile.service';

export async function GET() {
  try {
    const workers = await ProfileService.getAllWorkers();
    return NextResponse.json({ success: true, data: workers });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const registered = await ProfileService.registerWorker(body);
    return NextResponse.json({ success: true, data: registered });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}

export async function PATCH(req: Request) {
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
