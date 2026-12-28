// app/admin/experience/ExperienceForm.tsx
"use client"

import { useRef, useState } from "react"
import type { Prisma } from "@prisma/client"
import { Plus, Trash2 } from "lucide-react"
import EntryForm from "@/components/admin/EntryForm"
import { Field, TextArea } from "@/components/admin/fields"
import { MONTH_PATTERN } from "@/lib/certificate"
import { saveExperience } from "./actions"

type ExperienceWithRoles = Prisma.ExperienceGetPayload<{ include: { roles: true } }>
type Role = Partial<ExperienceWithRoles["roles"][number]>

export default function ExperienceForm({ experience }: { experience?: ExperienceWithRoles }) {
  const [stages, setStages] = useState<{ key: number; role: Role }[]>(
    () => (experience?.roles.length ? experience.roles : [{}]).map((role, key) => ({ key, role })),
  )
  const nextKey = useRef(stages.length)

  // Tahap baru di atas, karena tahap terbaru juga tampil paling atas
  const addStage = () => setStages([{ key: nextKey.current++, role: {} }, ...stages])

  return (
    <EntryForm
      eyebrow="Career_Entry"
      title={experience ? "EDIT_EXPERIENCE" : "NEW_EXPERIENCE"}
      listHref="/admin/experience"
      savedImg={experience?.img ?? null}
      onSave={(formData) => saveExperience(experience?.id ?? null, formData)}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white/[0.02] border border-white/10 p-8">
        <div className="md:col-span-2">
          <Field label="Place" name="organization" required defaultValue={experience?.organization} placeholder="Company, studio or organization" />
        </div>
        <Field label="Location (Optional)" name="location" defaultValue={experience?.location ?? ""} placeholder="City, or Remote" />
        <Field label="Website (Optional)" name="url" type="url" defaultValue={experience?.url ?? ""} placeholder="https://..." />
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-accent text-xs uppercase tracking-widest font-bold">Stages / {stages.length}</h2>
            <p className="text-[10px] text-white/40 mt-1">Sorted by start month on the site, newest first.</p>
          </div>
          <button
            type="button"
            onClick={addStage}
            className="flex items-center gap-2 border border-accent/30 text-accent hover:bg-accent hover:text-black px-4 py-3 text-[10px] uppercase tracking-widest font-bold transition-all"
          >
            <Plus size={14} /> Add_Stage
          </button>
        </div>

        {/* Nama input sama di tiap tahap; server membacanya berurutan */}
        {stages.map(({ key, role }) => (
          <fieldset key={key} className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white/[0.02] border border-white/10 p-8">
            <Field label="Role" name="roleTitle" required defaultValue={role.title} />
            <Field label="Type (Optional)" name="roleType" defaultValue={role.type ?? ""} placeholder="Internship, Part-time, Volunteer" />
            <Field label="Start" name="roleStart" type="month" required pattern={MONTH_PATTERN} placeholder="2026-01" defaultValue={role.start} />
            <Field label="End (Empty = Present)" name="roleEnd" type="month" pattern={MONTH_PATTERN} placeholder="2026-12" defaultValue={role.end ?? ""} />
            <div className="md:col-span-2">
              <TextArea label="Description (Optional)" name="roleDesc" defaultValue={role.desc ?? ""} />
            </div>
            {stages.length > 1 && (
              <button
                type="button"
                onClick={() => setStages(stages.filter((s) => s.key !== key))}
                className="justify-self-start flex items-center gap-2 border border-red-500/30 text-red-400 hover:border-red-500 px-4 py-3 text-[10px] uppercase tracking-widest font-bold transition-all"
              >
                <Trash2 size={14} /> Remove_Stage
              </button>
            )}
          </fieldset>
        ))}
      </div>
    </EntryForm>
  )
}
