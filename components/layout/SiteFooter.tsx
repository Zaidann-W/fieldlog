import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { StatusLabel } from "@/components/ui/StatusLabel";
import { SocialLinks } from "@/components/navigation/SocialLinks";
import { footerNav, site } from "@/lib/site";

const columnTitle =
  "mb-3.5 font-mono text-[11px] leading-[1.5] font-medium tracking-[0.08em] text-text-muted uppercase";
const columnLink =
  "flex min-h-11 items-center text-sm text-text-secondary transition-colors duration-150 hover:text-accent min-[900px]:mb-2 min-[900px]:block min-[900px]:min-h-0";

export function SiteFooter() {
  return (
    <footer className="border-t border-border pt-14 pb-8 text-sm">
      <Container>
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 min-[900px]:grid-cols-[1.3fr_0.7fr_0.7fr_0.7fr] min-[900px]:gap-8">
          <div className="col-span-2 min-[900px]:col-span-1">
            <Link
              href="/"
              aria-label="Beranda"
              className="inline-flex min-h-11 items-baseline font-mono text-[13px] leading-none font-medium"
            >
              <span className="text-accent">~</span>
              <span className="text-text-muted">/</span>
              <span className="text-text">{site.handle}</span>
            </Link>
            <p className="mt-3.5 max-w-[34ch] text-[13.5px] leading-[1.7] text-text-muted">
              {site.tagline}
            </p>
          </div>

          <nav aria-label="Halaman">
            <h2 className={columnTitle}>Halaman</h2>
            {footerNav.map((item) =>
              item.href === "/contact" ? null : (
                <Link key={item.href} href={item.href} className={columnLink}>
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <div>
            <h2 className={columnTitle}>Kontak</h2>
            <Link href="/contact" className={columnLink}>
              Hubungi saya
            </Link>
            <SocialLinks variant="footer" />
          </div>

          <div>
            <h2 className={columnTitle}>Status</h2>
            <p className="mb-2">
              <StatusLabel tone="accent">{site.learningStatus}</StatusLabel>
            </p>
            <p className="font-mono text-xs leading-[1.9] text-text-muted">
              {site.timezone}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-1.5 border-t border-border pt-[22px] font-mono text-xs leading-[1.6] text-text-muted min-[640px]:flex-row min-[640px]:justify-between min-[640px]:gap-4">
          <span>© 2026 {site.name}</span>
          <span>Dibangun dengan Next.js · Tailwind CSS · Vercel</span>
        </div>
      </Container>
    </footer>
  );
}
