import { ProfileData, Project, SkillCategory, Experience } from "../types";

export const initialProfileData: ProfileData = {
  name: "Muhamad Zaril Akbar",
  role: "S1 Teknologi Informasi",
  tagline: "Fresh Graduate S1 Teknologi Informasi Universitas Bumigora (IPK 3,66/4,00) | ITGDMS",
  avatarUrl: "/profile.jpg",
  bio: "Fresh Graduate S1 Teknologi Informasi dari Universitas Bumigora dengan IPK 3,66/4,00 dan pengalaman magang di Seksi Kehumasan Bank Indonesia. Memiliki kombinasi keahlian teknis di bidang teknologi informasi serta keterampilan komunikasi publik, pengelolaan media digital, dan analisis data pendukung publikasi. Terbiasa bekerja secara adaptif, detail, serta memiliki motivasi tinggi untuk mengaplikasikan kemampuan IT dan komunikasi dalam mendukung operasional perusahaan secara efisien.",
  location: "Mataram, Nusa Tenggara Barat, Indonesia",
  email: "zaril2404@gmail.com",
  phone: "087864033058",
  github: "https://github.com/zarilakbr",
  linkedin: "https://www.linkedin.com/in/muhamadzarilakbar/",
  instagram: "https://www.instagram.com/stories/mzarilakbar/",
  availability: "🟢 Tersedia untuk Pekerjaan Full-Time, Onsite / Remote & Proyek Web",
  hourlyRate: "Diskusi Proyek / Negosiasi",
  stats: {
    yearsExp: "IPK 3,66/4,00",
    projectsCompleted: "4 Proyek Utama",
    satisfiedClients: "Komunikasi Publik",
    codeCommits: "Adaptif & Detail",
  },
};

export const defaultProjects: Project[] = [
  {
    id: "proj-svm-pupuk",
    title: "Pupuk SVM — Prediksi Alokasi RDKK Bersubsidi",
    subtitle: "Skripsi S1 IT Menggunakan Support Vector Machine & Data RDKK",
    category: "Data Science & Machine Learning",
    description: "Menyusun skripsi tentang pupuk bersubsidi dengan topik Prediksi Tingkat Realisasi Pupuk Bersubsidi Menggunakan Support Vector Machine (memiliki data RDKK).",
    longDescription: "Proyek skripsi S1 Teknologi Informasi di Universitas Bumigora yang memproses data Rencana Definitif Kebutuhan Kelompok (RDKK) petani untuk memprediksi efektivitas penyaluran pupuk bersubsidi menggunakan algoritma Support Vector Machine (SVM).",
    image: "https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&w=1200&q=80",
    tags: ["Python", "Support Vector Machine (SVM)", "Data RDKK", "Machine Learning", "MySQL"],
    metrics: "Data RDKK & Algoritma SVM",
    demoUrl: "https://github.com/zarilakbr",
    githubUrl: "https://github.com/zarilakbr",
    featured: true,
    highlights: [
      "Mengolah dataset Rencana Definitif Kebutuhan Kelompok (RDKK) petani",
      "Penerapan algoritma Support Vector Machine (SVM) untuk prediksi tingkat realisasi",
      "Proyek skripsi kelulusan S1 Teknologi Informasi Universitas Bumigora"
    ]
  },
  {
    id: "proj-iqro",
    title: "IQRO' App — Platform Pembelajaran Digital Al-Qur'an",
    subtitle: "Aplikasi Edukasi Interaktif Berbasis Web untuk Membaca Al-Qur'an & Hijaiyah",
    category: "Web & Education App",
    description: "Platform pembelajaran digital Al-Qur'an interaktif terdeploy live di iqrobelajarcepat.netlify.app.",
    longDescription: "Aplikasi web edukatif yang dirancang untuk mempermudah metode pembelajaran membaca Al-Qur'an mulai dari tingkat Iqro dasar (Jilid 1 - 6) hingga pengenalan huruf Hijaiyah interaktif. Dilengkapi dengan antarmuka yang ramah pengguna, mudah diakses di berbagai perangkat, serta disajikan secara live via Netlify.",
    image: "https://images.unsplash.com/photo-1609599006353-e629aaabfeae?auto=format&fit=crop&w=1200&q=80",
    tags: ["React / Web App", "Educational Tech", "UI/UX Interactive", "Netlify Deploy"],
    metrics: "Terdeploy Live di Netlify",
    demoUrl: "https://iqrobelajarcepat.netlify.app",
    githubUrl: "https://github.com/zarilakbr",
    featured: true,
    highlights: [
      "Metode pembelajaran Iqro interaktif dari tingkat dasar (Jilid 1 - 6)",
      "Desain antarmuka responsif untuk pembelajaran di desktop maupun smartphone",
      "Dapat diakses dan dicoba secara live melalui tautan iqrobelajarcepat.netlify.app"
    ]
  },
  {
    id: "proj-vestara",
    title: "Vestara — Website Prediksi Harga Saham",
    subtitle: "Membangun Website Prediksi Harga Saham Secara Teknikal Maupun Fundamental",
    category: "Financial & Data Analytics",
    description: "Membangun website prediksi harga saham secara teknikal maupun fundamental terdeploy di vestara-web-kappa.vercel.app.",
    longDescription: "Platform web yang dibangun untuk analisis dan prediksi harga saham secara teknikal maupun fundamental. Mengintegrasikan indikator analisis pasar dan perhitungan fundamental perusahaan.",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1200&q=80",
    tags: ["HTML/CSS", "PHP/Python", "Technical Analysis", "Fundamental Analysis", "Vercel"],
    metrics: "Terdeploy di Vercel App",
    demoUrl: "https://vestara-web-kappa.vercel.app",
    githubUrl: "https://github.com/zarilakbr",
    featured: true,
    highlights: [
      "Analisis pergerakan saham secara teknikal dan evaluasi fundamental keuangan",
      "Antarmuka web interaktif untuk pemantauan tren harga pasar",
      "Dapat diakses secara live melalui tautan vestara-web-kappa.vercel.app"
    ]
  },
  {
    id: "proj-ntb-tourism",
    title: "Wisata NTB — Direktori Pariwisata Lombok & Sumbawa",
    subtitle: "Platform Web Direktori Destinasi Wisata Unggulan di Nusa Tenggara Barat",
    category: "Web Application",
    description: "Mengembangkan website direktori pariwisata di Nusa Tenggara Barat sebagai syarat lulus ujian.",
    longDescription: "Project pengembangan website pariwisata yang menampilkan informasi dan direktori destinasi wisata unggulan di Nusa Tenggara Barat (Lombok & Sumbawa) yang disusun sebagai syarat lulus ujian.",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80",
    tags: ["HTML", "CSS", "PHP", "MySQL", "Web Development"],
    metrics: "Syarat Lulus Ujian Bumigora",
    demoUrl: "https://github.com/zarilakbr",
    githubUrl: "https://github.com/zarilakbr",
    featured: true,
    highlights: [
      "Direktori dan informasi destinasi wisata alam serta kebudayaan di NTB",
      "Tata letak halaman web responsif dengan struktur HTML dan CSS yang rapi",
      "Dikembangkan khusus sebagai syarat kelulusan ujian pemrograman web"
    ]
  }
];

