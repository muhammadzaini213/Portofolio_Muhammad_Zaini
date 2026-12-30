"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { motion } from "framer-motion";
import { FeaturedArticle } from "./FeaturedArticle";

interface Article {
  id: string;
  slug: string;
  title: string;
  desc: string;
  label: string | null;
  img: string | null;
  content: string;
  published: boolean;
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

interface ArticlesProps {
  articles: Article[];
}

export function Articles({ articles }: ArticlesProps) {
    const featured = articles.find((a) => a.featured);
    const latestArticles = articles.filter((a) => a !== featured).slice(0, 4);

    if (articles.length === 0) return null;

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5,
                ease: "easeOut" as const
            }
        },
    };

    return (
        <section id="articles" className="max-w-7xl mx-auto px-6 pb-32">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex items-end justify-between mb-12 border-b border-white/5 pb-6"
            >
                <div>
                    <h2 className="text-accent font-mono text-xs tracking-widest uppercase mb-2">
                        Journal
                    </h2>
                    <h1 className="text-4xl md:text-5xl font-black text-white">
                        Latest Articles
                    </h1>
                </div>
                <Link
                    href="/articles"
                    className="group flex items-center gap-2 text-accent font-bold text-sm uppercase tracking-wider transition-all"
                >
                    View All
                    <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </Link>
            </motion.div>

            {featured && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: "easeOut" as const }}
                    className="mb-12"
                >
                    <FeaturedArticle article={featured} />
                </motion.div>
            )}

            {latestArticles.length > 0 && (
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid md:grid-cols-2 gap-x-12 gap-y-10 md:center-last-12"
                >
                    {latestArticles.map((a) => (
                        <motion.div key={a.id} variants={itemVariants}>
                            <Link
                                href={`/articles/${a.slug}`}
                                className="group block relative"
                            >
                                <div className="flex flex-col gap-4">
                                    {a.img && (
                                        <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/10">
                                            <Image src={a.img} alt="" fill unoptimized className="object-cover transition-transform duration-700 group-hover:scale-105" />
                                        </div>
                                    )}
                                    {a.label && (
                                        <div className="flex items-center gap-3 text-white/30 font-mono text-[10px] uppercase tracking-widest transition-colors group-hover:text-accent/60">
                                            <BookOpen size={14} />
                                            <span>{a.label}</span>
                                        </div>
                                    )}

                                    <h3 className="text-2xl font-bold text-white group-hover:text-accent transition-all duration-300 leading-tight">
                                        {a.title}
                                    </h3>

                                    <p className="text-white/50 text-base leading-relaxed line-clamp-2">
                                        {a.desc}
                                    </p>

                                    <div className="flex items-center gap-2 text-white/20 group-hover:text-white transition-colors text-xs font-bold uppercase tracking-widest pt-2">
                                        Read Article
                                        <div className="h-[1px] w-0 group-hover:w-8 bg-accent transition-all duration-500" />
                                    </div>
                                </div>

                                <div className="absolute -inset-x-4 -inset-y-4 scale-95 bg-white/2 rounded-2xl opacity-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 -z-10" />
                            </Link>
                        </motion.div>
                    ))}
                </motion.div>
            )}
        </section>
    );
}