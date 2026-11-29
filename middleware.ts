import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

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

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. Protect all /admin routes except /admin/login
  if (pathname.startsWith('/admin')) {
    const adminCookie = request.cookies.get('kt_admin_session');
    if (pathname === '/admin/login' || pathname.startsWith('/admin/login/')) {
      // If already logged in as admin and visiting /admin/login, redirect to /admin
      if (adminCookie?.value === 'authenticated') {
        return NextResponse.redirect(new URL('/admin', request.url));
      }
      return NextResponse.next();
    }

    // Check for valid admin session cookie
    if (adminCookie?.value !== 'authenticated') {
      const loginUrl = new URL('/admin/login', request.url);
      loginUrl.searchParams.set('from', pathname);
      return NextResponse.redirect(loginUrl);
    }
    return NextResponse.next();
  }

  // 2. Redirect logged-in users visiting auth pages (/login, /signup) to dashboard
  const artisanCookie = request.cookies.get('kt_artisan_session');
  const hasArtisanSession = Boolean(artisanCookie?.value && artisanCookie.value.trim().length > 0);

  if (pathname === '/login' || pathname === '/signup') {
    if (hasArtisanSession) {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }
    return NextResponse.next();
  }

  // 3. Protect all worker dashboard & artisan features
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
    '/login',
    '/signup',
  ],
};
