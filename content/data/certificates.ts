import type { Certificate } from "../../types/content";
import {
  certificateCollectionSchema,
  parseCollection,
} from "../../lib/validate";

// Data sertifikat asli pemilik. Tautan verifikasi hanya diisi bila sumber resminya tersedia.
export const certificates: Certificate[] = parseCollection(
  "content/data/certificates.ts",
  certificateCollectionSchema,
  [
    {
      id: "pjbl-platform-bimbel-qualify",
      title:
        "Sertifikat Project-Based Learning: Platform Bimbingan Belajar Berbasis Website untuk UMKM Bimbel Qualify",
      issuer: "SMK Negeri 1 Surabaya",
      issueDate: "2026-12",
      credentialId: "483/PJBL/SMKN1/SBY/XI/2026",
      skills: ["project-based-learning", "web-development"],
      thumbnail: "/certificates/pjbl-smkn1-surabaya-2026.webp",
    },
    {
      id: "lks-kota-surabaya-2026-juara-3",
      title: "Juara 3 LKS Cyber Security Kota Surabaya 2026",
      issuer: "Dinas Pendidikan Provinsi Jawa Timur",
      issueDate: "2026-12",
      credentialId: "119.500.5.7.10/6667/101.6.25/2026",
      skills: ["ctf", "cyber-security", "problem-solving"],
      thumbnail: "/certificates/lks-kota-surabaya-2026.webp",
    },
    {
      id: "bootcamp-lks-ubig-2027",
      title: "Bootcamp LKS UBIG Tahun 2027",
      issuer: "PT Universal Big Data (UBIG)",
      issueDate: "2026-11",
      credentialId: "2611270046",
      skills: [
        "linux",
        "forensics",
        "cryptography",
        "reverse-engineering",
        "binary-exploitation",
      ],
      thumbnail: "/certificates/bootcamp-lks-ubig-2027.webp",
      thumbnailBack: "/certificates/bootcamp-lks-ubig-2027-nilai.webp",
    },
    {
      id: "ionic-2026-peserta-cyber-security",
      title: "Peserta IONIC 2026 Kategori Cyber Security",
      issuer: "Politeknik Elektronika Negeri Surabaya",
      issueDate: "2026-11",
      credentialId: "1818/DST/PL14/HM.01.02.01/X/2026",
      skills: ["cyber-security", "networking", "iot"],
      thumbnail: "/certificates/ionic-2026.webp",
    },
    {
      id: "cyber-frontier-2026-penyisihan",
      title: "Peserta Babak Penyisihan CTF & OSINT Cyber Frontier 2026",
      issuer: "Diskominfo Kota Semarang",
      issueDate: "2026-11",
      skills: ["ctf", "osint", "cyber-security"],
      thumbnail: "/certificates/cyber-frontier-2026-semarang.webp",
    },
    {
      id: "lks-tingkat-sekolah-2026-juara-1",
      title: "Juara 1 LKS Cyber Security Tingkat Sekolah 2026",
      issuer: "SMK Negeri 1 Surabaya",
      issueDate: "2026-09",
      credentialId: "400.14.11/1566/101.8.1.23/2026",
      skills: ["ctf", "cyber-security"],
      thumbnail: "/certificates/lks-sekolah-2026.webp",
    },
    {
      id: "data-science-expo-2026",
      title: "Peserta Seminar & Talkshow Data Science Expo 2026",
      issuer: "Politeknik Elektronika Negeri Surabaya",
      issueDate: "2026-04",
      credentialId: "1512/DST/PL14/JM.02.00.03/IV/2026",
      skills: ["data-science", "seminar"],
      thumbnail: "/certificates/data-science-expo-2026.webp",
    },
  ],
);
