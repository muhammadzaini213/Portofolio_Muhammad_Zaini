// app/admin/page.tsx
import { CATEGORY_ICONS, MENU } from "@/lib/admin-menu";
import { adminListHref, CATEGORIES, groupByCategory, parseCategory } from "@/lib/category";
import { prisma } from "@/lib/prisma";
import { formatDistanceToNow } from "date-fns";
import { Award, Briefcase, FileText, GraduationCap, Plus, Settings, type LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const RECENT_LIMIT = 8;
/** Yang paling baru tampil sebagai kartu bergambar, sisanya sebagai baris. */
const RECENT_CARDS = 3;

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
    prisma.certificate.findMany({ select: { id: true, title: true, issuer: true, homeDisplay: true, img: true, createdAt: true } }),
    prisma.experience.findMany({
      select: { id: true, organization: true, img: true, createdAt: true, roles: { select: { end: true } } },
    }),
    prisma.education.findMany({ select: { id: true, school: true, end: true, img: true, createdAt: true } }),
  ]);

  const roles = experience.flatMap((e) => e.roles);
  const published = articles.filter((a) => a.published).length;

  // Kuncinya alamat di MENU, jadi kartu dan sidebar selalu sejalan
  const stats: Record<string, { value: number; sub: string }> = {
    "/admin/experience": {
      value: experience.length,
      sub: `${roles.length} ${roles.length === 1 ? "role" : "roles"}, ${roles.filter((r) => !r.end).length} current`,
    },
    "/admin/education": { value: education.length, sub: `${education.filter((e) => !e.end).length} current` },
    ...Object.fromEntries(
      groupByCategory(projects).map(({ id, items }) => [
        adminListHref(id),
        {
          value: items.length,
          sub: `${items.filter((p) => p.homeDisplay).length} front page, ${items.filter((p) => p.featured).length} featured`,
        },
      ])
    ),
    "/admin/certificates": {
      value: certificates.length,
      sub: `${certificates.filter((c) => c.homeDisplay).length} front page`,
    },
    "/admin/articles": {
      value: articles.length,
      sub: `${published} published, ${articles.length - published} draft`,
    },
  };

  const recent: { href: string; title: string; type: string; Icon: LucideIcon; img: string | null; isLogo?: boolean; createdAt: Date }[] = [
    ...projects.map((p) => {
      const category = parseCategory(p.category);
      return {
        href: `/admin/projects/${p.id}`,
        title: p.title,
        type: CATEGORIES.find((c) => c.id === category)!.label,
        Icon: CATEGORY_ICONS[category],
        img: p.img,
        createdAt: p.createdAt,
      };
    }),
    ...articles.map((a) => ({
      href: `/admin/articles/${a.id}`,
      title: a.title,
      type: a.published ? "Article" : "Article (draft)",
      Icon: FileText,
      img: a.img,
      createdAt: a.createdAt,
    })),
    ...certificates.map((c) => ({
      href: `/admin/certificates/${c.id}`,
      title: c.title,
      type: `Certificate, ${c.issuer}`,
      Icon: Award,
      img: c.img,
      createdAt: c.createdAt,
    })),
    ...experience.map((e) => ({
      href: `/admin/experience/${e.id}`,
      title: e.organization,
      type: "Experience",
      Icon: Briefcase,
      img: e.img,
      isLogo: true,
      createdAt: e.createdAt,
    })),
    ...education.map((e) => ({
      href: `/admin/education/${e.id}`,
      title: e.school,
      type: "Education",
      Icon: GraduationCap,
      img: e.img,
      isLogo: true,
      createdAt: e.createdAt,
    })),
  ]
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    .slice(0, RECENT_LIMIT);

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
          const stat = stats[href];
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
              <p className="text-3xl font-black text-accent">{stat ? stat.value : "Edit"}</p>
              <p className="text-white/50 text-[10px] mt-1">{stat ? stat.sub : "hero, about, links, SEO"}</p>
            </Link>
          );
        })}
      </div>

      {/* Terbaru dari semua bagian */}
      <div className="bg-white/[0.02] border border-white/10">
        <p className={`${PANEL_TITLE} p-5 border-b border-white/5`}>Recently_Added</p>
        {recent.length === 0 && <p className="p-5 text-white/40 text-xs">Nothing here yet.</p>}
        {recent.length > 0 && (
          <div className="grid lg:grid-cols-3 gap-4 p-4 border-b border-white/5">
            {recent.slice(0, RECENT_CARDS).map(({ href, title, type, Icon, img, isLogo, createdAt }) => (
              <Link key={href} href={href} className="group min-w-0 border border-white/10 hover:border-accent/50 transition-colors">
                <div className="relative aspect-video overflow-hidden bg-white/[0.03] flex items-center justify-center">
                  {img ? (
                    <Image src={img} alt="" fill unoptimized className={isLogo ? "object-contain p-6" : "object-cover"} />
                  ) : (
                    <Icon size={32} aria-hidden className="text-accent/40" />
                  )}
                </div>
                <div className="p-4">
                  <p className="text-sm font-bold truncate group-hover:text-accent transition-colors">{title}</p>
                  <p className="flex items-center gap-2 text-[10px] text-white/50 mt-1.5">
                    <Icon size={12} aria-hidden className="shrink-0 text-accent/70" />
                    <span className="truncate">{type}</span>
                  </p>
                  <p className="text-[10px] text-white/40 mt-1">{formatDistanceToNow(createdAt, { addSuffix: true })}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
        <div className="divide-y divide-white/5">
          {recent.slice(RECENT_CARDS).map(({ href, title, type, Icon, createdAt }) => (
            <Link key={href} href={href} className="flex items-center gap-4 p-4 hover:bg-white/[0.03] transition-all group">
              <Icon size={16} aria-hidden className="shrink-0 text-accent/70" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold truncate group-hover:text-accent transition-colors">{title}</p>
                <p className="text-[10px] text-white/50 mt-0.5 truncate">{type}</p>
              </div>
              <span className="shrink-0 text-white/40 text-[10px]">{formatDistanceToNow(createdAt, { addSuffix: true })}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="border border-white/10 p-5 bg-white/[0.02]">
        <p className={`${PANEL_TITLE} mb-4`}>Quick_Actions</p>
        <div className="flex flex-wrap gap-3">
          {QUICK_ACTIONS.map(({ href, label, Icon }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-2 border border-accent/30 text-accent hover:bg-accent hover:text-black px-4 py-2 text-[10px] uppercase tracking-widest font-bold transition-all"
            >
              <Icon size={12} aria-hidden /> {label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
