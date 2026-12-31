import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { LogPanel } from "@/components/home/LogPanel";
import { ButtonLink } from "@/components/ui/Button";
import type { JourneyEntry, WriteUpMeta } from "@/types/content";

type HeroProps = {
  name: string;
  role: string;
  statement: string;
  lead: string;
  focus: string;
  latestWriteUp?: WriteUpMeta;
  journalPreview: JourneyEntry[];
  currentCourse?: JourneyEntry;
};

function jakartaNow() {
  const now = new Date();
  const date = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
  const time = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(now);

  return { date, time };
}

export function Hero({
  name,
  role,
  statement,
  lead,
  focus,
  latestWriteUp,
  journalPreview,
  currentCourse,
}: HeroProps) {
  const { date, time } = jakartaNow();

  return (
    <section aria-label="Perkenalan">
      <div className="home-hero-rule grid gap-x-5 gap-y-1 border-b border-border py-3.5 font-mono text-[11px] leading-[1.4] tracking-[0.06em] text-text-muted uppercase min-[640px]:text-xs min-[900px]:grid-cols-[1fr_auto_1fr]">
        <span>
          <b className="font-medium text-text-secondary">LOG</b> / {date} · sesi
          belajar
        </span>
        <span className="min-[900px]:border-l min-[900px]:border-border min-[900px]:pl-5">
          Jakarta / {time} WIB
        </span>
        <span className="inline-flex items-center gap-2 text-accent min-[900px]:justify-self-end min-[900px]:border-l min-[900px]:border-border min-[900px]:pl-5">
          <span
            aria-hidden="true"
            className="inline-block h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_0_3px_var(--color-accent-soft)]"
          />
          sedang belajar: {focus}
        </span>
      </div>

      <div className="grid items-center gap-10 py-12 min-[900px]:grid-cols-[minmax(0,1.32fr)_minmax(0,0.88fr)] min-[900px]:gap-12 min-[900px]:py-[72px] min-[1080px]:gap-[72px]">
        <div className="home-hero-main">
          <p className="font-mono text-[11px] leading-[1.5] tracking-[0.08em] text-text-muted uppercase min-[640px]:text-xs">
            {role} / field log
          </p>
          <h1 className="mt-4 text-[clamp(2.6rem,5.8vw,4.9rem)] leading-[0.96] font-semibold tracking-[-0.042em] text-text uppercase">
            {name}
          </h1>

          <div className="mt-7 grid grid-cols-[minmax(0,1fr)_minmax(0,0.46fr)] gap-3 min-[640px]:gap-4">
            <figure className="relative overflow-hidden rounded-[10px] border border-border bg-surface-2">
              <Image
                src="/avatar.webp"
                alt="Foto Alif Zaidan Azmi"
                width={960}
                height={1200}
                priority
                sizes="(min-width: 1080px) 34vw, (min-width: 900px) 42vw, 72vw"
                className="aspect-[4/4.9] w-full object-cover object-[center_18%] grayscale contrast-[1.08] brightness-[0.72]"
              />
              <figcaption className="flex items-center justify-between gap-3 border-t border-border px-3 py-2 font-mono text-[10px] leading-[1.4] tracking-[0.08em] text-text-muted uppercase">
                <span>portrait / 01</span>
                <span className="text-accent">jakarta</span>
              </figcaption>
            </figure>

            <div className="grid gap-3">
              <figure className="relative overflow-hidden rounded-[10px] border border-border bg-surface-2">
                <Image
                  src="/certificates/lks-kota-surabaya-2026-dok-1.webp"
                  alt="Dokumentasi kegiatan LKS Kota Surabaya 2026"
                  width={720}
                  height={960}
                  sizes="(min-width: 1080px) 16vw, (min-width: 900px) 20vw, 28vw"
                  className="aspect-[3/4] w-full object-cover grayscale contrast-[1.04] brightness-[0.68]"
                />
                <figcaption className="border-t border-border px-3 py-2 font-mono text-[10px] leading-[1.4] tracking-[0.08em] text-text-muted uppercase">
                  field / 02
                </figcaption>
              </figure>
              <div className="hidden rounded-[10px] border border-border bg-surface px-3 py-3 min-[640px]:block">
                <p className="font-mono text-[10px] leading-[1.5] tracking-[0.08em] text-text-muted uppercase">
                  catatan
                </p>
                <p className="mt-2 text-[13px] leading-[1.65] text-text-secondary">
                  Belajar, lomba, dan write-up. Tercatat apa adanya.
                </p>
              </div>
            </div>
          </div>

          <p className="mt-7 max-w-[21ch] text-[clamp(1.3rem,2.2vw,1.75rem)] leading-[1.2] font-medium tracking-[-0.02em] text-text">
            {statement}
          </p>
          <p className="mt-5 max-w-[52ch] text-base leading-[1.7] text-text-secondary">
            {lead}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2">
            <ButtonLink
              href={
                latestWriteUp
                  ? `/write-ups/${latestWriteUp.slug}`
                  : "/write-ups"
              }
              variant="accent"
              className="group"
            >
              {latestWriteUp ? "Baca write-up terbaru" : "Lihat write-ups"}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-[3px]"
                aria-hidden="true"
              />
            </ButtonLink>
            <ButtonLink href="/about" variant="text" className="group">
              Tentang saya
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-[3px]"
                aria-hidden="true"
              />
            </ButtonLink>
          </div>
          <p className="mt-8 max-w-[58ch] font-mono text-[12.5px] leading-[1.7] text-text-muted">
            {"// sekarang: "}
            <span className="font-medium text-text-secondary">
              {currentCourse?.title ?? "eksplorasi mandiri"}
            </span>
            {currentCourse ? (
              <>
                {" · "}
                <span className="text-warning">berlangsung</span>
              </>
            ) : null}
            {latestWriteUp ? (
              <>
                {" · lanjut ke write-up "}
                <span className="font-medium text-text-secondary">
                  {latestWriteUp.title}
                </span>
              </>
            ) : null}
          </p>
        </div>

        <LogPanel
          name={name}
          role={role}
          entries={journalPreview}
          date={date}
          time={time}
        />
      </div>
    </section>
  );
}
