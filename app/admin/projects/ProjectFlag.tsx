// app/admin/projects/ProjectFlag.tsx
"use client"

import { startTransition, useOptimistic } from "react"
import { setProjectFlag, type ProjectFlagName } from "./[slug]/actions"

interface ProjectFlagProps {
  id: string
  flag: ProjectFlagName
  checked: boolean
  label: string
}

/** Checkbox di daftar project; langsung tersimpan saat dicentang. */
export default function ProjectFlag({ id, flag, checked, label }: ProjectFlagProps) {
  // Kembali ke nilai dari server kalau gagal disimpan
  const [value, setValue] = useOptimistic(checked)

  const handleChange = (next: boolean) => {
    startTransition(async () => {
      setValue(next)
      const ok = await setProjectFlag(id, flag, next).then((res) => res.success, () => false)
      if (!ok) alert("Gagal menyimpan pilihan.")
    })
  }

  return (
    <label className="inline-flex p-2 -m-2 cursor-pointer">
      <input
        type="checkbox"
        aria-label={label}
        checked={value}
        onChange={(e) => handleChange(e.target.checked)}
        className="w-4 h-4 accent-accent cursor-pointer"
      />
    </label>
  )
}
