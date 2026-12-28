// components/admin/EntryForm.tsx
"use client"

import { useState, type ReactNode } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ChevronLeft, Loader2, Save } from "lucide-react"
import { deleteImage } from "@/lib/upload"
import { LogoField } from "./fields"

interface EntryFormProps {
  eyebrow: string
  title: string
  /** Halaman daftar, dibuka lagi setelah tersimpan */
  listHref: string
  savedImg: string | null
  onSave: (formData: FormData) => Promise<{ error?: string }>
  children: ReactNode
}

/** Kerangka form experience dan education: judul, logo, dan tombol simpan. */
export default function EntryForm({ eyebrow, title, listHref, savedImg, onSave, children }: EntryFormProps) {
  const router = useRouter()
  const [img, setImg] = useState(savedImg ?? "")
  const [isUploading, setIsUploading] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      const { error } = await onSave(new FormData(e.currentTarget))
      if (error) {
        alert(error)
        setIsSubmitting(false)
        return
      }
    } catch {
      alert("Gagal menyimpan.")
      setIsSubmitting(false)
      return
    }
    // Logo lama tidak dipakai lagi
    if (savedImg && savedImg !== img) await deleteImage(savedImg).catch(console.error)
    router.push(listHref)
    router.refresh()
  }

  return (
    <div className="max-w-5xl font-mono">
      <Link href={listHref} className="inline-flex items-center gap-2 text-white/40 hover:text-accent mb-6 text-xs transition-all uppercase tracking-widest">
        <ChevronLeft size={14} /> BACK_TO_LOG
      </Link>

      <div className="mb-10">
        <h2 className="text-accent text-[10px] tracking-[0.4em] uppercase mb-2 font-bold">{eyebrow}</h2>
        <h1 className="text-4xl font-black text-white">
          {title}<span className="animate-pulse text-accent">_</span>
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {children}
        <LogoField img={img} onChange={setImg} onUploading={setIsUploading} />
        <button
          type="submit"
          disabled={isSubmitting || isUploading}
          className="w-full bg-accent hover:bg-white text-black font-black py-6 flex items-center justify-center gap-4 transition-all disabled:opacity-30 uppercase text-sm tracking-[0.3em]"
        >
          {isSubmitting ? <><Loader2 className="animate-spin" size={20} /> SAVING...</> : <><Save size={20} /> SAVE</>}
        </button>
      </form>
    </div>
  )
}
