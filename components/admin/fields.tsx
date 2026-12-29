// components/admin/fields.tsx
"use client"

import { useId, useRef, useState, type ComponentProps } from "react"
import { Loader2, Upload } from "lucide-react"
import { uploadImage } from "@/lib/upload"

export const LABEL = "text-[10px] text-white/40 uppercase tracking-widest font-bold block"
export const INPUT = "w-full bg-[#1a1a1a] border border-white/10 p-4 text-sm focus:border-accent outline-none transition-all [color-scheme:dark]"

export function Field({ label, ...props }: { label: string } & ComponentProps<"input">) {
  const id = useId()
  return (
    <div className="space-y-2">
      <label htmlFor={id} className={LABEL}>{label}</label>
      <input id={id} className={INPUT} {...props} />
    </div>
  )
}

export function TextArea({ label, ...props }: { label: string } & ComponentProps<"textarea">) {
  const id = useId()
  return (
    <div className="space-y-2">
      <label htmlFor={id} className={LABEL}>{label}</label>
      <textarea id={id} rows={5} className={INPUT} {...props} />
    </div>
  )
}

interface LogoFieldProps {
  /** Nama input di form */
  name?: string
  /** Dipakai di judul dan tombol, misalnya "Logo" */
  label?: string
  hint?: string
  /** Pratinjau 16:9, bukan kotak */
  wide?: boolean
  img: string
  onChange: (img: string) => void
  onUploading: (isUploading: boolean) => void
}

/** Gambar opsional; url-nya ikut terkirim lewat input tersembunyi. */
export function LogoField({ name = "img", label = "Logo", hint, wide = false, img, onChange, onUploading }: LogoFieldProps) {
  const fileInput = useRef<HTMLInputElement>(null)
  const [isUploading, setIsUploading] = useState(false)

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setIsUploading(true)
    onUploading(true)
    try {
      onChange(await uploadImage(file))
    } catch {
      alert(`Gagal mengupload ${label.toLowerCase()}.`)
    } finally {
      setIsUploading(false)
      onUploading(false)
    }
  }

  return (
    <div className="bg-white/[0.02] border border-white/10 p-8 space-y-4">
      <p className={LABEL}>{label} (Optional)</p>
      {hint && <p className="text-[10px] text-white/40">{hint}</p>}
      {/* eslint-disable-next-line @next/next/no-img-element -- pratinjau dari Supabase Storage */}
      {img && <img src={img} alt="Preview" className={`border border-white/10 ${wide ? "w-full max-w-md aspect-video object-cover" : "w-24 h-24 object-contain"}`} />}
      <div className="flex gap-3">
        <button
          type="button"
          disabled={isUploading}
          onClick={() => fileInput.current?.click()}
          className="flex items-center gap-2 border border-accent/30 text-accent hover:bg-accent hover:text-black px-4 py-3 text-[10px] uppercase tracking-widest font-bold transition-all disabled:opacity-40"
        >
          {isUploading ? <Loader2 size={14} className="animate-spin" /> : <Upload size={14} />}
          {img ? "Change" : "Upload"}_{label}
        </button>
        {img && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="border border-red-500/30 text-red-400 hover:border-red-500 px-4 py-3 text-[10px] uppercase tracking-widest font-bold transition-all"
          >
            Remove
          </button>
        )}
      </div>
      <input type="file" ref={fileInput} onChange={handleFile} className="hidden" accept="image/*" />
      <input type="hidden" name={name} value={img} />
    </div>
  )
}
