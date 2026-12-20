# 03 — Sitemap dan Halaman

Status: Draft v1 · 19 Desember 2026
Rujukan visual: `02-design-system.md`. Rujukan komponen: `04-component-architecture.md`.

---

## 1. Sitemap Final

```
/                       Home
/about                  About
/journey                Journey
/write-ups              Listing + search + filter
/write-ups/[slug]       Detail artikel
/certificates           Gallery + filter
/contact                Kontak
/404                    Not found (not-found.tsx)
```

Tidak ada halaman detail sertifikat di v1. Sertifikat ditampilkan lengkap di card: issuer, tanggal, credential ID, tautan verifikasi.

### Query parameter

| Halaman | Parameter | Contoh |
|---|---|---|
| Write-ups | `q`, `tag` | `/write-ups?tag=web` |
| Journey | `type`, `status` | `/journey?type=ctf&status=completed` |
| Certificates | `issuer` | `/certificates?issuer=coursera` |

State filter disimpan di URL agar bisa dibagikan dan di-refresh tanpa kehilangan konteks.

---

## 2. Navigasi

### Primary navigation (Navbar)

`Home · About · Journey · Write-ups · Certificates · Contact`

- Urutan mengikuti alur penilaian: identitas → latar → proses → bukti teknis → bukti eksternal → kontak.
- Halaman aktif ditandai `accent` + indikator.
- Mobile: panel overlay, urutan sama, ditambah sosial di bagian bawah.

### Secondary navigation

- Footer: seluruh halaman + GitHub, LinkedIn, sosial lain.
- Dalam artikel: breadcrumb `Write-ups / [judul]`, TOC, prev/next.
- Dalam Home: CTA ke Write-ups, Journey, Contact.

### User flow utama

**A. Penilai (recruiter/mentor) — 2–3 menit**

```
Home → Hero (posisi) → Featured write-up → Certificates → Contact
```

**B. Sesama pelajar — 5–10 menit**

```
Home → Write-ups → filter tag → artikel → related article → GitHub
```

**C. Arsip pribadi**

```
Journey → filter status → related write-up → perbarui data
```

---

## 3. Home (`/`)

**Tujuan:** menyampaikan posisi dan bukti utama dalam < 30 detik, lalu mengarahkan ke halaman yang tepat.
**Bukan:** salinan About atau daftar lengkap semua konten.

### Urutan section

1. **Hero**
   - Baris status di atas: `LOG / YYYY-MM-DD · sesi belajar` (kiri) dan `● sedang belajar: [topik]` (kanan).
   - Kiri: H1 `[Nama Depan]`, satu kalimat pernyataan (21–28px), lead 2 kalimat, CTA `Baca write-up terbaru →` (accent) + `Tentang saya →` (text link), lalu baris mono `// sekarang: [kursus] · berlangsung · lanjut ke write-up [topik]`.
   - Kanan: `LogPanel` statis (header path + jam, `whoami`, `tail -n 2 journal.log`, footer dengan monogram avatar sementara).
   - Di bawah hero: baris `Terbaru` lebar penuh menuju write-up terakhir.
2. **Focus areas** — 4 baris ledger: label status bertitik + nama topik + satu kalimat. Label status apa adanya (`aktif`, `dasar`, `latihan`), bukan klaim berlebih.
3. **Write-ups** — 3 baris ledger terbaru (tanggal, kategori, waktu baca, judul, ringkasan, tag, panah) + tautan `semua write-up (n) →`.
4. **Journey preview** — split: judul + ringkasan di kiri, 3 milestone terakhir di kanan (tanggal mono, judul, status `[ SELESAI ]`/`[ BERLANGSUNG ]`, tautan write-up terkait).
5. **Certificates preview** — 3 baris ledger: tile seal inisial penerbit, judul, `[Penerbit] · YYYY-MM · ID`, tautan `Verifikasi ↗`.
6. **Pita CTA penutup** — latar `accent` penuh, label `// form kontak`, H2 ajakan, satu kalimat, tombol `Kirim pesan →` ke `/contact`.

### Layout

- Container 1200px, section padding 60/88.
- Hero 2 kolom ≥ 900px; stacked di bawahnya.
- Fokus, write-up, sertifikat memakai baris ledger bergaris, bukan grid card.
- Journey split ≥ 900px.
- Antar-section dipisah border tipis atau ruang, bukan card besar.

