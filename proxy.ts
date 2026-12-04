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

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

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
