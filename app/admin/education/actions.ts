// app/admin/education/actions.ts
"use server"

import { requireAdmin } from "@/lib/auth"
import { periodError, urlError } from "@/lib/form"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"

type Result = { error?: string }

function parseForm(formData: FormData) {
  const text = (name: string) => String(formData.get(name) ?? "").trim()

  const data = {
    school: text("school"),
    degree: text("degree") || null,
    start: text("start"),
    end: text("end") || null,
    desc: text("desc") || null,
    url: text("url") || null,
    img: text("img") || null,
  }

  if (!data.school) return { error: "Nama sekolah wajib diisi." }
  const error = periodError(data) ?? urlError(data.url)
  return error ? { error } : { data }
}

/** Buat pendidikan baru, atau perbarui kalau id diisi. */
export async function saveEducation(id: string | null, formData: FormData): Promise<Result> {
  await requireAdmin()

  const { data, error } = parseForm(formData)
  if (!data) return { error }

  if (id) await prisma.education.update({ where: { id }, data })
  else await prisma.education.create({ data })

  revalidatePath("/", "layout")
  return {}
}

export async function deleteEducation(id: string) {
  await requireAdmin()

  await prisma.education.delete({ where: { id } })
  revalidatePath("/", "layout")
}
