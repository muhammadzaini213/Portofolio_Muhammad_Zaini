// app/admin/certificates/actions.ts
"use server"

import { requireAdmin } from "@/lib/auth"
import { CERTIFICATE_CATEGORIES, MONTH_PATTERN } from "@/lib/certificate"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"

type Result = { error?: string }

function parseForm(formData: FormData) {
  const text = (name: string) => String(formData.get(name) ?? "").trim()
  const month = new RegExp(`^${MONTH_PATTERN}$`)

  const data = {
    title: text("title"),
    issuer: text("issuer"),
    category: text("category"),
    issued: text("issued"),
    expires: text("expires") || null,
    credentialId: text("credentialId") || null,
    url: text("url") || null,
    img: text("img") || null,
    homeDisplay: formData.get("homeDisplay") === "on",
  }

  if (!data.title || !data.issuer) return { error: "Judul dan penerbit wajib diisi." }
  if (!CERTIFICATE_CATEGORIES.some((c) => c.id === data.category)) return { error: "Kategori tidak dikenal." }
  if (!month.test(data.issued)) return { error: "Bulan terbit harus berformat YYYY-MM." }
  if (data.expires && !month.test(data.expires)) return { error: "Bulan kedaluwarsa harus berformat YYYY-MM." }
  if (data.expires && data.expires < data.issued) return { error: "Bulan kedaluwarsa lebih awal dari bulan terbit." }
  if (data.url && !/^https?:\/\//i.test(data.url)) return { error: "Link verifikasi harus diawali https://" }
  return { data }
}

/** Buat sertifikat baru, atau perbarui kalau id diisi. */
export async function saveCertificate(id: string | null, formData: FormData): Promise<Result> {
  await requireAdmin()

  const { data, error } = parseForm(formData)
  if (!data) return { error }

  if (id) await prisma.certificate.update({ where: { id }, data })
  else await prisma.certificate.create({ data })

  revalidatePath("/", "layout")
  return {}
}

/** Ubah centang halaman depan dari daftar sertifikat. */
export async function setCertificateHome(id: string, homeDisplay: boolean): Promise<{ success: boolean }> {
  await requireAdmin()
  if (typeof homeDisplay !== "boolean") return { success: false }

  try {
    await prisma.certificate.update({ where: { id }, data: { homeDisplay } })
  } catch (err) {
    console.error(err)
    return { success: false }
  }

  revalidatePath("/", "layout")
  return { success: true }
}

export async function deleteCertificate(id: string) {
  await requireAdmin()

  await prisma.certificate.delete({ where: { id } })
  revalidatePath("/", "layout")
}
