import { NextResponse, type NextRequest } from "next/server";

/*
 * True 404s for unknown slugs. With Cache Components, a dynamic route that
 * calls notFound() after its shell has started streaming answers 200 (with
 * noindex). Here every page request is checked against the list of real paths
 * (from /api/known-paths, rebuilt when the CMS changes) and unknown ones get
 * a 404 status. If the list can't be loaded, requests pass through untouched.
 */

let known: { at: number; paths: Set<string> } | null = null;
const TTL_MS = 60_000;

async function knownPaths(origin: string) {
  if (known && Date.now() - known.at < TTL_MS) return known.paths;
  try {
    const res = await fetch(`${origin}/api/known-paths`, { headers: { "x-known-paths": "1" } });
    if (!res.ok) return known?.paths ?? null;
    known = { at: Date.now(), paths: new Set<string>(await res.json()) };
    return known.paths;
  } catch {
    return known?.paths ?? null;
  }
}

export async function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname.replace(/\/+$/, "") || "/";
  const paths = await knownPaths(request.nextUrl.origin);
  if (!paths || paths.has(path)) return NextResponse.next();
  return NextResponse.rewrite(new URL("/not-found-page", request.url), { status: 404 });
}

export const config = {
  // Page routes only: skip Next internals, the CMS, APIs, static files and metadata routes.
  matcher: ["/((?!_next/|api/|admin|not-found-page|brand/|images/|fonts/|media/|.*\\.[a-z0-9]+$).*)"],
};