export const defaultSkillCategories: SkillCategory[] = [
  {
    title: "Hard Skills (Pemrograman & Sistem)",
    description: "Keahlian teknis sesuai spesifikasi kurikulum dan pengalaman proyek",
    skills: [
      { name: "HTML & CSS", level: 95, years: "Hard Skill", description: "Menyusun struktur web dengan semantik HTML dan desain tata letak CSS" },
      { name: "PHP", level: 90, years: "Hard Skill", description: "Pengembangan sistem web backend dan pemrosesan logika server" },
      { name: "Python", level: 90, years: "Hard Skill", description: "Pengolahan data algoritma Machine Learning Support Vector Machine (SVM)" },
      { name: "Linux", level: 85, years: "Hard Skill", description: "Administrasi sistem Red Hat Enterprise Linux & Ansible Automation" },
      { name: "MySQL", level: 90, years: "Hard Skill", description: "Manajemen basis data relasional, pengolahan skema, & query data RDKK" },
      { name: "GitHub", level: 88, years: "Hard Skill", description: "Version control sistem untuk penyimpanan dan manajemen kode proyek" },
    ],
  },
  {
    title: "Software & Productivity Tools",
    description: "Perangkat lunak penunjang pengembangan, desain, dan administrasi",
    skills: [
      { name: "Visual Studio Code", level: 95, years: "Software", description: "Code editor utama untuk pengembangan aplikasi web & skrip algoritma" },
      { name: "Xampp & Laragon", level: 92, years: "Software", description: "Lingkungan server lokal untuk pengembangan database PHP & MySQL" },
      { name: "Postman", level: 85, years: "Software", description: "Pengujian dan verifikasi integrasi endpoint layanan API web" },
      { name: "PhpMyAdmin", level: 90, years: "Software", description: "Alat manajemen grafis basis data MySQL dan pengelolaan tabel" },
      { name: "Canva & Figma", level: 88, years: "Software", description: "Desain materi publikasi visual, media sosial, dan wireframing antarmuka" },
      { name: "Microsoft Office", level: 95, years: "Software", description: "Penyusunan laporan publikasi kehumasan, dokumentasi, & pengolahan data" },
    ],
  },
  {
    title: "Soft Skills & Bahasa (Language)",
    description: "Keterampilan komunikasi interpersonal dan penguasaan bahasa",
    skills: [
      { name: "Public Speaking", level: 92, years: "Soft Skill", description: "Komunikasi publik dan sosialisasi program edukasi kepada masyarakat" },
      { name: "Problem Solving", level: 92, years: "Soft Skill", description: "Analisis pemecahan masalah teknis IT maupun tantangan kehumasan" },
      { name: "Teamwork", level: 90, years: "Soft Skill", description: "Kolaborasi adaptif antar unit kerja dan koordinasi organisasi" },
      { name: "Bahasa Sasak (Expert)", level: 98, years: "Language", description: "Penguasaan tingkat mahir / fasih dalam komunikasi daerah" },
      { name: "Bahasa Inggris (Basic)", level: 80, years: "Language", description: "Pemahaman literatur teknis dan komunikasi dasar bahasa Inggris" },
    ],
  },
];

