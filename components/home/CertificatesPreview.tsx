import { ArrowUpRight, Award } from "lucide-react";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  formatMonth,
  isPlaceholderVerifyUrl,
  issuerInitials,
} from "@/lib/utils";
import type { Certificate } from "@/types/content";

type CertificatesPreviewProps = {
  items: Certificate[];
  total: number;
};

export function CertificatesPreview({
  items,
  total,
}: CertificatesPreviewProps) {
  return (
    <section
      aria-labelledby="sertifikat-preview-heading"
      className="border-t border-border py-16 min-[900px]:py-[88px]"
    >
      <SectionHeading
        id="sertifikat-preview-heading"
        title="Bukti eksternal"
        description="Sertifikat, penghargaan, dan bukti pembelajaran yang sudah dikumpulkan."
        action={
          total > 0
            ? { label: `semua sertifikat (${total})`, href: "/certificates" }
            : undefined
        }
      />

      {items.length === 0 ? (
        <EmptyState
          icon={Award}
          title="Sertifikat sedang ditambahkan"
          description="Sertifikat yang sudah terverifikasi akan muncul di sini."
        />
      ) : (
        <>
          <ul className="border-t border-border">
            {items.map((certificate) => {
              const meta = [
                certificate.issuer,
                formatMonth(certificate.issueDate),
                certificate.credentialId
                  ? `ID ${certificate.credentialId}`
                  : null,
              ]
                .filter(Boolean)
                .join(" · ");
              const verifyUrl =
                certificate.verifyUrl &&
                !isPlaceholderVerifyUrl(certificate.verifyUrl)
                  ? certificate.verifyUrl
                  : null;

              return (
                <li
                  key={certificate.id}
                  className="grid grid-cols-[42px_minmax(0,1fr)] items-center gap-x-3.5 gap-y-2 border-b border-border py-[18px] min-[640px]:grid-cols-[46px_minmax(0,1fr)_auto] min-[640px]:gap-5 min-[640px]:py-5"
                >
                  <span
                    aria-hidden="true"
                    className="grid h-[42px] w-[42px] place-items-center rounded-md border border-border-strong bg-surface font-mono text-[11px] leading-none font-medium tracking-[0.04em] text-text-secondary"
                  >
                    {issuerInitials(certificate.issuer)}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[17px] leading-[1.45] font-medium tracking-[-0.01em] text-text">
                      {certificate.title}
                    </h3>
                    <p className="mt-0.5 font-mono text-xs leading-[1.6] break-words text-text-muted">
                      {meta}
                    </p>
                  </div>
                  <div className="col-start-2 row-start-2 justify-self-start min-[640px]:col-start-3 min-[640px]:row-start-1 min-[640px]:justify-self-end">
                    {verifyUrl ? (
                      <a
                        href={verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1.5 font-mono text-[12.5px] leading-[1.6] font-medium whitespace-nowrap text-text-secondary transition-colors duration-150 hover:text-accent"
                      >
                        Verifikasi
                        <ArrowUpRight
                          className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    ) : (
                      <span className="font-mono text-xs leading-[1.6] text-text-muted">
                        Verifikasi belum tersedia
                      </span>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="mt-3.5 font-mono text-xs leading-[1.6] text-text-muted">
            {"// verifikasi ditautkan ke sumber resmi bila tersedia"}
          </p>
        </>
      )}
    </section>
  );
}
