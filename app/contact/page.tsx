import type { Metadata } from "next";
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
  return (
    <Container>
      <PageHeader
        title="Contact"
        description="Terbuka untuk diskusi, mentorship, dan peluang belajar. Tidak ada email publik. Hubungi saya lewat GitHub, LinkedIn, atau Instagram."
      />

      <div className="grid gap-12 py-10 min-[1024px]:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] min-[1024px]:gap-16 min-[1024px]:py-14">
        <section
          data-reveal
          aria-label="Kanal kontak"
          className="max-w-[560px]"
        >
          <p className="font-mono text-[10.5px] leading-[1.5] font-medium tracking-[0.08em] text-accent uppercase">
            {"// kanal"}
          </p>
          <h2 className="mt-3 text-xl leading-[1.3] font-medium tracking-[-0.015em] text-text">
            Hubungi lewat media sosial
          </h2>
          <p className="mt-3 max-w-[52ch] text-[15px] leading-[1.7] text-text-secondary">
            Pilih kanal yang paling nyaman. Saya membaca semua pesan yang masuk
            lewat GitHub, LinkedIn, atau Instagram.
          </p>
          <div className="mt-7">
            <SocialLinks variant="contact" />
          </div>
        </section>

        <aside
          data-reveal
          aria-label="Informasi kontak"
          className="grid content-start gap-8 min-[1024px]:border-l min-[1024px]:border-border min-[1024px]:pl-10"
        >
          <div>
            <h2 className={infoHeading}>Waktu respons</h2>
            <p className="mt-2 text-[15px] leading-[1.7] text-text-secondary">
              Biasanya 1-3 hari. Untuk hal mendesak, gunakan kanal sosial yang
              tersedia.
            </p>
          </div>

          <div>
            <h2 className={infoHeading}>Privasi</h2>
            <p className="mt-2 text-[15px] leading-[1.7] text-text-secondary">
              Data yang kamu kirim hanya dipakai untuk membalas pesan ini.
            </p>
          </div>
        </aside>
      </div>
    </Container>
  );
}
