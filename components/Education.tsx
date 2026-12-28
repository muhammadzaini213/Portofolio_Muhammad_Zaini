"use client";

import type { Education as EducationRow } from "@prisma/client";
import { GraduationCap } from "lucide-react";
import { formatPeriod } from "@/lib/period";
import { TimelineCard, TimelineSection, TimelineText } from "./Timeline";

export function Education({ education }: { education: EducationRow[] }) {
  if (education.length === 0) return null;

  return (
    <TimelineSection id="education" eyebrow="Background" title="Education">
      {education.map((e) => (
        <TimelineCard
          key={e.id}
          name={e.school}
          url={e.url}
          img={e.img}
          icon={GraduationCap}
          meta={[e.degree, formatPeriod(e)].filter(Boolean).join(" · ")}
        >
          {e.desc && <TimelineText>{e.desc}</TimelineText>}
        </TimelineCard>
      ))}
    </TimelineSection>
  );
}