### Komponen

`Hero`, `LogPanel`, `LatestBar`, `StudyRow`, `WriteUpEntry`, `JourneyLogItem`, `CertificateRow`, `ContactCTABand`, `SectionHeading`, `Button`, `StatusLabel`.

### Interaksi

- Hover baris ledger: highlight gradient `accent-soft`, judul/panah menjadi `accent`.
- Seluruh baris adalah satu tautan.
- CTA menuju `/contact` atau section kontak.

### Responsive

- Mobile (< 640): hero stacked, panel log di bawah teks, baris ledger stacked, CTA pita stacked.
- Tablet (640–899): ledger 3 kolom untuk write-up, journey tetap stacked.
- Desktop (≥ 900): hero 2 kolom; ≥ 1080: split journey dan footer 4 kolom.

### SEO

Title: `[Nama Depan] — Cyber Security Enthusiast`
Description: satu kalimat visi + fokus.
JSON-LD `Person`.

---

## 4. About (`/about`)

**Tujuan:** memberi konteks manusia dan latar belajar, bukan mengulang timeline.
**Bukan:** daftar sertifikat atau arsip artikel.

### Urutan section

1. **Intro** — H1 `Tentang Saya`, 2 paragraf: siapa, kelas 11 RPL, fokus security, sedang belajar apa.
2. **Education** — SMK jurusan RPL, kelas 11. Tanpa nama sekolah.
3. **Background** — bagaimana ketertarikan dimulai, apa yang sedang dicoba. Placeholder bila belum ada.
4. **Areas of interest** — 4 topik dengan satu kalimat alasan.
5. **Skills & technologies** — tiga grup: `Sedang dipelajari`, `Familiar`, `Tools`. Tanpa progress bar atau persentase.
6. **Learning philosophy** — 1 paragraf prinsip belajar (mis. "pahami dulu, dokumentasikan kemudian").
7. **CTA** — tautan ke Journey dan Contact.

### Layout

- Satu kolom konten `max-w-[68ch]`; avatar kecil 96–120 di samping intro pada ≥ 768.
- Skills dalam grid 1/3 kolom.
- Section heading bernomor konsisten.

### Komponen

`PageHeader`, `Prose` (untuk paragraf), `SkillGroup`, `SectionHeading`, `Button`, `Avatar`.

### Interaksi

- Tautan internal ke Journey/Write-ups.
- Tidak ada accordion atau tab; konten pendek.

### Responsive

- Mobile: satu kolom, avatar di atas intro 96px.
- Desktop: avatar + intro sejajar, skills 3 kolom.

### SEO

Title: `Tentang [Nama Depan] — Cyber Security Enthusiast`
Description: latar, fokus, dan cara belajar.

---

## 5. Journey (`/journey`)

**Tujuan:** menunjukkan progres belajar yang bertanggal dan terverifikasi.
**Isi:** kursus, lab, CTF. Bukan log harian.

### Urutan section

1. **Page header** — H1 `Journey`, satu paragraf penjelas, ringkasan jumlah entri (mis. `12 entri · 8 selesai`).
2. **Filter bar** — kategori (`Semua`, `Kursus`, `Lab`, `CTF`) + status (`Semua`, `Selesai`, `Berlangsung`).
3. **Timeline** — dikelompokkan per tahun, urut terbaru. Setiap item: tanggal mono, badge kategori, badge status, judul, ringkasan 1–2 kalimat, tag skill, tautan write-up terkait.
4. **Empty state** — bila filter tidak menghasilkan apa pun.
5. **CTA** — "Punya rekomendasi lab atau CTF berikutnya? Hubungi saya."

### Layout

- Timeline satu kolom, garis kiri, konten maks 720px.
- Filter sticky di bawah navbar pada desktop (opsional; hanya jika tidak mengganggu).
- Tanpa pagination. Jika entri > 50, tambahkan "muat lebih banyak" di fase berikutnya.

### Komponen

`PageHeader`, `FilterBar`, `JourneyTimeline`, `JourneyItem`, `Badge`, `Tag`, `EmptyState`.

### Interaksi

- Filter mengubah query URL; tombol back browser mempertahankan filter.
- Tautan write-up membuka artikel terkait.
- Tautan eksternal (provider/CTF) membuka tab baru dengan `rel="noopener noreferrer"`.

