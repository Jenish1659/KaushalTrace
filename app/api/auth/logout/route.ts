import { NextResponse } from 'next/server';
import { AuthService } from '@/lib/services/auth.service';

export async function POST() {
  try {
    AuthService.logout();
    const response = NextResponse.json({ success: true, message: 'Logged out successfully.' });
    response.cookies.set('kt_artisan_session', '', { path: '/', maxAge: 0 });
    response.cookies.set('kt_user_id', '', { path: '/', maxAge: 0 });
    response.cookies.set('kt_admin_session', '', { path: '/', maxAge: 0 });
    return response;
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
