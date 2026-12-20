# 05 — Technical Architecture

Status: Draft v1 · 19 Desember 2026
Rujukan: `03-sitemap-and-pages.md`, `04-component-architecture.md`, `06-content-strategy.md`.

---

## 1. Ringkasan Keputusan Teknis

| Keputusan | Pilihan | Alasan |
|---|---|---|
| Framework | Next.js (App Router) + React + TypeScript | Jalur belajar React relevan jurusan RPL; dukungan SEO, MDX, dan CMS di masa depan |
| Styling | Tailwind CSS v4 (CSS-first tokens) | Token ada di `globals.css`, sesuai `02-design-system.md` |
| Ikon | Lucide React | Konsisten, ringan, tree-shakable |
| Konten artikel | MDX lokal + `next-mdx-remote/rsc` | Artikel teknis butuh kode dan sesekali komponen; tetap tanpa database |
| Frontmatter | `gray-matter` + validasi `zod` | Build gagal jika metadata salah |
| Markdown | `remark-gfm`, `rehype-slug`, `rehype-autolink-headings` | Tabel, task list, anchor heading |
| Code block | `rehype-pretty-code` (Shiki) | Syntax highlight saat build, tanpa runtime berat |
| Tipografi artikel | `@tailwindcss/typography` | Dasar prose, warna di-override sesuai token |
| Animasi | CSS transition + keyframes | Menghindari dependency; kebutuhan animasi halus sudah cukup |
| Search | Client-side in-memory di Write-ups | 4–20 artikel tidak butuh search engine |
| Form | Formspree via `fetch` | Tanpa backend, tanpa database |
| Deployment | Vercel + GitHub | Preview per PR, HTTPS, CDN |
| Database | Tidak ada | Konten lokal cukup untuk v1 |

**Ditunda dan tidak dipasang di v1:** Framer Motion, Pagefind, CMS SDK, analytics library, library state, UI kit, Auth, database.

### Alternatif yang Dipertimbangkan

- **Astro** — lebih ringan untuk situs konten statis. Ditolak karena jalur belajar React dan rencana CMS/admin lebih relevan dengan jurusan RPL.
- **Framer Motion** — ditunda. Animasi yang disepakati (fade, hover, panel mobile) bisa dengan CSS. Gunakan nanti hanya jika ada animasi layout kompleks.
- **Contentlayer** — tidak dipakai; proyek tidak aktif dirawat. Loader sendiri lebih sederhana dan terkontrol.

---

## 2. Struktur Folder

```
portfolio/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   ├── not-found.tsx
│   ├── error.tsx
│   ├── sitemap.ts
│   ├── robots.ts
│   ├── about/page.tsx
│   ├── journey/page.tsx
│   ├── write-ups/
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx
│   ├── certificates/page.tsx
│   └── contact/page.tsx
├── components/
│   ├── layout/
│   ├── navigation/
│   ├── home/
│   ├── journey/
│   ├── writeups/
│   ├── certificates/
│   ├── contact/
│   └── ui/
├── content/
│   ├── write-ups/
│   │   └── *.mdx
│   └── data/
│       ├── journey.ts
│       └── certificates.ts
├── lib/
│   ├── content.ts
│   ├── mdx.ts
│   ├── seo.ts
│   ├── site.ts
│   ├── toc.ts
│   ├── utils.ts
│   └── validate.ts
├── scripts/
│   └── validate-content.ts
├── types/
│   └── content.ts
├── public/
│   ├── avatar/            (aset final atau placeholder)
│   ├── certificates/      (thumbnail opsional)
│   └── og/default.png
├── docs/
├── next.config.ts
├── package.json
└── tsconfig.json
```

Aturan:

- Tidak ada folder `src/`; root adalah proyek.
- `components/ui` hanya untuk komponen presentasional tanpa data.
- `lib/site.ts` menyimpan konfigurasi identitas, navigasi, sosial.
- `content/data/*.ts` adalah satu-satunya sumber data Journey dan Certificates.

