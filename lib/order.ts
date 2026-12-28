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

/** Urutan sertifikat di seluruh situs. */
export const CERTIFICATE_ORDER: Prisma.CertificateOrderByWithRelationInput[] = [
  { position: "asc" },
  { issued: "desc" },
  { createdAt: "desc" },
]

/** Urutan tempat di bagian experience. */
export const EXPERIENCE_ORDER: Prisma.ExperienceOrderByWithRelationInput[] = [
  { position: "asc" },
  { createdAt: "desc" },
]

/** Urutan tahap jabatan di satu tempat: selalu yang terbaru di atas. */
export const ROLE_ORDER: Prisma.ExperienceRoleOrderByWithRelationInput[] = [
  { start: "desc" },
  { id: "asc" },
]

/** Urutan pendidikan. */
export const EDUCATION_ORDER: Prisma.EducationOrderByWithRelationInput[] = [
  { position: "asc" },
  { start: "desc" },
]
