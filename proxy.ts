
import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Authentication cookies
  const consumerToken = request.cookies.get("authToken")?.value;
  const adminToken = request.cookies.get("departmentAccessToken")?.value;

  // Admin Dashboard Protection
  if (pathname.startsWith("/admin")) {
    if (!adminToken) {
      return NextResponse.redirect(new URL("/", request.url));
    }

    // Consumer cannot access Admin Dashboard
    if (consumerToken && !adminToken) {
      return NextResponse.redirect(new URL("/consent", request.url));
    }
  }

  // Consumer Dashboard Protection
  if (pathname.startsWith("/consent")) {
    if (!consumerToken) {
      return NextResponse.redirect(new URL("/", request.url));
    }

    // Admin cannot access Consumer Dashboard
    if (adminToken && !consumerToken) {
      return NextResponse.redirect(new URL("/admin", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/consent/:path*"],
};
