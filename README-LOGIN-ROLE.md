# NEXORA LMS — Akun Demo dan Pengujian

## Cara menjalankan
1. Ekstrak ZIP.
2. Buka folder `NEXORA-LMS` melalui VS Code.
3. Jalankan `login.html` menggunakan Live Server.
4. Pilih akun dari daftar. Gunakan kolom pencarian untuk mencari nama, NIM, atau email.

## Akun demo
- Admin: `admin@nexora.ac.id` / `admin123`
- Akun dosen personal: pilih nama dosen pada halaman login, password `demo123`.
- Akun mahasiswa personal: cari nama/NIM mahasiswa pada halaman login, password `demo123`.
- Akun generik lama tetap tersedia: `dosen@nexora.ac.id` / `dosen123` dan `mahasiswa@nexora.ac.id` / `mahasiswa123`.

## Perilaku akses pada prototipe
- Admin dapat mengelola seluruh data master dan modul.
- Dosen memiliki tampilan data pembelajaran yang dikaitkan ke dosen/mata kuliah yang diampu; dapat mengelola materi, jadwal, tugas, ujian, pengumpulan, nilai, dan pengumuman sesuai modul yang tersedia.
- Mahasiswa melihat nilai dan pengumpulan miliknya sendiri; dapat membuat, mengedit, atau menghapus pengumpulan tugas miliknya sendiri.
- Form nama/NIM mendukung input manual dan saran pencarian dari data mahasiswa.
- Nilai akhir otomatis: Tugas 20% + Kehadiran 10% + UTS 30% + UAS 40%.

## Batasan penting
Ini adalah prototipe frontend untuk demo/presentasi. Data disimpan di LocalStorage browser, sehingga tidak otomatis tersinkron antara perangkat/browser. Login dan pembatasan peran berbasis JavaScript bukan keamanan server. Untuk hosting produksi dan akun yang benar-benar aman serta sinkron antar pengguna, sambungkan ke backend/database dan autentikasi server (misalnya Supabase/Firebase).
