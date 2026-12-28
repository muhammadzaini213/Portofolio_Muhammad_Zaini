// lib/form.ts
import { MONTH_PATTERN } from "@/lib/certificate"
import type { Period } from "@/lib/period"

const MONTH = new RegExp(`^${MONTH_PATTERN}$`)

/** Pesan kesalahan untuk rentang bulan dari form, atau null kalau benar. */
export function periodError({ start, end }: Period): string | null {
  if (!MONTH.test(start)) return "Bulan mulai harus berformat YYYY-MM."
  if (end && !MONTH.test(end)) return "Bulan selesai harus berformat YYYY-MM."
  if (end && end < start) return "Bulan selesai lebih awal dari bulan mulai."
  return null
}

export function urlError(url: string | null): string | null {
  return url && !/^https?:\/\//i.test(url) ? "Link harus diawali https://" : null
}
