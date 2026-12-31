import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { CertificateGallery } from "@/components/certificates/CertificateGallery";
import { Tag } from "@/components/ui/Tag";
import { formatMonth, isPlaceholderVerifyUrl, issuerInitials } from "@/lib/utils";
import type { Certificate } from "@/types/content";

type CertificateCardProps = {
  certificate: Certificate;
  revealIndex?: number;
};

export function CertificateCard({
  certificate,
  revealIndex = 0,
}: CertificateCardProps) {
  const verifyUrl =
    certificate.verifyUrl && !isPlaceholderVerifyUrl(certificate.verifyUrl)
      ? certificate.verifyUrl
      : null;
  const galleryImages = [
    ...(certificate.thumbnail
      ? [
          {
            src: certificate.thumbnail,
            alt: `Sisi depan sertifikat ${certificate.title}`,
            label: "Sisi depan",
            kind: "certificate" as const,
          },
        ]
      : []),
    ...(certificate.thumbnailBack
      ? [
          {
            src: certificate.thumbnailBack,
            alt: `Sisi belakang sertifikat ${certificate.title}`,
            label: "Sisi belakang",
            kind: "certificate" as const,
          },
        ]
      : []),
    ...(certificate.documentation ?? []).map((item, index) => ({
      src: item.src,
      alt: `Dokumentasi ${certificate.title}: ${item.caption}`,
      label: `Dok ${index + 1}`,
      caption: item.caption,
      kind: "documentation" as const,
    })),
  ];

  return (
    <article
      data-reveal
      style={{ "--reveal-i": revealIndex } as CSSProperties}
      className="flex h-full flex-col rounded-lg border border-border bg-surface p-5 transition-colors duration-200 hover:border-accent-dim min-[640px]:p-6"
    >
      {galleryImages.length > 0 ? (
        <CertificateGallery title={certificate.title} images={galleryImages} />
      ) : null}

      <div className="flex items-start gap-4">
        <span
          aria-hidden="true"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-md border border-border-strong bg-bg font-mono text-[11px] leading-none font-medium tracking-[0.04em] text-text-secondary"
        >
          {issuerInitials(certificate.issuer)}
        </span>
        <div className="min-w-0">
          <p className="font-mono text-[11px] leading-[1.5] tracking-[0.06em] text-accent uppercase">
            {certificate.issuer}
          </p>
          <h2 className="mt-1.5 text-[18px] leading-[1.35] font-medium tracking-[-0.015em] text-text">
            {certificate.title}
          </h2>
        </div>
      </div>

      <dl className="mt-5 grid gap-2 border-t border-border pt-4 font-mono text-xs leading-[1.6]">
        <div className="flex items-baseline gap-3">
          <dt className="w-16 shrink-0 text-[10.5px] tracking-[0.06em] text-text-muted uppercase">
            Terbit
          </dt>
          <dd className="text-text-secondary">
            <time dateTime={certificate.issueDate}>
              {formatMonth(certificate.issueDate)}
            </time>
          </dd>
        </div>
        {certificate.credentialId ? (
          <div className="flex items-baseline gap-3">
            <dt className="w-16 shrink-0 text-[10.5px] tracking-[0.06em] text-text-muted uppercase">
              ID
            </dt>
            <dd
              className="min-w-0 flex-1 truncate text-text-secondary"
              title={certificate.credentialId}
            >
              {certificate.credentialId}
            </dd>
          </div>
        ) : null}
      </dl>

      <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5">
        {certificate.skills.map((skill) => (
          <Tag key={skill} label={skill} />
        ))}
      </div>

      <div className="mt-auto pt-6">
        {verifyUrl ? (
          <div className="flex items-center justify-between gap-4 border-t border-border pt-4">
            <a
              href={verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 font-mono text-xs leading-none text-text-secondary transition-colors duration-150 hover:text-accent"
            >
              Verifikasi
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        ) : null}
      </div>
    </article>
  );
}