---

## 3. Routing dan Rendering

| Route | File | Strategi | Data | Client JS |
|---|---|---|---|---|
| `/` | `app/page.tsx` | Static | `getFeaturedWriteUps`, `getJourney`, `getCertificates` | Navbar + MobileNav |
| `/about` | `app/about/page.tsx` | Static | `site.ts` | Navbar |
| `/journey` | `app/journey/page.tsx` | Server render per request (membaca `searchParams`) | `getJourney()` | Navbar |
| `/write-ups` | `app/write-ups/page.tsx` | Static | `getWriteUps()` | `WriteUpExplorer` |
| `/write-ups/[slug]` | `app/write-ups/[slug]/page.tsx` | SSG via `generateStaticParams` | file MDX | TOC + `CodeBlock` |
| `/certificates` | `app/certificates/page.tsx` | Server render per request (membaca `searchParams`) | `getCertificates()` | Navbar |
| `/contact` | `app/contact/page.tsx` | Static | `site.ts` | `ContactForm` |
| lainnya | `app/not-found.tsx` | Static | — | Navbar |

Catatan: semua halaman memuat Navbar/MobileNav; kolom Client JS mencantumkan komponen khas halaman di luar Navbar.
- `searchParams` di Next.js 15+ adalah Promise; gunakan `await searchParams`.
- Journey dan Certificates memilih render per request agar filter tetap berfungsi tanpa JavaScript dan tanpa client state.
- Write-ups search harus instan saat mengetik, jadi client-side.
- Tidak ada route `/api/*` di v1. Form langsung ke Formspree.
- `dynamicParams = false` pada `[slug]` agar slug tak dikenal langsung 404.

---

## 4. Data Layer

`lib/content.ts` adalah satu-satunya pintu masuk data:

```ts
export function getWriteUps(): WriteUpMeta[]        // published, urut tanggal turun
export function getFeaturedWriteUps(limit: number): WriteUpMeta[]
export function getWriteUpBySlug(slug: string): WriteUp | null
export function getRelatedWriteUps(slug: string, tags: string[], limit: number): WriteUpMeta[]
export function getJourney(): JourneyEntry[]         // urut tanggal turun
export function getCertificates(): Certificate[]
```

Implementasi:

- **Write-ups:** baca `content/write-ups/*.mdx` dengan `fs` + `gray-matter`, validasi `zod`, `draft` dibuang saat `NODE_ENV === "production"`, `readingTime` dihitung dari jumlah kata (200 kata/menit).
- **Journey & Certificates:** array bertipe di `content/data/*.ts`, divalidasi `zod` saat modul dimuat dan oleh `scripts/validate-content.ts`.
- **Sorting** selalu di `lib/content.ts`; komponen tidak mengurutkan sendiri.
- **Filter** halaman Journey/Certificates dilakukan di page setelah data diambil; Write-ups di client dari props.
- **Cache:** pembacaan file dibungkus `cache()` dari React untuk menghindari parsing berulang per request.

Sumber data bersama ada di `lib/site.ts`:

```ts
export const site = {
  name: "[Nama Depan]",
  handle: "[handle]",
  role: "Cyber Security Enthusiast",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description: "...",
  socials: [ /* lihat 06-content-strategy.md */ ],
  nav: [ /* Home, About, Journey, Write-ups, Certificates, Contact */ ],
} as const;
```

---

## 5. Arsitektur MDX

Pipeline:

```
file .mdx
  → gray-matter (frontmatter)
  → zod parse (gagal = build gagal)
  → MDXRemote (next-mdx-remote/rsc)
      remarkPlugins: [remarkGfm]
      rehypePlugins: [rehypeSlug, [rehypeAutolinkHeadings, ...], [rehypePrettyCode, { theme: "github-dark-default" }]]
  → components: { pre: CodeBlock, a: ExternalLink, ... }
  → render di Server Component
```

Aturan:

