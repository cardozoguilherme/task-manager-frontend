import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Full authentication check is done client-side
  // in the pages, since we use localStorage which is not available on the server
  // This middleware just allows all routes and pages do the verification
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
