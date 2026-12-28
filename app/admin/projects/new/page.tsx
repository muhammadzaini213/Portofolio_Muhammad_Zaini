import { parseCategory } from "@/lib/category"
import NewProjectClient from "./NewProjectClient"

export default async function NewProjectPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams
  return <NewProjectClient category={parseCategory(category ?? null)} />
}
