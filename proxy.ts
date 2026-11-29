import { NextResponse, type NextRequest } from "next/server"

import { SESSION_COOKIE, verifyToken } from "@/lib/auth/token"

/**
 * Send signed-out visitors from /admin to the sign-in page before anything
 * renders. Pages and Server Actions still check the session themselves.
 */
export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === "/admin/login") return NextResponse.next()
  const token = request.cookies.get(SESSION_COOKIE)?.value
  if (verifyToken(token, Date.now())) return NextResponse.next()
  return NextResponse.redirect(new URL("/admin/login", request.url))
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
}
