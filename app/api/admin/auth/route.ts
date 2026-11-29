import { NextResponse } from 'next/server';

const ADMIN_CREDENTIALS = {
  usernames: ['admin', 'admin@kaushaltrace.org', 'superadmin'],
  password: process.env.ADMIN_PASSWORD || 'admin123',
};

// GET: Check active admin session
export async function GET(req: Request) {
  try {
    const cookieHeader = req.headers.get('cookie') || '';
    const hasAdminCookie = cookieHeader
      .split(';')
      .some((c) => c.trim().startsWith('kt_admin_session=authenticated'));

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
    const isUsernameValid = ADMIN_CREDENTIALS.usernames.some(
      (u) => u.toLowerCase() === cleanUsername
    );
    const isPasswordValid = String(password) === ADMIN_CREDENTIALS.password;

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

    // Set secure admin session cookie (valid for 24 hours)
    response.cookies.set({
      name: 'kt_admin_session',
      value: 'authenticated',
      path: '/',
      httpOnly: false, // Accessible to client-side checks and middleware
      sameSite: 'lax',
      maxAge: 60 * 60 * 24, // 24 hours
    });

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
    name: 'kt_admin_session',
    value: '',
    path: '/',
    maxAge: 0,
  });

  return response;
}
