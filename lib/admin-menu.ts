// lib/admin-menu.ts
import { AppWindow, Award, Briefcase, FileText, Gamepad2, Globe, GraduationCap, LayoutDashboard, Settings, type LucideIcon } from "lucide-react";
import { adminListHref, CATEGORIES, type Category } from "@/lib/category";

/** Ikon tiap kategori project di panel admin. */
export const CATEGORY_ICONS: Record<Category, LucideIcon> = { game: Gamepad2, software: AppWindow, website: Globe };

/** Menu panel admin; urutannya mengikuti bagian di halaman depan (app/page.tsx). */
export const MENU: { title: string; items: { href: string; label: string; Icon: LucideIcon }[] }[] = [
  { title: "Overview", items: [{ href: "/admin", label: "DASHBOARD", Icon: LayoutDashboard }] },
  {
    title: "Career",
    items: [
      { href: "/admin/experience", label: "EXPERIENCE", Icon: Briefcase },
      { href: "/admin/education", label: "EDUCATION", Icon: GraduationCap },
    ],
  },
  {
    title: "Projects",
    items: CATEGORIES.map((c) => ({ href: adminListHref(c.id), label: c.title.toUpperCase(), Icon: CATEGORY_ICONS[c.id] })),
  },
  {
    title: "Content",
    items: [
      { href: "/admin/certificates", label: "CERTIFICATES", Icon: Award },
      { href: "/admin/articles", label: "ARTICLES_LOG", Icon: FileText },
    ],
  },
  { title: "System", items: [{ href: "/admin/settings", label: "SYS_SETTINGS", Icon: Settings }] },
];
