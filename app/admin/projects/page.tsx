// app/admin/projects/page.tsx
import type { Project } from "@prisma/client"
import { prisma } from "@/lib/prisma"
import { CATEGORIES, groupByCategory } from "@/lib/category"
import { PROJECT_ORDER } from "@/lib/order"
import Link from "next/link"
import FlagCheckbox from "@/components/admin/FlagCheckbox"
import SortableTable from "@/components/admin/SortableTable"
import { reorderProjects } from "../reorder"
import { setProjectFlag } from "./[slug]/actions"
import ProjectRowActions from "./ProjectRowActions"

function Head({ items }: { items: Project[] }) {
  return (
    <>
      <th className="p-4">Title</th>
      <th className="p-4 hidden lg:table-cell">Role</th>
      <th className="p-4">Featured / {items.filter((p) => p.featured).length}</th>
      <th className="p-4">Front page / {items.filter((p) => p.homeDisplay).length}</th>
      <th className="p-4">Action</th>
    </>
  )
}

export default async function ProjectsAdmin({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams
  // Tanpa kategori (dari dashboard), semua project ditampilkan
  const selected = CATEGORIES.find((c) => c.id === category)
  const all = await prisma.project.findMany({ orderBy: PROJECT_ORDER })
  const groups = groupByCategory(all).filter(({ id, items }) => items.length > 0 && (!selected || id === selected.id))
  const projects = groups.flatMap((group) => group.items)

  return (
    <div className="font-mono max-w-5xl">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h2 className="text-accent text-[10px] tracking-[0.4em] uppercase mb-2 font-bold">System_Log</h2>
          <h1 className="text-4xl font-black">{selected ? selected.title.toUpperCase() : "PROJECTS_DB"}<span className="text-accent animate-pulse">_</span></h1>
        </div>
        <Link
          href={`/admin/projects/new${selected ? `?category=${selected.id}` : ""}`}
          className="bg-accent text-black px-5 py-3 font-black text-[10px] uppercase tracking-widest hover:bg-white transition-all"
        >
          + NEW_{selected ? selected.label.toUpperCase() : "PROJECT"}
        </Link>
      </div>

      <p className="mb-4 text-[9px] text-white/30 uppercase tracking-widest">
        {projects.length} record{projects.length !== 1 ? "s" : ""} — {projects.filter((p) => p.featured).length} featured
      </p>

      {projects.length === 0 && (
        <p className="p-8 text-center text-white/20 text-xs bg-white/[0.02] border border-white/10">
          No {selected ? selected.title.toLowerCase() : "projects"} yet. Add your first one.
        </p>
      )}
      {groups.map(({ title, items }) => (
        <SortableTable key={title} title={title} head={<Head items={items} />} rows={items.map(toRow)} onReorder={reorderProjects} />
      ))}
    </div>
  )
}

function toRow(p: Project) {
  return {
    id: p.id,
    label: p.title,
    cells: (
      <>
        <td className="p-4">
          <p className="font-bold text-sm">{p.title}</p>
          <p className="text-[10px] text-white/30 font-mono mt-0.5">{p.category} / {p.slug}</p>
        </td>
        <td className="p-4 text-white/40 text-xs hidden lg:table-cell">{p.role}</td>
        <td className="p-4">
          <FlagCheckbox checked={p.featured} label={`Featured: ${p.title}`} onSave={setProjectFlag.bind(null, p.id, "featured")} />
        </td>
        <td className="p-4">
          <FlagCheckbox checked={p.homeDisplay} label={`Front page: ${p.title}`} onSave={setProjectFlag.bind(null, p.id, "homeDisplay")} />
        </td>
        <td className="p-4">
          <ProjectRowActions id={p.id} />
        </td>
      </>
    ),
  }
}
