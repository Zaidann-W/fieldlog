# 07 — Development Roadmap

Status: Draft v1 · 19 Desember 2026
Estimasi dalam hari kerja efektif untuk satu orang. Tidak ada tanggal absolut karena belum ada deadline.

---

## 1. Ringkasan Fase

| Fase | Nama | Estimasi | Prioritas | Dependensi |
|---|---|---|---|---|
| 0 | Setup proyek dan token desain | 1 hari | P0 | — |
| 1 | Layout shell dan UI primitives | 2 hari | P0 | Fase 0 |
| 2 | Lapisan konten dan validasi | 2 hari | P0 | Fase 0 |
| 3 | Write-ups listing dan detail | 2,5 hari | P0 | Fase 1, 2 |
| 4 | Journey dan Certificates | 1,5 hari | P0 | Fase 1, 2 |
| 5 | Home, About, Contact | 2,5 hari | P0 | Fase 2, 3, 4 |
| 6 | QA, SEO, aksesibilitas, performa | 2 hari | P0 | Fase 1–5 |
| 7 | Launch | 1 hari | P0 | Fase 6 + keputusan terbuka |
| **Total** | | **± 14,5 hari** | | |

Prioritas: **P0** = wajib launch, **P1** = segera setelah launch, **P2** = backlog.

---

## 2. Fase 0 — Setup Proyek

**Tujuan:** proyek bisa dijalankan dan token desain siap dipakai.

Task:

1. Inisialisasi repository Git + `.gitignore`.
2. Scaffold Next.js (App Router, TypeScript, Tailwind CSS v4, ESLint, alias `@/*`).
3. Pasang dependency yang dibutuhkan saja:
   - `next-mdx-remote`, `gray-matter`, `zod`, `remark-gfm`, `rehype-slug`, `rehype-autolink-headings`, `rehype-pretty-code`, `github-slugger`, `lucide-react`, `@tailwindcss/typography`, `tsx` (dev, untuk script validasi).
4. Tambahkan token `@theme` dari `02-design-system.md` ke `app/globals.css`.
5. Setup `next/font`: Geist + Geist Mono sebagai CSS variable.
6. Buat kerangka folder sesuai `05-technical-architecture.md`.
7. Script `package.json`: `dev`, `build`, `start`, `lint`, `typecheck`, `validate:content`.
8. `next.config.ts` dasar + headers keamanan.

**Acceptance criteria:**

- [ ] `npm run dev` menampilkan halaman kosong dengan font dan warna token benar.
- [ ] `npm run build`, `typecheck`, `lint` sukses.
- [ ] Token `bg`, `surface`, `accent`, `text` bisa dipakai sebagai utility Tailwind.
- [ ] Tidak ada dependency animasi, state, UI kit, atau CMS yang terpasang.

---

## 3. Fase 1 — Layout Shell dan UI Primitives

**Tujuan:** kerangka situs dan komponen dasar siap dipakai semua halaman.

Task:

1. `RootLayout`: `lang="id"`, metadata default, SkipLink, SiteHeader, main, SiteFooter.
2. `Navbar` (client): link desktop, status aktif via `usePathname`, tombol menu mobile.
3. `MobileNav` (client): overlay, focus trap, ESC, kunci scroll.
4. `SiteFooter` + `SocialLinks`.
5. UI primitives: `Container`, `PageHeader`, `SectionHeading`, `Button`, `ButtonLink`, `Card`, `Badge`, `Tag`, `Avatar` (placeholder monogram), `TerminalBlock`.
6. `not-found.tsx` dan `error.tsx`.
7. `lib/site.ts` dengan placeholder identitas.

**Acceptance criteria:**

- [ ] Navigasi berfungsi di 360px, 768px, 1280px; menu mobile bisa ditutup dengan ESC dan mengembalikan fokus.
- [ ] Skip link terlihat saat fokus keyboard.
- [ ] Semua varian Button/Badge/Card sesuai `02-design-system.md`.
- [ ] Halaman 404 dan error route tampil benar.
- [ ] `prefers-reduced-motion` dihormati.

---

## 4. Fase 2 — Lapisan Konten

**Tujuan:** satu sumber data tervalidasi untuk seluruh halaman.

Task:

1. `types/content.ts` sesuai `05` dan `06`.
2. `lib/validate.ts`: skema Zod untuk write-up frontmatter, Journey, Certificate.
3. `lib/content.ts`: loader, sorting, filter published, reading time, related, `cache()`.
4. `lib/mdx.ts`: pipeline MDX + komponen.
5. `lib/toc.ts`: ekstraksi heading dengan `github-slugger`.
6. `scripts/validate-content.ts` + `npm run validate:content`.
7. `content/data/journey.ts` dan `certificates.ts` dengan data awal (placeholder yang ditandai bila belum ada data asli).
8. `content/write-ups/`: minimal 1 artikel uji (draft) untuk membangun pipeline.

