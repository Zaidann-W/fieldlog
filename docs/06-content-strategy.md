# 06 — Content Strategy

Status: Draft v1 · 19 Desember 2026
Rujukan skema: `05-technical-architecture.md` §6. Dokumen ini adalah aturan penulisan dan validasi konten.

---

## 1. Prinsip

1. **Bukti di atas klaim.** Setiap pernyataan kemampuan harus bisa ditautkan ke write-up, milestone, atau sertifikat.
2. **Label apa adanya.** Gunakan `in-progress` / "sedang dipelajari" bila memang belum selesai.
3. **Satu tipe konten, satu peran.** Write-up = artikel teknis; Journey = kronologi; Certificate = bukti eksternal. Jangan menyalin isi antar tipe.
4. **Format stabil untuk migrasi CMS.** Semua konten punya schema tervalidasi; loader terisolasi di `lib/content.ts`.
5. **Tanpa data sensitif.** Tidak ada nama sekolah, alamat, telepon, email pribadi, kredensial lab, atau flag CTF aktif.

---

## 2. Tipe Konten

| Tipe | Lokasi | Format | Perubahan |
|---|---|---|---|
| Write-up | `content/write-ups/*.mdx` | MDX + frontmatter | Sering |
| Journey | `content/data/journey.ts` | Array TypeScript + Zod | Kadang |
| Certificate | `content/data/certificates.ts` | Array TypeScript + Zod | Jarang |
| Site/Profile | `lib/site.ts` | Objek konstanta | Jarang |

---

## 3. Write-up

### 3.1 Frontmatter

```yaml
---
title: "Menyelesaikan Room Dasar Linux di [Platform]"
description: "Catatan proses dan pelajaran dari latihan command line dasar."
date: "2026-11-10"
updated: "2026-11-12"        # opsional
tags: ["linux", "fundamentals"]
category: "lab"              # "lab" | "ctf" | "tutorial" | "notes"
draft: false
featured: false
repo: "https://github.com/[handle]/[repo]"   # opsional
source: "https://[sumber-belajar]"           # opsional
---
```

| Field | Wajib | Aturan |
|---|---|---|
| `title` | Ya | 8–100 karakter, tanpa clickbait |
| `description` | Ya | 40–200 karakter, satu-dua kalimat |
| `date` | Ya | ISO `YYYY-MM-DD`, tidak di masa depan |
| `updated` | Tidak | ISO, ≥ `date` |
| `tags` | Ya | 1–5 tag, format kebab-case lowercase |
| `category` | Ya | `lab`, `ctf`, `tutorial`, `notes` |
| `draft` | Ya | Boolean |
| `featured` | Ya | Boolean, maksimal 1 artikel featured |
| `repo` | Tidak | URL `https://` |
| `source` | Tidak | URL `https://` |

### 3.2 Struktur Body

Urutan yang disarankan (tidak wajib kaku):

1. **Konteks** — apa yang dikerjakan dan kenapa.
2. **Persiapan** — tools, lingkungan, sumber.
3. **Proses** — langkah dan keputusan, termasuk yang gagal.
4. **Pelajaran** — apa yang dipahami, bukan hanya perintah.
5. **Referensi** — tautan sumber.

Aturan:

- Heading `##` untuk bagian utama, `###` untuk subbagian. Jangan memakai `#` di body (judul dari frontmatter).
- Panjang minimum 1 heading `##`; tidak ada batas maksimum, tapi fokus 500–1500 kata.
- Blok kode wajib memakai bahasa (` ```bash `, ` ```python `).
- Tautan internal ke artikel lain: `[judul](/write-ups/[slug])`.
- Tautan eksternal wajib relevan; otomatis mendapat `rel="noopener noreferrer"`.
- Gambar opsional, wajib `alt` deskriptif. v1 mengutamakan teks.
- Jangan menulis flag, token, credential, atau detail sistem yang masih aktif.
- Untuk temuan keamanan: jangan sebut target nyata tanpa izin. Tulis sebagai pembelajaran lab.

