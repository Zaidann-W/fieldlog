# 02 — Design System

Status: Draft v2 · 19 Desember 2026 · Acuan visual: `mockup.html`
Acuan implementasi: Tailwind CSS v4 (CSS-first tokens). Nilai di bawah adalah sumber kebenaran; jangan menambah warna/ukuran ad-hoc di komponen.

Perubahan v2: palet diganti ke "Field Log" (hijau-hitam + aksen lime), font ke Geist + Geist Mono, kartu diganti baris ledger, hero memakai panel log, dan CTA penutup berupa pita accent penuh.

---

## 1. Prinsip Visual

1. **Tenang, bukan ramai.** Dark surface organik (hijau-hitam), satu accent lime, banyak ruang kosong.
2. **Terminal sebagai bahasa, bukan kostum.** Monospace, prompt, status line, kode. Bukan matrix rain, bukan glow berlebih.
3. **Catatan lapangan.** Struktur terasa seperti log belajar: baris ledger bergaris tipis, label status apa adanya, tanggal mono.
4. **Hierarki lewat ukuran dan ruang.** Bukan lewat warna-warna tambahan.
5. **Konten adalah bintang.** UI tidak boleh bersaing dengan teks artikel.
6. **Konsisten di seluruh halaman.** Satu panel, satu tombol, satu badge, satu pola heading.

Yang dilarang: glow neon besar, gradient pelangi, animasi loop, parallax, typing effect berulang, ikon berwarna-warni, shadow tebal.

---

## 2. Color Palette

### Token inti

| Token | HEX | Pemakaian |
|---|---|---|
| `bg` | `#0A0D0B` | Latar halaman |
| `surface` | `#101512` | Panel log, card sertifikat/CTA, elemen terangkat |
| `surface-2` | `#141B16` | Header panel, field input, latar `code` inline |
| `code-bg` | `#0C120E` | Latar blok kode |
| `border` | `#1E2A23` | Garis default, garis ledger |
| `border-strong` | `#2C3B31` | Hover border, field form, tombol outline |
| `text` | `#EFEDE4` | Teks utama |
| `text-secondary` | `#A8B1A7` | Paragraf sekunder, meta |
| `text-muted` | `#7F8C82` | Label kecil, placeholder, footer |
| `accent` | `#B9F26D` | Aksen utama, link, status aktif, pita CTA |
| `accent-hover` | `#D3F993` | Hover aksen |
| `accent-dim` | `#4E6B2C` | Border/ikon aksen redup |
| `accent-soft` | `rgba(185,242,109,0.07)` | Latar badge, highlight baris |
| `on-accent` | `#0A1406` | Teks di atas accent |
| `warning` | `#E8A45C` | Status `in-progress`, string di kode |
| `warning-soft` | `rgba(232,164,92,0.08)` | Latar badge `in-progress` |
| `danger` | `#F2756A` | Error form, status gagal |

### Aturan pemakaian

- Accent hanya untuk **aksi, status aktif, penanda teknis, dan satu pita CTA penuh** di akhir Home. Maksimal ±10% area layar di luar pita itu.
- Teks di atas `accent` selalu `on-accent`, bukan putih.
- Status memakai warna semantik: `completed`/`selesai`/`aktif` → accent, `in-progress`/`berlangsung` → warning, error → danger.
- Kontras minimum 4.5:1 untuk teks normal. Token `text`, `text-secondary`, `text-muted`, dan `accent` memenuhi batas ini di atas `bg`, `surface`, dan `surface-2`.
- Di atas `accent`, teks sekunder memakai `on-accent` dengan opacity 0.62–0.74; jangan memakai abu-abu netral.

### Tailwind v4 tokens (`app/globals.css`)

