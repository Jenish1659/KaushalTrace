import { NextResponse } from 'next/server';
import { AuthService } from '@/lib/services/auth.service';

export async function GET() {
  try {
    const user = AuthService.getCurrentUser();
    return NextResponse.json({ success: true, user });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { artisanId } = body;
    if (artisanId) {
      AuthService.setCurrentSession(artisanId);
    }
    const user = AuthService.getCurrentUser();
    return NextResponse.json({ success: true, user });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
