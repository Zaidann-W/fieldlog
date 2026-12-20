import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { TerminalBlock } from "@/components/ui/TerminalBlock";

export const metadata: Metadata = {
  title: "Halaman tidak ditemukan",
};

export default function NotFound() {
  return (
    <Container className="py-16 min-[900px]:py-24">
      <div className="max-w-[640px]">
        <p className="mb-4 font-mono text-xs tracking-[0.08em] text-accent uppercase">
          {"// 404"}
        </p>
        <h1 className="mb-4 text-[clamp(2rem,4.6vw,3rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-text">
          Halaman tidak ditemukan
        </h1>
        <p className="mb-8 max-w-[52ch] text-base leading-[1.7] text-text-secondary">
          Alamat yang kamu cari tidak ada atau sudah dipindahkan. Kembali lewat
          salah satu tautan di bawah.
        </p>

        <TerminalBlock
          title="~/404"
          lines={[
            { prompt: "$", text: "cd /halaman-yang-dicari" },
            {
              text: "bash: cd: /halaman-yang-dicari: command not found",
              tone: "danger",
            },
          ]}
          className="mb-8"
        />

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <ButtonLink href="/" variant="accent">
            Kembali ke Home
          </ButtonLink>
          <ButtonLink href="/write-ups" variant="outline">
            Lihat Write-ups
          </ButtonLink>
          <ButtonLink href="/contact" variant="text">
            Kontak
          </ButtonLink>
        </div>
      </div>
    </Container>
  );
}