```css
@import "tailwindcss";

@theme {
  --color-bg: #0a0d0b;
  --color-surface: #101512;
  --color-surface-2: #141b16;
  --color-code-bg: #0c120e;
  --color-border: #1e2a23;
  --color-border-strong: #2c3b31;
  --color-text: #efede4;
  --color-text-secondary: #a8b1a7;
  --color-text-muted: #7f8c82;
  --color-accent: #b9f26d;
  --color-accent-hover: #d3f993;
  --color-accent-dim: #4e6b2c;
  --color-accent-soft: rgb(185 242 109 / 0.07);
  --color-on-accent: #0a1406;
  --color-warning: #e8a45c;
  --color-warning-soft: rgb(232 164 92 / 0.08);
  --color-danger: #f2756a;

  --font-sans: var(--font-geist), ui-sans-serif, system-ui, sans-serif;
  --font-mono: var(--font-geist-mono), ui-monospace, "Cascadia Code", monospace;

  --radius-sm: 4px;
  --radius-md: 6px;
  --radius-lg: 10px;

  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
}
```

---

## 3. Typography

### Font

| Peran | Font | Weight | Catatan |
|---|---|---|---|
| UI & body | Geist | 400, 500, 600, 700 | Dimuat via `next/font/google` sebagai `--font-geist` |
| Teknis | Geist Mono | 400, 500, 600 | Label, tanggal, tag, kode, prompt; `--font-geist-mono` |

Fallback: `ui-sans-serif, system-ui, "Segoe UI"` dan `ui-monospace, "Cascadia Code"`.

### Skala

| Nama | Size / Line-height | Pemakaian |
|---|---|---|
| `text-xs` | 12 / 16 | Label mono, caption, badge |
| `text-sm` | 14 / 20 | Meta, nav, tombol kecil |
| `text-base` | 16 / 26 | Body default |
| `text-lg` | 18 / 28 | Lead paragraph |
| `text-xl` | 20 / 30 | Judul baris ledger |
| `text-2xl` | 24 / 32 | H2 mobile |
| `text-3xl` | 30 / 38 | H2 section |
| `text-4xl` | 36 / 44 | Judul halaman |
| `text-5xl` | 48 / 56 | Hero mobile–tablet |
| `text-6xl` | 60 / 64 | Hero desktop |

Hero H1 memakai `clamp(3rem, 6.4vw, 5.375rem)` dengan `line-height: 0.98` dan `letter-spacing: -0.038em`; di bawah 640px turun ke `clamp(2.625rem, 13vw, 3.5rem)`.

Judul artikel memakai `clamp(2.125rem, 4.6vw, 3.375rem)` dengan `line-height: 1.06` dan `letter-spacing: -0.032em`.

### Aturan

- Heading: weight 600, tracking negatif (-0.02em sampai -0.038em sesuai ukuran).
- Body: weight 400, `text-text-secondary` untuk paragraf pendukung; `text-text` untuk isi utama.
- Monospace untuk: label status, tanggal, tag, indeks, prompt terminal, nama file, kode.
- Jangan memakai monospace untuk paragraf panjang.
- Kolom baca artikel: `max-w-[68ch]`. Lead Home: `max-w-[52ch]`.

---

## 4. Spacing

Skala 4px: `4, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64, 80, 96`.

| Konteks | Mobile | Desktop |
|---|---|---|
| Padding vertikal section | 60 (`py-15`/custom) | 88 |
| Padding hero | 48 atas / 48 bawah | 76 atas / 72 bawah |
| Gap antar section internal | 28 | 40 |
| Padding baris ledger | 20 vertikal | 22–26 vertikal |
| Padding container | 22 | 40 |
| Jarak heading ke konten | 16 | 24 |

Aturan: gunakan kelipatan 4. Jarak antar-elemen dalam satu grup lebih kecil dari jarak antar-grup (prinsip proximity).

---

## 5. Grid dan Container

