// app/admin/experience/page.tsx
import type { Prisma } from "@prisma/client"
import { formatPeriod } from "@/lib/period"
import { prisma } from "@/lib/prisma"
import { EXPERIENCE_ORDER, ROLE_ORDER } from "@/lib/order"
import Link from "next/link"
import EntryRowActions from "@/components/admin/EntryRowActions"
import SortableTable from "@/components/admin/SortableTable"
import { reorderExperience } from "../reorder"
import { deleteExperience } from "./actions"

const HEAD = (
  <>
    <th className="p-4">Place</th>
    <th className="p-4">Stages</th>
    <th className="p-4">Action</th>
  </>
)

export default async function ExperienceAdmin() {
  const entries = await prisma.experience.findMany({
    orderBy: EXPERIENCE_ORDER,
    include: { roles: { orderBy: ROLE_ORDER } },
  })

  return (
    <div className="font-mono max-w-5xl">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h2 className="text-accent text-[10px] tracking-[0.4em] uppercase mb-2 font-bold">Experience_Log</h2>
          <h1 className="text-4xl font-black">
            EXPERIENCE<span className="text-accent animate-pulse">_</span>
          </h1>
        </div>
        <Link
          href="/admin/experience/new"
          className="bg-accent text-black px-5 py-3 font-black text-[10px] uppercase tracking-widest hover:bg-white transition-all"
        >
          + NEW_ENTRY
        </Link>
      </div>

      {entries.length === 0 ? (
        <p className="p-8 text-center text-white/40 text-xs bg-white/[0.02] border border-white/10">
          No experience yet. Add your first one.
        </p>
      ) : (
        <SortableTable title="Experience" head={HEAD} rows={entries.map(toRow)} onReorder={reorderExperience} />
      )}
    </div>
  )
}

function toRow(e: Prisma.ExperienceGetPayload<{ include: { roles: true } }>) {
  return {
    id: e.id,
    label: e.organization,
    cells: (
      <>
        <td className="p-4">
          <p className="font-bold text-sm">{e.organization}</p>
          {e.location && <p className="text-[10px] text-white/40 mt-0.5">{e.location}</p>}
        </td>
        <td className="p-4 text-xs space-y-1">
          {e.roles.map((role) => (
            <p key={role.id}>
              {role.title} <span className="text-white/40">{formatPeriod(role)}</span>
            </p>
          ))}
        </td>
        <td className="p-4">
          <EntryRowActions id={e.id} img={e.img} editHref={`/admin/experience/${e.id}`} onDelete={deleteExperience} />
        </td>
      </>
    ),
  }
}
