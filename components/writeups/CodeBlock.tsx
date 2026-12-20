"use client";

import {
  useEffect,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
} from "react";
import { Check, Copy } from "lucide-react";

type CopyState = "idle" | "copied" | "error";

type CodeBlockProps = ComponentPropsWithoutRef<"pre"> & {
  "data-language"?: string;
};

export function CodeBlock({
  className = "",
  children,
  ...props
}: CodeBlockProps) {
  const { "data-language": language, ...preProps } = props;
  const preRef = useRef<HTMLPreElement>(null);
  const timerRef = useRef<number | null>(null);
  const [copyState, setCopyState] = useState<CopyState>("idle");

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  function getCodeText() {
    const pre = preRef.current;
    if (!pre) return "";

    const lines = pre.querySelectorAll("[data-line]");
    if (lines.length > 0) {
      return Array.from(lines)
        .map((line) => line.textContent ?? "")
        .join("\n")
        .replace(/\n$/, "");
    }

    return (pre.textContent ?? "").replace(/\n$/, "");
  }

  async function handleCopy() {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard API tidak tersedia");
      }
      await navigator.clipboard.writeText(getCodeText());
      setCopyState("copied");
      timerRef.current = window.setTimeout(() => setCopyState("idle"), 1500);
    } catch {
      setCopyState("error");
      timerRef.current = window.setTimeout(() => setCopyState("idle"), 2000);
    }
  }

  const copyLabel =
    copyState === "copied"
      ? "Disalin"
      : copyState === "error"
        ? "Gagal"
        : "Salin";

  return (
    <div className="my-6 overflow-hidden rounded-lg border border-border bg-code-bg">
      <div className="flex items-center justify-between gap-3 border-b border-border bg-surface px-3.5 py-2.5 font-mono text-[11.5px] leading-[1.5] text-text-muted">
        <span className="tracking-[0.04em]">{language ?? "kode"}</span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={
            copyState === "copied"
              ? "Kode berhasil disalin"
              : copyState === "error"
                ? "Gagal menyalin kode, coba lagi"
                : "Salin kode"
          }
          className={`inline-flex h-[26px] items-center gap-1.5 rounded-[5px] border border-transparent px-2 font-mono text-[11px] leading-none font-medium transition-colors duration-150 hover:border-border-strong hover:bg-accent-soft hover:text-accent ${
            copyState === "copied"
              ? "text-accent"
              : copyState === "error"
                ? "text-danger"
                : "text-text-muted"
          }`}
        >
          {copyState === "copied" ? (
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          {copyLabel}
        </button>
      </div>
      <pre
        {...preProps}
        ref={preRef}
        className={`m-0 overflow-x-auto p-[18px] font-mono text-[13.5px] leading-[1.75] ${className}`}
      >
        {children}
      </pre>
      <span role="status" aria-live="polite" className="sr-only">
        {copyState === "copied"
          ? "Kode berhasil disalin ke clipboard."
          : copyState === "error"
            ? "Gagal menyalin kode."
            : ""}
      </span>
    </div>
  );
}
