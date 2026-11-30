import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { ADMIN_SESSION_COOKIE, validAdminSession } from '@/lib/services/admin-session';

const WORKER_PROTECTED_ROUTES = [
  '/dashboard',
  '/profile',
  '/records',
  '/skills',
  '/evidence',
  '/voice',
  '/settings',
  '/share',
  '/skilltrace',
];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. Protect all /admin routes except /admin/login
  if (pathname === '/admin' || pathname.startsWith('/admin/')) {
    const isAdmin = validAdminSession(request.cookies.get(ADMIN_SESSION_COOKIE)?.value);
    if (pathname === '/admin/login' || pathname.startsWith('/admin/login/')) {
      // If already logged in as admin and visiting /admin/login, redirect to /admin
      if (isAdmin) {
        return NextResponse.redirect(new URL('/admin', request.url));
      }
      return NextResponse.next();
    }

    // Check for valid admin session cookie
    if (!isAdmin) {
      const loginUrl = new URL('/admin/login', request.url);
      loginUrl.searchParams.set('from', pathname);
      return NextResponse.redirect(loginUrl);
    }
    return NextResponse.next();
  }

  // Protect worker dashboard and artisan feature routes.
  const artisanCookie = request.cookies.get('kt_artisan_session');
  const hasArtisanSession = Boolean(artisanCookie?.value && artisanCookie.value.trim().length > 0);
  const isWorkerRoute = WORKER_PROTECTED_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );

  if (isWorkerRoute) {
    if (!hasArtisanSession) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('from', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/admin/:path*',
    '/dashboard/:path*',
    '/profile/:path*',
    '/records/:path*',
    '/skills/:path*',
    '/evidence/:path*',
    '/voice/:path*',
    '/settings/:path*',
    '/share/:path*',
    '/skilltrace/:path*',
  ],
};
