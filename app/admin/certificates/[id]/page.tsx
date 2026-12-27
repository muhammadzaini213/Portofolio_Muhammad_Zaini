import { prisma } from "@/lib/prisma"
import { notFound } from "next/navigation"
import CertificateForm from "../CertificateForm"

export const dynamic = "force-dynamic"

export default async function EditCertificatePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const certificate = await prisma.certificate.findUnique({ where: { id } })
  if (!certificate) notFound()
  return <CertificateForm certificate={certificate} />
}
