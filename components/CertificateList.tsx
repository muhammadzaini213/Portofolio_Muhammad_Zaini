"use client";

import { useState } from "react";
import type { Certificate } from "@prisma/client";
import { CERTIFICATE_CATEGORIES } from "@/lib/certificate";
import { CertificateCard } from "./CertificateCard";

export function CertificateList({ certificates }: { certificates: Certificate[] }) {
  const [active, setActive] = useState("all");

  const filters = [
    { id: "all", label: "All", count: certificates.length },
    ...CERTIFICATE_CATEGORIES.map((category) => ({
      ...category,
      count: certificates.filter((c) => c.category === category.id).length,
    })).filter((category) => category.count > 0),
  ];
  const shown = active === "all" ? certificates : certificates.filter((c) => c.category === active);

  return (
    <>
      <div role="group" aria-label="Filter certificates" className="flex flex-wrap gap-3 mb-10">
        {filters.map(({ id, label, count }) => (
          <button
            key={id}
            type="button"
            aria-pressed={active === id}
            onClick={() => setActive(id)}
            className={`px-5 py-2.5 rounded-full border font-mono text-xs uppercase tracking-widest transition-colors ${
              active === id
                ? "bg-[#fed001] border-[#fed001] text-black font-bold"
                : "border-white/15 text-white/70 hover:border-[#fed001]/50 hover:text-[#fed001]"
            }`}
          >
            {label} {count}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:max-lg:center-last-6">
        {shown.map((c) => (
          <CertificateCard key={c.id} certificate={c} reserveImage={shown.some((other) => other.img)} />
        ))}
      </div>
    </>
  );
}
