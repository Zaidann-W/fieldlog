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
        { prompt: "$", text: ".\\install.cmd" },
        { prompt: "$", text: ".\\revsolve.cmd detect sample.exe" },
        { prompt: "$", text: ".\\revsolve.cmd triage sample.exe --json" },
        {
          text: "# Hasil: format, metadata, SHA-256, entropi (file tidak dijalankan)",
          tone: "muted",
        },
      ],
      usageNote:
        "Butuh Python 3.11+. Linux/macOS: sh install.sh lalu ./revsolve.sh.",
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
        { prompt: "$", text: "pip install -e ." },
        { prompt: "$", text: "binsolve scan ./chall" },
        { prompt: "$", text: "binsolve strings ./chall --min-length 6" },
        { text: "# Perintah lain: symbols, functions, sections, segments", tone: "muted" },
      ],
      usageNote:
        "Python 3.11+ di Linux/WSL. Inspeksi statis saja; disasm dan debug belum tersedia.",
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
    },
  ],
);
