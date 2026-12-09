# NEXORA LMS — Final Presentasi

## Menjalankan
1. Ekstrak ZIP.
2. Buka folder `nexora-lms-starter` di VS Code.
3. Jalankan `index.html` dengan Live Server; halaman login ada di `login.html`.
4. Dataset demo ditambahkan otomatis satu kali per ID yang belum ada. Data yang sudah tersimpan tidak dihapus atau di-reset.

## Akun demo
- Admin: `admin@nexora.ac.id` / `admin123`
- Dosen: `dosen@nexora.ac.id` / `dosen123`
- Mahasiswa: `mahasiswa@nexora.ac.id` / `mahasiswa123`

## Data demo yang disediakan
- Mata kuliah semester 1–7, termasuk mata kuliah semester 7 yang sudah ada; semester 8 ditambah E-Commerce.
- Kelas dibuat berdasarkan mata kuliah dan semester terkait.
- Jadwal memakai mata kuliah, kelas, dan nama dosen dari master NEXORA.
- Materi, tugas, pengumpulan, ujian, nilai, dan pengumuman memiliki contoh data.
- Modul memakai tambah/edit/hapus sesuai izin role pada antarmuka.

## Hak akses prototipe
- Admin: kelola seluruh master dan modul.
- Dosen: melihat data akademik serta mengelola materi, jadwal, tugas, pengumpulan, ujian, nilai, dan pengumuman.
- Mahasiswa: melihat materi, jadwal, tugas, ujian, nilai, pengumuman, serta menambah pengumpulan tugas.

**Penting:** Login dan role di paket ini adalah simulasi sisi front-end. Penyimpanan masih `localStorage` browser, bukan database server bersama; data tidak otomatis tersinkron antarperangkat. Untuk demo kelas boleh di-host sebagai situs statis, tetapi jangan gunakan data pribadi nyata. Pembatasan role di front-end bukan keamanan server produksi.
