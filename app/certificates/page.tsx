import type { Metadata } from "next";
import { Award, SearchX } from "lucide-react";
import { CertificateGrid } from "@/components/certificates/CertificateGrid";
import { ButtonLink } from "@/components/ui/Button";
import { ContactCTA } from "@/components/ui/ContactCTA";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { FilterBar, type FilterOption } from "@/components/ui/FilterBar";
import { PageHeader } from "@/components/ui/PageHeader";
import { getCertificates } from "@/lib/content";

export const metadata: Metadata = {
  title: "Sertifikat",
  description:
    "Sertifikat, penghargaan, dan bukti pembelajaran Alif Zaidan Azmi, dengan tautan verifikasi bila tersedia.",
  alternates: { canonical: "/certificates" },
};

const ALL = "all";

type CertificatesPageProps = {
  searchParams: Promise<{
    issuer?: string | string[];
  }>;
};

function firstValue(value: string | string[] | undefined) {
  return (Array.isArray(value) ? value[0] : value)?.trim() ?? "";
}

function issuerKey(issuer: string) {
  return issuer
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default async function CertificatesPage({
  searchParams,
}: CertificatesPageProps) {
  const params = await searchParams;
  const activeIssuer = firstValue(params.issuer) || ALL;

  const allItems = getCertificates();
  const issuerMap = new Map<string, string>();

  for (const certificate of allItems) {
    const key = issuerKey(certificate.issuer);
    if (key && !issuerMap.has(key)) issuerMap.set(key, certificate.issuer);
  }

  const issuerOptions: FilterOption[] = [
    { label: "Semua", value: ALL },
    ...Array.from(issuerMap.entries())
      .sort(([, left], [, right]) => left.localeCompare(right))
      .map(([value, label]) => ({ label, value })),
  ];

  const items =
    activeIssuer === ALL
      ? allItems
      : allItems.filter(
          (certificate) => issuerKey(certificate.issuer) === activeIssuer,
        );

  const meta =
    activeIssuer === ALL
      ? `${allItems.length} sertifikat`
      : `${items.length} dari ${allItems.length} sertifikat`;

  return (
    <>
      <Container>
        <PageHeader
          title="Certificates"
          description="Sertifikat, penghargaan, dan bukti pembelajaran yang sudah dikumpulkan."
          meta={meta}
        />

        {allItems.length > 0 ? (
          <section
            aria-label="Filter sertifikat"
            className="border-b border-border py-6"
          >
            <FilterBar
              label="Penerbit"
              options={issuerOptions}
              active={activeIssuer}
              param="issuer"
              basePath="/certificates"
            />
          </section>
        ) : null}

        <div className="py-10 min-[900px]:py-14">
          {allItems.length === 0 ? (
            <EmptyState
              icon={Award}
              title="Sertifikat sedang ditambahkan"
              description="Bukti pembelajaran akan muncul di sini setelah sertifikat tersedia."
            />
          ) : items.length === 0 ? (
            <EmptyState
              icon={SearchX}
              title="Tidak ada hasil"
              description="Belum ada sertifikat dari penerbit ini."
              action={
                <ButtonLink href="/certificates" variant="outline">
                  Reset filter
                </ButtonLink>
              }
            />
          ) : (
            <>
              <CertificateGrid items={items} />
              <p className="mt-6 font-mono text-xs leading-[1.6] text-text-muted">
                {"// Tautan verifikasi mengarah ke sumber resmi penerbit bila tersedia."}
              </p>
            </>
          )}
        </div>
      </Container>

      <ContactCTA
        note="// rekomendasi"
        title="Punya rekomendasi program atau sertifikasi berikutnya?"
        description="Saya terbuka untuk masukan program belajar security yang relevan. Kirim detailnya lewat halaman kontak."
      />
    </>
  );
}
