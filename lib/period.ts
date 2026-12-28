// lib/period.ts
import { formatMonth } from "@/lib/certificate"

/** Rentang bulan "YYYY-MM"; end kosong berarti masih berjalan. */
export interface Period {
  start: string
  end: string | null
}

const monthIndex = (month: string) => Number(month.slice(0, 4)) * 12 + Number(month.slice(5, 7)) - 1

/** Bulan ini menurut WITA, "YYYY-MM". */
export function currentMonth(): string {
  return new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString().slice(0, 7)
}

/** "Oct 2024 - Present" */
export function formatPeriod({ start, end }: Period): string {
  return `${formatMonth(start)} - ${end ? formatMonth(end) : "Present"}`
}

/** Lama gabungan beberapa rentang, misalnya "1 yr 3 mos". Bulan yang tumpang tindih dihitung sekali. */
export function formatDuration(periods: Period[], now: string): string {
  const months = new Set<number>()
  for (const { start, end } of periods) {
    // Bulan awal dan akhir ikut dihitung, seperti di LinkedIn
    for (let m = monthIndex(start); m <= monthIndex(end ?? now); m++) months.add(m)
  }
  const years = Math.floor(months.size / 12)
  const rest = months.size % 12
  // Spasi tak terputus, supaya angka dan satuannya tidak terpisah baris
  return [
    years && `${years}\u00a0${years === 1 ? "yr" : "yrs"}`,
    rest && `${rest}\u00a0${rest === 1 ? "mo" : "mos"}`,
  ].filter(Boolean).join(" ")
}
