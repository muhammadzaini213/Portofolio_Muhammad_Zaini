// lib/order.ts
import type { Prisma } from "@prisma/client"

// Yang belum pernah diurutkan punya position 0, jadi muncul paling atas, terbaru lebih dulu.

/** Urutan project di seluruh situs; diatur per kategori. */
export const PROJECT_ORDER: Prisma.ProjectOrderByWithRelationInput[] = [
  { category: "asc" },
  { position: "asc" },
  { createdAt: "desc" },
]

/** Urutan artikel di seluruh situs. */
export const ARTICLE_ORDER: Prisma.ArticleOrderByWithRelationInput[] = [
  { position: "asc" },
  { createdAt: "desc" },
]
