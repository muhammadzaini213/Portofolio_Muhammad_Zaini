import Link from "next/link";

interface FeaturedArticleProps {
  article: { slug: string; title: string; desc: string };
}

export function FeaturedArticle({ article }: FeaturedArticleProps) {
  return (
    <Link
      href={`/articles/${article.slug}`}
      className="group block bg-white/5 rounded-2xl border border-white/10 border-l-4 border-l-[#fed001] p-8 md:p-12 hover:border-[#fed001]/50 hover:border-l-[#fed001] transition-all duration-500"
    >
      <p className="text-[#fed001] font-mono text-xs uppercase tracking-widest mb-4">Featured Article</p>
      <h3 className="text-2xl md:text-4xl font-black text-white group-hover:text-[#fed001] transition-colors leading-tight mb-4">
        {article.title}
      </h3>
      <p className="text-white/60 text-base md:text-lg leading-relaxed max-w-3xl mb-6">{article.desc}</p>
      <div className="flex items-center gap-3 text-white font-bold text-xs uppercase tracking-widest group-hover:gap-5 transition-all">
        <span>Read Article</span>
        <div className="h-[2px] w-8 bg-[#fed001]" />
      </div>
    </Link>
  );
}
