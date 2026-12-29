// components/admin/FlagCheckbox.tsx
"use client"

import { startTransition, useOptimistic } from "react"

interface FlagCheckboxProps {
  checked: boolean
  label: string
  /** Server action yang menyimpan nilai baru */
  onSave: (value: boolean) => Promise<{ success: boolean }>
}

/** Checkbox di tabel admin; langsung tersimpan saat dicentang. */
export default function FlagCheckbox({ checked, label, onSave }: FlagCheckboxProps) {
  // Kembali ke nilai dari server kalau gagal disimpan
  const [value, setValue] = useOptimistic(checked)

  const handleChange = (next: boolean) => {
    startTransition(async () => {
      setValue(next)
      const ok = await onSave(next).then((res) => res.success, () => false)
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
