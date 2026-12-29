// app/admin/certificates/page.tsx
import type { Certificate } from "@prisma/client"
import { categoryLabel, formatMonth } from "@/lib/certificate"
import { prisma } from "@/lib/prisma"
import { CERTIFICATE_ORDER } from "@/lib/order"
import Link from "next/link"
import FlagCheckbox from "@/components/admin/FlagCheckbox"
import SortableTable from "@/components/admin/SortableTable"
import { reorderCertificates } from "../reorder"
import { setCertificateHome } from "./actions"
import CertificateRowActions from "./CertificateRowActions"

function Head({ certificates }: { certificates: Certificate[] }) {
  return (
    <>
      <th className="p-4">Title</th>
      <th className="p-4 hidden lg:table-cell">Category</th>
      <th className="p-4 hidden lg:table-cell">Issued</th>
      <th className="p-4 hidden xl:table-cell">Image</th>
      <th className="p-4">Front page / {certificates.filter((c) => c.homeDisplay).length}</th>
      <th className="p-4">Action</th>
    </>
  )
}

export default async function CertificatesAdmin() {
  const certificates = await prisma.certificate.findMany({ orderBy: CERTIFICATE_ORDER })

  return (
    <div className="font-mono max-w-5xl">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h2 className="text-accent text-[10px] tracking-[0.4em] uppercase mb-2 font-bold">Credential_Log</h2>
          <h1 className="text-4xl font-black">
            CERTIFICATES<span className="text-accent animate-pulse">_</span>
          </h1>
        </div>
        <Link
          href="/admin/certificates/new"
          className="bg-accent text-black px-5 py-3 font-black text-[10px] uppercase tracking-widest hover:bg-white transition-all"
        >
          + NEW_ENTRY
        </Link>
      </div>

      {certificates.length === 0 ? (
        <p className="p-8 text-center text-white/40 text-xs bg-white/[0.02] border border-white/10">
          No certificates yet. Add your first one.
        </p>
      ) : (
        <SortableTable title="Certificates" head={<Head certificates={certificates} />} rows={certificates.map(toRow)} onReorder={reorderCertificates} />
      )}
    </div>
  )
}

function toRow(c: Certificate) {
  return {
    id: c.id,
    label: c.title,
    cells: (
      <>
        <td className="p-4">
          <p className="font-bold text-sm">{c.title}</p>
          <p className="text-[10px] text-white/40 mt-0.5">{c.issuer}</p>
        </td>
        <td className="p-4 text-white/40 text-xs hidden lg:table-cell">{categoryLabel(c.category)}</td>
        <td className="p-4 text-white/40 text-xs hidden lg:table-cell whitespace-nowrap">{formatMonth(c.issued)}</td>
        <td className="p-4 text-[9px] uppercase tracking-wider font-bold hidden xl:table-cell">
          <span className={c.img ? "text-green-400" : "text-white/40"}>{c.img ? "● Yes" : "○ None"}</span>
        </td>
        <td className="p-4">
          <FlagCheckbox checked={c.homeDisplay} label={`Front page: ${c.title}`} onSave={setCertificateHome.bind(null, c.id)} />
        </td>
        <td className="p-4">
          <CertificateRowActions id={c.id} img={c.img} />
        </td>
      </>
    ),
  }
}
