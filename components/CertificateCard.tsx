"use client";

import { useRef } from "react";
import Image from "next/image";
import type { Certificate } from "@prisma/client";
import { ArrowUpRight, Award, X } from "lucide-react";
import { formatMonth } from "@/lib/certificate";

interface CertificateCardProps {
  certificate: Certificate;
  /** Sediakan ruang gambar walau kosong, supaya sejajar dengan kartu yang bergambar */
  reserveImage: boolean;
}

export function CertificateCard({ certificate: c, reserveImage }: CertificateCardProps) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <article className="h-full flex flex-col bg-white/5 rounded-2xl overflow-hidden border border-white/10 hover:border-[#fed001]/50 transition-colors duration-500">
      {!c.img && reserveImage && (
        <div aria-hidden className="hidden md:flex aspect-[4/3] items-center justify-center bg-black/20 text-[#fed001]/60">
          <Award size={56} strokeWidth={1.25} />
        </div>
      )}
      {c.img && (
        <>
          <button
            type="button"
            onClick={() => dialog.current?.showModal()}
            aria-label={`Enlarge certificate: ${c.title}`}
            className="group relative aspect-[4/3] w-full overflow-hidden bg-black/20 cursor-zoom-in"
          >
            <Image
              src={c.img}
              alt=""
              fill
              unoptimized
              className="object-contain transition-transform duration-700 group-hover:scale-105"
            />
          </button>

          <dialog
            ref={dialog}
            aria-label={c.title}
            onClick={() => dialog.current?.close()}
            className="m-auto max-w-[95vw] max-h-[95dvh] bg-transparent backdrop:bg-black/85"
          >
            <button
              type="button"
              aria-label="Close"
              className="absolute top-3 right-3 p-2 rounded-full bg-black/70 text-white hover:text-[#fed001] transition-colors"
            >
              <X size={20} />
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element -- ukuran asli gambar tidak diketahui */}
            <img src={c.img} alt={`Certificate: ${c.title}`} loading="lazy" className="max-w-[95vw] max-h-[95dvh] object-contain" />
          </dialog>
        </>
      )}

      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-4 mb-3">
          <p className="text-[#fed001] font-mono text-[10px] uppercase tracking-widest leading-relaxed">{c.issuer}</p>
          {!c.img && (
            <Award size={20} aria-hidden className={`shrink-0 text-[#fed001] ${reserveImage ? "md:hidden" : ""}`} />
          )}
        </div>
        <h3 className="text-lg font-bold text-white leading-snug mb-3">{c.title}</h3>
        <p className="text-white/60 text-sm">
          {formatMonth(c.issued)}
          {c.expires && <> · Valid until {formatMonth(c.expires)}</>}
        </p>
        {c.credentialId && (
          <p className="text-white/50 font-mono text-[11px] mt-2 break-all">ID {c.credentialId}</p>
        )}
        {c.url && (
          <a
            href={c.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Verify certificate: ${c.title}`}
            className="mt-auto pt-5 self-start inline-flex items-center gap-2 text-white hover:text-[#fed001] font-bold text-xs uppercase tracking-widest transition-colors"
          >
            Verify <ArrowUpRight size={14} />
          </a>
        )}
      </div>
    </article>
  );
}
