import type { CSSProperties } from "react";
import { StatusLabel } from "@/components/ui/StatusLabel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { FocusArea } from "@/lib/site";

type FocusAreasProps = {
  areas: readonly FocusArea[];
};

const tones = {
  aktif: "accent",
  dasar: "muted",
  latihan: "warning",
} as const;

export function FocusAreas({ areas }: FocusAreasProps) {
  return (
    <section
      aria-labelledby="fokus-heading"
      className="py-16 min-[900px]:py-[88px]"
    >
      <SectionHeading
        id="fokus-heading"
        index="(01)"
        title="Yang sedang saya pelajari"
        description="Empat bidang yang sedang saya tekuni, dengan status jujur: aktif, latihan, atau masih dasar."
      />

      <ul className="border-t border-border">
        {areas.map((area, index) => (
          <li
            key={area.title}
            data-reveal
            style={{ "--reveal-i": index } as CSSProperties}
            className="row-accent grid gap-1.5 border-b border-border py-5 transition-colors duration-150 hover:bg-[linear-gradient(90deg,var(--color-accent-soft),transparent_60%)] min-[640px]:grid-cols-[112px_240px_minmax(0,1fr)] min-[640px]:items-baseline min-[640px]:gap-6 min-[640px]:py-6"
          >
            <StatusLabel tone={tones[area.status]}>
              {area.status}
            </StatusLabel>
            <h3 className="text-[19px] leading-[1.35] font-medium tracking-[-0.015em] text-text">
              {area.title}
            </h3>
            <p className="max-w-[52ch] text-[15px] leading-[1.65] text-text-secondary">
              {area.description}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
