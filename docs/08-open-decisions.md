# 08 — Open Decisions

Status: Draft v1 · 19 Desember 2026
Dokumen ini mencatat keputusan yang belum final, rekomendasi, dan dampaknya. Keputusan yang sudah final dicatat di bagian akhir sebagai log.

---

## 1. Ringkasan Keputusan Terbuka

| # | Keputusan | Blocking launch? | Rekomendasi singkat |
|---|---|---|---|
| D-01 | Domain | Ya | `namadepan.dev`, atau `.my.id` bila ingin hemat |
| D-02 | Nama depan dan handle final | Ya | Nama depan asli + handle konsisten lintas platform |
| D-03 | Daftar sosial final + URL | Ya | GitHub + LinkedIn; tambah 1–2 yang aktif saja |
| D-04 | Avatar/ilustrasi personal | Ya | Ilustrasi line-art / geometris monokrom + aksen green |
| D-05 | Endpoint Formspree | Ya | Formspree free tier; upgrade bila kuota habis |
| D-06 | Analytics | Tidak | Tunda; Vercel Analytics setelah launch bila perlu |
| D-07 | Turnstile di form | Tidak | Aktifkan hanya jika spam muncul |
| D-08 | Interactive Terminal | Tidak (v2) | Tunda ke backlog; syarat di §2.8 |
| D-09 | Thumbnail sertifikat | Tidak | Opsional; tanpa gambar pun card sudah lengkap |
| D-10 | Sertifikat tanpa halaman verifikasi resmi | Tidak | Tautkan halaman program resmi, jangan tautan fiktif |
| D-11 | Target tanggal launch | Tidak | Tetapkan setelah D-01 s.d. D-05 selesai |
| D-12 | OG image final | Ya | Buat 1200×630 dengan identitas + accent |

---

## 2. Detail

### D-01 — Domain

**Konteks:** `NEXT_PUBLIC_SITE_URL`, metadata, dan sitemap bergantung pada domain. Selama belum ada, gunakan `http://localhost:3000`.

**Opsi:**

- `namadepan.dev` — kesan profesional, harga menengah.
- `namadepan.my.id` — murah dan mudah di Indonesia, kesan lebih lokal.
- `namadepan.com` — umum, mungkin sudah terpakai.
- Subdomain gratis (Vercel/Netlify) — tanpa biaya, kurang profesional.

**Rekomendasi:** `.dev` bila anggaran memungkinkan; `.my.id` sebagai alternatif hemat. Hindari domain yang memuat nama sekolah atau data pribadi.

**Dampak bila ditunda:** build dan development tetap jalan; hanya launch yang tertunda.

---

### D-02 — Nama Depan dan Handle Final

**Konteks:** identitas publik yang dikunci: nama depan + handle. Saat ini placeholder `[Nama Depan]` dan `[handle]`.

**Opsi:** nama depan asli + handle baru; atau nama panggilan + handle yang sama dengan akun GitHub/LinkedIn.

**Rekomendasi:** nama depan asli (atau nama panggilan yang lazim) dan satu handle yang konsisten di GitHub, LinkedIn, dan domain. Hindari handle yang memuat tahun kelahiran atau data pribadi.

**Dampak bila ditunda:** seluruh halaman memakai placeholder dan tidak boleh launch.

---

### D-03 — Daftar Sosial Final dan URL

**Konteks:** sudah disepakati GitHub, LinkedIn, form kontak, dan "sosial lain". Nama platform sosial lain belum ditentukan.

**Opsi:** tampilkan hanya akun yang aktif dan relevan (mis. GitHub, LinkedIn, X/Twitter, Instagram, Discord). Akun yang tidak dirawat sebaiknya tidak ditampilkan.

**Rekomendasi:** GitHub + LinkedIn + maksimal 1–2 platform yang benar-benar aktif. Setiap tautan diuji terbuka tanpa login.

**Dampak bila ditunda:** Footer dan Contact menampilkan tautan placeholder.

---

### D-04 — Avatar/Ilustrasi Personal

**Konteks:** avatar perlu dibuat. Selama development memakai komponen `Avatar` dengan monogram.

**Opsi gaya:**

1. Ilustrasi line-art wajah/gaya kartun minimal, warna monokrom + aksen green.
2. Bentuk geometris/abstrak (inisial atau simbol topikal), lebih netral dan mudah dibuat konsisten.
3. Monogram tipografis di dalam frame terminal.

**Rekomendasi:** opsi 1 atau 2 dengan palet dari `02-design-system.md`; hindari topeng hoodie/matrix/stock hacker. Spesifikasi teknis: PNG/WebP ≥ 400×400 (tampil maks 240px @2x), latar transparan atau `surface`, tanpa glow.

**Dampak bila ditunda:** Hero memakai monogram; tidak memblokir development, memblokir launch final.

---

### D-05 — Endpoint Formspree

**Konteks:** form kontak adalah satu-satunya kanal langsung. Endpoint belum dibuat.

**Opsi:** Formspree (free tier, kuota kirim bulanan terbatas), Web3Forms, atau Resend + Route Handler (butuh domain terverifikasi dan API key).

