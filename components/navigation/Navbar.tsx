"use client";

import { useCallback, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { site } from "@/lib/site";
import { MobileNav } from "./MobileNav";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => menuButtonRef.current?.focus());
  }, []);

  const primaryNav = site.nav.filter((item) => item.href !== "/contact");
  const contact = site.nav.find((item) => item.href === "/contact");

  return (
    <>
      <header className="sticky top-0 z-50 h-[60px] border-b border-border bg-bg/86 backdrop-blur-[10px]">
        <Container className="flex h-full items-center justify-between gap-6">
          <Link
            href="/"
            aria-label="Beranda"
            className="inline-flex min-h-11 items-baseline font-mono text-sm leading-none font-medium tracking-[-0.01em]"
          >
            <span className="text-accent">~</span>
            <span className="text-text-muted">/</span>
            <span className="text-text">{site.handle}</span>
          </Link>

          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-[30px] min-[900px]:flex"
          >
            {primaryNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex items-baseline text-sm leading-none transition-colors duration-150 ${
                    active
                      ? "text-accent"
                      : "text-text-secondary hover:text-text"
                  }`}
                >
                  {active ? (
                    <span aria-hidden="true" className="font-mono text-xs">
                      &gt;&nbsp;
                    </span>
                  ) : null}
                  {item.label}
                </Link>
              );
            })}
            {contact ? (
              <Link
                href={contact.href}
                aria-current={pathname === contact.href ? "page" : undefined}
                className="inline-flex h-[34px] items-center rounded-md border border-border-strong px-3.5 text-[13.5px] leading-none text-text transition-colors duration-150 hover:border-accent-dim hover:bg-accent-soft hover:text-accent"
              >
                {contact.label}
              </Link>
            ) : null}
          </nav>

          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-11 items-center rounded-md border border-border-strong px-3 font-mono text-xs leading-none text-text transition-colors duration-150 hover:border-accent-dim hover:text-accent min-[900px]:hidden"
          >
            {open ? "tutup" : "menu"}
          </button>
        </Container>
      </header>
      <MobileNav open={open} onClose={close} />
    </>
  );
}
