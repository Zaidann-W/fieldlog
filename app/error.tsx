"use client";

import { useEffect } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Container className="py-16 min-[900px]:py-24">
      <div className="max-w-[640px]">
        <p className="mb-4 font-mono text-xs tracking-[0.08em] text-danger uppercase">
          {"// error"}
        </p>
        <h1 className="mb-4 text-[clamp(2rem,4.6vw,3rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-text">
          Terjadi kesalahan
        </h1>
        <p className="mb-8 max-w-[52ch] text-base leading-[1.7] text-text-secondary">
          Halaman gagal dimuat. Coba muat ulang bagian ini, atau kembali ke
          Home bila masalah berlanjut.
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <Button type="button" variant="accent" onClick={reset}>
            Coba lagi
          </Button>
          <ButtonLink href="/" variant="outline">
            Kembali ke Home
          </ButtonLink>
        </div>
      </div>
    </Container>
  );
}
