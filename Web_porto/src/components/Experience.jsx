import React from "react";
import { useLanguage } from "../context/LanguageContext";

const EXPERIENCES = [
  {
    id: "ayam-jaya-ops",
    period_id: "Agu 2026 - Sekarang",
    period_en: "Aug 2026 - Present",
    location: "Semarang, Indonesia",
    tag: "Operations & Inventory",
    metric_id: "50 SKU Logistik · 3 Area Operasional",
    metric_en: "50 Inventory SKUs · 3 Operational Areas",
    company: "Ayam Jaya Indonesia",
    role_id: "Outlet Operations Crew & Logistics Inventory Support",
    role_en: "Outlet Operations Crew & Logistics Inventory Support",
    bullets_id: [
      "Mendukung operasional lintas 3 area (kitchen, logistik, plating) serta mengontrol alur bahan baku dari freezer dan thawing hingga penyajian.",
      "Mengelola pencatatan stok awal shift, barang masuk, dan stok akhir harian untuk sekitar 50 jenis bahan/SKU (ayam, 9 varian saus, bahan minuman, dan perlengkapan outlet).",
      "Menganalisis alur operasional cabang secara langsung untuk merancang inisiatif arsitektur sistem web manajemen inventori otomatis lintas shift guna menekan selisih stok."
    ],
    bullets_en: [
      "Supported daily operations across 3 core areas (kitchen, logistics, plating), monitoring raw inventory movement from freezer and thawing to final serving.",
      "Managed opening shift counts, incoming stock logs, and daily closing audits across ~50 SKUs (poultry, 9 sauce variants, beverages, and outlet supplies).",
      "Analyzed physical branch workflows to design an automated cross-shift web inventory system aimed at reducing logistics discrepancies."
    ],
    tools: ["Inventory Control", "Operational Analytics", "Web System Design", "Data Reconciliation"]
  },
  {
    id: "dbs-coding-camp",
    period_id: "Jan 2026 - Jul 2026",
    period_en: "Jan 2026 - Jul 2026",
    location: "Remote, Indonesia",
    tag: "AI Engineering Lead",
    metric_id: "94.46% & 92.64% Blind Test · 3 Divisi",
    metric_en: "94.46% & 92.64% Blind Test · 3 Divisions",
    company: "Coding Camp powered by DBS Foundation & Dicoding",
    role_id: "AI Engineer & Ketua Tim Operasional Capstone",
    role_en: "AI Engineer & Capstone Operations Team Lead",
    bullets_id: [
      "Menjabat sebagai Ketua Tim operasional proyek capstone SmartInvest: mengelola pembagian tugas, timeline rilis, dan koordinasi 3 divisi teknis (Data Science, AI Engineer, Fullstack).",
      "Mengusulkan dan mengimplementasikan pipeline data real-time Yahoo Finance API (yfinance) untuk 45 saham LQ45 dan 30 saham IDX30.",
      "Merancang model Deep Learning (BiLSTM + Attention) untuk klasifikasi tren pasar IHSG & emiten, membangun microservice FastAPI untuk inferensi real-time, serta mengintegrasikannya ke aplikasi React & Node.js."
    ],
    bullets_en: [
      "Led SmartInvest capstone operations across 3 technical divisions (Data Science, AI Engineering, Fullstack) from task breakdown to production release.",
      "Proposed and implemented the real-time Yahoo Finance API (yfinance) ingestion pipeline covering 45 LQ45 and 30 IDX30 stocks.",
      "Engineered BiLSTM + Attention Deep Learning models for IHSG and equity trend classification, deployed FastAPI microservices, and integrated them into the React & Node.js web platform."
    ],
    tools: ["TensorFlow", "BiLSTM + Attention", "FastAPI", "yfinance", "React", "Docker"]
  },
  {
    id: "diskominfo-semarang",
    period_id: "Mei 2025 - Jul 2025",
    period_en: "May 2025 - Jul 2025",
    location: "Semarang, Indonesia",
    tag: "Government LLM & Fullstack",
    metric_id: "Tim 6 Anggota · Portal Publik + Chatbot",
    metric_en: "6-Member Team · Public Portal + Chatbot",
    company: "Diskominfo Kota Semarang",
    role_id: "LLM Application Developer & Ketua Tim (Magang)",
    role_en: "LLM Application Developer & Team Lead (Internship)",
    bullets_id: [
      "Memimpin tim pengembang beranggotakan 6 orang dalam perancangan, pembagian modul, timeline, dan pengujian sistem pendaftaran magang instansi.",
      "Membangun rule-based chatbot terintegrasi Google Gemini API di atas basis pengetahuan dokumen kebijakan & FAQ internal untuk otomasi informasi pendaftaran.",
      "Mengembangkan platform web pendaftaran magang end-to-end (frontend, REST API, dan basis data MySQL) serta pengujian stabilitas pada akses publik."
    ],
    bullets_en: [
      "Led a 6-member developer team managing module ownership, release timeline, and end-to-end testing for the municipal internship registration system.",
      "Built a rule-based chatbot integrated with Google Gemini API grounded over internal policy documents and FAQs to automate applicant support.",
      "Delivered the full-stack web registration platform (frontend, REST API, and MySQL database) validated for public stability."
    ],
    tools: ["Google Gemini API", "REST API", "MySQL", "JavaScript", "Python", "System Testing"]
  },
  {
    id: "udinus-ta-database",
    period_id: "Sep 2024 - Des 2024",
    period_en: "Sep 2024 - Dec 2024",
    location: "Semarang, Indonesia",
    tag: "Academic Teaching Assistant",
    metric_id: "28 Mahasiswa · Rata-rata Kelas 93 (Nilai A)",
    metric_en: "28 Students · Class Avg 93 (Grade A)",
    company: "Universitas Dian Nuswantoro (UDINUS) · Teknik Informatika",
    role_id: "Asisten Praktikum: Sistem Basis Data",
    role_en: "Teaching Assistant: Database Systems",
    bullets_id: [
      "Membimbing 28 mahasiswa S1 Teknik Informatika pada mata kuliah Sistem Basis Data hingga mencapai rata-rata nilai akhir kelas 93 (memenuhi kriteria nilai akhir A).",
      "Mengajarkan dan mendampingi praktikum inti kurikulum UDINUS: konsep DBMS, pemodelan konseptual Entity-Relationship Diagram (ERD), normalisasi basis data (1NF-3NF), serta SQL DDL (CREATE, ALTER, DROP) dan DML (SELECT, INSERT, UPDATE, DELETE).",
      "Membimbing implementasi query relasional tingkat lanjut (JOIN, fungsi agregasi, subquery, dan view) menggunakan DBMS relasional serta menyusun evaluasi tugas praktikum."
    ],
    bullets_en: [
      "Mentored 28 undergraduate Informatics students in Database Systems, guiding the class to a final average score of 93 (meeting Grade A criteria).",
      "Instructed core UDINUS practicum modules: DBMS architecture, Entity-Relationship Diagram (ERD) modeling, database normalization (1NF-3NF), and SQL DDL/DML.",
      "Guided relational query implementation (JOINs, aggregate functions, subqueries, and views) and authored weekly lab assessments."
    ],
    tools: ["SQL (DDL/DML)", "ERD Modeling", "Normalization", "JOIN & Subquery", "DBMS"]
  },
  {
    id: "udinus-ta-programming",
    period_id: "Feb 2024 - Mei 2024",
    period_en: "Feb 2024 - May 2024",
    location: "Semarang, Indonesia",
    tag: "Academic Teaching Assistant",
    metric_id: "30 Mahasiswa · Rata-rata Kelas 89 (Nilai A)",
    metric_en: "30 Students · Class Avg 89 (Grade A)",
    company: "Universitas Dian Nuswantoro (UDINUS) · Teknik Informatika",
    role_id: "Asisten Praktikum: Dasar Pemrograman",
    role_en: "Teaching Assistant: Programming Fundamentals",
    bullets_id: [
      "Membimbing 30 mahasiswa S1 Teknik Informatika pada praktikum Dasar Pemrograman hingga mencapai rata-rata nilai akhir kelas 89 (memenuhi kriteria nilai akhir A).",
      "Menjelaskan materi inti silabus Teknik Informatika UDINUS: logika algoritma, paradigma pemrograman prosedural, struktur runtunan (sequence), percabangan (branching), dan perulangan (looping).",
      "Melatih analisis kasus penyelesaian masalah komputasi serta implementasi sub-program (fungsi dan prosedur), sekaligus menyusun dan mengoreksi modul latihan mingguan."
    ],
    bullets_en: [
      "Mentored 30 undergraduate Informatics students in Programming Fundamentals, helping the class achieve a final average score of 89 (Grade A).",
      "Delivered core UDINUS syllabus topics: algorithmic logic, procedural programming paradigm, sequence, branching, and looping control structures.",
      "Coached computational problem-solving, modular sub-programs (functions and procedures), and authored/graded weekly lab assignments."
    ],
    tools: ["Algorithmic Logic", "Procedural Programming", "Functions & Loops", "Code Review"]
  }
];

