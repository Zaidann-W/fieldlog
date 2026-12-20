# 04 — Component Architecture

Status: Draft v1 · 19 Desember 2026
Prinsip: komponen dibuat hanya jika dipakai minimal dua kali **atau** memisahkan logika client dari server. Tidak ada wrapper dekoratif.

---

## 1. Prinsip

1. **Server component default.** Client hanya untuk interaksi: filter, search, form, TOC, copy code, menu mobile.
2. **Data mengalir satu arah.** Server memuat konten → page → section → card. Client component menerima data serializable lewat props.
3. **Tidak ada state global.** Filter disimpan di URL; state lokal hanya untuk input dan status form.
4. **Satu komponen, satu tanggung jawab.** Card tidak mengambil data; page tidak merender markup card.
5. **Tidak ada barrel export.** Import langsung dari path komponen agar dependency jelas.

---

## 2. Hierarchy

```
RootLayout (server)
├── SkipLink
├── SiteHeader (server)
│   ├── Navbar (client)
│   │   └── MobileNav (client)
│   └── Container
├── {page}
└── SiteFooter (server)
    ├── Container
    └── SocialLinks

HomePage (server)
├── Hero (server)
│   ├── Avatar
│   ├── TerminalBlock (opsional)
│   ├── Badge
│   └── ButtonLink
├── FocusAreas → FocusAreaCard[]
├── FeaturedWriteUps → WriteUpCard[]
├── JourneyPreview → JourneyItem[] (compact)
├── CertificatePreview → CertificateCard[]
└── ContactCTA

AboutPage (server)
├── PageHeader
├── Avatar
├── Prose
├── SkillGroup[]
└── SectionHeading

JourneyPage (server, membaca searchParams)
├── PageHeader
├── FilterBar
├── JourneyTimeline
│   └── JourneyItem[]
├── EmptyState
└── ContactCTA

WriteUpsPage (server)
├── PageHeader
└── WriteUpExplorer (client)
    ├── SearchInput
    ├── FilterPills
    ├── WriteUpCard[]
    └── EmptyState

WriteUpDetailPage (server)
├── Breadcrumb
├── ArticleHeader
├── TableOfContents (client)
├── Prose + MDX components (CodeBlock client)
├── RelatedWriteUps → WriteUpCard[]
└── PostNavigation

CertificatesPage (server, membaca searchParams)
├── PageHeader
├── FilterBar
├── CertificateGrid
│   └── CertificateCard[]
├── EmptyState
└── ContactCTA

ContactPage (server)
├── PageHeader
├── ContactForm (client)
│   ├── FormField
│   └── Button
└── SocialLinks
```

---

## 3. Layout Components

| Komponen | Tanggung jawab | Props utama | Tipe |
|---|---|---|---|
| `RootLayout` | `<html lang="id">`, font, metadata default, skip link, header, footer | `children` | Server |
| `SiteHeader` | Komposisi navbar dan container | — | Server |
| `SiteFooter` | Identitas, navigasi, sosial, copyright | — | Server |
| `Container` | Lebar maksimum dan padding horizontal | `children`, `className?` | Server |
| `PageHeader` | Judul halaman, deskripsi, meta opsional | `title`, `description`, `meta?` | Server |
| `SectionHeading` | Nomor section, judul, deskripsi | `index`, `title`, `description?` | Server |
| `SkipLink` | Tautan "Langsung ke konten" saat fokus | — | Server |
| `Breadcrumb` | Navigasi hierarki artikel | `items: {label, href?}[]` | Server |

---

## 4. Navigation Components

| Komponen | Tanggung jawab | Props | Tipe |
|---|---|---|---|
| `Navbar` | Logo, link desktop, tombol menu mobile, deteksi path aktif | — | Client |
| `MobileNav` | Panel overlay, focus trap, ESC, kunci scroll body | `open`, `onClose` | Client |
| `SocialLinks` | Daftar tautan sosial dari `site.ts` | `variant?: "footer" \| "contact"` | Server |

`Navbar` memakai `usePathname()` untuk status aktif. `MobileNav` memakai `useEffect` untuk focus trap dan cleanup. Tidak ada library menu.

---

## 5. Home Components

| Komponen | Tanggung jawab | Props | Tipe |
|---|---|---|---|
| `Hero` | H1, intro, status, CTA, avatar/terminal | `profile`, `latestFocus` | Server |
| `FocusAreaCard` | Satu area minat + status belajar | `area` | Server |
| `FeaturedWriteUps` | 3 artikel terpilih + tautan listing | `items: WriteUpMeta[]` | Server |
| `JourneyPreview` | 3 milestone terakhir (compact) | `items: JourneyEntry[]` | Server |
| `CertificatePreview` | 2–3 sertifikat terbaru | `items: Certificate[]` | Server |
| `ContactCTA` | Heading + satu tombol ke `/contact` | `title?`, `description?` | Server |

Hero tidak mengambil data sendiri; page mengirim objek `profile` dari `site.ts`.

---

## 6. Journey Components

**Keputusan:** filter Journey memakai `searchParams` di server. `FilterBar` merender `<Link>` dan halaman tidak mengirim JavaScript untuk filter. Tidak ada `JourneyExplorer` client component.