- Container: `max-w-[1200px]`, `mx-auto`, padding `40px` desktop, `32px` ≤ 1080px, `22px` ≤ 639px.
- Hero: 2 kolom `minmax(0, 1.32fr) minmax(0, 0.88fr)` gap 72px ≥ 900px; stacked di bawahnya.
- Daftar fokus: baris ledger 3 kolom `112px | 240px | 1fr` ≥ 640px; stacked di mobile.
- Daftar write-up: baris ledger 4 kolom `118px | 1fr | 190px | 22px`; ≤ 1080px menjadi `104px | 1fr | 20px` (tag turun ke kolom konten); mobile stacked dengan panah di kanan.
- Journey: split `minmax(0, 0.72fr) minmax(0, 1.28fr)` gap 72px; stacked ≤ 900px.
- Sertifikat: baris ledger `46px | 1fr | auto`.
- Artikel: 3 kolom `132px | minmax(0, 1fr) | 172px` gap 56px (rel metadata, konten, TOC sticky). ≤ 1080px: 2 kolom `118px | minmax(0, 1fr)`, TOC disembunyikan. ≤ 900px: `minmax(0, 1fr)`; rel disembunyikan, metadata tampil di bawah judul.

Breakpoint kerja: `639px`, `899px`, `1080px`. Breakpoint Tailwind default (`sm 640`, `md 768`, `lg 1024`, `xl 1280`) tetap tersedia, tetapi komponen memakai tiga ambang di atas agar sesuai mockup.

---

## 6. Radius, Border, Shadow

| Elemen | Radius | Border | Shadow |
|---|---|---|---|
| Panel log / CTA card | 10 (`rounded-lg`) | 1px `border` | `0 1px 0 rgb(255 255 255 / 0.03), 0 24px 48px -28px rgb(0 0 0 / 0.7)` hanya untuk panel log hero |
| Blok kode | 10 | 1px `border` | tidak ada |
| Tombol | 7 | sesuai varian | tidak ada |
| Badge/tag | 4 | 1px | tidak ada |
| Field form | 6–8 | 1px `border-strong` | tidak ada |
| Avatar/monogram tile | 6 (tile) atau full (avatar final) | 1px `border-strong` | tidak ada |

Shadow besar hanya diizinkan pada panel log hero untuk memberi kedalaman satu panel; elemen lain mengandalkan perbedaan `surface` dan border. Tidak ada glow berwarna.

---

## 7. Komponen

### 7.1 Button dan Tautan Aksi

| Varian | Latar | Teks | Border | Hover |
|---|---|---|---|---|
| Accent (primary) | `accent` | `on-accent` | tidak ada | `accent-hover` |
| Ink (di atas pita accent) | `on-accent` | `accent` | tidak ada | `#142A09` |
| Text link | transparan | `text-secondary` | tidak ada | teks `accent`, panah geser 3px |
| Section link (mono) | transparan | `text-muted` | tidak ada | teks `accent` |

Ukuran: tinggi 46px, padding horizontal 22px, font 14.5px weight 500–600, radius 7, gap 10. Panah `→` monospace bergeser 3px saat hover.

State: hover 150ms, active `translateY(1px)`, focus-visible outline 2px `accent` offset 3px.

### 7.2 Baris Ledger (pengganti Card)

Dipakai untuk fokus, write-up, journey, dan sertifikat. Struktur: garis atas `border`, tiap baris dipisah garis bawah `border`, tanpa latar card dan tanpa radius.

- Hover baris: latar `linear-gradient(90deg, transparent, accent-soft 12%, transparent 90%)` (fokus memakai varian dari kiri).
- Seluruh baris adalah satu tautan jika bisa diklik.
- Write-up: kolom kiri berisi tanggal, kategori (`accent`, uppercase, mono 11px), waktu baca; tengah judul + ringkasan; kanan tag `#tag` mono dan panah.
- Fokus: kolom kiri label status bertitik (`aktif` accent, `dasar` muted, `latihan` warning); tengah nama topik; kanan deskripsi.
- Sertifikat: tile seal 42px mono (inisial penerbit), judul + baris `[Penerbit] · YYYY-MM · ID XXXX-XXXX`, tautan `Verifikasi ↗` di kanan.

### 7.3 Badge dan Status

- **Status titik** (fokus): lima titik 5px + teks mono 11.5px uppercase, letter-spacing 0.05em. Warna: accent (aktif), muted (dasar), warning (latihan/berlangsung).
- **Status bracket** (journey): `[ SELESAI ]` / `[ BERLANGSUNG ]`, mono 10.5px uppercase; kurung berwarna `text-muted`, isi accent atau warning.
- **Tag**: mono 12px, `#tag`, teks `text-muted`, tanpa border.

