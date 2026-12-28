// app/admin/reorder.ts
"use server"

import { requireAdmin } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { Prisma } from "@prisma/client"
import { revalidatePath } from "next/cache"

type Result = { success: boolean }

async function savePositions(table: Prisma.Sql, ids: string[]): Promise<Result> {
  if (!Array.isArray(ids) || !ids.every((id) => typeof id === "string")) return { success: false }

  try {
    // SQL langsung: satu query untuk semua baris, dan updatedAt artikel tidak ikut berubah
    await prisma.$executeRaw`
      UPDATE ${table} AS t
      SET "position" = o.position
      FROM unnest(${ids}::text[]) WITH ORDINALITY AS o(id, position)
      WHERE t.id = o.id
    `
  } catch (err) {
    console.error(err)
    return { success: false }
  }

  revalidatePath("/", "layout")
  return { success: true }
}

/** Simpan urutan satu kategori project: posisi mengikuti urutan id. */
export async function reorderProjects(ids: string[]): Promise<Result> {
  await requireAdmin()
  return savePositions(Prisma.sql`"Project"`, ids)
}

/** Simpan urutan artikel: posisi mengikuti urutan id. */
export async function reorderArticles(ids: string[]): Promise<Result> {
  await requireAdmin()
  return savePositions(Prisma.sql`"Article"`, ids)
}

/** Simpan urutan sertifikat: posisi mengikuti urutan id. */
export async function reorderCertificates(ids: string[]): Promise<Result> {
  await requireAdmin()
  return savePositions(Prisma.sql`"Certificate"`, ids)
}

/** Simpan urutan tempat di bagian experience: posisi mengikuti urutan id. */
export async function reorderExperience(ids: string[]): Promise<Result> {
  await requireAdmin()
  return savePositions(Prisma.sql`"Experience"`, ids)
}

/** Simpan urutan pendidikan: posisi mengikuti urutan id. */
export async function reorderEducation(ids: string[]): Promise<Result> {
  await requireAdmin()
  return savePositions(Prisma.sql`"Education"`, ids)
}
