import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { SocialLinks } from "@/components/navigation/SocialLinks";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Kontak",
  description:
    "Hubungi Alif Zaidan Azmi untuk diskusi security, mentorship, atau peluang belajar.",
  alternates: { canonical: "/contact" },
};

const infoHeading =
  "font-mono text-[11px] leading-[1.5] font-medium tracking-[0.08em] text-text-muted uppercase";

export default function ContactPage() {
  const endpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT?.trim() ?? "";

  return (
    <Container>
      <PageHeader
        title="Contact"
        description="Terbuka untuk diskusi, mentorship, dan peluang belajar. Tidak ada email publik. Gunakan form atau tautan sosial."
      />

      <div className="grid gap-12 py-10 min-[1024px]:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] min-[1024px]:gap-16 min-[1024px]:py-14">
        <section aria-label="Form kontak" className="max-w-[560px]">
          <ContactForm endpoint={endpoint} />
        </section>

        <aside
          aria-label="Informasi kontak"
          className="grid content-start gap-8 min-[1024px]:border-l min-[1024px]:border-border min-[1024px]:pl-10"
        >
          <div>
            <h2 className={infoHeading}>Waktu respons</h2>
            <p className="mt-2 text-[15px] leading-[1.7] text-text-secondary">
              Biasanya 1–3 hari. Untuk hal mendesak, gunakan kanal sosial yang
              tersedia.
            </p>
          </div>

          <div>
            <h2 className={infoHeading}>Privasi</h2>
            <p className="mt-2 text-[15px] leading-[1.7] text-text-secondary">
              Data yang kamu kirim hanya dipakai untuk membalas pesan ini.
            </p>
          </div>

          <div>
            <h2 className={infoHeading}>Sosial</h2>
            <div className="mt-3">
              <SocialLinks variant="contact" />
            </div>
          </div>
        </aside>
      </div>
    </Container>
  );
}
