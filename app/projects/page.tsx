import { projectListHref } from "@/lib/category";
import { redirect } from "next/navigation";

/** Semua project dipisah per kategori; alamat lama membuka yang pertama. */
export default function ProjectsPage() {
  redirect(projectListHref("game"));
}