- Hanya komponen MDX yang terdaftar yang boleh dipakai di artikel: `CodeBlock` (untuk `pre`), tautan eksternal otomatis `rel="noopener noreferrer"`. Tidak membuka komponen arbitrary seperti `<div>` custom di v1.
- Heading `h2`/`h3` diberi `id` oleh `rehype-slug`; TOC diekstrak dari source dengan `github-slugger` agar ID identik (`lib/toc.ts`).
- Tidak ada `export` atau `import` di dalam MDX v1; semua data dari frontmatter.
- Raw HTML di MDX dibatasi; tidak perlu `rehype-raw`.
- `rehype-pretty-code` berjalan saat build; tidak ada Shiki di bundle client.

---

## 6. TypeScript Types

`types/content.ts` (ringkas):

```ts
export type WriteUpFrontmatter = {
  title: string;
  description: string;
  date: string;            // ISO YYYY-MM-DD
  updated?: string;
  tags: string[];
  category: "lab" | "ctf" | "tutorial" | "notes";
  draft: boolean;
  featured: boolean;
  repo?: string;           // URL
  source?: string;         // URL referensi
};

export type WriteUpMeta = WriteUpFrontmatter & {
  slug: string;
  readingTime: number;     // menit
};

export type JourneyEntry = {
  id: string;
  title: string;
  category: "course" | "lab" | "ctf";
  status: "completed" | "in-progress";
  startDate: string;       // YYYY-MM
  endDate?: string;        // YYYY-MM
  provider?: string;
  summary: string;
  skills: string[];
  relatedWriteUps?: string[];
  link?: string;
};

export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;       // YYYY-MM
  credentialId?: string;
  verifyUrl: string;
  skills: string[];
  thumbnail?: string;      // path di /public
};
```

Aturan: tidak ada `any`. `strict: true` di `tsconfig.json`. Skema Zod di `lib/validate.ts` (dipakai loader dan script).

---

## 7. SEO dan Metadata

- `metadata` default di `app/layout.tsx`: `metadataBase: new URL(site.url)`, title template `%s — [Nama Depan]`, description, `locale: "id_ID"`.
- Setiap page mengekspor `metadata` atau `generateMetadata` (artikel dari frontmatter).
- Open Graph: `og/default.png` statis 1200×630 untuk semua halaman di v1. OG dinamis per artikel ditunda.
- `app/sitemap.ts`: route statis + seluruh write-up published.
- `app/robots.ts`: allow semua, sitemap menunjuk ke `site.url/sitemap.xml`.
- Canonical: `/write-ups` dan listing tanpa query; artikel memakai URL slug.
- JSON-LD: `Person` di Home (dan About), `Article` di detail write-up. Tidak ada JSON-LD lain.
- Journey/Certificates dengan query filter tidak di-canonical-kan terpisah.

---

## 8. Gambar dan Aset

- `next/image` untuk avatar dan thumbnail sertifikat; dimensi eksplisit; `sizes` sesuai layout.
- Avatar: PNG/WebP ≥ 400×400 (untuk tampilan maks 240px @2x). Placeholder sementara berupa komponen `Avatar` dengan inisial.
- Article cover image tidak ada di v1; card artikel bertumpu pada tipografi.
- Thumbnail sertifikat opsional; jika kosong, card memakai blok inisial issuer (bukan gambar generik).
- `public/og/default.png` dibuat sebelum launch.
- Font dimuat lewat `next/font/google` dengan `display: "swap"` dan CSS variable.

---

## 9. Error Handling

| Lapisan | Penanganan |
|---|---|
| Konten tidak valid | `zod` melempar error saat build / `npm run validate:content` gagal |
| Slug tidak ada / draft | `notFound()` → `not-found.tsx` |
| Error runtime di segmen | `app/error.tsx` (client) dengan tombol coba lagi dan tautan Home |
| Form gagal jaringan | Pesan inline `role="alert"`, data form tidak hilang |
| Form sukses | Pesan `role="status"`, form direset |
| Gambar gagal | `next/image` alt tetap tampil; avatar fallback monogram |

