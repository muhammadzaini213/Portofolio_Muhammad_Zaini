// app/admin/education/EducationForm.tsx
"use client"

import type { Education } from "@prisma/client"
import EntryForm from "@/components/admin/EntryForm"
import { Field, TextArea } from "@/components/admin/fields"
import { MONTH_PATTERN } from "@/lib/certificate"
import { saveEducation } from "./actions"

export default function EducationForm({ education }: { education?: Education }) {
  return (
    <EntryForm
      eyebrow="Education_Entry"
      title={education ? "EDIT_EDUCATION" : "NEW_EDUCATION"}
      listHref="/admin/education"
      savedImg={education?.img ?? null}
      onSave={(formData) => saveEducation(education?.id ?? null, formData)}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white/[0.02] border border-white/10 p-8">
        <Field label="School" name="school" required defaultValue={education?.school} />
        <Field label="Degree (Optional)" name="degree" defaultValue={education?.degree ?? ""} placeholder="Degree and field of study" />
        <Field label="Start" name="start" type="month" required pattern={MONTH_PATTERN} placeholder="2026-01" defaultValue={education?.start} />
        <Field label="End (Empty = Present)" name="end" type="month" pattern={MONTH_PATTERN} placeholder="2026-12" defaultValue={education?.end ?? ""} />
        <div className="md:col-span-2">
          <Field label="Website (Optional)" name="url" type="url" placeholder="https://..." defaultValue={education?.url ?? ""} />
        </div>
        <div className="md:col-span-2">
          <TextArea label="Description (Optional)" name="desc" defaultValue={education?.desc ?? ""} />
        </div>
      </div>
    </EntryForm>
  )
}
