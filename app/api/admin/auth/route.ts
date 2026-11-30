import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { ADMIN_SESSION_COOKIE, setAdminSession, validAdminSession } from '@/lib/services/admin-session';
import { adminPasswordMatches } from '@/lib/services/auth.service';

const ADMIN_USERNAMES = ['admin', 'admin@kaushaltrace.org', 'superadmin'];

// GET: Check active admin session
export async function GET() {
  try {
    const cookieStore = await cookies();
    const hasAdminCookie = validAdminSession(cookieStore.get(ADMIN_SESSION_COOKIE)?.value);

    if (hasAdminCookie) {
      return NextResponse.json({
        success: true,
        authenticated: true,
        user: {
          role: 'admin',
          username: 'admin',
          fullName: 'KaushalTrace Administrator',
          email: 'admin@kaushaltrace.org',
        },
      });
    }

    return NextResponse.json({
      success: false,
      authenticated: false,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// POST: Admin Login with Username & Password
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { username, password } = body;

    if (!username || !password) {
      return NextResponse.json(
        { success: false, error: 'Please enter both admin username and password.' },
        { status: 400 }
      );
    }

    const cleanUsername = String(username).trim().toLowerCase();
    const isUsernameValid = ADMIN_USERNAMES.includes(cleanUsername);
    const isPasswordValid = adminPasswordMatches(String(password));

    if (!isUsernameValid || !isPasswordValid) {
      return NextResponse.json(
        { success: false, error: 'Invalid admin username or password. Access denied.' },
        { status: 401 }
      );
    }

    const response = NextResponse.json({
      success: true,
      message: 'Admin authentication successful.',
      user: {
        role: 'admin',
        username: 'admin',
        fullName: 'KaushalTrace Administrator',
        email: 'admin@kaushaltrace.org',
      },
    });

    setAdminSession(response, 60 * 60 * 24);

    return response;
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Authentication failed.' },
      { status: 500 }
    );
  }
}

// DELETE: Admin Logout
export async function DELETE() {
  const response = NextResponse.json({
    success: true,
    message: 'Admin session terminated successfully.',
  });

  // Clear cookie
  response.cookies.set({
    name: ADMIN_SESSION_COOKIE,
    value: '',
    path: '/',
    maxAge: 0,
  });

  return response;
}
