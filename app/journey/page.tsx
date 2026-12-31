import type { Metadata } from "next";
import { Compass, SearchX } from "lucide-react";
import { JourneyTimeline } from "@/components/journey/JourneyTimeline";
import { ButtonLink } from "@/components/ui/Button";
import { ContactCTA } from "@/components/ui/ContactCTA";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { FilterBar, type FilterOption } from "@/components/ui/FilterBar";
import { PageHeader } from "@/components/ui/PageHeader";
import { getJourney, getWriteUps } from "@/lib/content";
import type { JourneyCategory } from "@/types/content";

export const metadata: Metadata = {
  title: "Journey",
  description:
    "Perjalanan dan kegiatan Alif Zaidan Azmi sejak pertengahan 2025: CTF, kompetisi, proyek, dan seminar.",
  alternates: { canonical: "/journey" },
};

const categoryOrder: JourneyCategory[] = [
  "ctf",
  "competition",
  "course",
  "project",
  "seminar",
  "lab",
];

const categoryLabels: Record<JourneyCategory, string> = {
  ctf: "CTF",
  competition: "Kompetisi",
  project: "Project",
  seminar: "Seminar",
  course: "Kursus",
  lab: "Lab",
};

const ALL = "all";

const statusOptions: FilterOption[] = [
  { label: "Semua", value: ALL },
  { label: "Selesai", value: "completed" },
  { label: "Berlangsung", value: "in-progress" },
];

type JourneyPageProps = {
  searchParams: Promise<{
    type?: string | string[];
    status?: string | string[];
  }>;
};

function firstValue(value: string | string[] | undefined) {
  return (Array.isArray(value) ? value[0] : value)?.trim() ?? "";
}

export default async function JourneyPage({
  searchParams,
}: JourneyPageProps) {
  const params = await searchParams;
  const activeType = firstValue(params.type) || ALL;
  const activeStatus = firstValue(params.status) || ALL;

  const allItems = getJourney();
  const typeOptions: FilterOption[] = [
    { label: "Semua", value: ALL },
    ...categoryOrder
      .filter((category) =>
        allItems.some((item) => item.category === category),
      )
      .map((category) => ({
        label: categoryLabels[category],
        value: category,
      })),
  ];
  const items = allItems.filter((item) => {
    const matchesType = activeType === ALL || item.category === activeType;
    const matchesStatus =
      activeStatus === ALL || item.status === activeStatus;

    return matchesType && matchesStatus;
  });

  const isUnfiltered = activeType === ALL && activeStatus === ALL;
  const completedCount = items.filter(
    (item) => item.status === "completed",
  ).length;
  const allCompletedCount = allItems.filter(
    (item) => item.status === "completed",
  ).length;
  const meta = isUnfiltered
    ? `${allItems.length} entri · ${allCompletedCount} selesai`
    : `${items.length} dari ${allItems.length} entri · ${completedCount} selesai`;

  const writeUpTitles = Object.fromEntries(
    getWriteUps().map((writeUp) => [writeUp.slug, writeUp.title]),
  );

  const filterParams = {
    type: activeType === ALL ? undefined : activeType,
    status: activeStatus === ALL ? undefined : activeStatus,
  };

  return (
    <>
      <Container>
        <PageHeader
          title="Journey"
          description="Kronologi kegiatan yang sudah dan sedang dikerjakan: CTF, kompetisi, proyek, dan seminar."
          meta={meta}
        />

        <section
          aria-label="Filter journey"
          className="grid gap-5 border-b border-border py-6 min-[900px]:grid-cols-2 min-[900px]:gap-10"
        >
          <FilterBar
            label="Kategori"
            options={typeOptions}
            active={activeType}
            param="type"
            basePath="/journey"
            params={filterParams}
          />
          <FilterBar
            label="Status"
            options={statusOptions}
            active={activeStatus}
            param="status"
            basePath="/journey"
            params={filterParams}
          />
        </section>

        <div
          key={`${activeType}:${activeStatus}`}
          className="results-enter py-10 min-[900px]:py-14"
        >
          {allItems.length === 0 ? (
            <EmptyState
              icon={Compass}
              title="Belum ada entri"
              description="Milestone kursus, lab, dan CTF akan muncul di sini setelah dicatat."
            />
          ) : items.length === 0 ? (
            <div className="max-w-[720px]">
              <EmptyState
                icon={SearchX}
                title="Tidak ada hasil"
                description="Belum ada entri untuk kombinasi filter ini. Coba kategori atau status lain."
                action={
                  <ButtonLink href="/journey" variant="outline">
                    Reset filter
                  </ButtonLink>
                }
              />
            </div>
          ) : (
            <JourneyTimeline
              items={items}
              writeUpTitles={writeUpTitles}
            />
          )}
        </div>
      </Container>

      <ContactCTA
        note="// rekomendasi"
        title="Punya rekomendasi lab atau CTF berikutnya?"
        description="Kirim lewat halaman kontak. Saya terbuka untuk masukan tantangan yang relevan dengan proses belajar."
      />
    </>
  );
}
