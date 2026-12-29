// lib/category.ts
export const CATEGORIES = [
  { id: "game", label: "Game", title: "Games" },
  { id: "software", label: "Software", title: "Software" },
  { id: "website", label: "Website", title: "Websites" },
] as const
export type Category = (typeof CATEGORIES)[number]["id"]

/** Nilai dari form admin atau database; yang tidak dikenal dianggap game. */
export function parseCategory(value: FormDataEntryValue | null): Category {
  return CATEGORIES.find((c) => c.id === value)?.id ?? "game"
}

/** Project per kategori, urutannya tetap. */
export function groupByCategory<T extends { category: string }>(projects: T[]) {
  return CATEGORIES.map(({ id, title }) => ({
    id,
    title,
    items: projects.filter((p) => parseCategory(p.category) === id),
  }))
}

/** Halaman publik berisi semua project satu kategori. */
export function projectListHref(category: string): string {
  return `/projects/category/${parseCategory(category)}`
}

/** Daftar project satu kategori di panel admin. */
export function adminListHref(category: string): string {
  return `/admin/projects?category=${parseCategory(category)}`
}

/** Label tombol link di halaman detail project. */
export function linkLabels(category: string, link: string) {
  const id = parseCategory(category)
  if (id === "game") return { heading: "Play the Game", button: "Open on itch.io" }

  return {
    heading: id === "software" ? "Get the Software" : "Visit the Website",
    button: link.startsWith("https://github.com/") ? "View on GitHub" : "Open Website",
  }
}