export const defaultExperiences: Experience[] = [
  {
    id: "exp-1",
    role: "Magang Seksi Kehumasan",
    company: "Bank Indonesia",
    period: "Agustus – September 2023",
    location: "Mataram, Nusa Tenggara Barat",
    type: "Internship",
    description: "Mendukung pelaksanaan kegiatan komunikasi publik, kehumasan, survei stabilitas harga bahan pokok, serta pengelolaan media komunikasi Bank Indonesia.",
    achievements: [
      "Mendukung pelaksanaan kegiatan komunikasi publik & hubungan masyarakat Bank Indonesia.",
      "Melakukan survei harga bahan kebutuhan pokok & kegiatan Operasi Pasar Murah untuk menjaga stabilitas harga di pasar.",
      "Membantu penyelenggaraan seminar, program edukasi, dan sosialisasi kepada masyarakat luas.",
      "Menyusun serta mengarsipkan laporan kegiatan, dokumentasi, dan materi publikasi kehumasan.",
      "Membantu pengelolaan informasi melalui media digital dan media komunikasi internal.",
      "Berkoordinasi dengan berbagai unit kerja untuk mendukung efektivitas kegiatan kehumasan."
    ],
    skillsUsed: ["Public Relations", "Data Survey", "Content & Report Archiving", "Communication"]
  },
  {
    id: "exp-2",
    role: "Digital Marketing Specialist",
    company: "HONDA",
    period: "Agustus – Desember 2024",
    location: "Nusa Tenggara Barat",
    type: "Contract / Professional",
    description: "Bertanggung jawab atas layanan informasi produk sepeda motor Honda, penanganan pertanyaan pelanggan digital, serta pengelolaan media sosial promosi.",
    achievements: [
      "Memberikan informasi komprehensif kepada pelanggan mengenai produk, fitur, dan program penjualan motor Honda.",
      "Menanggapi pertanyaan calon pelanggan secara responsif via WhatsApp, media sosial, dan platform digital.",
      "Mengelola akun media sosial perusahaan untuk mempromosikan program promosi dan penjualan bulanan."
    ],
    skillsUsed: ["Digital Marketing", "Customer Relation", "Social Media Management", "Communication"]
  },
  {
    id: "exp-3",
    role: "Talent Branding & Marketing",
    company: "Toko Sepatu Sukses",
    period: "2024",
    location: "Mataram, NTB",
    type: "Part-time",
    description: "Menyampaikan informasi produk, spesifikasi, dan promo menarik melalui konten media sosial untuk membangun citra profesional toko.",
    achievements: [
      "Menarik perhatian calon pelanggan melalui penampilan dan ekspresi yang menarik.",
      "Menyampaikan informasi mengenai harga, promo, atau spesifikasi produk melalui sosial media.",
      "Membantu membangun citra (branding) toko agar lebih profesional.",
      "Mendorong minat beli melalui penyampaian yang komunikatif dan persuasif."
    ],
    skillsUsed: ["Branding", "Social Media Promotion", "Public Communication"]
  },
  {
    id: "exp-4",
    role: "Anggota Divisi Kurikulum",
    company: "Komunitas Programming Universitas Bumigora",
    period: "Oktober 2022 – Sekarang",
    location: "Universitas Bumigora",
    type: "Organization",
    description: "Menyelenggarakan kelas pemrograman algoritma terstruktur dan mengajar logika pengkodean kepada para mahasiswa anggota komunitas.",
    achievements: [
      "Menyelenggarakan kelas pemrograman algoritma.",
      "Mengajar materi pemrograman algoritma secara terstruktur kepada peserta."
    ],
    skillsUsed: ["Programming Mentoring", "Algorithm & Data Structure", "Public Speaking"]
  },
  {
    id: "exp-5",
    role: "Anggota Divisi Pendidikan",
    company: "Generasi Baru Indonesia (GenBI) – Bank Indonesia",
    period: "April 2024 – 2025",
    location: "Nusa Tenggara Barat",
    type: "Organization / Scholarship",
    description: "Memberikan edukasi sistem pembayaran digital Payment (QRIS) pada event Bank Indonesia serta mengajar dasar komputer bagi masyarakat.",
    achievements: [
      "Memberikan edukasi mengenai sistem pembayaran digital Payment (QRIS) pada event bank indonesia seperti (KK-NTB, LSF dan lainnya) agar masyarakat mengetahui cara scan QR yang ada di M-banking atau E-wallet melalui QRIS Experience.",
      "Mengajarkan dasar-dasar komputer, termasuk Microsoft Office dan aplikasi desain.",
      "Mengembangkan kemampuan kepemimpinan, manajemen waktu, dan tanggung jawab dalam menjalankan program kerja."
    ],
    skillsUsed: ["QRIS Digital Payment Education", "Computer Literacy", "Event Coordination"]
  }
];

