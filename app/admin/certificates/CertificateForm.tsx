// app/admin/certificates/CertificateForm.tsx
"use client"

import { useRef, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import type { Certificate } from "@prisma/client"
import { ChevronLeft, Loader2, Save, Upload } from "lucide-react"
import { CERTIFICATE_CATEGORIES, MONTH_PATTERN } from "@/lib/certificate"
import { deleteImage, uploadImage } from "@/lib/upload"
import { saveCertificate } from "./actions"

const LABEL = "text-[10px] text-white/40 uppercase tracking-widest font-bold block"
const INPUT = "w-full bg-[#1a1a1a] border border-white/10 p-4 text-sm focus:border-accent outline-none transition-all [color-scheme:dark]"

function Field({ label, name, ...props }: { label: string; name: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="space-y-2">
      <label htmlFor={name} className={LABEL}>{label}</label>
      <input id={name} name={name} className={INPUT} {...props} />
    </div>
  )
}

export default function CertificateForm({ certificate }: { certificate?: Certificate }) {
  const router = useRouter()
  const fileInput = useRef<HTMLInputElement>(null)
  const [img, setImg] = useState(certificate?.img ?? "")
  const [isUploading, setIsUploading] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setIsUploading(true)
    try {
      setImg(await uploadImage(file))
    } catch {
      alert("Gagal mengupload gambar.")
    } finally {
      setIsUploading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      const { error } = await saveCertificate(certificate?.id ?? null, new FormData(e.currentTarget))
      if (error) {
        alert(error)
        setIsSubmitting(false)
        return
      }
    } catch {
      alert("Gagal menyimpan sertifikat.")
      setIsSubmitting(false)
      return
    }
    // Gambar lama tidak dipakai lagi, jangan dibiarkan bisa dibuka publik
    if (certificate?.img && certificate.img !== img) await deleteImage(certificate.img).catch(console.error)
    router.push("/admin/certificates")
    router.refresh()
  }

  return (
    <div className="max-w-5xl font-mono">
      <Link href="/admin/certificates" className="flex items-center gap-2 text-white/40 hover:text-accent mb-6 text-xs transition-all uppercase tracking-widest">
        <ChevronLeft size={14} /> BACK_TO_LOG
      </Link>

      <div className="mb-10">
        <h2 className="text-accent text-[10px] tracking-[0.4em] uppercase mb-2 font-bold">Credential_Entry</h2>
        <h1 className="text-4xl font-black text-white">
          {certificate ? "EDIT" : "NEW"}_CERTIFICATE<span className="animate-pulse text-accent">_</span>
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white/[0.02] border border-white/10 p-8">
          <div className="md:col-span-2">
            <Field label="Title" name="title" required defaultValue={certificate?.title} placeholder="e.g. Finalist of Game Today 2026" />
          </div>
          <Field label="Issuer" name="issuer" required defaultValue={certificate?.issuer} placeholder="e.g. Udemy" />
          <div className="space-y-2">
            <label htmlFor="category" className={LABEL}>Category</label>
            <select id="category" name="category" defaultValue={certificate?.category ?? "game"} className={INPUT}>
              {CERTIFICATE_CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>{c.label}</option>
              ))}
            </select>
          </div>
          {/* Browser tanpa pemilih bulan menampilkan input teks, jadi formatnya tetap dicek */}
          <Field label="Issued" name="issued" type="month" required pattern={MONTH_PATTERN} placeholder="2026-10" defaultValue={certificate?.issued} />
          <Field label="Expires (Optional)" name="expires" type="month" pattern={MONTH_PATTERN} placeholder="2027-12" defaultValue={certificate?.expires ?? ""} />
          <Field label="Credential_ID (Optional)" name="credentialId" defaultValue={certificate?.credentialId ?? ""} />
          <Field label="Verify_Link (Optional)" name="url" type="url" placeholder="https://..." defaultValue={certificate?.url ?? ""} />
        </div>

        <div className="bg-white/[0.02] border border-white/10 p-8 space-y-4">
          <p className={LABEL}>Certificate_Image (Optional)</p>
          <p className="text-[10px] text-white/40">Public once saved. Hide ID numbers and birth dates first.</p>
          {/* eslint-disable-next-line @next/next/no-img-element -- pratinjau dari Supabase Storage */}
          {img && <img src={img} alt="Preview" className="max-w-md w-full border border-white/10" />}
          <div className="flex gap-3">
            <button
              type="button"
              disabled={isUploading}
              onClick={() => fileInput.current?.click()}
              className="flex items-center gap-2 border border-accent/30 text-accent hover:bg-accent hover:text-black px-4 py-3 text-[10px] uppercase tracking-widest font-bold transition-all disabled:opacity-40"
            >
              {isUploading ? <Loader2 size={14} className="animate-spin" /> : <Upload size={14} />}
              {img ? "Change_Image" : "Upload_Image"}
            </button>
            {img && (
              <button
                type="button"
                onClick={() => setImg("")}
                className="border border-red-500/30 text-red-400 hover:border-red-500 px-4 py-3 text-[10px] uppercase tracking-widest font-bold transition-all"
              >
                Remove
              </button>
            )}
          </div>
          <input type="file" ref={fileInput} onChange={handleFile} className="hidden" accept="image/*" />
          <input type="hidden" name="img" value={img} />
        </div>

        <label className="flex items-center gap-3 cursor-pointer group p-6 bg-white/[0.02] border border-white/10">
          <input type="checkbox" name="homeDisplay" defaultChecked={certificate?.homeDisplay} className="w-4 h-4 accent-accent" />
          <span className="text-[10px] text-white/40 group-hover:text-white transition-colors uppercase font-bold tracking-widest">
            Display_on_Frontpage (first 6)
          </span>
        </label>

        <button
          type="submit"
          disabled={isSubmitting || isUploading}
          className="w-full bg-accent hover:bg-white text-black font-black py-6 flex items-center justify-center gap-4 transition-all disabled:opacity-30 uppercase text-sm tracking-[0.3em]"
        >
          {isSubmitting ? <><Loader2 className="animate-spin" size={20} /> SAVING...</> : <><Save size={20} /> SAVE_CERTIFICATE</>}
        </button>
      </form>
    </div>
  )
}
