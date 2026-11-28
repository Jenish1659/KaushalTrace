import { NextResponse } from 'next/server';
import { ProfileService } from '@/lib/services/profile.service';

export async function GET() {
  const profile = await ProfileService.getProfile();
  return NextResponse.json({ success: true, data: profile });
}

export async function PATCH(req: Request) {
  try {
    const updates = await req.json();
    const updated = await ProfileService.updateProfile(updates);
    return NextResponse.json({ success: true, data: updated });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const updated = await ProfileService.updateProfile(data);
    return NextResponse.json({ success: true, data: updated });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
