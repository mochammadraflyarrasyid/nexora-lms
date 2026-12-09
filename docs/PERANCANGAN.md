# NEXORA LMS

## Learning Management & Academic Platform

> **Project-Based Learning --- Pemrograman Web 2 (Client-Side
> Programming)**

------------------------------------------------------------------------

## 1. Project Overview

**NEXORA LMS (Learning Management & Academic Platform)** adalah
rancangan platform pembelajaran digital untuk lingkungan perguruan
tinggi. Sistem dirancang untuk mengintegrasikan aktivitas akademik
antara administrator, dosen, dan mahasiswa dalam satu ekosistem
pembelajaran.

Pada proyek Pemrograman Web 2 ini, implementasi difokuskan pada **Admin
Back-Office** sebagai pusat pengelolaan data dan aktivitas akademik.
Data yang digunakan pada tahap client-side bersifat **mock data**,
sehingga sistem tidak membutuhkan server database.

### Konsep Visual

NEXORA LMS menggunakan pendekatan:

**Neo-Soft Academic --- Modern Neumorphism**

Konsep ini mempertahankan karakteristik Neumorphism berupa surface
lembut, elevated card, inset input, dan depth yang halus, tetapi
dikembangkan dengan visual modern agar sesuai dengan aplikasi SaaS
akademik.

------------------------------------------------------------------------

## 2. Problem Statement

Aktivitas akademik perguruan tinggi melibatkan banyak data dan proses,
seperti data mahasiswa, dosen, mata kuliah, kelas, tugas, ujian, nilai,
jadwal, dan laporan akademik.

Jika informasi tersebut tersebar pada berbagai sistem atau tidak
memiliki antarmuka yang konsisten, administrator dapat mengalami
kesulitan dalam:

-   memantau kondisi akademik secara cepat;
-   mengelola data mahasiswa;
-   mengakses informasi perkuliahan;
-   memantau tugas dan evaluasi;
-   melihat ringkasan performa akademik;
-   menghasilkan informasi yang mudah dipahami.

NEXORA LMS dirancang sebagai konsep antarmuka terpadu untuk membantu
proses tersebut melalui struktur navigasi yang jelas dan dashboard
informatif.

------------------------------------------------------------------------

## 3. Project Objectives

Tujuan perancangan NEXORA LMS adalah:

1.  Membuat antarmuka Admin Back-Office yang modern dan mudah digunakan.
2.  Menyediakan navigasi akademik yang terstruktur.
3.  Menyediakan dashboard dengan ringkasan informasi akademik.
4.  Menyediakan pengelolaan data mahasiswa.
5.  Menyediakan form registrasi mahasiswa dengan validasi pada tahap
    implementasi JavaScript.
6.  Menyediakan laporan akademik sebagai ringkasan informasi.
7.  Menerapkan HTML5, CSS3, JavaScript, dan library client-side yang
    sesuai.
8.  Menghasilkan prototype interaktif sebagai dasar implementasi
    website.

------------------------------------------------------------------------

## 4. Target Users

NEXORA LMS memiliki tiga kelompok pengguna utama:

### 4.1 Administrator

Administrator bertanggung jawab terhadap pengelolaan data dan aktivitas
akademik.

Fokus implementasi proyek: - Dashboard - Data Mahasiswa - Registrasi
Mahasiswa - Laporan Akademik

### 4.2 Dosen

Dosen menggunakan platform untuk mengelola aktivitas pembelajaran,
antara lain: - mata kuliah; - materi; - tugas; - pengumpulan; -
penilaian; - forum diskusi.

### 4.3 Mahasiswa

Mahasiswa menggunakan platform untuk: - melihat mata kuliah; - mengakses
materi; - melihat jadwal; - mengerjakan tugas dan ujian; - melihat
nilai; - mengikuti forum diskusi; - melihat pengumuman dan kalender
akademik.

------------------------------------------------------------------------

## 5. Core Features

### Admin Back-Office

