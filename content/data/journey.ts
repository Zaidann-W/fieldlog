import type { JourneyEntry } from "../../types/content";
import { journeyCollectionSchema, parseCollection } from "../../lib/validate";

// Data asli pemilik. Tambahkan entri hanya dari kegiatan yang benar-benar dikerjakan.
export const journey: JourneyEntry[] = parseCollection(
  "content/data/journey.ts",
  journeyCollectionSchema,
  [
    {
      id: "pjbl-platform-bimbel-qualify",
      title: "Project-Based Learning: Platform Bimbel Qualify",
      category: "project",
      status: "completed",
      startDate: "2026-12",
      endDate: "2026-12",
      provider: "SMK Negeri 1 Surabaya",
      summary:
        "Mengembangkan platform bimbingan belajar berbasis website untuk UMKM Bimbel Qualify melalui program Project-Based Learning.",
      skills: ["web-development", "project-based-learning"],
    },
    {
      id: "lks-kota-surabaya-2026",
      title: "Juara 3 LKS Cyber Security Kota Surabaya 2026",
      category: "competition",
      status: "completed",
      startDate: "2026-12",
      endDate: "2026-12",
      provider: "LKS Kota Surabaya",
      summary:
        "Menyelesaikan 32 challenge CTF kategori forensic, web exploit, kriptografi, misc, OSINT, dan reverse engineering.",
      skills: ["ctf", "forensic", "web-security", "osint", "cryptography"],
      relatedWriteUps: ["lks-kota-surabaya-2026-32-challenge"],
    },
    {
      id: "bootcamp-lks-ubig-2027",
      title: "Bootcamp LKS UBIG Tahun 2027",
      category: "course",
      status: "completed",
      startDate: "2026-11",
      endDate: "2026-11",
      provider: "PT Universal Big Data (UBIG)",
      summary:
        "Menyelesaikan bootcamp 2–27 November 2026 dengan hasil Tuntas dan nilai 78,9.",
      skills: [
        "linux",
        "forensics",
        "cryptography",
        "reverse-engineering",
        "binary-exploitation",
      ],
      relatedWriteUps: [
        "ubig-simulasi-lks-2026-11-06",
        "ubig-simulasi-lks-2026-11-13",
        "ubig-simulasi-lks-2026-11-20",
        "ubig-simulasi-lks-2026-11-23",
        "ubig-simulasi-lks-2026-11-24",
        "ubig-simulasi-lks-2026-11-26",
      ],
    },
    {
      id: "ionic-2026-cyber-security",
      title: "Peserta IONIC 2026 Kategori Cyber Security",
      category: "competition",
      status: "completed",
      startDate: "2026-11",
      endDate: "2026-11",
      provider: "Politeknik Elektronika Negeri Surabaya",
      summary:
        "Mengikuti IoT and Networking Competition (IONIC) 2026 sebagai peserta kategori Cyber Security.",
      skills: ["cyber-security", "networking", "iot"],
    },
    {
      id: "cyber-frontier-2026-penyisihan",
      title: "Peserta Babak Penyisihan CTF & OSINT Cyber Frontier 2026",
      category: "competition",
      status: "completed",
      startDate: "2026-10",
      endDate: "2026-11",
      provider: "Diskominfo Kota Semarang",
      summary:
        "Mengikuti Babak Penyisihan Kompetisi CTF dan OSINT Cyber Frontier 2026 pada 31 Oktober – 1 November 2026.",
      skills: ["ctf", "osint", "cyber-security"],
    },
    {
      id: "lks-sekolah-2026-juara-1",
      title: "Juara 1 LKS Cyber Security Tingkat Sekolah 2026",
      category: "competition",
      status: "completed",
      startDate: "2026-09",
      endDate: "2026-09",
      provider: "SMK Negeri 1 Surabaya",
      summary:
        "Meraih Juara 1 Cyber Security pada LKS Tingkat Sekolah yang diselenggarakan SMK Negeri 1 Surabaya.",
      skills: ["ctf", "cyber-security"],
    },
    {
      id: "data-science-expo-2026",
      title: "Peserta Seminar & Talkshow Data Science Expo 2026",
      category: "seminar",
      status: "completed",
      startDate: "2026-04",
      endDate: "2026-04",
      provider: "Politeknik Elektronika Negeri Surabaya",
      summary:
        "Mengikuti Seminar & Talkshow Data Science Expo 2026 sebagai peserta pada 11 April 2026.",
      skills: ["data-science", "seminar"],
    },
    {
      id: "perjalanan-ctf",
      title: "Perjalanan CTF",
      category: "ctf",
      status: "in-progress",
      startDate: "2025-06",
      provider: "Belajar mandiri",
      summary:
        "Mulai mendalami keamanan siber lewat CTF dari pertengahan 2025 sampai sekarang: mengerjakan challenge, membaca referensi, dan mencatat prosesnya.",
      skills: ["ctf", "fundamentals", "problem-solving"],
    },
  ],
);
