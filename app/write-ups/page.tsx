import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { WriteUpExplorer } from "@/components/writeups/WriteUpExplorer";
import { getWriteUps } from "@/lib/content";

export const metadata: Metadata = {
  title: "Write-ups",
  description:
    "Write-up CTF dan catatan belajar cyber security dari Alif Zaidan Azmi.",
  alternates: { canonical: "/write-ups" },
};

export default function WriteUpsPage() {
  const items = getWriteUps();

  return (
    <Container>
      <PageHeader
        title="Write-ups"
        description="Catatan proses, keputusan, dan pelajaran dari lab, CTF, serta eksperimen keamanan web."
        meta={`${items.length} artikel`}
      />
      <WriteUpExplorer items={items} />
    </Container>
  );
}
