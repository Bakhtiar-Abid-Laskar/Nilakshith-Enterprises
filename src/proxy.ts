import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { buildGoneResponse } from '@/lib/goneResponse';

const GONE_PATHS = new Set([
  '/broadband',
  '/broadband.html',
  '/blog/fiber-broadband-vs-mobile-hotspot-silchar',
  '/blog/fiber-broadband-vs-mobile-hotspot-silchar.html',
]);

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (GONE_PATHS.has(pathname)) {
    return buildGoneResponse();
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/broadband',
    '/broadband.html',
    '/blog/fiber-broadband-vs-mobile-hotspot-silchar',
    '/blog/fiber-broadband-vs-mobile-hotspot-silchar.html',
  ],
};
