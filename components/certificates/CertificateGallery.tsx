"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useSlidingIndicator } from "@/components/ui/useSlidingIndicator";

export type CertificateGalleryImage = {
  src: string;
  alt: string;
  label: string;
  caption?: string;
  kind?: "certificate" | "documentation";
};

type CertificateGalleryProps = {
  title: string;
  images: CertificateGalleryImage[];
};

export function CertificateGallery({ title, images }: CertificateGalleryProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const tabTrackRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const [activeIndex, setActiveIndex] = useState(0);
  const tabIndicator = useSlidingIndicator(tabTrackRef, String(activeIndex));
  const multiple = images.length > 1;
  const active = images[activeIndex] ?? images[0];

  if (!active) return null;

  function open() {
    setActiveIndex(0);
    dialogRef.current?.showModal();
  }

  function close() {
    dialogRef.current?.close();
  }

  function step(delta: number) {
    setActiveIndex(
      (current) => (current + delta + images.length) % images.length,
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label={`Perbesar gambar sertifikat ${title}${multiple ? ` (${images.length} gambar)` : ""}`}
        className="group relative mb-5 block aspect-[1.414/1] w-full cursor-pointer overflow-hidden rounded-md border border-border bg-white text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <Image
          src={active.src}
          alt={active.alt}
          fill
          sizes="(min-width: 1080px) 360px, (min-width: 640px) 45vw, 100vw"
          className="object-contain transition-transform duration-300 ease-out group-hover:scale-[1.015]"
        />
        <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1.5 rounded border border-white/15 bg-[#0A0D0B]/85 px-2 py-1 font-mono text-[10px] leading-none tracking-[0.04em] text-white uppercase">
          <Expand className="h-3 w-3" aria-hidden="true" />
          {multiple ? `${images.length} gambar` : "Perbesar"}
        </span>
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClick={(event) => {
          if (event.target === dialogRef.current) close();
        }}
        onClose={() => setActiveIndex(0)}
        className="cert-gallery m-auto w-[min(94vw,1080px)] max-w-none rounded-lg border border-border bg-surface p-0 text-text shadow-2xl backdrop:bg-black/85"
      >
        <div className="flex max-h-[92vh] flex-col">
          <div className="flex items-start justify-between gap-4 border-b border-border px-4 py-3.5 min-[640px]:px-6">
            <div key={active.src} className="gallery-meta min-w-0">
              <p className="font-mono text-[10.5px] leading-none tracking-[0.08em] text-accent uppercase">
                {active.label}
              </p>
              <h2
                id={titleId}
                className="mt-2 text-[15px] leading-[1.4] font-medium tracking-[-0.01em] text-text min-[640px]:text-base"
              >
                {title}
              </h2>
              {active.caption ? (
                <p className="mt-1 text-xs leading-[1.55] text-text-secondary">
                  {active.caption}
                </p>
              ) : null}
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Tutup pratinjau"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-md border border-border text-text-secondary transition-colors hover:border-border-strong hover:text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-auto bg-bg p-3 min-[640px]:p-6">
            <Image
              key={active.src}
              src={active.src}
              alt={active.alt}
              width={1400}
              height={990}
              sizes="(min-width: 1120px) 1032px, 94vw"
              className={`gallery-image h-auto max-h-[68vh] w-auto max-w-full rounded-sm object-contain ${
                active.kind === "documentation" ? "bg-bg" : "bg-white"
              }`}
            />
            {multiple ? (
              <>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Gambar sebelumnya"
                  className="absolute top-1/2 left-3 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-border bg-surface/90 text-text transition-colors hover:border-accent-dim hover:text-accent min-[640px]:left-5"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Gambar berikutnya"
                  className="absolute top-1/2 right-3 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-border bg-surface/90 text-text transition-colors hover:border-accent-dim hover:text-accent min-[640px]:right-5"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </>
            ) : null}
          </div>

          {multiple ? (
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-4 py-3 min-[640px]:px-6">
              <div
                ref={tabTrackRef}
                role="group"
                aria-label="Pilih gambar"
                className={`tab-track flex flex-wrap gap-2 ${
                  tabIndicator ? "tabs-slide-ready" : ""
                }`}
              >
                {tabIndicator ? (
                  <span
                    aria-hidden="true"
                    className="tab-indicator"
                    style={tabIndicator}
                  />
                ) : null}
                {images.map((image, index) => (
                  <button
                    key={image.src}
                    type="button"
                    aria-pressed={index === activeIndex}
                    data-tab-active={index === activeIndex ? "true" : undefined}
                    onClick={() => setActiveIndex(index)}
                    className={`inline-flex h-11 items-center rounded-full border px-3.5 font-mono text-xs leading-none transition-colors duration-150 min-[640px]:h-8 ${
                      index === activeIndex
                        ? "border-accent-dim bg-accent-soft text-accent"
                        : "border-border text-text-secondary hover:border-border-strong hover:text-text"
                    }`}
                  >
                    {image.label}
                  </button>
                ))}
              </div>
              <span className="font-mono text-[11px] leading-none tracking-[0.06em] text-text-muted">
                {activeIndex + 1} / {images.length}
              </span>
            </div>
          ) : null}
        </div>
      </dialog>
    </>
  );
}
