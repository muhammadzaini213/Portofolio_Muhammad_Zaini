import type { MetadataRoute } from "next";
import { CATEGORIES, projectListHref } from "@/lib/category";
import { prisma } from "@/lib/prisma";
import { SITE_URL } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, articles] = await Promise.all([
    prisma.project.findMany({ select: { slug: true }, orderBy: { createdAt: "desc" } }),
    prisma.article.findMany({
      where: { published: true },
      select: { slug: true, updatedAt: true },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  return [
    { url: SITE_URL, priority: 1 },
    ...CATEGORIES.map((c) => ({ url: `${SITE_URL}${projectListHref(c.id)}`, priority: 0.8 })),
    { url: `${SITE_URL}/articles`, priority: 0.8 },
    { url: `${SITE_URL}/certificates`, priority: 0.8 },
    ...projects.map((p) => ({ url: `${SITE_URL}/projects/${p.slug}`, priority: 0.7 })),
    ...articles.map((a) => ({
      url: `${SITE_URL}/articles/${a.slug}`,
      lastModified: a.updatedAt,
      priority: 0.7,
    })),
  ];
}
