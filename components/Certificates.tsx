"use client";

import Link from "next/link";
import type { Certificate } from "@prisma/client";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { CertificateCard } from "./CertificateCard";

export function Certificates({ certificates }: { certificates: Certificate[] }) {
  // Hanya tampilkan yang homeDisplay: true, paling banyak 2 baris: 6 di desktop, 4 di tablet, 2 di HP
  const homeCertificates = certificates.filter((c) => c.homeDisplay).slice(0, 6);

  if (certificates.length === 0) return null;

  return (
    <section id="certificates" className="max-w-7xl mx-auto px-6 pb-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4"
      >
        <div>
          <h2 className="text-[#fed001] font-mono text-xs tracking-widest uppercase mb-2">Credentials</h2>
          <h1 className="text-4xl md:text-5xl font-black text-white">Certificates</h1>
        </div>
        <Link
          href="/certificates"
          className="inline-flex items-center gap-2 text-[#fed001] font-mono text-xs uppercase tracking-widest hover:gap-4 transition-all group"
        >
          <span>View All</span>
          <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:max-lg:center-last-6">
        {homeCertificates.map((c, i) => (
          <motion.div
            key={c.id}
            className={i >= 4 ? "hidden lg:block" : i >= 2 ? "hidden md:block" : undefined}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut", delay: (i % 3) * 0.1 }}
          >
            <CertificateCard certificate={c} reserveImage={homeCertificates.some((other) => other.img)} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
