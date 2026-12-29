import { CATEGORIES, groupByCategory, projectListHref } from "@/lib/category";
import { PROJECT_ORDER } from "@/lib/order";
import { prisma } from "@/lib/prisma";
import { BrowserBar } from "@/components/BrowserBar";
import { ProjectRow } from "@/components/Projects";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Metadata } from "next";

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return CATEGORIES.map(({ id }) => ({ category: id }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const title = CATEGORIES.find((c) => c.id === category)?.title;
  return { title: `${title} | Zaini Portfolio`, description: `All ${title?.toLowerCase()} by Muhammad Zaini.` };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  const groups = groupByCategory(await prisma.project.findMany({ orderBy: PROJECT_ORDER }));
  const current = groups.find((group) => group.id === category);
  if (!current) notFound();

  const { title, items } = current;
  const featured = items.filter((p) => p.featured);
  const rest = items.filter((p) => !p.featured);

  return (
    <main className="min-h-screen bg-[#2d2d2d] text-white">
      <div className="max-w-7xl mx-auto px-6 pt-12 md:pt-20 pb-20">

        <Link
          href="/"
          className="inline-flex items-center gap-2 text-white/40 hover:text-[#fed001] transition-colors mb-10 md:mb-12 group"
        >
          <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
          <span className="font-mono text-[10px] md:text-xs uppercase tracking-widest">Back to Home</span>
        </Link>

        <header className="mb-8 md:mb-10">
          <h2 className="text-[#fed001] font-mono text-xs md:text-sm tracking-widest uppercase mb-2">
            Archive
          </h2>
          <h1 className="text-4xl md:text-7xl font-black mb-4 md:mb-6 leading-tight">
            {title}
          </h1>
        </header>

        <nav aria-label="Project categories" className="flex flex-wrap gap-3 mb-12 md:mb-16">
          {groups.filter((group) => group.items.length > 0 || group.id === category).map((group) => (
            <Link
              key={group.id}
              href={projectListHref(group.id)}
              aria-current={group.id === category ? "page" : undefined}
              className={`px-5 py-2.5 rounded-full border font-mono text-xs uppercase tracking-widest transition-colors ${
                group.id === category
                  ? "bg-[#fed001] border-[#fed001] text-black font-bold"
                  : "border-white/15 text-white/70 hover:border-[#fed001]/50 hover:text-[#fed001]"
              }`}
            >
              {group.title} {group.items.length}
            </Link>
          ))}
        </nav>

        {items.length === 0 && <p className="text-white/60">No {title.toLowerCase()} yet.</p>}

        {featured.length > 0 && (
          <div className="mb-16 md:mb-24">
            <div className="flex items-center gap-4 mb-8">
              <span className="text-[#fed001] font-mono text-xs tracking-widest uppercase">Featured {title}</span>
              <div className="h-[1px] flex-1 bg-white/10" />
            </div>
            <div className="grid gap-6">
              {featured.map((p) => (
                <Link
                  key={p.id}
                  href={`/projects/${p.slug}`}
                  className="group relative block bg-white/5 rounded-2xl overflow-hidden border border-white/10 hover:border-[#fed001]/50 transition-all duration-500"
                >
                  <div className="grid md:grid-cols-5 gap-0">
                    <div className="md:col-span-3">
                      {category === "website" && <BrowserBar link={p.link} />}
                      <div className="relative aspect-video overflow-hidden">
                        <Image
                          src={p.img}
                          alt={p.title}
                          fill
                          unoptimized
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                      </div>
                    </div>
                    <div className="md:col-span-2 min-w-0 p-8 md:p-10 flex flex-col justify-center gap-4">
                      <div>
                        <p className="text-[#fed001] font-mono text-xs uppercase tracking-widest mb-2">{p.role}</p>
                        <h2 className="text-2xl xl:text-4xl break-words font-black text-white group-hover:text-[#fed001] transition-colors leading-tight">
                          {p.title}
                        </h2>
                      </div>
                      <p className="text-white/50 text-sm md:text-base leading-relaxed">{p.desc}</p>
                      <div className="flex items-center gap-3 text-white font-bold text-xs uppercase tracking-widest group-hover:gap-5 transition-all">
                        <span>View Project</span>
                        <div className="h-[2px] w-8 bg-[#fed001]" />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {rest.length > 0 && (
          <div className="mb-16 md:mb-24">
            <div className="flex items-center gap-4 mb-8">
              <span className="text-[#fed001] font-mono text-xs tracking-widest uppercase">{title}</span>
              <div className="h-[1px] flex-1 bg-white/10" />
              <span className="text-white/30 font-mono text-xs">{rest.length} {rest.length === 1 ? "project" : "projects"}</span>
            </div>
            {category === "software" ? (
              <div className="border-y border-white/10 divide-y divide-white/10">
                {rest.map((p) => <ProjectRow key={p.id} project={p} />)}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:center-last-6">
                {rest.map((p) => (
                  <Link
                    key={p.id}
                    href={`/projects/${p.slug}`}
                    className="group block bg-white/5 rounded-2xl overflow-hidden border border-white/5 hover:border-[#fed001]/50 transition-all duration-500 hover:-translate-y-1"
                  >
                    {category === "website" && <BrowserBar link={p.link} />}
                    <div className="relative aspect-video overflow-hidden">
                      <Image
                        src={p.img}
                        alt={p.title}
                        fill
                        unoptimized
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <div className="bg-[#fed001] p-3 rounded-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                          <ArrowUpRight size={20} className="text-black" />
                        </div>
                      </div>
                    </div>
                    <div className="p-6">
                      <p className="text-[#fed001] font-mono text-[10px] uppercase tracking-widest mb-1">{p.role}</p>
                      <h3 className="text-xl font-bold text-white group-hover:text-[#fed001] transition-colors">
                        {p.title}
                      </h3>
                      {p.desc && (
                        <p className="text-white/40 text-sm mt-2 line-clamp-2 leading-relaxed">{p.desc}</p>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  )
}
