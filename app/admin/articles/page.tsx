// app/admin/articles/page.tsx
import type { Article } from "@prisma/client"
import { prisma } from "@/lib/prisma"
import { ARTICLE_ORDER } from "@/lib/order"
import Link from "next/link"
import SortableTable from "@/components/admin/SortableTable"
import { reorderArticles } from "../reorder"
import { formatDistanceToNow } from "date-fns"
import ArticleRowActions from "./ArticleRowActions"

const HEAD = (
  <>
    <th className="p-4">Title</th>
    <th className="p-4 hidden md:table-cell">Description</th>
    <th className="p-4">Status</th>
    <th className="p-4 hidden lg:table-cell">Updated</th>
    <th className="p-4">Action</th>
  </>
)

export default async function ArticlesAdmin() {
  const articles = await prisma.article.findMany({ orderBy: ARTICLE_ORDER })

  return (
    <div className="font-mono max-w-5xl">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h2 className="text-accent text-[10px] tracking-[0.4em] uppercase mb-2 font-bold">Content_Log</h2>
          <h1 className="text-4xl font-black">
            ARTICLES_LOG<span className="text-accent animate-pulse">_</span>
          </h1>
        </div>
        <Link
          href="/admin/articles/new"
          className="bg-accent text-black px-5 py-3 font-black text-[10px] uppercase tracking-widest hover:bg-white transition-all"
        >
          + NEW_ENTRY
        </Link>
      </div>

      <p className="mb-4 text-[9px] text-white/30 uppercase tracking-widest">
        {articles.length} record{articles.length !== 1 ? "s" : ""} —{" "}
        {articles.filter((a) => a.published).length} published
      </p>

      {articles.length === 0 && (
        <p className="p-8 text-center text-white/20 text-xs bg-white/[0.02] border border-white/10">
          No articles yet. Write your first one.
        </p>
      )}
      {articles.length > 0 && (
        <SortableTable title="Articles" head={HEAD} rows={articles.map(toRow)} onReorder={reorderArticles} />
      )}
    </div>
  )
}

function toRow(a: Article) {
  return {
    id: a.id,
    label: a.title,
    cells: (
      <>
        <td className="p-4">
          <p className="font-bold text-sm">{a.title}</p>
          <p className="text-[10px] text-white/30 font-mono mt-0.5">{a.slug}</p>
        </td>
        <td className="p-4 text-white/40 text-xs hidden md:table-cell max-w-xs">
          <span className="line-clamp-2">{a.desc}</span>
        </td>
        <td className="p-4">
          <span
            className={`text-[9px] uppercase tracking-wider font-bold ${
              a.published ? "text-green-400" : "text-white/30"
            }`}
          >
            {a.published ? "● Published" : "○ Draft"}
          </span>
          {a.featured && (
            <span className="block mt-1 text-[9px] uppercase tracking-wider font-bold text-accent">★ Featured</span>
          )}
        </td>
        <td className="p-4 text-white/30 text-[10px] hidden lg:table-cell">
          {formatDistanceToNow(new Date(a.updatedAt), { addSuffix: true })}
        </td>
        <td className="p-4">
          <ArticleRowActions id={a.id} />
        </td>
      </>
    ),
  }
}
