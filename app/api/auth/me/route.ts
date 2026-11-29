import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { AuthService } from '@/lib/services/auth.service';

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('kt_artisan_session')?.value;
    const user = AuthService.getCurrentUser(token);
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
    const cookieStore = await cookies();
    const token = artisanId || cookieStore.get('kt_artisan_session')?.value;
    const user = AuthService.getCurrentUser(token);
    return NextResponse.json({ success: true, user });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