-   Dashboard
-   Mata Kuliah
-   Kelas Perkuliahan
-   Materi Pembelajaran
-   Jadwal Kuliah
-   Data Mahasiswa
-   Data Dosen
-   Tugas
-   Pengumpulan
-   Ujian
-   Nilai
-   Laporan Akademik
-   Pengumuman
-   Pengaturan

### Student Portal

-   Dashboard Mahasiswa
-   Mata Kuliah Saya
-   Materi Pembelajaran
-   Jadwal Kuliah
-   Tugas & Evaluasi
-   Ujian
-   Nilai & KHS
-   Pengumuman
-   Forum Diskusi
-   Kalender Akademik
-   Profil Akademik

### Lecturer Portal

-   Dashboard Dosen
-   Mata Kuliah Saya
-   Detail Mata Kuliah
-   Tugas
-   Pengumpulan & Penilaian
-   Forum Diskusi

------------------------------------------------------------------------

## 6. Information Architecture

Struktur navigasi utama Admin Back-Office:

``` text
NEXORA LMS
│
├── OVERVIEW
│   └── Dashboard
│
├── ACADEMIC
│   ├── Mata Kuliah
│   ├── Kelas Perkuliahan
│   ├── Materi Pembelajaran
│   └── Jadwal Kuliah
│
├── PEOPLE
│   ├── Mahasiswa
│   └── Dosen
│
├── ASSESSMENT
│   ├── Tugas
│   ├── Pengumpulan
│   ├── Ujian
│   └── Nilai
│
├── REPORTS
│   └── Laporan Akademik
│
└── SYSTEM
    ├── Pengumuman
    └── Pengaturan
```

### Struktur Prototype Admin

``` text
Portal Login
    │
    ▼
Admin Dashboard
    │
    ▼
Data Mahasiswa
    ├──────────────► Tambah Mahasiswa
    │                     │
    │                     ▼
    │               Simpan Mahasiswa
    │                     │
    │                     ▼
    └──────────────── Data Mahasiswa
    │
    ▼
Laporan Akademik
```

------------------------------------------------------------------------

## 7. User Flow

### 7.1 Admin Login Flow

1.  Administrator membuka Portal Login.
2.  Administrator memilih role **Administrator**.
3.  Administrator memasukkan kredensial.
4.  Administrator menekan **Masuk ke Sistem**.
5.  Sistem menampilkan Admin Dashboard.

### 7.2 Student Management Flow

1.  Administrator berada pada Dashboard.
2.  Administrator memilih menu **Mahasiswa / Data Mahasiswa**.
3.  Sistem menampilkan tabel data mahasiswa.
4.  Administrator memilih **Tambah Mahasiswa**.
5.  Sistem menampilkan form Registrasi Mahasiswa Baru.
6.  Administrator mengisi data.
7.  Administrator memilih **Simpan Mahasiswa**.
8.  Sistem kembali ke Data Mahasiswa.

### 7.3 Academic Report Flow

1.  Administrator berada pada Data Mahasiswa.
2.  Administrator memilih **Laporan Akademik**.
3.  Sistem menampilkan ringkasan dan visualisasi performa akademik.

------------------------------------------------------------------------

## 8. Entity Relationship Diagram (ERD)

ERD berikut menggambarkan hubungan utama antara pengguna, mahasiswa,
dosen, kelas, mata kuliah, materi, tugas, pengumpulan, dan nilai.

``` mermaid
erDiagram
    USER ||--o| STUDENT : has
    USER ||--o| TEACHER : has

    TEACHER ||--o{ CLASS : manages
    SUBJECT ||--o{ CLASS : contains

    CLASS ||--o{ ENROLLMENT : contains
    STUDENT ||--o{ ENROLLMENT : joins

    TEACHER ||--o{ MATERIAL : creates
    SUBJECT ||--o{ MATERIAL : contains

    TEACHER ||--o{ ASSIGNMENT : creates
    CLASS ||--o{ ASSIGNMENT : receives

    STUDENT ||--o{ SUBMISSION : submits
    ASSIGNMENT ||--o{ SUBMISSION : receives

    STUDENT ||--o{ GRADE : receives
    SUBJECT ||--o{ GRADE : has
```