Tidak ada error boundary per komponen; satu `error.tsx` di root cukup untuk v1.

---

## 10. Performa

- Semua halaman yang tidak membaca `searchParams` dirender statis.
- JavaScript client hanya untuk: Navbar/MobileNav, WriteUpExplorer, ContactForm, TableOfContents, tombol copy CodeBlock.
- Tanpa library animasi, tanpa library search, tanpa UI kit.
- Font 2 keluarga, weight terbatas (Geist 400/500/600/700, Geist Mono 400/500/600).
- `rehype-pretty-code` hanya saat build.

**Budget:**

| Metrik | Target |
|---|---|
| First Load JS (halaman artikel) | ≤ 120 KB gzip |
| LCP (mobile, 4G) | < 2.0 s |
| CLS | < 0.05 |
| INP | < 200 ms |
| Lighthouse Performance/A11y/SEO | ≥ 95 (mobile) |

---

## 11. Aksesibilitas

- `<html lang="id">`, landmark (`header`, `nav`, `main`, `footer`), skip link.
- Satu `h1` per halaman; heading berurutan.
- Fokus terlihat di semua elemen interaktif (`focus-visible`).
- MobileNav: focus trap, ESC menutup, mengembalikan fokus ke tombol pemicu.
- TOC: `<nav aria-label="Daftar isi">`; item aktif `aria-current`.
- Filter link aktif memakai `aria-current="true"`; `FilterBar` dibungkus `<nav aria-label="Filter ...">`.
- Form: label eksplisit, error terhubung `aria-describedby`, status `role="status"`/`alert`.
- `prefers-reduced-motion: reduce` menonaktifkan transform/animasi.
- Kontras mengikuti `02-design-system.md`.
- Uji keyboard menyeluruh sebelum launch.

---

## 12. Keamanan dan Privasi

- Tidak ada data pribadi sensitif (sekolah, alamat, telepon, foto asli, email publik) di source maupun halaman.
- Tidak ada secret di client. `NEXT_PUBLIC_FORMSPREE_ENDPOINT` adalah identifier publik form, bukan rahasia.
- Semua tautan eksternal: `target="_blank"` + `rel="noopener noreferrer"`.
- Form: honeypot tersembunyi, validasi panjang di client, Formspree menangani validasi dan rate limit dasar; Turnstile ditambahkan jika spam muncul.
- `next.config.ts`: headers keamanan dasar (`X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` minimal).
- CSP ketat ditunda karena butuh tuning inline script Next.js; tidak menghalangi launch.
- Tanpa analytics invasif, tanpa cookie, tanpa tracking pihak ketiga di v1.

---

## 13. Environment dan Deployment

| Variabel | Wajib | Contoh |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Ya saat production | `https://[domain]` |
| `NEXT_PUBLIC_FORMSPREE_ENDPOINT` | Ya | `https://formspree.io/f/xxxx` |

- Repository GitHub privat/ publik; branch `main` auto-deploy ke production di Vercel, PR mendapat preview URL.
- Node.js LTS (≥ 22) di Vercel.
- Tidak ada build step tambahan selain `next build`.
- Domain dipasang di Vercel setelah diputuskan (`08-open-decisions.md`).

---

## 14. Testing dan Verifikasi

Tanpa framework E2E di v1. Verifikasi minimal:

| Pemeriksaan | Cara |
|---|---|
| Tipe | `tsc --noEmit` |
| Lint | ESLint (`next lint` / config Next.js) |
| Konten | `npm run validate:content` (Zod) |
| Build | `next build` sukses tanpa error |
| Form | Uji manual satu pengiriman nyata sebelum launch |
| A11y | Keyboard-only + Lighthouse + ekstensi axe |
| Link | Klik seluruh tautan eksternal verifikasi sertifikat |
| Responsive | 360px, 768px, 1024px, 1440px |

Script di `package.json`: `dev`, `build`, `start`, `lint`, `typecheck`, `validate:content`.
