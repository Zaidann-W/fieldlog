import type { Metadata } from "next";
import { SearchX, Wrench } from "lucide-react";
import { ToolList } from "@/components/tools/ToolList";
import { ButtonLink } from "@/components/ui/Button";
import { ContactCTA } from "@/components/ui/ContactCTA";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { FilterBar, type FilterOption } from "@/components/ui/FilterBar";
import { PageHeader } from "@/components/ui/PageHeader";
import { getTools } from "@/lib/content";
import type { ToolCategory } from "@/types/content";

export const metadata: Metadata = {
  title: "Tools",
  description:
    "Tool CLI dan web buatan Alif Zaidan Azmi untuk triage binary, forensik gambar, dan web CTF. Dilengkapi link repo, download, dan contoh pakai singkat.",
  alternates: { canonical: "/tools" },
};

const ALL = "all";

const categoryOrder: ToolCategory[] = [
  "reverse",
  "binary",
  "forensic",
  "web",
];

const categoryLabels: Record<ToolCategory, string> = {
  reverse: "Reverse",
  binary: "Binary / Pwn",
  forensic: "Forensic",
  web: "Web",
};

type ToolsPageProps = {
  searchParams: Promise<{
    category?: string | string[];
  }>;
};

function firstValue(value: string | string[] | undefined) {
  return (Array.isArray(value) ? value[0] : value)?.trim() ?? "";
}

export default async function ToolsPage({ searchParams }: ToolsPageProps) {
  const params = await searchParams;
  const activeCategory = firstValue(params.category) || ALL;

  const allItems = getTools();
  const categoryOptions: FilterOption[] = [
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

  const items =
    activeCategory === ALL
      ? allItems
      : allItems.filter((tool) => tool.category === activeCategory);

  const meta =
    activeCategory === ALL
      ? `${allItems.length} tool`
      : `${items.length} dari ${allItems.length} tool`;

  return (
    <>
      <Container>
        <PageHeader
          title="Tools"
          description="Tool CLI dan web yang saya bangun untuk membantu mengerjakan CTF. Langsung dipakai, detail teknisnya di README GitHub. Cerita proses belajarnya tetap ada di write-up."
          meta={meta}
        />

        {allItems.length > 0 ? (
          <section
            aria-label="Filter tools"
            className="border-b border-border py-6"
          >
            <FilterBar
              label="Kategori"
              options={categoryOptions}
              active={activeCategory}
              param="category"
              basePath="/tools"
            />
          </section>
        ) : null}

        <div
          key={activeCategory}
          className="results-enter py-10 min-[900px]:py-14"
        >
          {allItems.length === 0 ? (
            <EmptyState
              icon={Wrench}
              title="Tool sedang disiapkan"
              description="Artefak tool CTF yang sudah dirilis akan muncul di sini beserta tautan repo dan cara pakainya."
            />
          ) : items.length === 0 ? (
            <EmptyState
              icon={SearchX}
              title="Tidak ada tool"
              description="Belum ada tool untuk kategori ini. Coba kategori lain."
              action={
                <ButtonLink href="/tools" variant="outline">
                  Reset filter
                </ButtonLink>
              }
            />
          ) : (
            <ToolList items={items} />
          )}
        </div>
      </Container>

      <ContactCTA
        note="// issue & masukan"
        title="Menemukan bug atau butuh fitur baru?"
        description="Buka issue di repo GitHub tool terkait, atau kirim pesan langsung lewat halaman kontak."
        label="Kirim pesan"
      />
    </>
  );
}
