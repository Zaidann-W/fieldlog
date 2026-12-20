import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Tag } from "@/components/ui/Tag";
import { ArticleHeader } from "@/components/writeups/ArticleHeader";
import { MdxContent } from "@/components/writeups/MdxContent";
import { PostNavigation } from "@/components/writeups/PostNavigation";
import { Prose } from "@/components/writeups/Prose";
import { RelatedWriteUps } from "@/components/writeups/RelatedWriteUps";
import { TableOfContents } from "@/components/writeups/TableOfContents";
import {
  getAllWriteUps,
  getRelatedWriteUps,
  getWriteUpBySlug,
  getWriteUps,
} from "@/lib/content";
import { extractToc } from "@/lib/toc";
import {
  categoryLabel,
  serializeJsonLd,
} from "@/lib/utils";
import { site } from "@/lib/site";

type WriteUpPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllWriteUps()
    .filter((writeUp) => !writeUp.draft)
    .map((writeUp) => ({ slug: writeUp.slug }));
}

export async function generateMetadata({
  params,
}: WriteUpPageProps): Promise<Metadata> {
  const { slug } = await params;
  const writeUp = getWriteUpBySlug(slug);

  if (!writeUp) {
    return { title: "Write-up tidak ditemukan" };
  }

  return {
    title: writeUp.title,
    description: writeUp.description,
    alternates: { canonical: `/write-ups/${writeUp.slug}` },
    openGraph: {
      type: "article",
      title: writeUp.title,
      description: writeUp.description,
      url: `/write-ups/${writeUp.slug}`,
      siteName: site.name,
      locale: "id_ID",
      publishedTime: writeUp.date,
      modifiedTime: writeUp.updated ?? writeUp.date,
      tags: writeUp.tags,
    },
  };
}

export default async function WriteUpPage({ params }: WriteUpPageProps) {
  const { slug } = await params;
  const writeUp = getWriteUpBySlug(slug);

  if (!writeUp) notFound();

  const toc = extractToc(writeUp.content);
  const related = getRelatedWriteUps(writeUp.slug, writeUp.tags, 3);
  const allWriteUps = getWriteUps();
  const currentIndex = allWriteUps.findIndex(
    (item) => item.slug === writeUp.slug,
  );
  const previous =
    currentIndex >= 0 ? allWriteUps[currentIndex + 1] : undefined;
  const next = currentIndex > 0 ? allWriteUps[currentIndex - 1] : undefined;

  const articleUrl = `${site.url}/write-ups/${writeUp.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: writeUp.title,
    description: writeUp.description,
    datePublished: writeUp.date,
    dateModified: writeUp.updated ?? writeUp.date,
    inLanguage: "id",
    articleSection: categoryLabel(writeUp.category),
    keywords: writeUp.tags.join(", "),
    url: articleUrl,
    mainEntityOfPage: articleUrl,
    author: {
      "@type": "Person",
      name: site.name,
      url: site.url,
    },
  };

  const externalLinks = [
    writeUp.repo
      ? { label: "Lihat repositori", href: writeUp.repo }
      : null,
    writeUp.source
      ? { label: "Sumber referensi", href: writeUp.source }
      : null,
  ].filter((item): item is { label: string; href: string } => item !== null);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <Container>
        <Breadcrumb
          items={[
            { label: "Write-ups", href: "/write-ups" },
            { label: writeUp.title },
          ]}
        />

        <div className="grid items-start gap-10 py-10 min-[1024px]:grid-cols-[minmax(0,1fr)_240px] min-[1024px]:gap-14 min-[1024px]:py-14">
          <article className="min-w-0 max-w-[68ch]">
            <ArticleHeader meta={writeUp} />
            <TableOfContents headings={toc} variant="mobile" />

            <Prose>
              <MdxContent source={writeUp.content} />
            </Prose>

            <footer className="mt-14 border-t border-border pt-7">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                <span className="font-mono text-[11px] leading-[1.5] tracking-[0.08em] text-text-muted uppercase">
                  Tag
                </span>
                {writeUp.tags.map((tag) => (
                  <Tag
                    key={tag}
                    label={tag}
                    href={`/write-ups?tag=${encodeURIComponent(tag)}`}
                  />
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {externalLinks.map((link) => (
                  <ButtonLink
                    key={link.href}
                    href={link.href}
                    variant="outline"
                    external
                  >
                    {link.label}
                  </ButtonLink>
                ))}
                <ButtonLink href="/write-ups" variant="outline">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Kembali ke Write-ups
                </ButtonLink>
              </div>
            </footer>

            <PostNavigation previous={previous} next={next} />
          </article>

          <aside className="hidden min-[1024px]:block">
            <TableOfContents headings={toc} variant="desktop" />
          </aside>
        </div>

        <RelatedWriteUps items={related} />
      </Container>
    </>
  );
}
