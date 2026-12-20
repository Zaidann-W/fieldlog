# 01 — Product Strategy

Status: Draft v1 · 19 Desember 2026
Pemilik: [Nama Depan] · Dokumen acuan untuk seluruh keputusan desain dan teknis.

---

## 1. Ringkasan

Website ini adalah **portfolio publik sekaligus learning log** seorang pelajar kelas 11 SMK jurusan Rekayasa Perangkat Lunak yang berfokus pada Cyber Security. Tujuannya bukan mengklaim keahlian, melainkan menunjukkan proses belajar yang nyata dan dapat diverifikasi: write-up lab/CTF, milestone kursus, dan sertifikat.

Tiga lapis nilai website:

1. **Identitas** — siapa pemiliknya, fokusnya apa, dan sedang di tahap mana.
2. **Bukti** — write-up, journey, dan sertifikat yang menggantikan klaim kemampuan.
3. **Jembatan** — kanal kontak untuk komunitas, mentor, dan peluang karier awal.

---

## 2. Visi Produk

> Menjadi arsip publik perjalanan belajar cyber security yang jujur, rapi, dan mudah dinilai oleh orang lain.

Visi ini menuntut dua hal yang saling menguatkan:

- **Jujur** — label status eksplisit (`sedang dipelajari`, `in progress`, `completed`), tanpa kata "expert", "professional", atau klaim pengalaman yang belum ada.
- **Rapi** — struktur konten konsisten, metadata lengkap, tautan verifikasi, dan tampilan yang tidak menyulitkan pembaca.

---

## 3. Masalah yang Diselesaikan

| Masalah | Dampak | Solusi di website |
|---|---|---|
| Portfolio pelajar biasanya hanya berisi daftar skill tanpa bukti | Sulit dinilai kredibilitasnya | Write-up teknis + tautan repo/lab + sertifikat terverifikasi |
| Perjalanan belajar tersebar di catatan pribadi, chat, dan media sosial | Tidak bisa dilihat sebagai progres | Journey terstruktur dengan tanggal dan kategori |
| Klaim "passionate about security" terlalu umum | Tidak membedakan dari kandidat lain | Bukti proses: apa yang dipelajari, kapan, dan hasilnya |
| Privasi pelajar sering terabaikan | Risiko data pribadi permanen | Nama depan + handle, tanpa sekolah/alamat/telepon/foto asli |

---

## 4. Target Audiens

### Primer — penilai peluang
Mentor komunitas security, penyelenggara CTF, recruiter magang/junior role, guru pembimbing industri.

Kebutuhan: cepat menilai kualitas berpikir, konsistensi belajar, dan kemampuan komunikasi teknis.
Yang mereka cari: write-up yang menjelaskan *mengapa*, bukan hanya *apa*; tautan bukti; tanggal yang masuk akal.

### Sekunder — sesama pelajar
Pelajar/mahasiswa yang menempuh jalur serupa.

Kebutuhan: referensi belajar, contoh write-up, gambaran urutan belajar.
Yang mereka cari: artikel yang bisa diikuti, tag topik, tautan sumber.

### Tersier — pemilik website
Arsip pribadi untuk merefleksikan progres dan bahan memperbarui CV.

Implikasi desain: konten harus mudah ditambah dan dirawat, bukan hanya mudah dilihat.

---

## 5. Positioning

**Positioning statement**

> Untuk mentor, komunitas security, dan penilai talenta muda yang ingin melihat bukti bukan klaim, [Nama Depan] adalah portfolio publik yang mendokumentasikan proses belajar cyber security secara terbuka — melalui write-up lab/CTF, milestone kursus, dan sertifikat terverifikasi.

**Kategori yang dimiliki:** "learning log cyber security", bukan "portfolio developer" generik.

**Pembeda dari portfolio developer biasa**

1. **Bukti proses, bukan galeri hasil.** Setiap klaim punya artefak: artikel, tanggal, tautan.
2. **Fokus sempit dan jelas.** Cyber security, bukan "fullstack + AI + design".
3. **Status belajar transparan.** Label "sedang dipelajari" dipakai tanpa malu.
4. **Privasi sebagai bagian identitas.** Profesional tanpa membuka data pribadi.

---

## 6. Unique Value Proposition

> **"Belajar security di depan publik: setiap langkah punya catatan, setiap klaim punya bukti."**

Tiga pilar UVP:

- **Traceable** — journey bertanggal dan write-up bertaut ke milestone.
- **Honest** — status kemampuan dinyatakan apa adanya.
- **Readable** — desain tenang, fokus ke konten, nyaman dibaca lama.

---

## 7. Pesan Kunci

| Konteks | Pesan |
|---|---|
| Hero | "Cyber Security Enthusiast — sedang membangun fondasi, satu lab setiap kali." |
| About | "Saya pelajar RPL kelas 11 yang belajar security dari dasar." |
| Journey | "Ini yang sudah dan sedang saya pelajari." |
| Write-ups | "Ini cara saya berpikir saat menyelesaikan lab/CTF." |
| Certificates | "Ini bukti eksternal, lengkap dengan tautan verifikasi." |
| Contact | "Terbuka untuk diskusi, mentorship, dan peluang belajar." |

Nada: tenang, teknis, personal, tanpa hiperbola.

---

## 8. Prinsip Produk

1. **Content-first.** Fitur hanya dibangun jika ada konten yang mengisinya.
2. **Bukti di atas klaim.** Setiap pernyataan kemampuan ditautkan ke artefak.
3. **Satu tujuan per halaman.** Tidak ada halaman yang mengulang isi halaman lain.
4. **Privasi sejak awal.** Tidak ada data pribadi sensitif di halaman publik.
5. **Sederhana dulu.** Tanpa database, tanpa CMS, tanpa state library di v1.
6. **Aksesibel dan cepat.** Bisa dibaca di ponsel kelas menengah dan koneksi lambat.

---

## 9. Definisi Keberhasilan

Metrik ringan, tanpa analytics invasif:

- Minimal 4 write-up dan seluruh sertifikat tampil tanpa placeholder.
- Pengunjung dapat memahami posisi pemilik website dalam < 30 detik di Home.
- Setiap sertifikat punya tautan verifikasi yang berfungsi.
- Form kontak berhasil mengirim pesan (diuji manual sebelum launch).
- Lighthouse: Performance ≥ 95, Accessibility ≥ 95, SEO ≥ 95 di halaman utama.
- Tidak ada data pribadi sensitif yang terekspos.

---

## 10. Non-Goals (v1)

- Menjual jasa atau menerima pembayaran.
- Menampilkan klaim "expert" atau pengalaman kerja yang belum ada.
- Menjadi platform blog multi-penulis.
- CMS/admin dashboard, database, autentikasi.
- Interactive terminal sebagai fitur utama.
- Light mode dan theme switcher.
- Activity dashboard, knowledge base, reading progress.

---

## 11. Asumsi dan Risiko

| Asumsi/Risiko | Dampak | Mitigasi |
|---|---|---|
| Konten awal 4+ write-up sudah siap | Jika tidak, halaman terasa kosong | Konten divalidasi sebelum Phase 5; empty state disiapkan |
| Waktu menulis write-up lebih lama dari coding | Website jalan tanpa konten baru | Roadmap memisahkan pekerjaan konten dan kode |
| Avatar belum ada | Hero terlihat belum selesai | Placeholder monogram selama development; aset final sebelum launch |
| Form kontak disalahgunakan | Spam masuk | Honeypot + validasi + Turnstile bila perlu |
| Domain belum ditentukan | Metadata dan OG belum final | Placeholder `[domain]` di `site.ts`, diputuskan sebelum Phase 7 |
| Pelajar masih di bawah umur | Risiko privasi permanen | Tanpa sekolah, alamat, telepon, foto asli; nama depan + handle |

---

## 12. Keputusan yang Sudah Dikunci

| Area | Keputusan |
|---|---|
| Identitas | Cyber Security Enthusiast, nama depan + handle |
| Bahasa | Indonesia |
| Visual | Dark minimalist + terminal inspired |
| Halaman | Home, About, Journey, Write-ups (+detail), Certificates, Contact, 404 |
| Konten | 4+ write-up, beberapa sertifikat, Journey kursus/lab/CTF |
| Kontak | Form (Formspree) + GitHub + LinkedIn + sosial; tanpa email publik |
| Sertifikat | Tanpa halaman detail di v1 |
| Stack | Next.js App Router, TypeScript, Tailwind CSS, MDX, Shiki, Lucide, Vercel |
| Ditunda | Terminal interaktif, GitHub API live, reading progress, theme switcher |

Keputusan yang masih terbuka dicatat di `08-open-decisions.md`.
