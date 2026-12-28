// app/admin/experience/actions.ts
"use server"

import { requireAdmin } from "@/lib/auth"
import { periodError, urlError } from "@/lib/form"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"

type Result = { error?: string }

function parseForm(formData: FormData) {
  const text = (name: string) => String(formData.get(name) ?? "").trim()
  const column = (name: string) => formData.getAll(name).map((value) => String(value).trim())

  const data = {
    organization: text("organization"),
    location: text("location") || null,
    url: text("url") || null,
    img: text("img") || null,
  }
  const [types, starts, ends, descs] = ["roleType", "roleStart", "roleEnd", "roleDesc"].map(column)
  const roles = column("roleTitle").map((title, i) => ({
    title,
    type: types[i] || null,
    start: starts[i] ?? "",
    end: ends[i] || null,
    desc: descs[i] || null,
  }))

  if (!data.organization) return { error: "Nama tempat wajib diisi." }
  if (roles.length === 0) return { error: "Isi minimal satu tahap." }
  if (roles.some((role) => !role.title)) return { error: "Jabatan wajib diisi di setiap tahap." }
  const error = urlError(data.url) ?? roles.map(periodError).find(Boolean)
  return error ? { error } : { data, roles }
}

/** Buat tempat baru beserta tahapnya, atau perbarui kalau id diisi. */
export async function saveExperience(id: string | null, formData: FormData): Promise<Result> {
  await requireAdmin()

  const { data, roles, error } = parseForm(formData)
  if (!data) return { error }

  // Tahap lama diganti semua; Prisma menjalankannya dalam satu transaksi
  if (id) await prisma.experience.update({ where: { id }, data: { ...data, roles: { deleteMany: {}, create: roles } } })
  else await prisma.experience.create({ data: { ...data, roles: { create: roles } } })

  revalidatePath("/", "layout")
  return {}
}

export async function deleteExperience(id: string) {
  await requireAdmin()

  await prisma.experience.delete({ where: { id } })
  revalidatePath("/", "layout")
}