### 3.3 Slug

- Diambil dari nama file tanpa `.mdx`.
- Kebab-case: `dasar-linux-command-line.mdx` → `/write-ups/dasar-linux-command-line`.
- Unik dan permanen; rename setelah publish berarti URL berubah (hindari).

---

## 4. Journey

### 4.1 Schema

```ts
export type JourneyEntry = {
  id: string;                 // slug unik, kebab-case
  title: string;
  category: "course" | "lab" | "ctf";
  status: "completed" | "in-progress";
  startDate: string;          // YYYY-MM
  endDate?: string;           // YYYY-MM
  provider?: string;          // platform/penyelenggara
  summary: string;            // 1–2 kalimat
  skills: string[];           // 1–5 skill
  relatedWriteUps?: string[]; // slug write-up yang ada
  link?: string;              // URL bukti eksternal, opsional
};
```

### 4.2 Contoh

```ts
{
  id: "linux-basics-lab",
  title: "Menyelesaikan Lab Dasar Linux",
  category: "lab",
  status: "completed",
  startDate: "2026-10",
  endDate: "2026-10",
  provider: "[Nama Platform]",
  summary: "Latihan navigasi filesystem, permission, dan proses di lingkungan lab.",
  skills: ["linux", "command-line"],
  relatedWriteUps: ["dasar-linux-command-line"],
  link: "https://[tautan-publik]",
},
```

### 4.3 Aturan

- Satu entri = satu kursus, satu lab, atau satu CTF. Bukan log harian.
- `category`: `course`, `lab`, `ctf`. Tidak ada kategori lain.
- `status`: `completed` atau `in-progress` saja.
- `startDate` wajib; `endDate` wajib bila `completed` dan waktunya diketahui; bila lupa, isi bulan selesai.
- `summary` 20–240 karakter.
- `skills` 1–5 item, lowercase.
- `relatedWriteUps` hanya boleh merujuk artikel published.
- Jumlah realistis: 10–30 entri. Tanpa pagination sampai > 50.

---

## 5. Certificate

### 5.1 Schema

```ts
export type Certificate = {
  id: string;              // slug unik, kebab-case
  title: string;
  issuer: string;
  issueDate: string;       // YYYY-MM
  credentialId?: string;
  verifyUrl: string;       // wajib, https
  skills: string[];
  thumbnail?: string;      // "/certificates/nama.webp" (opsional)
};
```

### 5.2 Aturan

- `verifyUrl` wajib dan harus halaman verifikasi resmi penerbit, bukan sekadar file gambar.
- Bila penerbit tidak punya halaman verifikasi, jangan tampilkan link verifikasi palsu; gunakan halaman program resmi dan catat di `08-open-decisions.md`.
- `issueDate` format `YYYY-MM`; tanggal lengkap boleh ditulis di `title` bila perlu.
- `skills` 1–5 item.
- `thumbnail` opsional; tanpa thumbnail card memakai blok inisial issuer.
- Tidak ada halaman detail di v1; semua informasi penting masuk card.

---

## 6. Site dan Profil

`lib/site.ts` menyimpan:

```ts
{
  name: "[Nama Depan]",
  handle: "[handle]",
  role: "Cyber Security Enthusiast",
  tagline: "...",
  description: "...",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  socials: [
    { label: "GitHub", url: "https://github.com/[handle]", icon: "github" },
    { label: "LinkedIn", url: "https://linkedin.com/in/[handle]", icon: "linkedin" },
    // sosial tambahan: ["label", "url", "icon"]
  ],
  learningStatus: "Sedang mempelajari: [topik]",
}
```

Perubahan identitas (nama, handle, sosial) hanya di file ini dan `content/data/*`. Tidak diedit langsung di komponen.

---

## 7. Taksonomi

### Kategori write-up

`lab`, `ctf`, `tutorial`, `notes`. Tetap; menambah kategori butuh alasan dan update dokumen.

### Tag

