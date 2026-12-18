import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const adminRoutes = ["/admin"];
const userRoutes = ["/user"];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const role = request.cookies.get("role")?.value;
  const isAdminRoute = adminRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );
  const isUserRoute = userRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );

  if (isAdminRoute && role !== "admin") {
    const destination = new URL(role ? "/" : "/login", request.url);
    destination.searchParams.set("error", "unauthorized_admin");
    return NextResponse.redirect(destination);
  }
  if (isUserRoute && role !== "user") {
    const destination = new URL(role ? "/" : "/login", request.url);
    destination.searchParams.set("error", "unauthorized_user");
    return NextResponse.redirect(destination);
  }
  return NextResponse.next();
}

export const config = { matcher: ["/admin/:path*", "/user/:path*"] };
