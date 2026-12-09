import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { resourceMounts } from "@/content/resource-mounts.mjs";

const mountedPrefixes = resourceMounts.map(({ slug }) => `/resources/${slug}`);

export function middleware(request: NextRequest) {
  const host = request.headers.get("host") || "";
  // Use the raw URL: request.nextUrl normalises trailing slashes, which is exactly what we manage here.
  const raw = new URL(request.url);
  const { pathname, search } = raw;

  // Enforce canonical www domain
  if (host === "jerrymelvinj.com") {
    return NextResponse.redirect(`https://www.jerrymelvinj.com${pathname}${search}`, 301);
  }

  // Proxied resources (e.g. /resources/ui-ux-made-easy/) are static sites whose
  // relative links need the trailing slash: add it, and leave everything below alone.
  for (const prefix of mountedPrefixes) {
    if (pathname === prefix) {
      return NextResponse.redirect(new URL(`${prefix}/${search}`, raw), 308);
    }
    if (pathname.startsWith(`${prefix}/`)) {
      return NextResponse.next();
    }
  }

  // Everywhere else keep Next's default: strip the trailing slash (/resources/ -> /resources)
  if (pathname.length > 1 && pathname.endsWith("/")) {
    return NextResponse.redirect(new URL(`${pathname.replace(/\/+$/, "")}${search}`, raw), 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except Next internals and favicon.
     */
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