export const Experience = () => {
  const { language } = useLanguage();

  return (
    <section id="experience" className="experience-section container" aria-labelledby="experience-heading">
      <div className="section-header reveal-on-scroll">
        <span className="section-kicker-tag">
          {language === "id"
            ? "REKAM JEJAK OPERASIONAL & KEPEMIMPINAN TEKNIS"
            : "OPERATIONAL TRACK RECORD & TECHNICAL LEADERSHIP"}
        </span>
        <h2 id="experience-heading" className="section-title">
          {language === "id"
            ? "Pengalaman Kerja, Tim & Asisten Praktikum"
            : "Work, Team Leadership & Teaching Experience"}
        </h2>
        <p className="section-subtitle">
          {language === "id"
            ? "Kombinasi kepemimpinan tim AI/Fullstack, kedisiplinan operasional logistik nyata, serta pendampingan praktikum pemrograman dan basis data di Universitas Dian Nuswantoro."
            : "Combining AI/Fullstack team leadership, real-world operational logistics discipline, and undergraduate teaching in Programming and Database Systems at UDINUS."}
        </p>
      </div>

      <div className="exp-dossier-list">
        {EXPERIENCES.map((exp, idx) => (
          <article key={exp.id} className="exp-dossier-row surface-card reveal-on-scroll">
            {/* Left Metadata Rail */}
            <div className="exp-dossier-rail">
              <span className="exp-dossier-index">0{idx + 1}</span>
              <div className="exp-dossier-period">
                {language === "id" ? exp.period_id : exp.period_en}
              </div>
              <div className="exp-dossier-loc">{exp.location}</div>
              <div className="exp-dossier-metric">
                {language === "id" ? exp.metric_id : exp.metric_en}
              </div>
            </div>

            {/* Right Narrative Content */}
            <div className="exp-dossier-content">
              <div className="exp-dossier-head">
                <span className="exp-dossier-tag">{exp.tag}</span>
                <h3 className="exp-dossier-role">
                  {language === "id" ? exp.role_id : exp.role_en}
                </h3>
                <p className="exp-dossier-company">{exp.company}</p>
              </div>

              <ul className="exp-dossier-bullets">
                {(language === "id" ? exp.bullets_id : exp.bullets_en).map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>

              <div className="exp-dossier-tools">
                {exp.tools.map((tool) => (
                  <span key={tool} className="skill-chip">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Experience;
