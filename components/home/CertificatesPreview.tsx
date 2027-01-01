import type { CSSProperties } from "react";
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
        index="(05)"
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
          description="Sertifikat yang sudah dikumpulkan akan muncul di sini."
        />
      ) : (
        <>
          <ul className="border-t border-border">
            {items.map((certificate, index) => {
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
                  data-reveal
                  style={{ "--reveal-i": index } as CSSProperties}
                  className="group grid grid-cols-[42px_minmax(0,1fr)] items-center gap-x-3.5 gap-y-2 border-b border-border py-[18px] transition-colors duration-200 hover:bg-[linear-gradient(90deg,transparent,var(--color-accent-soft)_10%,transparent_88%)] min-[640px]:grid-cols-[46px_minmax(0,1fr)_auto] min-[640px]:gap-5 min-[640px]:py-5"
                >
                  <span
                    aria-hidden="true"
                    className="grid h-[42px] w-[42px] place-items-center rounded-md border border-border-strong bg-surface font-mono text-[11px] leading-none font-medium tracking-[0.04em] text-text-secondary transition-[border-color,color,transform] duration-200 group-hover:-translate-y-0.5 group-hover:border-accent-dim group-hover:text-accent"
                  >
                    {issuerInitials(certificate.issuer)}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[17px] leading-[1.45] font-medium tracking-[-0.01em] text-text transition-colors duration-150 group-hover:text-accent">
                      {certificate.title}
                    </h3>
                    <p className="mt-0.5 font-mono text-xs leading-[1.6] break-words text-text-muted">
                      {meta}
                    </p>
                  </div>
                  {verifyUrl ? (
                    <div className="col-start-2 row-start-2 justify-self-start min-[640px]:col-start-3 min-[640px]:row-start-1 min-[640px]:justify-self-end">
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
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </>
      )}
    </section>
  );
}
