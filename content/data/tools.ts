import type { Tool } from "../../types/content";
import { parseCollection, toolCollectionSchema } from "../../lib/validate";

// Data artefak tool milik pemilik. Detail dokumentasi tetap di README GitHub masing-masing.
export const tools: Tool[] = parseCollection(
  "content/data/tools.ts",
  toolCollectionSchema,
  [
    {
      id: "revsolve",
      name: "RevSolve",
      category: "reverse",
      form: "cli",
      stack: "Python",
      status: "active",
      summary:
        "Membantu triage awal challenge reverse engineering dengan mendeteksi format dan membaca metadata ELF/PE/Mach-O, SHA-256, serta entropi secara statis tanpa menjalankan sampel.",
      tags: ["cli", "python", "reverse-engineering", "triage", "lief"],
      github: "https://github.com/Zaidann-W/RevSolve",
      download: "https://github.com/Zaidann-W/RevSolve/releases/tag/v0.1.0",
      downloadLabel: "Release v0.1.0",
      usage: [
        {
          text: "# Windows: unduh ZIP, ekstrak, lalu buka foldernya",
          tone: "muted",
        },
        { prompt: "$", text: ".\\install.cmd" },
        { prompt: "$", text: ".\\revsolve.cmd detect sample.exe" },
        { prompt: "$", text: ".\\revsolve.cmd triage sample.exe --json" },
      ],
      usageNote:
        "Python 3.11+. install.cmd membuat .venv dan memasang RevSolve + LIEF. Linux/macOS: sh install.sh lalu ./revsolve.sh.",
      problem:
        "Saat mulai challenge RE/CTF, saya butuh identitas biner cepat tanpa menjalankannya: format, arsitektur, hash, dan sinyal awal sebelum analisis lebih dalam.",
      howItWorks: [
        "Deteksi format dari magic bytes header (maksimal 4096 byte).",
        "Parse metadata ELF/PE/Mach-O lewat LIEF bila tersedia; format lain bisa hanya teridentifikasi.",
        "Hitung SHA-256 (streaming) dan entropi byte seluruh file.",
        "Keluarkan laporan teks/JSON dengan status parser, peringatan, batasan, dan next steps.",
      ],
      exampleOutput: `{
  "schema_version": "0.1",
  "generated_at": "2026-12-18T00:00:00Z",
  "artifact": {
    "file_name": "sample_elf64_x86_64",
    "detected_format": "ELF",
    "architecture": "x86_64",
    "bitness": 64,
    "parser_status": "Parsed",
    "parser_engine": "lief",
    "sha256": "..."
  },
  "execution_performed": false,
  "network_access_performed": false
}`,
      limitations: [
        "Triage statis saja: tidak menjalankan sampel dan tidak memakai jaringan.",
        "Java Class/DEX/OAT/WebAssembly baru identifikasi; belum parsing metadata.",
        "Belum ada strings/disasm/decompile/dinamik/symbolic atau adapter Ghidra/Rizin/Capstone/angr/GDB.",
        "File rusak/ambigu bisa berstatus Unknown, Partial, Failed, atau Skipped (tetap dilaporkan).",
      ],
    },
    {
      id: "pixelautopsy",
      name: "PixelAutopsy",
      category: "forensic",
      form: "web",
      stack: "React + TypeScript",
      status: "active",
      summary:
        "Membantu challenge forensik dan steganografi gambar tanpa instalasi: perbaiki file PNG corrupt, analisis CRC/chunk, ekstrak LSB dan bit-plane, serta baca QR langsung di browser.",
      tags: ["web", "forensics", "steganography", "lsb", "ctf"],
      github: "https://github.com/Zaidann-W/pixelautopsy",
      demo: "https://pixelautopsy.pages.dev",
      usage: [
        { prompt: "1.", text: "Buka pixelautopsy.pages.dev, lalu drop gambar CTF" },
        { prompt: "2.", text: "Perbaiki file corrupt: Auto-Fix CRC, IEND, atau IHDR" },
        { prompt: "3.", text: "Jalankan Scan All untuk memindai LSB, bit-plane, dan QR" },
        { prompt: "4.", text: "Buka tab LSB atau Strings, lalu export hasil PNG" },
      ],
      usageNote:
        "100% diproses di RAM browser; file tidak diunggah ke server.",
      problem:
        "Challenge forensik/stego gambar sering butuh banyak langkah (repair PNG, cek chunk, LSB, bit-plane, strings) dan file corrupt tidak selalu bisa dibuka normal.",
      howItWorks: [
        "Baca file sebagai byte di RAM browser; tidak ada backend/upload.",
        "Repair struktur PNG: CRC, IEND, IHDR, magic bytes, palette PLTE, dan chunk.",
        "Analisis visual: channel, bit-plane, transform/filter, diff frame GIF/APNG.",
        "Ekstrak bukti: LSB/MSB/multi-bit, strings, metadata, embedded files, QR, Scan All.",
      ],
      exampleOutput: `Scan All (contoh temuan):
- integrity: CRC IDAT rusak
- appended data: 29 byte setelah IEND
- strings: "flag{hidden_after_iend}"
- LSB kandidat: R bit 0 MSB-first (skor tinggi)`,
      limitations: [
        "Butuh browser modern; ekstraksi frame GIF/APNG memakai ImageDecoder (Chromium).",
        "Parser metadata zTXt/iTXt belum dekompresi zlib (ditampilkan sebagai teks mentah).",
        "Operasi destruktif hanya pada salinan di memori; simpan hasil lewat Export/Download.",
      ],
    },
    {
      id: "binsolve",
      name: "BinSolve",
      category: "binary",
      form: "cli",
      stack: "Python",
      status: "experimental",
      summary:
        "Membantu pengecekan awal binary CTF dengan membaca metadata ELF, mitigasi NX/PIE/Canary/RELRO, printable strings, simbol, dan section tanpa mengeksekusi binary.",
      tags: ["cli", "python", "elf", "binary-exploitation", "mitigation"],
      github: "https://github.com/Zaidann-W/BinSolve",
      download: "https://github.com/Zaidann-W/BinSolve/archive/refs/heads/main.zip",
      downloadLabel: "Download ZIP",
      usage: [
        {
          text: "# Clone repo (atau ekstrak ZIP), lalu masuk ke foldernya",
          tone: "muted",
        },
        {
          prompt: "$",
          text: "python3 -m venv .venv && source .venv/bin/activate",
        },
        { prompt: "$", text: "python -m pip install -e ." },
        { prompt: "$", text: "binsolve scan ./chall" },
      ],
      usageNote:
        "Python 3.11+ di Linux/WSL. Clone repo atau ekstrak ZIP dulu, lalu jalankan dari root repo.",
      problem:
        "Sebelum exploit/debug binary CTF, saya perlu gambaran cepat: format ELF, mitigasi, string, simbol, dan section tanpa menjalankan binary.",
      howItWorks: [
        "Validasi input (file ada, reguler, tidak kosong, bisa dibaca, batas ukuran).",
        "Parse ELF dan baca metadata, section header, program header.",
        "Analisis mitigasi NX/PIE/Canary/RELRO dengan evidence dan limitasi.",
        "Ekstrak strings/symbols/functions dan hitung SHA-256 streaming; output Rich atau JSON.",
      ],
      exampleOutput: `SECURITY MITIGATIONS
Protection  Status   Evidence
NX          Enabled  PT_GNU_STACK tanpa flag execute.
PIE         Enabled  DF_1_PIE + ET_DYN + PT_INTERP.
Canary      Unknown  Tidak ada simbol __stack_chk_fail* di dynsym.
RELRO       Full     PT_GNU_RELRO + BIND_NOW.`,
      limitations: [
        "Fokus ELF; Python 3.11+ di Linux/WSL (diuji di WSL Ubuntu).",
        "Inspeksi statis saja, binary tidak dieksekusi.",
        "Belum ada disasm/debug/explain/notes/report/doctor (milestone berikutnya).",
        "Binary stripped bisa membuat simbol/fungsi tidak lengkap (tetap dilaporkan).",
      ],
    },
    {
      id: "ctf-recon",
      name: "ctf-recon",
      category: "web",
      form: "cli",
      stack: "Python",
      status: "active",
      summary:
        "Membantu recon web CTF dari satu URL dengan mendeteksi file bocor (.git/.env), SQLi, LFI, SSTI, XSS, open redirect, dan command injection plus saran cara eksploitasinya.",
      tags: ["cli", "python", "web-security", "recon", "scanner"],
      github: "https://github.com/Zaidann-W/ctf-recon",
      download: "https://github.com/Zaidann-W/ctf-recon/archive/refs/heads/main.zip",
      downloadLabel: "Download ZIP",
      usage: [
        { prompt: "$", text: "py ctf_recon.py http://target.ctf" },
        {
          prompt: "$",
          text: 'py ctf_recon.py http://target --cookie "session=abc" --follow',
        },
        { prompt: "$", text: "py ctf_recon.py http://target --no-fuzz" },
        { text: "# Output: daftar temuan celah dan petunjuk eksploitasi", tone: "muted" },
      ],
      usageNote:
        "Python 3.10+, tanpa dependency tambahan. Hanya untuk target CTF/lab berizin.",
      problem:
        "Recon web CTF dari satu URL sering repetitif: cek file bocor, parameter rentan, dan endpoint tersembunyi satu per satu.",
      howItWorks: [
        "Ambil target lalu cek file sensitif (.git, .env, backup, robots, phpinfo, dll).",
        "Probe parameter/form/JSON untuk SQLi, LFI, SSTI, command injection, XSS, open redirect.",
        "Deteksi sinyal lain: directory listing, HTTP method berbahaya, endpoint dari HTML/JS/robots.",
        "Laporkan temuan beserta petunjuk eksploitasi; bisa pakai cookie/header dan simpan output.",
      ],
      limitations: [
        "Mengirim payload probe nyata; pakai hanya pada CTF/lab/target berizin.",
        "Hasil bersifat triage/indikasi, bukan bukti exploit penuh.",
        "Python 3.10+; tanpa dependency pihak ketiga.",
      ],
    },
    {
      id: "decoder",
      name: "Decoder",
      category: "web",
      form: "web",
      stack: "Next.js + React",
      status: "active",
      summary:
        "Alat kecil untuk meng-encode dan decode beberapa format (base64, base32, hex, URL, ROT, dan XOR satu byte) sepenuhnya di browser tanpa backend.",
      tags: ["web", "security", "ctf", "decode"],
      github: "https://github.com/Zaidann-W",
      demo: "https://tools-lab-9su.pages.dev",
      usage: [
        { text: "Run decode otomatis", tone: "muted" },
        { prompt: "$", text: "buka https://tools-lab-9su.pages.dev/d/decoder" },
      ],
      usageNote:
        "100% client-side. Semua pemrosesan terjadi di browser. Bisa dibagikan lewat hash URL.",
      problem:
        "Challenge CTF sering butuh decode encoding (base64, hex, dst) dan modifikasi karakter sebelum mengeksplorasi lebih lanjut.",
      howItWorks: [
        "Menerima input teks dari pengguna.",
        "Mendeteksi otomatis format (base64/base32/hex/URL/ROT/XOR) dengan skor keamanan.",
        "Menampilkan jalur terpilih dan confidence score.",
        "Memungkinkan pemindahan ke mode manual untuk parameter kustom (key XOR, known plaintext).",
      ],
      exampleOutput: "Input: Wm14aFozdGhkWFJ2ZlE9PQ==\nOutput: flag{auto}\nLangkah: Base64 decode",
      limitations: [
        "Hanya mendukung decode (tidak ada encode).",
        "XOR satu byte butuh key atau plaintext Known.",
        "ROT dilewati jika input terlihat encoding kuat (base64/hex).",
      ],
    },
  ],
);

