import { prisma } from "@/lib/prisma"
import { notFound } from "next/navigation"
import EducationForm from "../EducationForm"

export const dynamic = "force-dynamic"

export default async function EditEducationPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const education = await prisma.education.findUnique({ where: { id } })
  if (!education) notFound()
  return <EducationForm education={education} />
}