- Format: lowercase, kebab-case, tanpa spasi (`web-security`, `network`, `linux`).
- 1–5 tag per konten; tag dipakai lintas tipe agar filter dan related article bermakna.
- Kosakata awal yang disarankan:

`linux`, `networking`, `web-security`, `cryptography`, `forensics`, `osint`, `vulnerability`, `ctf`, `tools`, `fundamentals`

- Tag baru boleh selama konsisten; hindari sinonim ganda (`web` vs `web-security`).
- Skill di Journey/Certificate memakai kosakata yang sama bila topiknya sama.

---

## 8. Draft dan Published

| Kondisi | Development | Production |
|---|---|---|
| `draft: true` | Tampil dengan badge draft (opsional) | Tidak muncul di listing, sitemap, related, search |
| `draft: false` | Tampil | Tampil |
| Akses langsung ke slug draft | Boleh | `notFound()` |

- Draft tidak boleh dirujuk oleh `relatedWriteUps` milik konten yang dihitung untuk production; validator menolak referensi ke slug yang tidak ada atau masih draft.
- `featured: true` maksimal satu artikel.

---

## 9. Validasi

Dijalankan oleh `lib/validate.ts` (Zod) saat `lib/content.ts` dipanggil dan oleh `npm run validate:content`.

| Pemeriksaan | Gagal berarti |
|---|---|
| Tipe dan format field | Build/script error dengan nama file |
| Panjang title, description, summary | Error |
| Tag/skill format kebab-case dan jumlah | Error |
| Tanggal ISO valid, tidak di masa depan | Error |
| Slug unik (file dan `id` data) | Error |
| `relatedWriteUps` merujuk slug yang ada dan published | Error |
| `featured` lebih dari satu | Error |
| `verifyUrl` / `repo` / `source` / `link` bukan https | Error |
| `endDate` < `startDate` | Error |
| Field tak dikenal | Diabaikan (frontmatter) atau error (Zod `.strict()` untuk data) |

Pesan error harus menyebut file dan field, mis. `content/write-ups/foo.mdx: tags[2] bukan kebab-case`.

---

## 10. Alur Penulisan

1. Buat file MDX atau entri data.
2. Jalankan `npm run validate:content`.
3. `npm run dev`, periksa halaman.
4. Tambahkan tautan silang: artikel ↔ journey (`relatedWriteUps`).
5. Commit bersama kontennya.

Untuk update artikel lama: isi `updated`, bukan mengubah `date` publish.

---

## 11. Kesiapan Migrasi CMS

Loader di `lib/content.ts` menjadi satu-satunya lapisan yang diganti saat pindah ke CMS.

| Konten lokal | Padanan CMS |
|---|---|
| `content/write-ups/*.mdx` | Collection `write-ups`: field frontmatter + rich text/MDX body |
| `content/data/journey.ts` | Collection `journey` |
| `content/data/certificates.ts` | Collection `certificates` |
| `lib/site.ts` | Singleton `site` |

Yang menjaga migrasi tetap murah:

- Tipe di `types/content.ts` tidak berubah; loader memetakan respons CMS ke tipe yang sama.
- Komponen hanya menerima tipe, tidak tahu sumber data.
- Slug di CMS harus mengikuti URL yang sudah ada (atau siapkan redirect).
- Nama field CMS dibuat sama dengan field schema.

---

## 12. Daftar Placeholder

Nilai berikut belum final dan wajib diganti sebelum launch (lihat `08-open-decisions.md`):

- `[Nama Depan]` dan `[handle]`
- `[domain]` (`NEXT_PUBLIC_SITE_URL`)
- URL GitHub, LinkedIn, sosial tambahan
- Avatar final (sementara: monogram)
- `og/default.png`
- Endpoint Formspree (`NEXT_PUBLIC_FORMSPREE_ENDPOINT`)
- Konten asli 4+ write-up, entri Journey, sertifikat beserta URL verifikasi
- Thumbnail sertifikat bila tersedia
