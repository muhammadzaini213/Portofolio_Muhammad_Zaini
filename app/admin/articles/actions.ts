// app/admin/articles/actions.ts
"use server"

import { requireAdmin } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { uniqueArticleSlug } from "@/lib/slug"
import { revalidatePath } from "next/cache"

export async function createArticle(formData: FormData, content: string) {
  await requireAdmin()

  const title = formData.get("title") as string
  if (!title) throw new Error("Title wajib diisi.")

  const slug = await uniqueArticleSlug(title)

  await prisma.article.create({
    data: {
      title,
      slug,
      label: (formData.get("label") as string).trim() || null,
      desc: formData.get("desc") as string,
      img: (formData.get("img") as string) || null,
      content,
      published: formData.get("published") === "on",
      featured: formData.get("featured") === "on",
    },
  })

  revalidatePath("/", "layout")
}

export async function updateArticle(id: string, formData: FormData, content: string) {
  await requireAdmin()

  const title = formData.get("title") as string
  if (!title) throw new Error("Title wajib diisi.")

  const slug = await uniqueArticleSlug(title, id)

  await prisma.article.update({
    where: { id },
    data: {
      title,
      slug,
      label: (formData.get("label") as string).trim() || null,
      desc: formData.get("desc") as string,
      img: (formData.get("img") as string) || null,
      content,
      published: formData.get("published") === "on",
      featured: formData.get("featured") === "on",
    },
  })

  revalidatePath("/", "layout")
}

export async function deleteArticle(id: string) {
  await requireAdmin()

  await prisma.article.delete({ where: { id } })
  revalidatePath("/", "layout")
}