**Rekomendasi:** Formspree free tier untuk v1; upgrade bila kuota terlampaui. Bila nanti pindah ke Resend, hanya `ContactForm` dan env yang berubah.

**Dampak bila ditunda:** form tidak bisa diuji; launch tidak boleh tanpa uji kirim nyata.

---

### D-06 — Analytics

**Konteks:** belum ada kebutuhan metrik. Analytics menambah script dan (tergantung layanan) cookie.

**Opsi:** tanpa analytics; Vercel Analytics; Umami (self-host/cloud).

**Rekomendasi:** tunda. Bila perlu, pakai Vercel Analytics yang ringan dan tanpa cookie. Jangan memasang Google Analytics.

**Dampak bila ditunda:** tidak ada. Tidak memblokir launch.

---

### D-07 — Turnstile di Form

**Konteks:** honeypot dan validasi sudah cukup untuk form pribadi bervolume rendah.

**Rekomendasi:** belum pasang. Aktifkan Cloudflare Turnstile bila spam benar-benar muncul. Itu menambah verifikasi server-side (secret key + site key) dan mengubah form menjadi butuh Route Handler atau verifikasi di sisi Formspree.

**Dampak bila ditunda:** risiko spam rendah; bisa ditangani kemudian.

---

### D-08 — Interactive Terminal

**Konteks:** fitur opsional ini berisiko gimmick dan menambah bundle client. Belum ada kebutuhan pengunjung yang terbukti.

**Syarat masuk backlog (P2) bila nanti dikerjakan:**

- Ada perintah yang benar-benar berguna (navigasi halaman, `whoami`, daftar write-up) dan versi non-terminal tetap lengkap.
- Tidak menggantikan navigasi biasa.
- Bisa diakses keyboard dan screen reader.
- Tidak memuat library terminal berat kecuali terbukti perlu.

**Rekomendasi:** tunda sampai setelah launch dan ada umpan balik pengunjung.

---

### D-09 — Thumbnail Sertifikat

**Konteks:** card sertifikat bisa menampilkan thumbnail atau blok inisial issuer.

**Rekomendasi:** tanpa thumbnail lebih dulu. Tambahkan hanya jika gambar sertifikat aman dipublikasikan (tanpa data pribadi, credential ID sensitif, atau tanda tangan) dan sudah dioptimasi.

**Dampak bila ditunda:** card tetap lengkap dan konsisten.

---

### D-10 — Sertifikat Tanpa Halaman Verifikasi Resmi

**Konteks:** sebagian penerbit tidak menyediakan URL verifikasi publik.

**Rekomendasi:** tautkan ke halaman program resmi penerbit dan tulis statusnya apa adanya. Jangan membuat URL verifikasi palsu. Bila credential ID bersifat rahasia, jangan tampilkan.

---

### D-11 — Target Tanggal Launch

**Konteks:** roadmap memakai estimasi hari kerja, bukan tanggal.

**Rekomendasi:** tetapkan tanggal setelah D-01 s.d. D-05 selesai, lalu hitung mundur dari Fase 7. Sisihkan buffer untuk penulisan konten karena itu bagian yang paling sering meleset.

---

### D-12 — OG Image Final

**Konteks:** v1 memakai satu `og/default.png` 1200×630 untuk semua halaman.

**Rekomendasi:** buat satu gambar dengan latar `bg`, nama depan, role, aksen green, dan handle. Hindari teks kecil yang tidak terbaca di preview mobile.

---

## 3. Decision Log (Sudah Final)

| Area | Keputusan |
|---|---|
| Identitas | Cyber Security Enthusiast; nama depan + handle; tanpa nama sekolah, alamat, telepon, foto asli |
| Bahasa | Indonesia dengan istilah teknis English |
| Visual | Dark minimalist + terminal inspired; token di `02-design-system.md` |
| Halaman | Home, About, Journey, Write-ups (+detail), Certificates, Contact, 404 |
| Sertifikat | Tanpa halaman detail di v1 |
| Journey | Kursus, lab, CTF; status `completed` / `in-progress`; tanpa log harian |
| Kontak | Form (Formspree) + GitHub + LinkedIn + sosial lain; tanpa email publik |
| Search | Client-side in-memory hanya di Write-ups |
| Filter Journey/Certificates | Server-side via `searchParams`, tanpa JavaScript |
| Stack | Next.js App Router, TypeScript, Tailwind CSS v4, MDX, Shiki, Lucide, Zod, Vercel |
| Animasi | CSS transition/keyframes; Framer Motion ditunda |
| Ditunda | Terminal interaktif, GitHub API live, reading progress, analytics, OG per artikel, CMS |
| Ditolak | Theme switcher/light mode, activity overview, knowledge base, database, Auth |
| Konten awal | 4+ write-up, beberapa sertifikat |

---

## 4. Cara Menutup Keputusan

Saat sebuah keputusan diambil:

1. Ubah status entri di dokumen ini menjadi **Final** beserta tanggal dan pilihan.
2. Perbarui dokumen terkait (`02`, `03`, `05`, `06`, `07`) bila keputusan mengubah token, route, schema, atau urutan kerja.
3. Perbarui placeholder di `lib/site.ts`, `content/`, atau env.
