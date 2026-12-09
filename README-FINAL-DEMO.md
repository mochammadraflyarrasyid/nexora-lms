# NEXORA LMS — Paket Final Demo

## Menjalankan
1. Ekstrak folder `NEXORA-LMS`.
2. Buka folder tersebut melalui VS Code.
3. Jalankan `login.html` dengan Live Server.
4. Pilih akun demo di daftar login; password dosen/mahasiswa adalah `demo123`.

## Akun
- Admin: `admin@nexora.ac.id` / `admin123`
- Dosen: pilih nama dosen di panel akun demo / `demo123`
- Mahasiswa: cari nama atau NIM di panel akun demo / `demo123`
- Akun kompatibilitas: `dosen@nexora.ac.id` / `dosen123`, `mahasiswa@nexora.ac.id` / `mahasiswa123`

## Modul demo
- Data mahasiswa dan dosen, mata kuliah, kelas, jadwal, materi, tugas, pengumpulan, ujian, nilai, pengumuman, laporan.
- Dataset dosen/mata kuliah diselaraskan dengan nama dan pasangan pengampu yang tampak pada screenshot Mentari yang diberikan. Beberapa kode dan relasi kelas tetap data simulasi untuk demo.
- Dosen: menu Mata Kuliah Saya menampilkan mata kuliah yang diampu dan daftar peserta; menu Absensi Offline untuk mencatat Hadir, Izin, Sakit, Alpha, atau Terlambat.
- Mahasiswa: mata kuliah sesuai semester, pengumpulan tugas milik sendiri, quiz pilihan ganda 5 soal, forum diskusi, nilai dan pengumuman.
- Admin: seluruh pengelolaan data, termasuk import mahasiswa melalui CSV/Excel pada menu Import Mahasiswa. XLSX memakai pembaca SheetJS CDN; bila jaringan tidak tersedia, simpan file Excel sebagai CSV UTF-8.
- Nilai otomatis: Tugas 20% + Kehadiran 10% + UTS 30% + UAS 40%; konversi A, A-, B+, B, C+, C, D, E.

## Catatan penting
Ini adalah prototipe demo frontend yang menyimpan data pada LocalStorage browser. Akun dan pembatasan peran berguna untuk demonstrasi pada browser yang sama, tetapi belum merupakan keamanan produksi. Untuk pemakaian multi-perangkat/hosting nyata, autentikasi dan otorisasi wajib dipindahkan ke backend/database dengan kebijakan akses server-side. Jangan memasukkan data pribadi mahasiswa yang nyata ke prototipe ini.

Data demo ditambahkan secara idempoten dan tidak sengaja menghapus data lokal yang sudah ada. Untuk demo paling bersih, jalankan di browser/profile baru atau bersihkan LocalStorage situs sebelum membuka aplikasi.


## Pembaruan demo (Forum & Riwayat Absensi)
- Akun demo di halaman login menampilkan semester mahasiswa dan dapat dipilih untuk langsung masuk.
- Menu Forum Diskusi membuka halaman forum dengan daftar topik, detail thread, identitas penulis, tanggal, balasan, dan pengelolaan topik.
- Dosen dapat membuat topik/quiz untuk mata kuliah yang diampu; mahasiswa pada semester/mata kuliah terkait dapat memeriksa topik dan quiz tersebut pada browser yang sama.
- Mahasiswa memiliki menu Riwayat Absensi yang menampilkan status kehadiran per mata kuliah dan tanggal.
- Data tetap disimpan di LocalStorage browser. Ini masih prototipe demo; data tidak sinkron lintas perangkat/browser dan bukan untuk data akademik sungguhan.
