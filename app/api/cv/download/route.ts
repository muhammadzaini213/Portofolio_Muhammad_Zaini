import { prisma } from "@/lib/prisma";

const BUCKET_PATH = "/storage/v1/object/public/portfolio-assets/files/";

export async function GET() {
  const profile = await prisma.profile.findUnique({
    where: { id: 1 },
    select: { cvPdfUrl: true },
  });

  if (!profile?.cvPdfUrl || !process.env.NEXT_PUBLIC_SUPABASE_URL) {
    return new Response("CV not found", { status: 404 });
  }

  const supabaseUrl = new URL(process.env.NEXT_PUBLIC_SUPABASE_URL);
  let cvUrl: URL;
  try {
    cvUrl = new URL(profile.cvPdfUrl);
  } catch {
    return new Response("CV not found", { status: 404 });
  }

  if (
    cvUrl.origin !== supabaseUrl.origin ||
    !cvUrl.pathname.startsWith(BUCKET_PATH)
  ) {
    return new Response("CV not found", { status: 404 });
  }

  const fileResponse = await fetch(cvUrl, { redirect: "error" });

  if (!fileResponse.ok || !fileResponse.body) {
    return new Response("Unable to download CV", { status: 502 });
  }

  return new Response(fileResponse.body, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="cv-resume.pdf"',
      "Cache-Control": "public, max-age=3600",
    },
  });
}
