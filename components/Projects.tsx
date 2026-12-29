"use client";

import Image from "next/image";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

interface Project {
  id: string;
  slug: string;
  title: string;
  role: string;
  img: string;
  link: string | null;
  desc: string;
  featured: boolean;
  homeDisplay: boolean;
  content: string;
  createdAt: Date;
}

interface ProjectsProps {
  id?: string;
  eyebrow: string;
  title: string;
  allHref?: string;
  projects: Project[];
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export function Projects({ id, eyebrow, title, projects, allHref = "/projects" }: ProjectsProps) {
  // Hanya tampilkan yang homeDisplay: true, max 6
  const homeProjects = projects.filter((p) => p.homeDisplay).slice(0, 6);
  const hasMore = projects.length > homeProjects.length;

  if (projects.length === 0) return null;

  return (
    <section id={id} className="max-w-7xl mx-auto px-6 pb-32">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4"
      >
        <div>
          <h2 className="text-[#fed001] font-mono text-xs tracking-widest uppercase mb-2">
            {eyebrow}
          </h2>
          <h1 className="text-4xl md:text-5xl font-black text-white">
            {title}
          </h1>
        </div>
        <div className="flex flex-col md:items-end gap-3">
          {hasMore && (
            <Link
              href={allHref}
              className="inline-flex items-center gap-2 text-[#fed001] font-mono text-xs uppercase tracking-widest hover:gap-4 transition-all group"
            >
              <span>View All</span>
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </Link>
          )}
        </div>
      </motion.div>

      {/* Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 gap-8 md:center-last-8"
      >
        {homeProjects.map((p) => (
          <motion.div key={p.id} variants={itemVariants}>
            <Link
              href={`/projects/${p.slug}`}
              className="group relative block bg-[#2d2d2d] rounded-2xl overflow-hidden border border-white/5 transition-all duration-500 hover:border-[#fed001]/50 hover:-translate-y-2"
            >
              {/* Image Container */}
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={p.img}
                  alt={p.title}
                  fill
                  unoptimized
                  className="object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
                />
                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="bg-[#fed001] p-3 rounded-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <ArrowUpRight size={24} className="text-black" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-white group-hover:text-[#fed001] transition-colors">
                    {p.title}
                  </h3>
                </div>
                <p className="text-white/50 text-sm font-medium uppercase tracking-wider">
                  {p.role}
                </p>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>

      {/* View All Button (bottom) */}
      {hasMore && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 flex justify-center"
        >
          <Link
            href={allHref}
            className="group inline-flex items-center gap-3 border border-white/10 hover:border-[#fed001]/50 px-8 py-4 rounded-full text-white hover:text-[#fed001] font-mono text-xs uppercase tracking-widest transition-all duration-300 hover:bg-[#fed001]/5"
          >
            <span>View All</span>
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      )}
    </section>
  );
}
