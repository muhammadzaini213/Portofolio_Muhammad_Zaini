import { ARTICLE_ORDER } from "@/lib/order";
import { prisma } from "@/lib/prisma";
import { FeaturedArticle } from "@/components/FeaturedArticle";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default async function ArticlesPage() {
  const [articles, siteConfig] = await Promise.all([
    prisma.article.findMany({ where: { published: true }, orderBy: ARTICLE_ORDER }),
    prisma.siteConfig.findUnique({ where: { id: 1 } }),
  ]);

  const featured = articles.filter((a) => a.featured);
  const rest = articles.filter((a) => !a.featured);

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

        <header className="mb-12 md:mb-20">
          <h2 className="text-[#fed001] font-mono text-xs md:text-sm tracking-widest uppercase mb-2">
            Writing
          </h2>
          <h1 className="text-4xl md:text-7xl font-black mb-4 md:mb-6 leading-tight">
            Articles
          </h1>
          {siteConfig?.articlesIntro && (
            <p className="text-white/60 text-base md:text-lg max-w-2xl leading-relaxed whitespace-pre-line">{siteConfig.articlesIntro}</p>
          )}
        </header>

        {featured.length > 0 && (
          <div className="grid gap-6 mb-8 md:mb-12">
            {featured.map((a) => <FeaturedArticle key={a.id} article={a} />)}
          </div>
        )}

        <div className="grid gap-0">
          {articles.length === 0 && (
            <p className="text-white/30 font-mono text-sm">No articles published yet.</p>
          )}
          {rest.map((a) => (
            <Link 
              key={a.id} 
              href={`/articles/${a.slug}`} 
              className="group block"
            >
              <div className="flex flex-row items-start md:items-center justify-between gap-4 md:gap-8 py-8 md:py-10 border-b border-white/10 transition-all group-hover:border-[#fed001]/50">
                {a.img && (
                  <div className="relative w-24 md:w-64 aspect-square md:aspect-video shrink-0 rounded-xl overflow-hidden border border-white/10">
                    <Image src={a.img} alt="" fill unoptimized className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <h2 className="text-xl md:text-3xl xl:text-4xl break-words font-bold mb-2 md:mb-4 group-hover:text-[#fed001] transition-colors leading-snug">
                    {a.title}
                  </h2>
                  
                  <p className="text-white/50 text-sm md:text-lg leading-relaxed max-w-3xl line-clamp-2 md:line-clamp-none">
                    {a.desc}
                  </p>
                </div>

                <div className={`items-center self-center md:self-auto ${a.img ? "hidden md:flex" : "flex"}`}>
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-[#fed001] group-hover:border-[#fed001] transition-all transform group-hover:translate-x-1 md:group-hover:translate-x-2 shrink-0">
                    <ArrowRight 
                      size={18} 
                      className="text-white group-hover:text-black transition-colors" 
                    />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