### Entitas Utama

  Entitas      Fungsi
  ------------ -----------------------------------
  USER         Menyimpan identitas akun pengguna
  STUDENT      Data profil akademik mahasiswa
  TEACHER      Data dosen/pengajar
  SUBJECT      Data mata kuliah
  CLASS        Data kelas perkuliahan
  ENROLLMENT   Relasi mahasiswa dengan kelas
  MATERIAL     Materi pembelajaran
  ASSIGNMENT   Tugas yang dibuat dosen
  SUBMISSION   Pengumpulan tugas mahasiswa
  GRADE        Data nilai mahasiswa

------------------------------------------------------------------------

## 9. Technology Stack

Tahap perancangan dan implementasi menggunakan teknologi client-side
berikut:

-   **HTML5** --- struktur halaman.
-   **CSS3** --- styling dan layout.
-   **JavaScript** --- interaksi, validasi form, dan manipulasi mock
    data.
-   **Chart.js** --- visualisasi data pada dashboard/report.
-   **Figma** --- high-fidelity UI/UX design dan prototype.
-   **Google Stitch** --- eksplorasi layout dan pembuatan visual awal.
-   **GitHub** --- version control dan repository.
-   **Vercel** --- deployment website.

> Sistem pada tahap tugas ini tidak menggunakan server database. Data
> dapat direpresentasikan menggunakan JavaScript/mock data atau sumber
> data sederhana seperti Google Spreadsheet.

------------------------------------------------------------------------

## 10. UI/UX Design Direction

### Design Style

**Neo-Soft Academic --- Modern Neumorphism**

Karakter visual:

-   soft off-white / light lavender-gray canvas;
-   deep navy sebagai warna teks utama;
-   indigo dan violet sebagai warna utama;
-   cyan/blue untuk informasi;
-   green untuk status berhasil;
-   orange untuk peringatan;
-   red untuk error;
-   rounded geometry;
-   elevated surfaces;
-   inset form controls;
-   shadow yang halus dan terkontrol;
-   whitespace yang cukup;
-   hierarchy visual yang jelas.

### Prinsip UX

1.  Navigasi harus mudah dipahami.
2.  Informasi penting ditampilkan lebih dahulu.
3.  Status menggunakan warna dan label yang konsisten.
4.  Form menggunakan struktur field yang jelas.
5.  Action utama memiliki visual hierarchy yang kuat.
6.  Dashboard menggunakan card dan chart untuk mempercepat pemahaman
    data.
7.  Tampilan harus tetap nyaman pada desktop dan dapat dikembangkan
    untuk responsive layout.

------------------------------------------------------------------------

## 11. Design System

Design System NEXORA LMS dibuat sebagai satu referensi visual pada
halaman **00 --- Design System** di Figma.

Komponen yang terdokumentasi meliputi:

-   Brand Identity
-   Color Palette
-   Typography
-   Spacing & Border Radius
-   Buttons & Actions
-   Form Components
-   Cards & Metrics
-   Status Badges
-   Academic Data Table
-   Navigation Patterns
-   Feedback & System States
-   Core Component Principles

### Color Palette

  Token            HEX
  ---------------- -----------
  Navy 900         `#172033`
  Indigo 600       `#4F46E5`
  Violet 500       `#7C3AED`
  Canvas           `#F4F5FA`
  Surface          `#FFFFFF`
  Success          `#16A34A`
  Warning          `#F59E0B`
  Danger           `#DC2626`
  Info             `#0EA5E9`
  Text Secondary   `#667085`

### Typography

Font utama:

**Inter**

Hierarchy:

-   Display --- 32px / Bold
-   Heading --- 24px / Bold
-   Section Heading --- 18px / Semibold
-   Body --- 16px / Regular
-   Small --- 14px / Regular
-   Caption --- 12px / Medium

------------------------------------------------------------------------

## 12. Implemented High-Fidelity Screens

### Admin Back-Office