### 7.4 Input dan Form

- Tinggi 40, latar `surface-2`, border `border-strong`, radius 6, padding horizontal 12.
- Placeholder `text-muted`. Fokus: border `accent`, ring 2px `accent/20`.
- Label selalu terlihat di atas input, 14px medium. Tidak memakai placeholder sebagai label.
- Pesan error: 13px `danger`, di bawah field, dengan `aria-describedby`.
- Textarea minimal 5 baris, `resize-y`.
- Honeypot disembunyikan secara visual dan dari screen reader (`aria-hidden`, `tabIndex={-1}`), bukan `display:none` saja.

### 7.5 Navbar

- Tinggi 60, sticky top, latar `bg/86` + `backdrop-blur(10px)`, border bawah `border`.
- Kiri: logo mono `~/[handle]`; `~` berwarna `accent`, `/` `text-muted`, `handle` `text`.
- Kanan: tautan Home, About, Journey, Write-ups, Certificates (14px, `text-secondary`), lalu tombol outline `Kontak` (tinggi 34, radius 6, border `border-strong`).
- Link aktif: teks `accent` dengan prefix `> ` dari CSS (`::before`), mono 12px.
- ≤ 900px: link dan tombol Kontak disembunyikan; tampil tombol `menu` mono (tinggi 34, border `border-strong`, radius 6).
- Panel mobile: full-screen di bawah navbar, latar `bg`, link 24px dengan nomor `01`–`06` mono di kanan, baris bawah `// status: open to learning`. Tombol berubah menjadi `tutup`, `aria-expanded` diperbarui, ESC menutup dan mengembalikan label.
- Skip link "Langsung ke konten" muncul saat fokus keyboard.

### 7.6 Panel Log Hero

Pengganti avatar besar di sisi kanan hero. Struktur:

1. Header mono `surface-2`: path `~/session/YYYY-MM-DD` di kiri, `tty0 · HH:MM` di kanan.
2. Baris prompt `whoami` (accent, prefix `$` dari CSS `accent-dim`), output nama + role + kelas.
3. Baris prompt `tail -n 2 journal.log`, dua baris log `tanggal | judul | status`.
4. Footer `surface-2` dengan pemisah atas: kotak monogram 50px (inisial, border `border-strong`, teks accent) + label `Avatar` + keterangan "monogram sementara — ilustrasi menyusul".

Panel ini statis; tidak ada animasi mengetik.

### 7.7 Baris "Terbaru"

Tautan lebar penuh di bawah hero: label mono `TERBARU` accent, judul artikel terbaru, panah kanan. Border atas dan bawah `border`. Di ≤ 639px label disembunyikan.

### 7.8 Section Heading

Pola v2 memakai heading + deskripsi di sisi kanan:

```
Yang sedang saya pelajari                Fokus saat ini. Label status dipakai apa adanya.
                                         semua sertifikat (5) →
```

- H2 `clamp(1.75rem, 3vw, 2.25rem)`, weight 600, tracking -0.028em, kiri.
- Deskripsi 15px `text-secondary` maksimal 42ch, rata kanan, di atas tautan section mono `text-muted`.
- ≤ 900px: kolom kanan turun ke bawah heading, rata kiri; jarak ke konten 28px.
- Tidak ada lagi label bernomor `01 — WRITE-UPS` sebagai elemen wajib; nomor section hanya dipakai di panel log dan panel mobile bila perlu.

### 7.9 Blockquote, Callout, dan Kode (Prose)