### Responsive

- Mobile: filter scroll horizontal, timeline padding kiri 20.
- Desktop: filter wrap, timeline 720px dengan ruang kanan.

### SEO

Title: `Journey — [Nama Depan]`
Description: perjalanan belajar cyber security: kursus, lab, dan CTF.

---

## 6. Write-ups (`/write-ups`)

**Tujuan:** daftar artikel teknis yang bisa dicari dan difilter.
**Isi:** hanya artikel `published`; draft tidak muncul di production.

### Urutan section

1. **Page header** — H1 `Write-ups`, satu paragraf, jumlah artikel.
2. **Search + filter** — input search (judul, ringkasan, tag), filter tag, tombol reset.
3. **Featured** (opsional) — maksimal 1 artikel `featured: true`, ditampilkan lebih besar.
4. **Daftar artikel** — card grid, urut tanggal terbaru.
5. **Empty state** — "Tidak ada artikel untuk filter ini" + tombol reset.

### Layout

- Grid 1/2/3 kolom; featured card full-width 2 kolom pada desktop.
- Search bar maks 360px, filter tag di bawahnya.

### Komponen

`PageHeader`, `WriteUpExplorer` (client), `WriteUpCard`, `SearchInput`, `FilterPills`, `EmptyState`.

### Interaksi

- Search debounce 150ms, case-insensitive, tanpa library fuzzy.
- Filter tag dan search bisa digabung.
- URL diperbarui (`?q=&tag=`) dengan `replaceState` agar tidak membanjiri history.
- Card membuka `/write-ups/[slug]`.

### Responsive

- Mobile: search full-width, tag scroll horizontal.
- Desktop: search + tag satu baris bila muat.

### SEO

Title: `Write-ups — [Nama Depan]`
Description: catatan lab, CTF, dan eksperimen security.
Canonical ke `/write-ups` tanpa query.

---

## 7. Write-up Detail (`/write-ups/[slug]`)

**Tujuan:** menyampaikan proses berpikir teknis secara utuh dan nyaman dibaca.

### Urutan section

1. **Breadcrumb** — `Write-ups / [judul]`.
2. **Article header** — judul, meta mono (tanggal, waktu baca, kategori), tag.
3. **TOC** — desktop sticky kanan; mobile collapsible di atas konten.
4. **Body MDX** — prose, heading ber-anchor, code block dengan tombol copy.
5. **Footer artikel** — tag, tautan GitHub/repo terkait bila ada, tombol "Kembali ke Write-ups".
6. **Prev/Next** — artikel sebelumnya dan berikutnya.
7. **Related articles** — maksimal 3 berdasarkan tag yang sama.

### Layout

- Konten `max-w-[68ch]`; TOC 240px sticky `top-24` pada ≥ 1024.
- Tanpa sidebar kiri.
- Gambar dalam artikel full-width konten, caption 13px `text-muted`.

### Komponen

`Breadcrumb`, `ArticleHeader`, `TableOfContents` (client), `Prose`, `CodeBlock` (copy button, client), `RelatedWriteUps`, `PostNavigation`, `Tag`.

### Interaksi

- TOC highlight section aktif saat scroll (IntersectionObserver).
- Klik TOC scroll halus, kecuali `prefers-reduced-motion`.
- Tombol copy: ikon berubah ke `Check` selama 1.5 detik.
- Heading punya anchor link yang bisa disalin.

### Responsive

- Mobile: TOC di dalam `<details>` sebelum konten.
- Desktop: TOC kanan, tidak menutupi konten.
- Code block scroll horizontal, tidak memaksa body melebar.

### SEO

- `generateMetadata` dari frontmatter: title, description, OG, canonical.
- JSON-LD `Article` (headline, datePublished, author, tags).
- `notFound()` bila slug tidak ada atau `draft` di production.

---

## 8. Certificates (`/certificates`)

**Tujuan:** menampilkan bukti eksternal yang dapat diverifikasi.

### Urutan section

1. **Page header** — H1 `Certificates`, satu paragraf, jumlah sertifikat.
2. **Filter issuer** — `Semua` + daftar issuer unik.
3. **Grid sertifikat** — card berisi nama sertifikat, issuer, tanggal, credential ID (mono), tag skill, tautan `Verifikasi` (eksternal).
4. **Empty state** — bila filter kosong.
5. **Catatan** — satu baris: "Tautan verifikasi mengarah ke sumber resmi penerbit."

