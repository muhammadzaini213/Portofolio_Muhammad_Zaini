"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

interface TimelineSectionProps {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
}

/** Bagian halaman depan untuk experience dan education. */
export function TimelineSection({ id, eyebrow, title, children }: TimelineSectionProps) {
  return (
    <section id={id} className="max-w-7xl mx-auto px-6 pb-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="text-[#fed001] font-mono text-xs tracking-widest uppercase mb-2">{eyebrow}</h2>
        <h1 className="text-4xl md:text-5xl font-black text-white">{title}</h1>
      </motion.div>
      <div className="space-y-6">{children}</div>
    </section>
  );
}

interface TimelineCardProps {
  name: string;
  url: string | null;
  img: string | null;
  icon: LucideIcon;
  meta?: string;
  children?: ReactNode;
}

/** Satu tempat: logo, nama, dan isinya. */
export function TimelineCard({ name, url, img, icon: Icon, meta, children }: TimelineCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="bg-white/5 rounded-2xl border border-white/10 hover:border-[#fed001]/50 transition-colors duration-500 p-6 md:p-8"
    >
      <div className="flex items-center gap-4 md:gap-6">
        <div className="relative w-12 h-12 md:w-14 md:h-14 shrink-0 rounded-xl overflow-hidden bg-black/20 flex items-center justify-center text-[#fed001]">
          {img ? <Image src={img} alt="" fill unoptimized className="object-contain" /> : <Icon size={24} aria-hidden />}
        </div>
        <div className="min-w-0">
          <h3 className="text-xl font-bold text-white leading-snug break-words">
            {url ? (
              <a href={url} target="_blank" rel="noopener noreferrer" className="hover:text-[#fed001] transition-colors">
                {name}
              </a>
            ) : name}
          </h3>
          {meta && <p className="text-white/60 text-sm mt-1">{meta}</p>}
        </div>
      </div>
      {children}
    </motion.article>
  );
}

/** Teks polos dari panel admin; baris baru dipertahankan. */
export function TimelineText({ children }: { children: string }) {
  return <p className="text-white/70 text-sm md:text-base leading-relaxed whitespace-pre-line break-words mt-3">{children}</p>;
}
