import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { SkillGroup } from "@/components/about/SkillGroup";
import { Avatar } from "@/components/ui/Avatar";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: `Tentang ${site.name} · ${site.role}`,
  },
  description:
    "Latar belakang, fokus, dan cara belajar Alif Zaidan Azmi, pelajar kelas 11 RPL yang mendalami cyber security lewat CTF.",
  alternates: { canonical: "/about" },
};

const sectionClass =
  "border-t border-border py-9 first:border-t-0 first:pt-10 min-[900px]:py-11";

export default function AboutPage() {
  const { about } = site;

  return (
    <Container>
      <PageHeader title="Tentang Saya">
        <div className="grid items-start gap-6 min-[768px]:grid-cols-[96px_minmax(0,1fr)] min-[768px]:gap-8">
          <Avatar name={site.name} src="/avatar.webp" size="lg" />
          <div className="grid max-w-[68ch] gap-4 text-base leading-[1.75] text-text-secondary">
            {about.intro.map((paragraph, index) => (
              <p key={paragraph} className={index === 0 ? "text-text" : ""}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </PageHeader>

      <div className="max-w-[68ch]">
        <section
          aria-labelledby="pendidikan-heading"
          className={sectionClass}
        >
          <SectionHeading
            id="pendidikan-heading"
            index="(01)"
            title="Pendidikan"
          />
          <p
            data-reveal
            className="text-base leading-[1.75] text-text-secondary"
          >
            {about.education}
          </p>
        </section>

        <section
          aria-labelledby="latar-heading"
          className={sectionClass}
        >
          <SectionHeading
            id="latar-heading"
            index="(02)"
            title="Latar belakang"
          />
          <div
            data-reveal
            className="grid max-w-[62ch] gap-4 text-base leading-[1.75] text-text-secondary"
          >
            {about.background.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="minat-heading"
          className={sectionClass}
        >
          <SectionHeading
            id="minat-heading"
            index="(03)"
            title="Bidang yang menarik"
          />
          <ul className="border-t border-border">
            {about.interests.map((interest, index) => (
              <li
                key={interest.title}
                data-reveal
                style={{ "--reveal-i": index } as CSSProperties}
                className="grid gap-1 border-b border-border py-4 min-[640px]:grid-cols-[220px_minmax(0,1fr)] min-[640px]:gap-6"
              >
                <h3 className="text-[17px] leading-[1.4] font-medium tracking-[-0.012em] text-text">
                  {interest.title}
                </h3>
                <p className="text-[15px] leading-[1.65] text-text-secondary">
                  {interest.reason}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="skill-heading"
          className={sectionClass}
        >
          <SectionHeading
            id="skill-heading"
            index="(04)"
            title="Skill & teknologi"
          />
          <div className="grid gap-6 min-[640px]:grid-cols-3 min-[640px]:gap-5">
            {about.skillGroups.map((group, index) => (
              <div
                key={group.label}
                data-reveal
                style={{ "--reveal-i": index } as CSSProperties}
              >
                <SkillGroup group={group} />
              </div>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="filosofi-heading"
          className={sectionClass}
        >
          <SectionHeading
            id="filosofi-heading"
            index="(05)"
            title="Filosofi belajar"
          />
          <blockquote
            data-reveal
            className="border-l border-accent-dim pl-5 text-[17px] leading-[1.75] tracking-[-0.008em] text-text"
          >
            {about.philosophy}
          </blockquote>
        </section>
      </div>

      <section
        data-reveal
        aria-label="Langkah berikutnya"
        className="mt-2 flex flex-wrap items-center gap-4 border-t border-border py-10 min-[900px]:py-12"
      >
        <p className="mr-auto max-w-[38ch] text-[15px] leading-[1.65] text-text-secondary">
          Lihat perjalanan belajar atau kirim pesan lewat halaman kontak.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <ButtonLink href="/journey" variant="accent" className="group">
            Lihat Journey
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-[3px]"
              aria-hidden="true"
            />
          </ButtonLink>
          <ButtonLink href="/contact" variant="outline">
            Kirim pesan
          </ButtonLink>
        </div>
      </section>
    </Container>
  );
}
