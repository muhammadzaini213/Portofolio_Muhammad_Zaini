import { middleware } from "@/utils/supabase/middleware";
export default middleware;

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|.*\\.(?:html|txt|xml|webmanifest|json|ico|svg|png|jpg|jpeg|gif|webp|avif|css|js|map|woff2?|ttf)$).*)",
  ],
};