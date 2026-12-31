import { CertificateCard } from "@/components/certificates/CertificateCard";
import type { Certificate } from "@/types/content";

type CertificateGridProps = {
  items: Certificate[];
};

export function CertificateGrid({ items }: CertificateGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 min-[640px]:grid-cols-2 min-[1080px]:grid-cols-3">
      {items.map((certificate, index) => (
        <CertificateCard
          key={certificate.id}
          certificate={certificate}
          revealIndex={index}
        />
      ))}
    </div>
  );
}
