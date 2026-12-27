import { CertificateList } from "@/components/CertificateList";
import { CERTIFICATE_ORDER } from "@/lib/order";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Certificates | Zaini Portfolio",
  description: "Certificates in game development and software, plus game competitions and events.",
};

export default async function CertificatesPage() {
  const certificates = await prisma.certificate.findMany({ orderBy: CERTIFICATE_ORDER });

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

        <header className="mb-10 md:mb-14">
          <h2 className="text-[#fed001] font-mono text-xs md:text-sm tracking-widest uppercase mb-2">Credentials</h2>
          <h1 className="text-4xl md:text-7xl font-black mb-4 md:mb-6 leading-tight">All Certificates</h1>
          <p className="text-white/60 text-base md:text-lg max-w-2xl leading-relaxed">
            Courses, game jams and competitions. Use Verify to check one with its issuer.
          </p>
        </header>

        {certificates.length > 0 ? (
          <CertificateList certificates={certificates} />
        ) : (
          <p className="text-white/60">No certificates yet.</p>
        )}
      </div>
    </main>
  );
}