| Komponen | Tanggung jawab | Props | Tipe |
|---|---|---|---|
| `JourneyTimeline` | Mengelompokkan entri per tahun dan merender garis vertikal | `items: JourneyEntry[]` | Server |
| `JourneyItem` | Tanggal, badge, judul, ringkasan, skill, tautan write-up | `item`, `compact?` | Server |
| `FilterBar` | Deretan link filter dengan status aktif | `options`, `active`, `param`, `basePath`, `label` | Server |

Page membaca `searchParams.type` dan `searchParams.status`, memfilter array dari `lib/content.ts`, lalu merender timeline. Klik filter = navigasi biasa, tombol back browser berfungsi alami. Tidak ada state filter di client.

---

## 7. Write-up Components

| Komponen | Tanggung jawab | Props | Tipe |
|---|---|---|---|
| `WriteUpExplorer` | Search + filter tag + hasil, sinkron URL | `items: WriteUpMeta[]` | Client |
| `FilterPills` | Tombol filter untuk client tree (Write-ups) | `options`, `active`, `onSelect`, `label` | Client |
| `WriteUpCard` | Card artikel: meta, judul, ringkasan, tag | `item`, `featured?` | Server |
| `SearchInput` | Input search dengan ikon dan tombol clear | `value`, `onChange` | Client |
| `ArticleHeader` | Judul, tanggal, waktu baca, kategori, tag | `meta` | Server |
| `TableOfContents` | Daftar heading, highlight aktif, collapsible mobile | `headings` | Client |
| `CodeBlock` | Blok kode + tombol copy | `children`, `language?` | Client |
| `RelatedWriteUps` | Maks 3 artikel dengan tag sama | `items` | Server |
| `PostNavigation` | Prev/next artikel | `prev?`, `next?` | Server |
| `Prose` | Pembungkus tipografi artikel | `children` | Server |

`CodeBlock` didaftarkan sebagai komponen MDX. Tombol copy memakai `navigator.clipboard` dengan fallback pesan error.

---

## 8. Certificate Components

**Keputusan:** sama seperti Journey, filter sertifikat memakai `searchParams` di server. Tidak ada `CertificateExplorer` client component.

| Komponen | Tanggung jawab | Props | Tipe |
|---|---|---|---|
| `CertificateGrid` | Grid responsif | `items: Certificate[]` | Server |
| `CertificateCard` | Nama, issuer, tanggal, credential ID, tag, tautan verifikasi | `certificate` | Server |

Page membaca `searchParams.issuer`, memfilter, lalu merender `FilterBar` dan `CertificateGrid`. Filter tetap berfungsi tanpa JavaScript.

---

## 9. Contact Components

| Komponen | Tanggung jawab | Props | Tipe |
|---|---|---|---|
| `ContactForm` | State form, validasi, submit ke Formspree, status | `endpoint` | Client |
| `FormField` | Label, input/textarea, error, deskripsi | `label`, `name`, `error?`, `children` | Client |
| `SocialLinks` | Ikon + label tautan sosial | `variant` | Server |

`ContactForm` menerima endpoint dari `process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT` yang dibaca di server page lalu diteruskan sebagai prop.

---

## 10. Shared UI Components

| Komponen | Tanggung jawab | Varian/Props | Tipe |
|---|---|---|---|
| `Button` | Tombol aksi | `variant`, `size`, `loading?` | Client hanya jika `onClick`; default server |
| `ButtonLink` | Tautan bergaya tombol | `href`, `variant`, `size`, `external?` | Server |
| `Card` | Pembungkus surface + border | `as?`, `interactive?`, `children` | Server |
| `Badge` | Status mono | `status: "completed" \| "in-progress"` | Server |
| `Tag` | Tag topik, opsional link filter | `label`, `href?` | Server |
| `FilterBar` | Deretan link filter untuk halaman server (Journey, Certificates) | `options`, `active`, `param`, `basePath` | Server |
| `FilterPills` | Tombol filter untuk client tree (Write-ups) | `options`, `active`, `onSelect`, `label` | Client |
| `EmptyState` | Ikon, judul, deskripsi, aksi reset | `icon`, `title`, `description`, `action?` | Server |
| `TerminalBlock` | Blok terminal statis | `lines`, `title?` | Server |
| `Avatar` | Gambar profil dengan fallback monogram | `src?`, `name`, `size` | Server |
| `Prose` | Tipografi artikel | `children`, `className?` | Server |

`Button` dan `ButtonLink` dipisah karena elemen yang berbeda; jangan memakai `asChild` tanpa kebutuhan.

---

## 11. Hubungan dan Aliran Data

```
content/ + site.ts
      │  (lib/content.ts, validasi Zod saat build)
      ▼
app/*/page.tsx  (server)
      │  props serializable
      ▼
section components (server)
      │
      ├── presentational cards (server)
      └── client boundary (search, form, TOC, copy)
```

Aturan:

- Hanya `page.tsx` yang memanggil `lib/content.ts`.
- Section menerima array yang sudah difilter dan diurutkan.
- Client component tidak mengimpor `fs` atau modul server.
- Tipe konten berasal dari `types/content.ts`, bukan didefinisikan ulang di komponen.

---

## 12. Yang Tidak Dibangun

- `ThemeProvider` / theme switcher.
- `AnimationWrapper` global.
- `Section` generik dengan banyak prop layout.
- `Icon` wrapper di atas Lucide.
- State management (Zustand/Redux/Context) untuk filter.
- Komponen carousel, modal, atau toast.
- `useContent` hook.
- Varian card lebih dari satu.

Alasan: tidak ada kebutuhan nyata di v1 dan menambah permukaan perawatan.
