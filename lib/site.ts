export type NavItem = {
  label: string;
  href: string;
};

export type Social = {
  label: string;
  url: string;
};

export type FocusArea = {
  status: "aktif" | "dasar" | "latihan";
  title: string;
  description: string;
};

export type InterestArea = {
  title: string;
  reason: string;
};

export type SkillGroup = {
  label: string;
  items: string[];
};

// Identitas publik dari data yang diberikan pemilik. Field kosong tidak diisi karangan.
export const site = {
  name: "Alif Zaidan Azmi",
  handle: "stellar",
  role: "Cyber Security Enthusiast",
  tagline:
    "Catatan belajar cyber security dan CTF. Proses, temuan, dan pelajaran ditulis apa adanya.",
  description:
    "Portofolio Alif Zaidan Azmi, pelajar kelas 11 RPL yang belajar cyber security lewat CTF sejak pertengahan 2025. Berisi write-up, journey, dan catatan belajar.",
  statement:
    "Belajar keamanan siber lewat CTF, satu catatan setiap kali.",
  lead: "Pelajar kelas 11 RPL yang mulai mendalami keamanan siber lewat CTF pada pertengahan 2025. Proses, temuan, dan pelajarannya saya catat di sini.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  learningStatus: "open to learning",
  timezone: "id · WIB (UTC+7)",
  focusAreas: [
    {
      status: "aktif",
      title: "CTF & Problem Solving",
      description:
        "Mengasah cara berpikir lewat challenge forensic, web, kriptografi, misc, OSINT, dan reverse engineering.",
    },
    {
      status: "aktif",
      title: "Web Security",
      description:
        "Memahami celah umum di aplikasi web: validasi input, autentikasi, kontrol akses, dan konfigurasi.",
    },
    {
      status: "latihan",
      title: "Digital Forensics",
      description:
        "Membaca metadata, berkas tersembunyi, dan log untuk menemukan jejak yang tertinggal.",
    },
    {
      status: "dasar",
      title: "Linux & Networking",
      description:
        "Command line, HTTP, dan DNS sebagai fondasi untuk mengerjakan challenge.",
    },
  ] satisfies FocusArea[],
  about: {
    intro: [
      "Saya Alif Zaidan Azmi, pelajar kelas 11 jurusan Rekayasa Perangkat Lunak (RPL) yang tertarik pada keamanan siber.",
      "Saya mulai mendalami keamanan siber lewat CTF pada pertengahan 2025. Sejak itu saya belajar dengan mengerjakan challenge, membaca referensi, dan mencatat langkah yang berhasil maupun yang gagal.",
    ],
    education:
      "SMK Negeri 1 Surabaya, jurusan Rekayasa Perangkat Lunak (RPL), kelas 11.",
    background: [
      "Ketertarikan saya pada keamanan siber dimulai dari CTF pada pertengahan 2025. Saya belajar dengan mengerjakan challenge, membaca referensi, lalu menuliskan ulang cara penyelesaiannya.",
      "Pada Desember 2026 saya mengikuti LKS Kota Surabaya 2026 bersama tim dan menyelesaikan 32 challenge dari enam kategori: forensic, web exploit, kriptografi, misc, OSINT, dan reverse engineering.",
    ],
    interests: [
      {
        title: "CTF & Lab",
        reason:
          "Tempat menguji pemahaman lewat soal praktis, lalu menuliskannya sebagai catatan.",
      },
      {
        title: "Web Security",
        reason:
          "Memahami bagaimana input, sesi, dan konfigurasi yang salah bisa membuka celah di aplikasi web.",
      },
      {
        title: "Digital Forensics",
        reason:
          "Membaca metadata, berkas tersembunyi, dan log untuk menemukan jejak yang tertinggal.",
      },
      {
        title: "Linux & Networking",
        reason:
          "Command line dan protokol jaringan sebagai fondasi untuk bekerja di lingkungan lab.",
      },
    ] satisfies InterestArea[],
    skillGroups: [
      {
        label: "Fokus saat ini",
        items: ["CTF & problem solving", "Web security", "Digital forensics"],
      },
      {
        label: "Familiar",
        items: ["Linux & command line", "Networking dasar", "OSINT"],
      },
      {
        label: "Tools",
        items: [
          "Terminal Linux",
          "exiftool",
          "binwalk",
          "strings",
          "CyberChef",
          "curl",
        ],
      },
    ] satisfies SkillGroup[],
    philosophy:
      "Pahami dulu, dokumentasikan kemudian. Saya mencoba memahami alasan di balik setiap langkah, mencatat yang gagal, lalu menuliskan ulang prosesnya sebagai catatan yang bisa saya baca lagi nanti.",
  },
  socials: [
    { label: "GitHub", url: "https://github.com/Zaidann-W" },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/alif-zaidan-439453342/",
    },
    { label: "Instagram", url: "https://www.instagram.com/aaliippp1/" },
  ] satisfies Social[],
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Journey", href: "/journey" },
    { label: "Write-ups", href: "/write-ups" },
    { label: "Tools", href: "/tools" },
    { label: "Certificates", href: "/certificates" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
} as const;

export const footerNav = site.nav.filter((item) => item.href !== "/");
