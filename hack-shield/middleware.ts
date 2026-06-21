import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

// Middleware is completely disabled to prevent redirect loops
export function middleware(request: NextRequest) {
  // Allow all requests to pass through without redirects
  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|public/).*)"],
}
