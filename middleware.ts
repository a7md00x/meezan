import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Simple check for default language based on header or cookie
  // For V1, we handle the directionality and lang in client stores primarily,
  // but we can set a cookie for server-rendered preferences if needed.
  
  const response = NextResponse.next();
  // if you want to detect Accept-Language headers here, you could
  return response;
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