1.  Portal Login
2.  Admin Dashboard
3.  Data Mahasiswa
4.  Tambah Mahasiswa
5.  Laporan Akademik

### Student Portal

1.  Dashboard Mahasiswa
2.  Mata Kuliah Saya
3.  Materi Pembelajaran
4.  Jadwal Kuliah
5.  Tugas & Evaluasi
6.  Ujian
7.  Nilai & KHS
8.  Pengumuman
9.  Forum Diskusi
10. Kalender Akademik
11. Profil Akademik

### Lecturer Portal

1.  Dashboard Dosen
2.  Mata Kuliah Saya
3.  Detail Mata Kuliah Dosen
4.  Tugas Dosen
5.  Pengumpulan & Penilaian Dosen
6.  Forum Diskusi Dosen
7.  Detail Forum Diskusi Dosen

------------------------------------------------------------------------

## 13. Interactive Prototype

Prototype utama Admin Back-Office dibuat pada halaman:

**`04 — Prototype`**

Alur yang dibuat:

``` text
Portal Login
      ↓
Admin Dashboard
      ↓
Data Mahasiswa
      ↓
Tambah Mahasiswa
      ↓
Simpan Mahasiswa
      ↓
Data Mahasiswa
      ↓
Laporan Akademik
```

Interaction utama menggunakan:

-   Trigger: **On click**
-   Action: **Navigate to**
-   Animation: **Smart Animate**
-   Duration: **300ms**

Prototype digunakan untuk memvalidasi struktur navigasi dan user flow
sebelum masuk ke tahap implementasi HTML/CSS/JavaScript.

### Figma Project

**Public Figma Project Link:**

`[MASUKKAN LINK FIGMA DI SINI]`

> Pastikan permission link Figma sudah dapat diakses oleh dosen sebelum
> dokumen dikumpulkan.

------------------------------------------------------------------------

## 14. Project Structure

Struktur project yang direncanakan:

``` text
nexora-lms/
│
├── docs/
│   └── PERANCANGAN.md
│
├── assets/
│   ├── css/
│   │   ├── style.css
│   │   └── components.css
│   │
│   ├── js/
│   │   ├── app.js
│   │   ├── data.js
│   │   └── validation.js
│   │
│   └── img/
│
├── pages/
│   ├── dashboard.html
│   ├── data-master.html
│   ├── form.html
│   └── report.html
│
└── index.html
```

------------------------------------------------------------------------

## 15. Milestone Implementation Plan

### Milestone 1 --- Planning & UI/UX

Status:

-   [x] Project concept
-   [x] Information architecture
-   [x] User flow
-   [x] ERD
-   [x] Design System
-   [x] High-fidelity UI
-   [x] Figma organization
-   [x] Interactive Admin Prototype
-   [ ] Public Figma link dicantumkan pada dokumen

### Milestone 2 --- Base Admin Panel

Rencana implementasi:

-   Sidebar
-   Header
-   Main content
-   Footer
-   Responsive layout
-   HTML5
-   CSS3 / Tailwind CSS

### Milestone 3 --- Functional Client-Side Pages

Minimum halaman:

1.  Dashboard
2.  Data Master Mahasiswa
3.  Form Input/Edit Mahasiswa
4.  Laporan Akademik

Interaksi JavaScript:

-   Sidebar toggle
-   Search
-   Filter
-   Add/Edit/Delete mock data
-   Delete confirmation modal
-   Form validation
-   Chart.js
-   Print/report interaction

------------------------------------------------------------------------

## 16. Conclusion

NEXORA LMS dirancang sebagai platform pembelajaran dan administrasi
akademik dengan pendekatan **Neo-Soft Academic**, yaitu pengembangan
modern dari visual Neumorphism.

Perancangan mengutamakan struktur informasi yang jelas, konsistensi
visual, kemudahan navigasi, dan interaksi yang dapat dipahami pengguna.

Figma digunakan sebagai sumber acuan desain sebelum proses implementasi
client-side menggunakan HTML5, CSS3, dan JavaScript.
