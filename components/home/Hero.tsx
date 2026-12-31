import type { CSSProperties } from "react";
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
  const words = Array.from(name.toUpperCase());
  const nameWords: string[][] = [];
  let currentWord: string[] = [];
  for (const char of words) {
    if (char === " ") {
      if (currentWord.length) {
        nameWords.push(currentWord);
        currentWord = [];
      }
      continue;
    }
    currentWord.push(char);
  }
  if (currentWord.length) nameWords.push(currentWord);
  const seedAfter = Math.ceil((nameWords[0]?.length ?? 1) / 2);
  let letterIndex = 0;

  return (
    <section aria-label="Perkenalan" className="relative overflow-hidden">
      <div className="hero1-backdrop" aria-hidden="true">
        <Image
          src="/certificates/lks-kota-surabaya-2026-dok-2.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-[0.08] grayscale contrast-[1.15]"
        />
      </div>

      <div className="relative z-10 home-hero-rule grid gap-x-5 gap-y-1 border-b border-border py-3.5 font-mono text-[11px] leading-[1.4] tracking-[0.06em] text-text-muted uppercase min-[640px]:text-xs min-[900px]:grid-cols-[1fr_auto_1fr]">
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

      <div className="relative z-10 grid items-center gap-10 py-12 min-[900px]:grid-cols-[minmax(0,1.32fr)_minmax(0,0.88fr)] min-[900px]:gap-12 min-[900px]:py-[72px] min-[1080px]:gap-[72px]">
        <div className="home-hero-main">
          <h1
            aria-label={name}
            className="text-[clamp(2.5rem,5.6vw,4.6rem)] leading-[1.02] font-semibold tracking-[-0.038em] text-text uppercase"
          >
            <span className="hero1-track" aria-hidden="true">
              {nameWords.map((word, wordIndex) => (
                <span className="hero1-word-wrap" key={`word-${wordIndex}`}>
                  {wordIndex > 0 ? <span className="hero1-space" /> : null}
                  <span className="hero1-word">
                    {word.map((letter, localIndex) => {
                      const order = letterIndex++;
                      return (
                        <span key={`l-${order}`}>
                          <span className="hero1-mask">
                            <span
                              className="hero1-letter"
                              style={{ "--hero-i": order } as CSSProperties}
                            >
                              {letter}
                            </span>
                          </span>
                          {wordIndex === 0 && localIndex + 1 === seedAfter ? (
                            <span className="hero1-seed">
                              <Image
                                src="/avatar.webp"
                                alt=""
                                width={120}
                                height={150}
                                className="h-full w-full object-cover object-[center_18%] grayscale"
                              />
                            </span>
                          ) : null}
                        </span>
                      );
                    })}
                  </span>
                </span>
              ))}
            </span>
          </h1>
          <p className="mt-6 max-w-[21ch] text-[clamp(1.3rem,2.2vw,1.75rem)] leading-[1.28] font-medium tracking-[-0.018em] text-text">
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