- Blockquote: border kiri 1px `accent-dim`, padding kiri 22px, teks 19px `text`, `cite` mono 11.5px `text-muted`.
- Callout: grid `84px | 1fr` gap 18px, latar `surface`, border `border`, radius 8, padding 18/20; label mono uppercase accent; ≤ 639px stack.
- Kode inline: mono 13.5px, latar `surface-2`, border `border`, radius 4, padding 2/6, teks `accent-hover`.
- Blok kode: latar `code-bg`, border `border`, radius 10; header `surface` dengan nama bahasa mono dan tombol `Salin` (berubah `Tersalin` + warna accent selama 1.6 detik); `pre` padding 18, mono 13.5px, line-height 1.75, overflow-x auto. Pewarnaan minimal: komentar `text-muted`, perintah `accent`, flag/opsi `warning`, string `accent-hover`.

### 7.10 Filter Bar

- Deretan tombol pill/kategori + input search (khusus Write-ups).
- Implementasi: `FilterBar` (link, server) untuk Journey/Certificates; `FilterPills` (tombol, client) di dalam `WriteUpExplorer`.
- Tombol aktif: latar `accent-soft`, teks `accent`, border `accent-dim`.
- Tidak aktif: teks `text-secondary`, border `border`, hover `text`.
- Sticky di bawah navbar hanya di halaman listing (opsional, `top-15`).
- Di mobile: horizontal scroll dengan `overflow-x-auto`, tanpa scrollbar terlihat.

### 7.11 Halaman Artikel

- Breadcrumb mono 12px `text-muted` di atas garis pemisah: `Write-ups / [judul]`.
- Rel kiri sticky (`top: 92px`): pasangan `dt`/`dd` mono 12px untuk Entri, Tanggal, Kategori (accent), Baca, Tag; label `dt` uppercase 10.5px `text-muted`.
- Kolom konten: H1, metadata mono (tanggal · kategori · waktu baca) yang hanya tampil ≤ 900px, lalu prose.
- TOC kanan sticky (`top: 92px`): judul `Indeks` mono uppercase, item dengan border kiri 1px `border`; item aktif `accent` + border kiri `accent`; sub-item indentasi 26px dan 12.5px. Diperbarui via `IntersectionObserver` dengan `rootMargin: -90px 0px -70% 0px`.
- Navigasi prev/next: dua kolom dengan garis atas, label mono uppercase kecil, judul 17px; hover judul `accent`.

### 7.12 Pita CTA Penutup

Di akhir Home dan halaman listing utama: section penuh dengan latar `accent`, teks `on-accent`.

- Grid `1fr auto`, align end, gap 48px; padding 80/84px.
- Label mono `// form kontak` (opacity 0.62), H2 `clamp(2rem, 4.4vw, 3.375rem)` weight 600 tracking -0.032em maksimal 18ch.
- Deskripsi 15.5px opacity 0.74 maksimal 46ch.
- Tombol `Ink` (latar `on-accent`, teks `accent`).
- ≤ 900px: stack, tombol di bawah teks.

### 7.13 Footer

Empat kolom `1.3fr 0.7fr 0.7fr 0.7fr` gap 32px, padding 56/32:

1. Brand `~/[handle]` + satu kalimat posisi.
2. Kolom `Halaman`: About, Journey, Write-ups, Certificates.
3. Kolom `Kontak`: Form kontak, GitHub ↗, LinkedIn ↗.
4. Kolom `Status`: `● open to learning` (accent, mono 12px) + `id · WIB (UTC+7)`.

Baris bawah dipisah border: `© 2026 [Nama Depan]` dan catatan mono `Dibangun dengan Next.js · Tailwind CSS · Vercel`. ≤ 900px: 2 kolom dengan brand penuh; ≤ 639px: baris bawah stack.

---

## 8. Iconography

- Library: Lucide React. Di mockup, navigasi memakai karakter teks (`→`, `↗`, `←`) dari font; di implementasi, panah boleh tetap karakter teks agar konsisten dengan gaya mono, ikon Lucide untuk aksi form dan menu.
- Ukuran: 16 (inline tombol), 20 (nav/meta), 24 (empty state).
- Stroke default 1.75; jangan mencampur stroke.
- Warna mengikuti `currentColor`. Hanya ikon status yang boleh berwarna semantik.
- Selalu dekoratif kecuali berdiri sendiri; ikon dekoratif diberi `aria-hidden="true"`.

---