### Layout

- Grid 1/2/3 kolom.
- Thumbnail sertifikat opsional; jika tidak ada, gunakan blok mono berisi inisial issuer. Jangan memakai gambar placeholder generik.
- Card tinggi konsisten; tautan verifikasi selalu terlihat.

### Komponen

`PageHeader`, `CertificateGrid`, `CertificateCard`, `FilterBar`, `EmptyState`.

### Interaksi

- Filter issuer via URL.
- Tautan verifikasi membuka tab baru (`rel="noopener noreferrer"`).
- Bila credential ID panjang, tampilkan dengan `truncate` + `title` atau bisa disalin.

### Responsive

- Mobile 1 kolom; desktop 3 kolom.
- Filter scroll horizontal.

### SEO

Title: `Sertifikat — [Nama Depan]`
Description: sertifikat dan bukti pembelajaran dengan tautan verifikasi.

---

## 9. Contact (`/contact`)

**Tujuan:** memberi satu jalur komunikasi yang jelas dan aman.

### Urutan section

1. **Page header** — H1 `Contact`, satu paragraf: terbuka untuk diskusi, mentorship, dan peluang belajar.
2. **Form** — Nama, Email, Subjek (opsional), Pesan, honeypot. Tombol `Kirim Pesan`.
3. **Info** — waktu respons wajar ("biasanya 1–3 hari"), catatan privasi ("data hanya dipakai untuk membalas"), tanpa email publik.
4. **Social links** — GitHub, LinkedIn, sosial lain dengan ikon + label.

### Layout

- 2 kolom ≥ 1024: form (60%) + info/sosial (40%).
- Mobile: form dulu, info di bawah.
- Form maks 560px.

### Komponen

`PageHeader`, `ContactForm` (client), `SocialLinks`, `FormField`, `Button`.

### Interaksi dan state

- Validasi client: nama wajib (2–80), email valid, pesan 20–2000 karakter.
- Submit: tombol disabled + spinner + "Mengirim…".
- Sukses: form diganti pesan sukses (`role="status"`), tanpa reload.
- Gagal: pesan error (`role="alert"`), data form dipertahankan.
- Honeypot terisi → anggap sukses tanpa mengirim (anti-bot).
- Tanpa email publik di HTML.

### Responsive

- Mobile satu kolom, input 16px agar tidak zoom.
- Desktop dua kolom.

### SEO

Title: `Kontak — [Nama Depan]`
Description: hubungi untuk diskusi security, mentorship, atau peluang belajar.
Halaman `noindex`? Tidak. Tetap diindeks.

---

## 10. 404 (`not-found.tsx`)

**Tujuan:** mengembalikan pengunjung ke jalur yang benar tanpa terasa seperti error sistem.

- Gaya terminal: `$ cd /halaman-yang-dicari` → `command not found`.
- Satu kalimat penjelas.
- Tautan: Home, Write-ups, Contact.

---

## 11. Aturan Konsistensi Antar-Halaman

1. Setiap halaman dimulai dengan `PageHeader` (kecuali Home yang memakai Hero).
2. Nomor section konsisten (`01 —`, `02 —`) dan tidak diulang dalam satu halaman.
3. Home hanya menampilkan ringkasan; detail ada di halaman masing-masing.
4. Journey tidak menyalin isi write-up; hanya tautan.
5. Sertifikat tidak muncul sebagai daftar panjang di About.
6. Setiap halaman punya tepat satu CTA utama di akhir.
7. Semua tautan eksternal memakai `rel="noopener noreferrer"` dan `target="_blank"`.

---

## 12. Empty State dan Error

| Kondisi | Tampilan |
|---|---|
| Filter tanpa hasil | Ikon `SearchX`, judul "Tidak ada hasil", tombol reset |
| Belum ada sertifikat | Ikon `Award`, teks "Sertifikat sedang ditambahkan" (hanya jika benar-benar kosong) |
| Artikel draft di production | `notFound()` |
| Form gagal | Pesan error inline + opsi coba lagi |
| Halaman tidak ada | 404 terminal |

Empty state tidak boleh menyembunyikan kekurangan konten; tulis apa adanya.
