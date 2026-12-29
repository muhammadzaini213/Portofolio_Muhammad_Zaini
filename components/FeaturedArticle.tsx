import Image from "next/image";
import Link from "next/link";

interface FeaturedArticleProps {
  article: { slug: string; title: string; desc: string; img: string | null };
}

export function FeaturedArticle({ article }: FeaturedArticleProps) {
  return (
    <Link
      href={`/articles/${article.slug}`}
      className={`group block bg-white/5 rounded-2xl overflow-hidden border border-white/10 border-l-4 border-l-[#fed001] hover:border-[#fed001]/50 hover:border-l-[#fed001] transition-all duration-500 ${article.img ? "md:grid md:grid-cols-2" : ""}`}
    >
      {article.img && (
        <div className="relative aspect-video md:aspect-auto md:min-h-72 overflow-hidden">
          <Image src={article.img} alt="" fill unoptimized className="object-cover transition-transform duration-700 group-hover:scale-105" />
        </div>
      )}
      <div className={`min-w-0 p-8 ${article.img ? "xl:p-12 flex flex-col justify-center" : "md:p-12"}`}>
        <p className="text-[#fed001] font-mono text-xs uppercase tracking-widest mb-4">Featured Article</p>
        <h3 className={`text-2xl font-black text-white group-hover:text-[#fed001] transition-colors leading-tight break-words mb-4 ${article.img ? "xl:text-4xl" : "md:text-4xl"}`}>
          {article.title}
        </h3>
        <p className="text-white/60 text-base md:text-lg leading-relaxed max-w-3xl mb-6">{article.desc}</p>
        <div className="flex items-center gap-3 text-white font-bold text-xs uppercase tracking-widest group-hover:gap-5 transition-all">
          <span>Read Article</span>
          <div className="h-[2px] w-8 bg-[#fed001]" />
        </div>
      </div>
    </Link>
  );
}
