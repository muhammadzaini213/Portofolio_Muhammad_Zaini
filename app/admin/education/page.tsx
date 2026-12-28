// app/admin/education/page.tsx
import type { Education } from "@prisma/client"
import { formatPeriod } from "@/lib/period"
import { prisma } from "@/lib/prisma"
import { EDUCATION_ORDER } from "@/lib/order"
import Link from "next/link"
import EntryRowActions from "@/components/admin/EntryRowActions"
import SortableTable from "@/components/admin/SortableTable"
import { reorderEducation } from "../reorder"
import { deleteEducation } from "./actions"

const HEAD = (
  <>
    <th className="p-4">School</th>
    <th className="p-4">Period</th>
    <th className="p-4">Action</th>
  </>
)

export default async function EducationAdmin() {
  const entries = await prisma.education.findMany({ orderBy: EDUCATION_ORDER })

  return (
    <div className="font-mono max-w-5xl">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h2 className="text-accent text-[10px] tracking-[0.4em] uppercase mb-2 font-bold">Education_Log</h2>
          <h1 className="text-4xl font-black">
            EDUCATION<span className="text-accent animate-pulse">_</span>
          </h1>
        </div>
        <Link
          href="/admin/education/new"
          className="bg-accent text-black px-5 py-3 font-black text-[10px] uppercase tracking-widest hover:bg-white transition-all"
        >
          + NEW_ENTRY
        </Link>
      </div>

      {entries.length === 0 ? (
        <p className="p-8 text-center text-white/40 text-xs bg-white/[0.02] border border-white/10">
          No education yet. Add your first one.
        </p>
      ) : (
        <SortableTable title="Education" head={HEAD} rows={entries.map(toRow)} onReorder={reorderEducation} />
      )}
    </div>
  )
}

function toRow(e: Education) {
  return {
    id: e.id,
    label: e.school,
    cells: (
      <>
        <td className="p-4">
          <p className="font-bold text-sm">{e.school}</p>
          {e.degree && <p className="text-[10px] text-white/40 mt-0.5">{e.degree}</p>}
        </td>
        <td className="p-4 text-white/40 text-xs">{formatPeriod(e)}</td>
        <td className="p-4">
          <EntryRowActions id={e.id} img={e.img} editHref={`/admin/education/${e.id}`} onDelete={deleteEducation} />
        </td>
      </>
    ),
  }
}