## 9. Motion

| Durasi | Token | Pemakaian |
|---|---|---|
| 150ms | `duration-150` | Hover, fokus, warna, border |
| 200ms | `duration-200` | Geser panah, translate kecil |
| 300ms | `duration-300` | Panel mobile, transisi section |
| 600–800ms | `rise` | Fade-in + `translateY(12px)` saat halaman dimuat |

Easing: `--ease-out` (`cubic-bezier(0.22, 1, 0.36, 1)`).

Diizinkan:

- Animasi masuk satu kali saat muat: `.hero-rule`, `.breadcrumb`, anak `.hero-main` (stagger 60ms), panel log (delay 160ms), baris terbaru (delay 360ms).
- Hover border/warna dan panah bergeser 3–4px.
- Panel mobile buka/tutup instan + fade; tidak wajib slide.
- `prefers-reduced-motion` mematikan animation dan transition; `scroll-behavior` kembali `auto`.

Dilarang:

- Matrix rain, partikel, cursor trail.
- Typing loop tanpa henti.
- Parallax dan scroll-jacking.
- Animasi pada elemen yang sedang dibaca (blinking cursor di body teks).
- Glow pulse.

---

## 10. Interaction States

| State | Perilaku |
|---|---|
| Hover | Perubahan warna/border 150ms; baris ledger dapat highlight gradient `accent-soft` |
| Focus-visible | Outline 2px `accent`, offset 3px; tidak dihapus |
| Active | `translateY(1px)` pada tombol |
| Disabled | Opacity 50, kursor not-allowed |
| Loading | Spinner Lucide `Loader2` berputar + teks "Mengirim…" |
| Empty | Empty state dengan ikon 24, judul, satu saran aksi |
| Error | Teks `danger` + `role="alert"` untuk error form |
| Success | Teks `accent` + `role="status"` |

---

## 11. Responsive Rules

| Elemen | < 640 | 640–899 | 900–1080 | > 1080 |
|---|---|---|---|---|
| Navbar | Logo + `menu` | Logo + `menu` | Logo + `menu` | Link lengkap + `Kontak` |
| Hero | Stacked, panel log di bawah | Stacked, panel log maks 560px | Stacked | 2 kolom |
| Fokus | Stacked | 3 kolom ledger | 3 kolom | 3 kolom |
| Write-up | Stacked | 3 kolom ledger | 3 kolom | 4 kolom ledger |
| Journey | Stacked | Stacked | Split | Split |
| Artikel | 1 kolom, TOC off | 1 kolom, TOC off | Rel + konten | Rel + konten + TOC |
| Section heading | Stacked, rata kiri | Stacked, rata kiri | Stacked | Kiri–kanan |
| Pita CTA | Stacked | Stacked | Stacked | 2 kolom |
| Footer | 2 kolom + stack bawah | 2 kolom | 2 kolom + brand penuh | 4 kolom |
| Section padding | 60 | 60 | 88 | 88 |

Aturan tambahan:

- Tidak ada horizontal scroll di body. Blok kode boleh scroll horizontal di dalam bloknya sendiri.
- Target sentuh minimum 44×44 untuk aksi utama di mobile.
- Teks minimal 16px untuk body di mobile (hindari zoom iOS).
- Gambar `max-w-full`, `h-auto`; avatar memakai `next/image` dengan dimensi eksplisit.

---

## 12. Do / Don't

**Do**

- Gunakan satu accent dan banyak ruang kosong.
- Tampilkan label status apa adanya.
- Jaga pola heading section dan baris ledger yang sama di semua halaman.
- Uji kontras dan keyboard sebelum menambah dekorasi.
- Sinkronkan `docs/mockup.html` bila mengubah token atau komponen.

**Don't**

- Menambah warna baru tanpa token.
- Memakai glow, gradient, atau shadow tebal untuk "terlihat keren".
- Menaruh animasi pada teks yang sedang dibaca.
- Mengembalikan kartu bergaya kotak untuk daftar yang sudah memakai ledger.
- Menyalin isi Journey ke Home atau sebaliknya.
