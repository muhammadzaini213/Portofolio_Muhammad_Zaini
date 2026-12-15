import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

// File statis (google verification, robots.txt, sitemap, dll) tidak boleh di-rewrite
const PUBLIC_FILE = /\.(?:html|txt|xml|webmanifest|json|ico|svg|png|jpg|jpeg|gif|webp|avif|css|js|map|woff2?|ttf)$/i;

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Skip middleware untuk file statis di /public
  if (
    pathname.startsWith("/_next") ||
    pathname === "/favicon.ico" ||
    PUBLIC_FILE.test(pathname)
  ) {
    return NextResponse.next();
  }

  let supabaseResponse = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          supabaseResponse = NextResponse.next({
            request,
          });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const isAdminRoute = pathname.startsWith("/admin");

  if (isAdminRoute) {
    if (!user) {
      const url = request.nextUrl.clone();
      url.pathname = "/login";
      return NextResponse.redirect(url);
    }

    const isAdmin = user?.app_metadata?.role === "admin";

    if (!isAdmin) {
      const url = request.nextUrl.clone();
      url.pathname = "/";
      return NextResponse.redirect(url);
    }
  }

  // Catch-all: rewrite unknown routes to not-found page
  const validRoutes = ["/", "/projects", "/articles", "/login"];
  const isDynamicRoute =
    pathname.startsWith("/projects/") ||
    pathname.startsWith("/articles/") ||
    pathname.startsWith("/admin/") ||
    pathname.startsWith("/api/");

  if (!isAdminRoute && !isDynamicRoute && !validRoutes.includes(pathname)) {
    const url = request.nextUrl.clone();
    url.pathname = "/_not-found";
    return NextResponse.rewrite(url);
  }

  return supabaseResponse;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|.*\\.(?:html|txt|xml|webmanifest|json|ico|svg|png|jpg|jpeg|gif|webp|avif|css|js|map|woff2?|ttf)$).*)",
  ],
};