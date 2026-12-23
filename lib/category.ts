// lib/category.ts
export const CATEGORIES = ["game", "software"] as const
export type Category = (typeof CATEGORIES)[number]

/** Nilai dari form admin; selain "software" dianggap game. */
export function parseCategory(value: FormDataEntryValue | null): Category {
  return value === "software" ? "software" : "game"
}

/** Label tombol link di halaman detail project. */
export function linkLabels(category: string, link: string) {
  if (category !== "software") return { heading: "Play the Game", button: "Open on itch.io" }

  return {
    heading: "Get the Software",
    button: link.startsWith("https://github.com/") ? "View on GitHub" : "Open Website",
  }
}