**Acceptance criteria:**

- [ ] `npm run validate:content` gagal dengan pesan file + field saat data salah (uji dengan data rusak sementara).
- [ ] Artikel draft tidak muncul di production (`npm run build && npm start`).
- [ ] `getWriteUpBySlug` mengembalikan `null` untuk slug tak ada/draft.
- [ ] Reading time dan related article terhitung benar.
- [ ] TOC ID cocok dengan heading yang dirender.

---

## 5. Fase 3 — Write-ups

**Tujuan:** listing dan detail artikel sesuai `03-sitemap-and-pages.md`.

Task:

1. `WriteUpCard` + `FeaturedWriteUps` (komponen card dipakai ulang).
2. `/write-ups`: `WriteUpExplorer` (search + tag + URL query via `replaceState`), `SearchInput`, empty state.
3. `/write-ups/[slug]`: `generateStaticParams`, `generateMetadata`, `ArticleHeader`, `Breadcrumb`, `Prose`.
4. MDX components: `CodeBlock` dengan tombol copy, tautan eksternal aman, heading anchor.
5. `TableOfContents` sticky desktop + collapsible mobile, highlight aktif.
6. `RelatedWriteUps`, `PostNavigation`.
7. JSON-LD `Article`.
8. Isi minimal 4 write-up asli.

**Acceptance criteria:**

- [ ] Search dan filter tag bisa digabung; hasil kosong menampilkan empty state dengan reset.
- [ ] URL berubah sesuai filter dan bisa dibagikan.
- [ ] Artikel tampil benar di 360px tanpa horizontal scroll body; code block scroll sendiri.
- [ ] Tombol copy memberi umpan balik sukses/gagal.
- [ ] Heading dan TOC sinkron; anchor bisa ditautkan.
- [ ] Metadata, canonical, dan JSON-LD valid.
- [ ] Related article tidak pernah menampilkan draft atau artikel sendiri.

---

## 6. Fase 4 — Journey dan Certificates

**Tujuan:** dua halaman bukti berfungsi dengan filter server-side.

Task:

1. `/journey`: page membaca `searchParams`, `FilterBar`, `JourneyTimeline` (grup per tahun), `JourneyItem`, empty state, CTA.
2. `/certificates`: page membaca `searchParams`, `FilterBar` issuer, `CertificateGrid`, `CertificateCard` (credential ID + tautan verifikasi), empty state, CTA.
3. Isi data asli: seluruh milestone kursus/lab/CTF dan seluruh sertifikat.
4. Uji seluruh tautan verifikasi eksternal.

**Acceptance criteria:**

- [ ] Filter berfungsi tanpa JavaScript dan tombol back browser mempertahankan filter.
- [ ] Opsi filter aktif ditandai `aria-current`.
- [ ] Tautan verifikasi eksternal membuka tab baru dengan `rel="noopener noreferrer"`.
- [ ] Semua `relatedWriteUps` mengarah ke artikel yang ada.
- [ ] Tidak ada tautan verifikasi fiktif.

---

## 7. Fase 5 — Home, About, Contact

**Tujuan:** halaman identitas, ringkasan, dan jalur kontak selesai.

Task:

1. `Hero` final: H1, role, intro, status belajar, CTA, `Avatar` (placeholder).
2. Section Home: Focus areas, Featured write-ups, Journey preview, Certificates preview, Contact CTA.
3. `/about`: intro, education, background, areas, skill groups, philosophy, CTA.
4. `/contact`: `ContactForm` (validasi, state, honeypot, `fetch` ke Formspree), info, sosial.
5. Daftarkan endpoint Formspree di env lokal.
6. Uji satu pengiriman nyata.

**Acceptance criteria:**

- [ ] Home tidak menyalin isi About/Journey; hanya ringkasan + tautan.
- [ ] Form: sukses mengirim, menampilkan pesan sukses; error jaringan menampilkan pesan dan mempertahankan input; honeypot mencegah pengiriman.
- [ ] Label dan error form terbaca screen reader.
- [ ] Tidak ada email pribadi di HTML.
- [ ] Semua tautan sosial di `site.ts` tampil di Contact dan Footer.

---

## 8. Fase 6 — QA, SEO, Aksesibilitas, Performa

**Tujuan:** memenuhi kualitas sebelum dipublikasikan.

Task:

1. Metadata unik tiap halaman + `metadataBase`.
2. `sitemap.ts`, `robots.ts`, `public/og/default.png`.
3. Audit aksesibilitas: keyboard, fokus, heading order, kontras, label form.
4. Audit responsive di 360, 768, 1024, 1440.
5. Cek keyboard di semua halaman; uji dengan ekstensi axe.
6. Lighthouse mobile untuk `/`, `/write-ups`, satu artikel, `/certificates`.
7. Cek seluruh tautan internal dan eksternal.
8. Pastikan `npm run validate:content` dan `build` bersih.
9. Uji dengan JavaScript dimatikan: Journey/Certificates filter tetap jalan; konten terbaca.

**Acceptance criteria:**

- [ ] Lighthouse Performance, Accessibility, SEO ≥ 95 di halaman yang diuji.
- [ ] First Load JS artikel ≤ 120 KB gzip.
- [ ] Tidak ada error console di halaman mana pun.
- [ ] Tidak ada horizontal scroll di 360px.
- [ ] Semua checklist launch di bawah lolos.

---

## 9. Fase 7 — Launch

Task:

1. Putuskan dan beli domain; set `NEXT_PUBLIC_SITE_URL`.
2. Ganti seluruh placeholder: nama, handle, sosial, avatar final, OG image.
3. Pastikan `NEXT_PUBLIC_FORMSPREE_ENDPOINT` production terpasang di Vercel.
4. Deploy ke Vercel; verifikasi production, bukan hanya preview.
5. Uji kirim form sekali dari production.
6. Cek sitemap dan robots di domain final.
7. Klik semua tautan verifikasi sertifikat dari production.

**Checklist launch:**

- [ ] Tidak ada teks `[placeholder]` di halaman publik.
- [ ] Tidak ada data pribadi sensitif (sekolah, alamat, telepon, foto asli, email).
- [ ] 4+ write-up published, Journey dan Certificates terisi.
- [ ] Avatar final terpasang.
- [ ] Form kontak berhasil di production.
- [ ] Domain + HTTPS aktif, sitemap dapat diakses.
- [ ] OG image tampil saat URL dibagikan.
- [ ] Lighthouse memenuhi budget.

---

## 10. Dependensi

```
Fase 0 ──┬── Fase 1 ──┬── Fase 3 ──┐
         │            ├── Fase 4 ──┼── Fase 5 ── Fase 6 ── Fase 7
         └── Fase 2 ──┴────────────┘
```

- Fase 1 dan 2 bisa paralel setelah Fase 0.
- Penulisan 4+ write-up dan pengumpulan data Journey/Certificate berjalan paralel dengan Fase 2–4, bukan menunggu coding selesai.
- Avatar final dan domain dapat dikerjakan kapan pun sebelum Fase 7, tidak memblokir development (pakai placeholder).

---

## 11. Risiko dan Mitigasi

| Risiko | Dampak | Mitigasi |
|---|---|---|
| Konten asli belum siap di Fase 3–4 | Halaman kosong | Tetapkan deadline internal; placeholders tidak boleh lolos checklist launch |
| Formspree endpoint belum ada | Form tidak bisa diuji | Buat form gratis di awal Fase 5 |
| Avatar final terlambat | Hero terlihat sementara | Placeholder monogram sudah layak; aset final hanya pengganti |
| Domain belum diputuskan | Metadata/OG belum final | Placeholder env lokal; putuskan sebelum Fase 7 |
| Scope creep (terminal, GitHub API) | Launch tertunda | Fitur tersebut eksplisit backlog P2, bukan P0 |
| Spam form | Pesan sampah | Honeypot dulu; Turnstile jika muncul spam |

---

## 12. Backlog Setelah Launch

| Item | Prioritas | Pemicu |
|---|---|---|
| Interactive Terminal | P2 | Ada waktu dan tidak mengganggu konten |
| GitHub API live | P2 | Repo publik sudah cukup banyak |
| Analytics privacy-friendly (Vercel Analytics/Umami) | P1 | Ingin tahu halaman yang dibaca |
| Reading progress | P2 | Ada pembaca rutin |
| Halaman detail sertifikat | P2 | Sertifikat punya narasi panjang |
| OG image per artikel | P2 | Sering dibagikan di sosial |
| Pagefind/full-text search | P2 | Artikel > 20 |
| Turnstile di form | P1 | Spam muncul |
| CMS/admin dashboard | P2 | Menulis via MDX terasa lambat |
| Light theme | P2 | Diminta pengunjung |

---

## 13. Definition of Done

Sebuah task dianggap selesai bila:

1. Sesuai dokumen desain/arsitektur terkait.
2. `typecheck`, `lint`, `build`, dan `validate:content` lolos.
3. Tidak menambah dependency di luar daftar tanpa alasan tercatat.
4. Diuji di 360px dan 1280px, keyboard, dan `prefers-reduced-motion`.
5. Kriteria acceptance fase terpenuhi.
