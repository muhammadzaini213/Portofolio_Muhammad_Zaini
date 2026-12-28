"use client";

import type { Prisma } from "@prisma/client";
import { Briefcase } from "lucide-react";
import { formatDuration, formatPeriod } from "@/lib/period";
import { TimelineCard, TimelineSection, TimelineText } from "./Timeline";

type ExperienceWithRoles = Prisma.ExperienceGetPayload<{ include: { roles: true } }>;

interface ExperienceProps {
  experience: ExperienceWithRoles[];
  /** Bulan ini, "YYYY-MM". Dari server, supaya hasilnya sama saat hydration */
  now: string;
}

export function Experience({ experience, now }: ExperienceProps) {
  if (experience.length === 0) return null;

  return (
    <TimelineSection id="experience" eyebrow="Career" title="Experience">
      {experience.map((e) => (
        <TimelineCard
          key={e.id}
          name={e.organization}
          url={e.url}
          img={e.img}
          icon={Briefcase}
          meta={[e.roles.length > 1 && formatDuration(e.roles, now), e.location].filter(Boolean).join(" · ")}
        >
          <ol className="mt-6 md:ml-7">
            {e.roles.map((role, i) => (
              <li key={role.id} className="relative pl-8 pb-8 last:pb-0">
                {/* Garis ke tahap sebelumnya */}
                {i < e.roles.length - 1 && <span aria-hidden className="absolute left-[5px] top-3 -bottom-2 w-0.5 bg-white/15" />}
                <span
                  aria-hidden
                  className={`absolute left-0 top-2 w-3 h-3 rounded-full border-2 border-[#fed001] ${role.end ? "bg-[#2d2d2d]" : "bg-[#fed001]"}`}
                />
                <h4 className="text-lg font-bold text-white leading-snug break-words">{role.title}</h4>
                <p className="text-white/60 text-sm mt-1">
                  {[role.type, formatPeriod(role), formatDuration([role], now)].filter(Boolean).join(" · ")}
                </p>
                {role.desc && <TimelineText>{role.desc}</TimelineText>}
              </li>
            ))}
          </ol>
        </TimelineCard>
      ))}
    </TimelineSection>
  );
}
