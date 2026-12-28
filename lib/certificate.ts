// lib/certificate.ts
export const CERTIFICATE_CATEGORIES = [
  { id: "event", label: "Competitions & Events" },
  { id: "game", label: "Game Development" },
  { id: "software", label: "Software" },
  { id: "academic", label: "Academic" },
  { id: "project-manager", label: "Project Manager"}
] as const

/** Format bulan yang dipakai di database dan <input type="month">: "2026-10". */
export const MONTH_PATTERN = "\\d{4}-(0[1-9]|1[0-2])"

export function categoryLabel(category: string): string {
  return CERTIFICATE_CATEGORIES.find((c) => c.id === category)?.label ?? category
}

/** "2026-10" menjadi "Oct 2026". */
export function formatMonth(month: string): string {
  return new Date(`${month}-01T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  })
}
