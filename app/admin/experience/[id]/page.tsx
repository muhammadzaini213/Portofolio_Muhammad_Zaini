import { ROLE_ORDER } from "@/lib/order"
import { prisma } from "@/lib/prisma"
import { notFound } from "next/navigation"
import ExperienceForm from "../ExperienceForm"

export const dynamic = "force-dynamic"

export default async function EditExperiencePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const experience = await prisma.experience.findUnique({ where: { id }, include: { roles: { orderBy: ROLE_ORDER } } })
  if (!experience) notFound()
  return <ExperienceForm experience={experience} />
}
