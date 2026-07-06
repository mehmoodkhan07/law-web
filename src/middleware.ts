import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isAdminRoute = pathname.startsWith("/admin");
  const isPortalRoute = pathname.startsWith("/portal");

  if (!isAdminRoute && !isPortalRoute) {
    return NextResponse.next();
  }

  const tokenCookie = request.cookies.get("session_token");
  const token = tokenCookie?.value;

  if (!token) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  try {
    const parts = token.split(".");
    if (parts.length !== 3) throw new Error("Invalid token structure");

    // Safely decode Base64URL (JWT uses base64url, not standard base64)
    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64 + "==".slice(0, (4 - (base64.length % 4)) % 4);
    const payloadJson = atob(padded);
    const payload = JSON.parse(payloadJson);

    if (payload.exp && Date.now() >= payload.exp * 1000) {
      throw new Error("Token expired");
    }

    const { role } = payload;

    if (isAdminRoute) {
      const allowedAdminRoles = [
        "SuperAdmin",
        "ManagingPartner",
        "Attorney",
        "Paralegal",
        "Receptionist",
        "Marketing",
        "Editor",
      ];
      if (!allowedAdminRoles.includes(role)) {
        return NextResponse.redirect(new URL("/portal/dashboard", request.url));
      }
    }

    return NextResponse.next();
  } catch {
    const response = NextResponse.redirect(new URL("/login", request.url));
    response.cookies.delete("session_token");
    return response;
  }
}

export const config = {
  matcher: ["/admin/:path*", "/portal/:path*"],
};
