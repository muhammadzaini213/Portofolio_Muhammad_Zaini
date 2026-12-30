// app/admin/page.tsx
import { MENU } from "@/lib/admin-menu";
import { adminListHref, CATEGORIES, groupByCategory } from "@/lib/category";
import { prisma } from "@/lib/prisma";
import { formatDistanceToNow } from "date-fns";
import { Plus, Settings, type LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

/** Banyaknya data terbaru per bagian */
const RECENT_LIMIT = 3;

interface Entry {
  id: string;
  title: string;
  img: string | null;
  createdAt: Date;
  /** Logo ditampilkan utuh, gambar lain memenuhi kotaknya */
  isLogo?: boolean;
  isDraft?: boolean;
}

const QUICK_ACTIONS: { href: string; label: string; Icon: LucideIcon }[] = [
  { href: "/admin/experience/new", label: "New_Experience", Icon: Plus },
  { href: "/admin/education/new", label: "New_Education", Icon: Plus },
  ...CATEGORIES.map((c) => ({ href: `/admin/projects/new?category=${c.id}`, label: `New_${c.label}`, Icon: Plus })),
  { href: "/admin/certificates/new", label: "New_Certificate", Icon: Plus },
  { href: "/admin/articles/new", label: "New_Article", Icon: Plus },
  { href: "/admin/settings", label: "Site_Settings", Icon: Settings },
];

const PANEL_TITLE = "text-[10px] uppercase tracking-widest text-white/50 font-bold";

export default async function AdminDashboard() {
  const [projects, articles, certificates, experience, education] = await Promise.all([
    prisma.project.findMany({
      select: { id: true, title: true, category: true, featured: true, homeDisplay: true, img: true, createdAt: true },
    }),
    prisma.article.findMany({ select: { id: true, title: true, published: true, img: true, createdAt: true } }),
    prisma.certificate.findMany({ select: { id: true, title: true, homeDisplay: true, img: true, createdAt: true } }),
    prisma.experience.findMany({
      select: { id: true, organization: true, img: true, createdAt: true, roles: { select: { end: true } } },
    }),
    prisma.education.findMany({ select: { id: true, school: true, end: true, img: true, createdAt: true } }),
  ]);

  const roles = experience.flatMap((e) => e.roles);
  const published = articles.filter((a) => a.published).length;

  // Kuncinya alamat di MENU, jadi dashboard dan sidebar selalu sejalan
  const sections: Record<string, { sub: string; editPath: string; entries: Entry[] }> = {
    "/admin/experience": {
      sub: `${roles.length} ${roles.length === 1 ? "role" : "roles"}, ${roles.filter((r) => !r.end).length} current`,
      editPath: "/admin/experience",
      entries: experience.map((e) => ({ ...e, title: e.organization, isLogo: true })),
    },
    "/admin/education": {
      sub: `${education.filter((e) => !e.end).length} current`,
      editPath: "/admin/education",
      entries: education.map((e) => ({ ...e, title: e.school, isLogo: true })),
    },
    ...Object.fromEntries(
      groupByCategory(projects).map(({ id, items }) => [
        adminListHref(id),
        {
          sub: `${items.filter((p) => p.homeDisplay).length} front page, ${items.filter((p) => p.featured).length} featured`,
          editPath: "/admin/projects",
          entries: items,
        },
      ])
    ),
    "/admin/certificates": {
      sub: `${certificates.filter((c) => c.homeDisplay).length} front page`,
      editPath: "/admin/certificates",
      entries: certificates,
    },
    "/admin/articles": {
      sub: `${published} published, ${articles.length - published} draft`,
      editPath: "/admin/articles",
      entries: articles.map((a) => ({ ...a, isDraft: !a.published })),
    },
  };

  const cards = MENU.flatMap((group) => group.items).filter((item) => item.href !== "/admin");

  return (
    <div className="space-y-8 font-mono max-w-5xl">
      <div>
        <h2 className="text-accent text-[10px] tracking-[0.4em] uppercase mb-2 font-bold">System_Status :: Online</h2>
        <h1 className="text-4xl font-black">DASHBOARD<span className="text-accent animate-pulse">_</span></h1>
      </div>

      {/* Satu kartu per bagian */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
        {cards.map(({ href, label, Icon }) => {
          const section = sections[href];
          return (
            <Link
              key={href}
              href={href}
              className="group bg-white/[0.03] border border-white/10 hover:border-accent/50 p-5 transition-colors"
            >
              <div className="flex items-center justify-between gap-3 mb-3">
                <p className="text-white/50 group-hover:text-accent text-[10px] uppercase tracking-widest transition-colors">{label}</p>
                <Icon size={16} aria-hidden className="shrink-0 text-accent/70" />
              </div>
              <p className="text-3xl font-black text-accent">{section ? section.entries.length : "Edit"}</p>
              <p className="text-white/50 text-[10px] mt-1">{section ? section.sub : "hero, about, links, SEO"}</p>
            </Link>
          );
        })}
      </div>

      {/* Terbaru di tiap bagian */}
      <div className="grid xl:grid-cols-2 gap-6">
        {cards.filter(({ href }) => sections[href]).map(({ href, label, Icon }) => {
          const { editPath, entries } = sections[href];
          const newest = entries.toSorted((a, b) => b.createdAt.getTime() - a.createdAt.getTime()).slice(0, RECENT_LIMIT);
          return (
            <section key={href} className="min-w-0 bg-white/[0.02] border border-white/10">
              <div className="flex items-center gap-3 p-4 border-b border-white/5">
                <Icon size={16} aria-hidden className="shrink-0 text-accent/70" />
                <h3 className={PANEL_TITLE}>Newest_{label}</h3>
                <Link href={href} className="ml-auto text-[10px] text-accent hover:underline uppercase tracking-wider">View_All</Link>
              </div>
              {newest.length === 0 && <p className="p-4 text-white/40 text-xs">Nothing here yet.</p>}
              {newest.length > 0 && (
                <div className="grid grid-cols-3 gap-3 p-4">
                  {newest.map(({ id, title, img, createdAt, isLogo, isDraft }) => (
                    <Link key={id} href={`${editPath}/${id}`} title={title} className="group min-w-0">
                      <div className="relative aspect-video overflow-hidden border border-white/10 group-hover:border-accent/50 bg-white/[0.03] flex items-center justify-center transition-colors">
                        {img ? (
                          <Image src={img} alt="" fill unoptimized className={isLogo ? "object-contain p-2" : "object-cover"} />
                        ) : (
                          <Icon size={24} aria-hidden className="text-accent/40" />
                        )}
                      </div>
                      <p className="text-xs font-bold mt-2 line-clamp-2 break-words group-hover:text-accent transition-colors">{title}</p>
                      <p className="text-[10px] text-white/50 mt-1">
                        {isDraft && "Draft, "}{formatDistanceToNow(createdAt, { addSuffix: true })}
                      </p>
                    </Link>
                  ))}
                </div>
              )}
            </section>
          );
        })}

        {/* Quick Actions */}
        <div className="min-w-0 border border-white/10 p-4 bg-white/[0.02]">
          <p className={`${PANEL_TITLE} mb-4`}>Quick_Actions</p>
          <div className="flex flex-wrap gap-3">
            {QUICK_ACTIONS.map(({ href, label, Icon }) => (
              <Link
                key={href}
                href={href}
                className="flex items-center gap-2 border border-accent/30 text-accent hover:bg-accent hover:text-black px-3 py-2 text-[10px] uppercase tracking-widest font-bold transition-all"
              >
                <Icon size={12} aria-hidden /> {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
