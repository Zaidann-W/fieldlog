"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { site } from "@/lib/site";

type MobileNavProps = {
  open: boolean;
  onClose: () => void;
};

const focusableSelector = 'a[href], button:not([disabled])';

export function MobileNav({ open, onClose }: MobileNavProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const panel = panelRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const first = panel?.querySelector<HTMLElement>(focusableSelector);
    first?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !panel) return;

      const focusables = Array.from(
        panel.querySelectorAll<HTMLElement>(focusableSelector),
      );
      if (focusables.length === 0) return;

      const firstEl = focusables[0];
      const lastEl = focusables[focusables.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (active === firstEl || !panel.contains(active)) {
          event.preventDefault();
          lastEl.focus();
        }
      } else if (active === lastEl || !panel.contains(active)) {
        event.preventDefault();
        firstEl.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      id="mobile-nav"
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Menu navigasi"
      className="mobile-nav-enter fixed inset-x-0 top-[60px] bottom-0 z-40 flex flex-col overflow-y-auto bg-bg px-[22px] pt-8 pb-10 min-[640px]:px-8 min-[900px]:hidden"
    >
      <nav aria-label="Navigasi mobile">
        <ul>
          {site.nav.map((item, index) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onClose}
                className="flex items-baseline justify-between border-b border-border py-4 text-2xl leading-none font-medium tracking-[-0.02em] text-text transition-colors duration-150 hover:text-accent"
              >
                {item.label}
                <span className="font-mono text-xs leading-none tracking-[0.04em] text-text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-auto pt-7 font-mono text-xs leading-[1.8] text-text-muted">
        <p>{"// status: "}{site.learningStatus}</p>
        <p>{"// "}{site.timezone}</p>
        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
          {site.socials.map((social) => (
            <a
              key={social.label}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-secondary transition-colors duration-150 hover:text-accent"
            >
              {social.label} ↗
            </a>
          ))}
        </p>
      </div>
    </div>
  );
}
