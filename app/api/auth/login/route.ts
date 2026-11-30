import { NextResponse } from 'next/server';
import { AuthService } from '@/lib/services/auth.service';
import { setAdminSession } from '@/lib/services/admin-session';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { identifier, password, rememberMe } = body;

    if (!identifier || !password) {
      return NextResponse.json(
        { success: false, error: 'Please enter your Email / Artisan ID and Password.' },
        { status: 400 }
      );
    }

    const user = AuthService.login(identifier, password);
    const response = NextResponse.json({ success: true, user });

    // Cookie options: If rememberMe is true, persist for 30 days.
    // If rememberMe is false, omit maxAge so it is a true Session Cookie (expires on browser close).
    const cookieOptions = rememberMe
      ? { path: '/', httpOnly: false, sameSite: 'lax' as const, maxAge: 30 * 24 * 60 * 60 }
      : { path: '/', httpOnly: false, sameSite: 'lax' as const };

    // Set authenticated session cookie
    if ('role' in user && user.role === 'admin') {
      setAdminSession(response, cookieOptions.maxAge);
    } else if ('artisanId' in user) {
      response.cookies.set('kt_artisan_session', user.artisanId, cookieOptions);
      response.cookies.set('kt_user_id', user.id, cookieOptions);
    }

    return response;
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Incorrect Email / Artisan ID or password.' },
      { status: 401 }
    );
  }
}
