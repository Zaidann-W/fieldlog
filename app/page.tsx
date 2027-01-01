import type { Metadata } from "next";
import { CertificatesPreview } from "@/components/home/CertificatesPreview";
import { FocusAreas } from "@/components/home/FocusAreas";
import { Hero } from "@/components/home/Hero";
import { JourneyPreview } from "@/components/home/JourneyPreview";
import { LatestBar } from "@/components/home/LatestBar";
import { ToolsPreview } from "@/components/home/ToolsPreview";
import { WriteUpsPreview } from "@/components/home/WriteUpsPreview";
import { ContactCTA } from "@/components/ui/ContactCTA";
import { Container } from "@/components/ui/Container";
import { getCertificates, getJourney, getTools, getWriteUps } from "@/lib/content";
import { site } from "@/lib/site";
import { serializeJsonLd } from "@/lib/utils";

export const metadata: Metadata = {
  title: { absolute: `${site.name} · ${site.role}` },
  description: site.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const writeUps = getWriteUps();
  const journey = getJourney();
  const certificates = getCertificates();
  const tools = getTools();

  const latestWriteUp = writeUps[0];
  const journalPreview = journey.slice(0, 2);
  const currentCourse = journey.find((item) => item.status === "in-progress");
  const currentFocus =
    site.focusAreas
      .find((area) => area.status === "aktif")
      ?.title.toLowerCase() ?? "cyber security";

  const writeUpTitles = Object.fromEntries(
    writeUps.map((writeUp) => [writeUp.slug, writeUp.title]),
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: site.url,
    jobTitle: site.role,
    description: site.description,
    knowsAbout: site.focusAreas.map((area) => area.title),
    sameAs: site.socials.map((social) => social.url),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <Container>
        <Hero
          name={site.name}
          role={site.role}
          statement={site.statement}
          lead={site.lead}
          focus={currentFocus}
          latestWriteUp={latestWriteUp}
          journalPreview={journalPreview}
          currentCourse={currentCourse}
        />
        <LatestBar item={latestWriteUp} />
      </Container>

      <Container>
        <FocusAreas areas={site.focusAreas} />
        <WriteUpsPreview
          items={writeUps.slice(0, 3)}
          total={writeUps.length}
        />
        <JourneyPreview
          items={journey.slice(0, 3)}
          writeUpTitles={writeUpTitles}
        />
        <ToolsPreview
          items={tools.slice(0, 3)}
          total={tools.length}
        />
        <CertificatesPreview
          items={certificates.slice(0, 3)}
          total={certificates.length}
        />
      </Container>

      <ContactCTA
        note="// form kontak"
        title="Ada lab, CTF, atau koreksi untuk catatan ini?"
        description="Kirim pesan lewat form. Terbuka untuk diskusi, mentorship, dan rekomendasi pelajaran berikutnya."
        label="Kirim pesan"
      />
    </>
  );
}
