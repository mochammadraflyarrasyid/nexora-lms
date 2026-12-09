/* =========================================================
   NEXORA LMS
   CENTRAL APPLICATION / MOCK DATABASE V3
   =========================================================

   Scope:
   - Universitas sebagai konteks administrasi
   - S1 Teknik Informatika sebagai program studi operasional
   - Program studi lain sebagai data referensi
   - LMS aktif difokuskan pada mahasiswa TI

   Fungsi utama:
   - Centralized LocalStorage Database
   - Master Program Studi
   - Master Reguler
   - Master Semester
   - Mahasiswa
   - Dosen
   - Mata Kuliah
   - Kelas Perkuliahan
   - Jadwal
   - Pertemuan
   - Materi
   - Tugas
   - Forum
   - Pretest
   - Posttest
   - Presensi
   - Nilai
   - Authentication

   Front-end prototype:
   HTML + CSS + JavaScript + LocalStorage

   ========================================================= */


/* =========================================================
   NEXORA CORE
   ========================================================= */

   (function () {

    "use strict";
  
  
    /* =======================================================
       CONFIG
       ======================================================= */
  
    const STORAGE_KEY =
      "nexora_lms_database_v3";
  
    const LEGACY_STORAGE_KEYS = [
      "nexora_lms_students_v2",
      "nexora_students_final"
    ];
  
  
    /* =======================================================
       UTILITIES
       ======================================================= */
  
    function clone(data) {
  
      return JSON.parse(
        JSON.stringify(data)
      );
  
    }
  
  
    function generateId(
      prefix = "id"
    ) {
  
      return (
        prefix +
        "_" +
        Date.now().toString(36) +
        "_" +
        Math.random()
          .toString(36)
          .substring(2, 8)
      );
  
    }
  
  
    function nowISO() {
  
      return new Date().toISOString();
  
    }
  
  
    function normalize(value) {
  
      return String(value ?? "")
        .trim()
        .toLowerCase();
  
    }
  
  
    function escapeHTML(value) {
  
      return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
  
    }
  
  
    /* =======================================================
       MASTER PROGRAM STUDI
       
       NEXORA menggunakan beberapa Program Studi sebagai
       konteks universitas.
  
       Fokus operasional:
       S1 Teknik Informatika
  
       Program lain:
       hanya data referensi administrasi.
       ======================================================= */
  
    const defaultPrograms = [
  
      {
        id: "prodi_ti",
        code: "TI",
        name: "Teknik Informatika",
        faculty: "Fakultas Ilmu Komputer",
        level: "S1",
        scope: "operational",
        status: "Aktif"
      },
  
      {
        id: "prodi_si",
        code: "SI",
        name: "Sistem Informasi",
        faculty: "Fakultas Ilmu Komputer",
        level: "S1",
        scope: "reference",
        status: "Aktif"
      },
  
      {
        id: "prodi_siskom",
        code: "SK",
        name: "Sistem Komputer",
        faculty: "Fakultas Ilmu Komputer",
        level: "S1",
        scope: "reference",
        status: "Aktif"
      },
  
      {
        id: "prodi_sd",
        code: "SD",
        name: "Sains Data",
        faculty: "Fakultas MIPA",
        level: "S1",
        scope: "reference",
        status: "Aktif"
      },
  
      {
        id: "prodi_manajemen",
        code: "MNJ",
        name: "Manajemen",
        faculty: "Fakultas Ekonomi dan Bisnis",
        level: "S1",
        scope: "reference",
        status: "Aktif"
      },
  
      {
        id: "prodi_akuntansi",
        code: "AK",
        name: "Akuntansi",
        faculty: "Fakultas Ekonomi dan Bisnis",
        level: "S1",
        scope: "reference",
        status: "Aktif"
      },
  
      {
        id: "prodi_mesin",
        code: "TM",
        name: "Teknik Mesin",
        faculty: "Fakultas Teknik",
        level: "S1",
        scope: "reference",
        status: "Aktif"
      },
  
      {
        id: "prodi_elektro",
        code: "TE",
        name: "Teknik Elektro",
        faculty: "Fakultas Teknik",
        level: "S1",
        scope: "reference",
        status: "Aktif"
      }
  
    ];
  
  
    /* =======================================================
       MASTER REGULER
       ======================================================= */
  
    const defaultRegulars = [
  
      {
        id: "reg_cs",
        code: "CS",
        name: "Reguler CS",
        type: "Reguler",
  
        onlineDays: [
          "Senin",
          "Selasa",
          "Rabu",
          "Kamis",
          "Jumat",
          "Sabtu"
        ],
  
        offlineDays: [
          "Sabtu"
        ],
  
        startTime: "07:40",
        endTime: "15:30",
        nightClass: false,
        status: "Aktif"
      },
  
      {
        id: "reg_ck",
        code: "CK",
        name: "Reguler CK",
        type: "Reguler",
  
        onlineDays: [
          "Senin",
          "Selasa",
          "Rabu",
          "Kamis",
          "Jumat",
          "Sabtu"
        ],
  
        offlineDays: [
          "Kamis"
        ],
  
        startTime: "07:40",
        endTime: "15:30",
        nightClass: false,
        status: "Aktif"
      },
  
      {
        id: "reg_a",
        code: "A",
        name: "Reguler A",
        type: "Reguler",
  
        onlineDays: [
          "Senin",
          "Selasa",
          "Rabu",
          "Kamis",
          "Jumat",
          "Sabtu"
        ],
  
        offlineDays: [
          "Senin",
          "Selasa",
          "Rabu",
          "Kamis",
          "Jumat"
        ],
  
        startTime: "07:40",
        endTime: "15:30",
        nightClass: false,
        status: "Aktif"
      },
  
      {
        id: "reg_b",
        code: "B",
        name: "Reguler B",
        type: "Reguler",
  
        onlineDays: [
          "Senin",
          "Selasa",
          "Rabu",
          "Kamis",
          "Jumat",
          "Sabtu"
        ],
  
        offlineDays: [
          "Senin",
          "Selasa",
          "Rabu",
          "Kamis",
          "Jumat"
        ],
  
        startTime: "18:30",
        endTime: "21:30",
        nightClass: true,
        status: "Aktif"
      }
  
    ];
  
  
    /* =======================================================
       MASTER SEMESTER
       ======================================================= */
  
    const defaultSemesters = [
  
      {
        id: "sem_1",
        semester: 1,
        label: "Semester 1",
        academicYear: "2023/2024",
        period: "Ganjil",
        status: "Selesai"
      },
  
      {
        id: "sem_2",
        semester: 2,
        label: "Semester 2",
        academicYear: "2023/2024",
        period: "Genap",
        status: "Selesai"
      },
  
      {
        id: "sem_3",
        semester: 3,
        label: "Semester 3",
        academicYear: "2024/2025",
        period: "Ganjil",
        status: "Selesai"
      },
  
      {
        id: "sem_4",
        semester: 4,
        label: "Semester 4",
        academicYear: "2024/2025",
        period: "Genap",
        status: "Selesai"
      },
  
      {
        id: "sem_5",
        semester: 5,
        label: "Semester 5",
        academicYear: "2025/2026",
        period: "Ganjil",
        status: "Selesai"
      },
  
      {
        id: "sem_6",
        semester: 6,
        label: "Semester 6",
        academicYear: "2025/2026",
        period: "Genap",
        status: "Selesai"
      },
  
      {
        id: "sem_7",
        semester: 7,
        label: "Semester 7",
        academicYear: "2026/2027",
        period: "Ganjil",
        status: "Aktif"
      },
  
      {
        id: "sem_8",
        semester: 8,
        label: "Semester 8",
        academicYear: "2026/2027",
        period: "Genap",
        status: "Belum Dimulai"
      }
  
    ];
  
  
    /* =======================================================
       DATA DOSEN
       ======================================================= */
  
    const defaultLecturers = [
  
      {
        id: "dsn_sonasa",
        nidn: "0401017801",
        name: "Sonasa Rinusantoro",
        email: "sonasa.rinusantoro@nexora.ac.id",
        programId: "prodi_ti",
        status: "Aktif"
      },
  
      {
        id: "dsn_rajin",
        nidn: "0402017902",
        name: "Rajin Nahampun",
        email: "rajin.nahampun@nexora.ac.id",
        programId: "prodi_ti",
        status: "Aktif"
      },
  
      {
        id: "dsn_fajar",
        nidn: "0403018003",
        name: "Fajar Agung Nugroho",
        email: "fajar.agung@nexora.ac.id",
        programId: "prodi_ti",
        status: "Aktif"
      },
  
      {
        id: "dsn_rinna",
        nidn: "0404018104",
        name: "Rinna Rachmatika",
        email: "rinna.rachmatika@nexora.ac.id",
        programId: "prodi_ti",
        status: "Aktif"
      },
  
      {
        id: "dsn_dede",
        nidn: "0405018205",
        name: "Dede Handayani",
        email: "dede.handayani@nexora.ac.id",
        programId: "prodi_ti",
        status: "Aktif"
      },
  
      {
        id: "dsn_nanang",
        nidn: "0406018306",
        name: "Nanang",
        email: "nanang@nexora.ac.id",
        programId: "prodi_ti",
        status: "Aktif"
      },
  
      {
        id: "dsn_jaka",
        nidn: "0407018407",
        name: "Jaka Sutresna",
        email: "jaka.sutresna@nexora.ac.id",
        programId: "prodi_ti",
        status: "Aktif"
      },
  
      {
        id: "dsn_badriah",
        nidn: "0408018508",
        name: "Badriah Nursakinah",
        email: "badriah.nursakinah@nexora.ac.id",
        programId: "prodi_ti",
        status: "Aktif"
      },

      // Nama tambahan dibaca dari screenshot jadwal akademik UNPAM.
      // NIDN dan email dikosongkan karena belum diverifikasi.
      {
        id: "dsn_tri_hidayati",
        nidn: "",
        name: "Tri Hidayati",
        email: "",
        programId: "prodi_ti",
        status: "Aktif"
      },
      {
        id: "dsn_niki_ratama",
        nidn: "",
        name: "Niki Ratama",
        email: "",
        programId: "prodi_ti",
        status: "Aktif"
      },
      {
        id: "dsn_darmawati",
        nidn: "",
        name: "Darmawati",
        email: "",
        programId: "prodi_ti",
        status: "Aktif"
      },
      {
        id: "dsn_alvino_octaviano",
        nidn: "",
        name: "Alvino Octaviano",
        email: "",
        programId: "prodi_ti",
        status: "Aktif"
      },
      {
        id: "dsn_maulana_ardhian_syah",
        nidn: "",
        name: "Maulana Ardhian Syah",
        email: "",
        programId: "prodi_ti",
        status: "Aktif"
      },
      {
        id: "dsn_ardianto",
        nidn: "",
        name: "Ardianto",
        email: "",
        programId: "prodi_ti",
        status: "Aktif"
      },
      {
        id: "dsn_dede_muhtar_safari",
        nidn: "",
        name: "Dede Muhtar Safari",
        email: "",
        programId: "prodi_ti",
        status: "Aktif"
      },
      {
        id: "dsn_septian_arief_budiman",
        nidn: "",
        name: "Septian Arief Budiman",
        email: "",
        programId: "prodi_ti",
        status: "Aktif"
      },
      {
        id: "dsn_h_subhan_fadli",
        nidn: "",
        name: "H. Subhan Fadli",
        email: "",
        programId: "prodi_ti",
        status: "Aktif"
      },
      {
        id: "dsn_herwis_gultom",
        nidn: "",
        name: "Herwis Gultom",
        email: "",
        programId: "prodi_ti",
        status: "Aktif"
      },
      {
        id: "dsn_dede_supiyan",
        nidn: "",
        name: "Dede Supiyan",
        email: "",
        programId: "prodi_ti",
        status: "Aktif"
      },
      {
        id: "dsn_intan_kumalasari",
        nidn: "",
        name: "Intan Kumalasari",
        email: "",
        programId: "prodi_ti",
        status: "Aktif"
      },
      {
        id: "dsn_fitri_yanti",
        nidn: "",
        name: "Fitri Yanti",
        email: "",
        programId: "prodi_ti",
        status: "Aktif"
      },
      {
        id: "dsn_nurhaimah",
        nidn: "",
        name: "Nurhaimah",
        email: "",
        programId: "prodi_ti",
        status: "Aktif"
      },
      {
        id: "dsn_ines_heidiani_ikasari",
        nidn: "",
        name: "Ines Heidiani Ikasari",
        email: "",
        programId: "prodi_ti",
        status: "Aktif"
      },
      {
        id: "dsn_tri_prasetyo",
        nidn: "",
        name: "Tri Prasetyo",
        email: "",
        programId: "prodi_ti",
        status: "Aktif"
      },
      {
        id: "dsn_deanna_durbin_hutagalung",
        nidn: "",
        name: "Deanna Durbin Hutagalung",
        email: "",
        programId: "prodi_ti",
        status: "Aktif"
      },
      {
        id: "dsn_okta_irawati",
        nidn: "",
        name: "Okta Irawati",
        email: "",
        programId: "prodi_ti",
        status: "Aktif"
      },
      {
        id: "dsn_raditia_vindua",
        nidn: "",
        name: "Raditia Vindua",
        email: "",
        programId: "prodi_ti",
        status: "Aktif"
      },
      {
        id: "dsn_hadi_zakaria",
        nidn: "",
        name: "Hadi Zakaria",
        email: "",
        programId: "prodi_ti",
        status: "Aktif"
      },
      {
        id: "dsn_galuh_saputri",
        nidn: "",
        name: "Galuh Saputri",
        email: "",
        programId: "prodi_ti",
        status: "Aktif"
      },
      {
        id: "dsn_yuliana",
        nidn: "",
        name: "Yuliana",
        email: "",
        programId: "prodi_ti",
        status: "Aktif"
      },
      {
        id: "dsn_indra_cahya_firdaus",
        nidn: "",
        name: "Indra Cahya Firdaus",
        email: "",
        programId: "prodi_ti",
        status: "Aktif"
      },
      {
        id: "dsn_uliyatunisa",
        nidn: "",
        name: "Uliyatunisa",
        email: "",
        programId: "prodi_ti",
        status: "Aktif"
      },
      {
        id: "dsn_zurnan_alfian",
        nidn: "",
        name: "Zurnan Alfian",
        email: "",
        programId: "prodi_ti",
        status: "Aktif"
      },
      {
        id: "dsn_nilovar_asyiah",
        nidn: "",
        name: "Nilovar Asyiah",
        email: "",
        programId: "prodi_ti",
        status: "Aktif"
      },
      {
        id: "dsn_okky_prasetia",
        nidn: "",
        name: "Okky Prasetia",
        email: "",
        programId: "prodi_ti",
        status: "Aktif"
      },
      {
        id: "dsn_aprinia_handayani",
        nidn: "",
        name: "Aprinia Handayani",
        email: "",
        programId: "prodi_ti",
        status: "Aktif"
      },
      {
        id: "dsn_halili_maar",
        nidn: "",
        name: "Halili Maar",
        email: "",
        programId: "prodi_ti",
        status: "Aktif"
      },
      {
        id: "dsn_gigih_amrillah_ibnurhus",
        nidn: "",
        name: "Gigih Amrillah Ibnurhus",
        email: "",
        programId: "prodi_ti",
        status: "Aktif"
      },
      {
        id: "dsn_neneng_misliyah",
        nidn: "",
        name: "Neneng Misliyah",
        email: "",
        programId: "prodi_ti",
        status: "Aktif"
      },
      {
        id: "dsn_roni_rustandi",
        nidn: "",
        name: "Roni Rustandi",
        email: "",
        programId: "prodi_ti",
        status: "Aktif"
      },
      {
        id: "dsn_tita_puspitasari",
        nidn: "",
        name: "Tita Puspitasari",
        email: "",
        programId: "prodi_ti",
        status: "Aktif"
      },
      {
        id: "dsn_iwan_giri_waluyo",
        nidn: "",
        name: "Iwan Giri Waluyo",
        email: "",
        programId: "prodi_ti",
        status: "Aktif"
      },
      {
        id: "dsn_octaviana_anugrah_ade_purnama",
        nidn: "",
        name: "Octaviana Anugrah Ade Purnama",
        email: "",
        programId: "prodi_ti",
        status: "Aktif"
      },
      {
        id: "dsn_nurhasanah",
        nidn: "",
        name: "Nurhasanah",
        email: "",
        programId: "prodi_ti",
        status: "Aktif"
      },
      {
        id: "dsn_sartika_lina_mulani_sitio",
        nidn: "",
        name: "Sartika Lina Mulani Sitio",
        email: "",
        programId: "prodi_ti",
        status: "Aktif"
      },
      {
        id: "dsn_hidayatullah_al_islami",
        nidn: "",
        name: "Hidayatullah Al Islami",
        email: "",
        programId: "prodi_ti",
        status: "Aktif"
      },
      {
        id: "dsn_muhammad_yasser_arafat",
        nidn: "",
        name: "Muhammad Yasser Arafat",
        email: "",
        programId: "prodi_ti",
        status: "Aktif"
      },
      {
        id: "dsn_weni_gurita_aedi",
        nidn: "",
        name: "Weni Gurita Aedi",
        email: "",
        programId: "prodi_ti",
        status: "Aktif"
      },
      {
        id: "dsn_suryaningrat",
        nidn: "",
        name: "Suryaningrat",
        email: "",
        programId: "prodi_ti",
        status: "Aktif"
      }
  
    ];
  
  
    /* =======================================================
       MASTER MATA KULIAH
       ======================================================= */
  
    const defaultCourses = [
  
      {
        id: "mk_jaringan_nirkabel",
        code: "TI701",
        name: "Jaringan Nirkabel",
        semesterId: "sem_7",
        programId: "prodi_ti",
        lecturerId: "dsn_sonasa",
        sks: 3,
        status: "Aktif"
      },
  
      {
        id: "mk_keamanan_komputer",
        code: "TI702",
        name: "Keamanan Komputer",
        semesterId: "sem_7",
        programId: "prodi_ti",
        lecturerId: "dsn_rajin",
        sks: 3,
        status: "Aktif"
      },
  
      {
        id: "mk_pemrograman_web_2",
        code: "TI703",
        name: "Pemrograman Web II",
        semesterId: "sem_7",
        programId: "prodi_ti",
        lecturerId: "dsn_fajar",
        sks: 3,
        status: "Aktif"
      },
  
      {
        id: "mk_kecakapan_antar_personal",
        code: "TI704",
        name: "Kecakapan Antar Personal",
        semesterId: "sem_7",
        programId: "prodi_ti",
        lecturerId: "dsn_rinna",
        sks: 2,
        status: "Aktif"
      },
  
      {
        id: "mk_etika_profesi",
        code: "TI705",
        name: "Etika Profesi",
        semesterId: "sem_7",
        programId: "prodi_ti",
        lecturerId: "dsn_dede",
        sks: 2,
        status: "Aktif"
      },
  
      {
        id: "mk_arsitektur",
        code: "TI706",
        name: "Arsitektur dan Organisasi Komputer",
        semesterId: "sem_7",
        programId: "prodi_ti",
        lecturerId: "dsn_nanang",
        sks: 3,
        status: "Aktif"
      },
  
      {
        id: "mk_testing_qa",
        code: "TI707",
        name: "Testing dan QA Perangkat Lunak",
        semesterId: "sem_7",
        programId: "prodi_ti",
        lecturerId: "dsn_jaka",
        sks: 3,
        status: "Aktif"
      },
  
      {
        id: "mk_manajemen_proyek",
        code: "TI708",
        name: "Manajemen Proyek Informatika",
        semesterId: "sem_7",
        programId: "prodi_ti",
        lecturerId: "dsn_badriah",
        sks: 3,
        status: "Aktif"
      }
  
    ];
  
  
    /* =======================================================
       GENERATE MAHASISWA TI
       ======================================================= */
  
    function createGeneratedStudents() {
  
      const students = [];
  
      const firstNames = [
        "Aditya",
        "Bagas",
        "Cahyo",
        "Dimas",
        "Fauzan",
        "Galih",
        "Hafiz",
        "Ilham",
        "Kevin",
        "Miftah",
        "Naufal",
        "Raka",
        "Rizal",
        "Satria",
        "Yoga",
        "Aldi",
        "Andika",
        "Bima",
        "Daffa",
        "Fikri"
      ];
  
      const lastNames = [
        "Pratama",
        "Saputra",
        "Maulana",
        "Ramadhan",
        "Nugraha",
        "Kurniawan",
        "Permana",
        "Setiawan",
        "Hidayat",
        "Firmansyah",
        "Wijaya",
        "Santoso",
        "Putra",
        "Hakim",
        "Wibowo",
        "Lestari",
        "Anggraini",
        "Sari",
        "Utami",
        "Amalia"
      ];
  
      let counter = 1;
  
      const activeSemesters =
        defaultSemesters.filter(
          semester =>
            semester.semester >= 1 &&
            semester.semester <= 7
        );
  
      activeSemesters.forEach(
        semester => {
  
          const regularCodes = [
            "CS",
            "CK",
            "A",
            "B"
          ];
  
          regularCodes.forEach(
            regularCode => {
  
              const classes = [
                "A",
                "B",
                "C"
              ];
  
              classes.forEach(
                classLetter => {
  
                  for (
                    let i = 0;
                    i < 4;
                    i++
                  ) {
  
                    const first =
                      firstNames[
                        (counter - 1) %
                        firstNames.length
                      ];
  
                    const last =
                      lastNames[
                        (counter - 1) %
                        lastNames.length
                      ];
  
                    const gender =
                      counter % 2 === 0
                        ? "P"
                        : "L";
  
                    const year =
                      semester.semester <= 2
                        ? "2023"
                        : semester.semester <= 4
                          ? "2024"
                          : semester.semester <= 6
                            ? "2025"
                            : "2026";
  
                    const nim =
                      year +
                      "01" +
                      String(
                        1000 + counter
                      );
  
                    students.push({
  
                      id:
                        "mhs_" +
                        String(counter)
                          .padStart(
                            4,
                            "0"
                          ),
  
                      nim,
  
                      name:
                        first +
                        " " +
                        last,
  
                      email:
                        first.toLowerCase() +
                        "." +
                        counter +
                        "@student.nexora.ac.id",
  
                      programId:
                        "prodi_ti",
  
                      year,
  
                      semesterId:
                        semester.id,
  
                      regularId:
                        "reg_" +
                        regularCode.toLowerCase(),
  
                      classCode:
                        "TI" +
                        String(
                          semester.semester
                        ) +
                        regularCode +
                        classLetter,
  
                      gender,
  
                      status:
                        "Aktif",
  
                      phone:
                        "08" +
                        String(
                          1000000000 +
                          counter
                        ).substring(
                          0,
                          10
                        ),
  
                      createdAt:
                        nowISO()
  
                    });
  
                    counter++;
  
                  }
  
                }
              );
  
            }
          );
  
        }
      );
  
      return students;
  
    }
  
  
    /* =======================================================
       DEFAULT DATABASE
       ======================================================= */
  
    function createDefaultDatabase() {
  
      const generatedStudents =
        createGeneratedStudents();
  
  
      const specialStudents = [
  
        {
          id: "mhs_demo_001",
          nim: "2301082001",
          name: "Farhan Maulana",
          email: "farhan@student.nexora.ac.id",
          programId: "prodi_ti",
          year: "2023",
          semesterId: "sem_7",
          regularId: "reg_cs",
          classCode: "07TPLE018",
          gender: "L",
          status: "Aktif",
          phone: "081234567001",
          createdAt: nowISO()
        },
  
        {
          id: "mhs_demo_002",
          nim: "2301082015",
          name: "Annisa Dwi Lestari",
          email: "annisa@student.nexora.ac.id",
          programId: "prodi_si",
          year: "2023",
          semesterId: "sem_7",
          regularId: "reg_cs",
          classCode: "07TPLE019",
          gender: "P",
          status: "Aktif",
          phone: "081234567002",
          createdAt: nowISO()
        },
  
        {
          id: "mhs_demo_003",
          nim: "2401081032",
          name: "Rizky Pratama",
          email: "rizky@student.nexora.ac.id",
          programId: "prodi_sd",
          year: "2024",
          semesterId: "sem_5",
          regularId: "reg_a",
          classCode: "05TPIA001",
          gender: "L",
          status: "Cuti",
          phone: "081234567003",
          createdAt: nowISO()
        }
  
      ];
  
  
      return {
  
        version: 3,
  
        meta: {
  
          appName:
            "NEXORA LMS",
  
          version:
            "3.0.0",
  
          scope:
            "S1 Teknik Informatika",
  
          operationalProgramId:
            "prodi_ti",
  
          createdAt:
            nowISO(),
  
          updatedAt:
            nowISO()
  
        },
  
        programs:
          clone(
            defaultPrograms
          ),
  
        regulars:
          clone(
            defaultRegulars
          ),
  
        semesters:
          clone(
            defaultSemesters
          ),
  
        students:
          [
            ...specialStudents,
            ...generatedStudents
          ],
  
        lecturers:
          clone(
            defaultLecturers
          ),
  
        courses:
          clone(
            defaultCourses
          ),
  
        classes: [],
  
        teachingAssignments: [],
  
        schedules: [],
  
        meetings: [],
  
        materials: [],
  
        assignments: [],
  
        forums: [],
  
        pretests: [],
  
        posttests: [],
  
        attendance: [],
  
        grades: [],
  
        notifications: [],
  
        users: [
  
          {
            id: "usr_admin",
            username: "admin",
            password: "admin123",
            role: "Administrator",
            name: "Administrator NEXORA",
            status: "Aktif"
          },
  
          {
            id: "usr_dosen",
            username: "dosen",
            password: "dosen123",
            role: "Dosen",
            name: "Dosen NEXORA",
            lecturerId: "dsn_fajar",
            status: "Aktif"
          },
  
          {
            id: "usr_mahasiswa",
            username: "mahasiswa",
            password: "mhs123",
            role: "Mahasiswa",
            name: "Mahasiswa NEXORA",
            studentId: "mhs_demo_001",
            status: "Aktif"
          }
  
        ]
  
      };
  
    }
  
  
    /* =======================================================
       LEGACY MIGRATION
       ======================================================= */
  
    function migrateLegacyData(
      database
    ) {
  
      let migrated = false;
  
  
      LEGACY_STORAGE_KEYS.forEach(
        key => {
  
          const raw =
            localStorage.getItem(
              key
            );
  
          if (!raw) {
            return;
          }
  
          try {
  
            const parsed =
              JSON.parse(raw);
  
            if (
              !Array.isArray(
                parsed
              )
            ) {
              return;
            }
  
            parsed.forEach(
              student => {
  
                const exists =
                  database.students.some(
                    item =>
                      String(
                        item.nim
                      ) ===
                      String(
                        student.nim
                      )
                  );
  
                if (exists) {
                  return;
                }
  
  
                let programId =
                  database.programs.find(
                    program =>
                      normalize(
                        program.name
                      ) ===
                      normalize(
                        student.program
                      )
                  )?.id;
  
  
                /*
                 * Jangan membuat Program Studi
                 * CUSTOM lagi.
                 *
                 * Jika data lama tidak memiliki
                 * pasangan Prodi, gunakan TI.
                 */
  
                if (!programId) {
  
                  programId =
                    "prodi_ti";
  
                }
  
  
                let semesterId =
                  student.semester
                    ? "sem_" +
                      String(
                        student.semester
                      )
                    : "sem_1";
  
  
                if (
                  !database.semesters.some(
                    semester =>
                      semester.id ===
                      semesterId
                  )
                ) {
  
                  semesterId =
                    "sem_1";
  
                }
  
  
                const regularId =
                  student.regularId ||
                  "reg_cs";
  
  
                database.students.push({
  
                  id:
                    student.id ||
                    generateId(
                      "mhs"
                    ),
  
                  nim:
                    String(
                      student.nim ||
                      ""
                    ),
  
                  name:
                    student.name ||
                    "Mahasiswa",
  
                  email:
                    student.email ||
                    "",
  
                  programId,
  
                  year:
                    String(
                      student.year ||
                      new Date()
                        .getFullYear()
                    ),
  
                  semesterId,
  
                  regularId,
  
                  classCode:
                    student.classCode ||
                    "",
  
                  gender:
                    student.gender ||
                    "",
  
                  status:
                    student.status ||
                    "Aktif",
  
                  phone:
                    student.phone ||
                    "",
  
                  createdAt:
                    nowISO()
  
                });
  
                migrated = true;
  
              }
            );
  
          } catch (
            error
          ) {
  
            console.warn(
              "NEXORA: legacy migration gagal",
              error
            );
  
          }
  
        }
      );
  
  
      return migrated;
  
    }
  
  
    /* =======================================================
       PROGRAM STUDI SYNCHRONIZATION
       ======================================================= */
  
    function synchronizeProgramCatalog(
      database
    ) {
  
      if (
        !Array.isArray(
          database.programs
        )
      ) {
  
        database.programs = [];
  
      }
  
  
      /*
       * Hapus sisa Program Studi CUSTOM
       * dari prototype lama.
       */
  
      database.programs =
        database.programs.filter(
          program => {
  
            const code =
              normalize(
                program.code
              );
  
            const name =
              normalize(
                program.name
              );
  
            const isCustom =
              code === "custom";
  
            const isOldRPL =
              name.includes(
                "rekayasa perangkat lunak"
              );
  
            return (
              !isCustom &&
              !isOldRPL
            );
  
          }
        );
  
  
      /*
       * Pastikan seluruh Program Studi
       * referensi tersedia.
       */
  
      defaultPrograms.forEach(
        defaultProgram => {
  
          const existing =
            database.programs.find(
              program =>
                String(
                  program.id
                ) ===
                String(
                  defaultProgram.id
                )
            );
  
  
          if (!existing) {
  
            database.programs.push(
              clone(
                defaultProgram
              )
            );
  
            return;
  
          }
  
  
          existing.code =
            defaultProgram.code;
  
          existing.name =
            defaultProgram.name;
  
          existing.faculty =
            defaultProgram.faculty;
  
          existing.level =
            defaultProgram.level;
  
          existing.scope =
            defaultProgram.scope;
  
          if (
            !existing.status
          ) {
  
            existing.status =
              defaultProgram.status;
  
          }
  
        }
      );
  
  
      /*
       * NEXORA hanya menggunakan
       * jenjang S1 untuk scope prototype.
       */
  
      database.programs =
        database.programs.filter(
          program =>
            normalize(
              program.level ||
              "S1"
            ) ===
            "s1"
        );
  
  
      /*
       * Metadata scope.
       */
  
      database.meta =
        database.meta ||
        {};
  
      database.meta.scope =
        "S1 Teknik Informatika";
  
      database.meta.operationalProgramId =
        "prodi_ti";
  
    }
  
  
    /* =======================================================
       DATABASE LOAD
       ======================================================= */
  
    function mergeHistoricalLecturers(database) {
      database.meta = database.meta || {};
      if (database.meta.historicalLecturersImported) return database;
      database.lecturers = Array.isArray(database.lecturers) ? database.lecturers : [];
      const knownNames = new Set(database.lecturers.map(item => normalize(item.name)));
      defaultLecturers.forEach(lecturer => {
        if (!knownNames.has(normalize(lecturer.name))) {
          database.lecturers.push(clone(lecturer));
          knownNames.add(normalize(lecturer.name));
        }
      });
      database.meta.historicalLecturersImported = true;
      return database;
    }

    
    /* SAFE STARTER CLASSES: seed only once if the collection is empty. */
    function ensureStarterClasses(database) {
      database.meta = database.meta || {};
      if (database.meta.starterClassesChecked) return database;
      if (!Array.isArray(database.classes)) database.classes = [];

      if (database.classes.length === 0) {
        const definitions = [
          { id: "kelas_demo_ti701_a", code: "TI701-CS-A", name: "Jaringan Nirkabel - A", courseId: "mk_jaringan_nirkabel", semesterId: "sem_7", lecturerId: "dsn_sonasa", regularId: "reg_cs", capacity: 40, status: "Aktif" },
          { id: "kelas_demo_ti702_a", code: "TI702-CS-A", name: "Keamanan Komputer - A", courseId: "mk_keamanan_komputer", semesterId: "sem_7", lecturerId: "dsn_rajin", regularId: "reg_cs", capacity: 40, status: "Aktif" },
          { id: "kelas_demo_ti703_a", code: "TI703-A", name: "Pemrograman Web II - A", courseId: "mk_pemrograman_web_2", semesterId: "sem_7", lecturerId: "dsn_fajar", regularId: "reg_a", capacity: 35, status: "Aktif" },
          { id: "kelas_demo_ti704_a", code: "TI704-CS-A", name: "Kecakapan Antar Personal - A", courseId: "mk_kecakapan_antar_personal", semesterId: "sem_7", lecturerId: "dsn_rinna", regularId: "reg_cs", capacity: 40, status: "Aktif" },
          { id: "kelas_demo_ti705_a", code: "TI705-A", name: "Etika Profesi - A", courseId: "mk_etika_profesi", semesterId: "sem_7", lecturerId: "dsn_dede", regularId: "reg_a", capacity: 35, status: "Aktif" }
        ];
        const courses = database.courses || [];
        const lecturers = database.lecturers || [];
        const semesters = database.semesters || [];
        const regulars = database.regulars || [];
        database.classes = definitions
          .filter(item => courses.some(x => x.id === item.courseId) &&
                          lecturers.some(x => x.id === item.lecturerId) &&
                          semesters.some(x => x.id === item.semesterId) &&
                          regulars.some(x => x.id === item.regularId))
          .map(item => ({
            ...item,
            courseName: courses.find(x => x.id === item.courseId)?.name || "",
            createdAt: nowISO(),
            updatedAt: nowISO()
          }));
      }
      database.meta.starterClassesChecked = true;
      return database;
    }

    function loadDatabase() {
  
      const raw =
        localStorage.getItem(
          STORAGE_KEY
        );
  
  
      if (!raw) {
  
        const database =
          createDefaultDatabase();
  
        migrateLegacyData(
          database
        );
  
        synchronizeProgramCatalog(
          database
        );
  
        ensureStarterClasses(database);

        saveDatabase(
          database
        );
  
        return database;
  
      }
  
  
      try {
  
        const database =
          JSON.parse(
            raw
          );
  
  
        if (
          !database ||
          typeof database !==
            "object"
        ) {
  
          throw new Error(
            "Invalid database"
          );
  
        }
  
  
        const collections = [
  
          "programs",
          "regulars",
          "semesters",
          "students",
          "lecturers",
          "courses",
          "classes",
          "teachingAssignments",
          "schedules",
          "meetings",
          "materials",
          "assignments",
          "forums",
          "pretests",
          "posttests",
          "attendance",
          "grades",
          "notifications",
          "submissions",
          "exams",
          "users"
  
        ];
  
  
        collections.forEach(
          collection => {
  
            if (
              !Array.isArray(
                database[
                  collection
                ]
              )
            ) {
  
              database[
                collection
              ] = [];
  
            }
  
          }
        );
  
  
        mergeHistoricalLecturers(database);

        synchronizeProgramCatalog(
          database
        );
  
  
        ensureStarterClasses(database);

        database.version =
          3;
  
  
        saveDatabase(
          database
        );
  
  
        return database;
  
      } catch (
        error
      ) {
  
        console.warn(
          "NEXORA: database rusak. Membuat database baru.",
          error
        );
  
  
        const database =
          createDefaultDatabase();
  
  
        saveDatabase(
          database
        );
  
  
        return database;
  
      }
  
    }
  
  
    /* =======================================================
       DATABASE SAVE
       ======================================================= */
  
    function saveDatabase(
      database
    ) {
  
      database.meta =
        database.meta ||
        {};
  
      database.meta.updatedAt =
        nowISO();
  
  
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(
          database
        )
      );
  
  
      return database;
  
    }
  
  
    /* =======================================================
       DATABASE INSTANCE
       ======================================================= */
  
    let database =
      loadDatabase();
  
  
    /* =======================================================
       GENERIC COLLECTION ACCESS
       ======================================================= */
  
    function getCollection(
      collection
    ) {
  
      if (
        !database[
          collection
        ]
      ) {
  
        database[
          collection
        ] = [];
  
      }
  
  
      return clone(
        database[
          collection
        ]
      );
  
    }
  
  
    function setCollection(
      collection,
      data
    ) {
  
      database[
        collection
      ] = clone(
        Array.isArray(data)
          ? data
          : []
      );
  
  
      saveDatabase(
        database
      );
  
  
      return getCollection(
        collection
      );
  
    }
  
  
    function addRecord(
      collection,
      data
    ) {
  
      if (
        !Array.isArray(
          database[
            collection
          ]
        )
      ) {
  
        database[
          collection
        ] = [];
  
      }
  
  
      const record = {
  
        id:
          data.id ||
          generateId(
            collection
          ),
  
        ...clone(
          data
        ),
  
        createdAt:
          data.createdAt ||
          nowISO(),
  
        updatedAt:
          nowISO()
  
      };
  
  
      database[
        collection
      ].push(
        record
      );
  
  
      saveDatabase(
        database
      );
  
  
      return clone(
        record
      );
  
    }
  
  
    function updateRecord(
      collection,
      id,
      data
    ) {
  
      const records =
        database[
          collection
        ];
  
  
      if (
        !Array.isArray(
          records
        )
      ) {
  
        return null;
  
      }
  
  
      const index =
        records.findIndex(
          item =>
            String(
              item.id
            ) ===
            String(
              id
            )
        );
  
  
      if (
        index === -1
      ) {
  
        return null;
  
      }
  
  
      records[
        index
      ] = {
  
        ...records[
          index
        ],
  
        ...clone(
          data
        ),
  
        id:
          records[
            index
          ].id,
  
        updatedAt:
          nowISO()
  
      };
  
  
      saveDatabase(
        database
      );
  
  
      return clone(
        records[
          index
        ]
      );
  
    }
  
  
    function deleteRecord(
      collection,
      id
    ) {
  
      const records =
        database[
          collection
        ];
  
  
      if (
        !Array.isArray(
          records
        )
      ) {
  
        return false;
  
      }
  
  
      const before =
        records.length;
  
  
      database[
        collection
      ] =
        records.filter(
          item =>
            String(
              item.id
            ) !==
            String(
              id
            )
        );
  
  
      const deleted =
        database[
          collection
        ].length <
        before;
  
  
      if (
        deleted
      ) {
  
        saveDatabase(
          database
        );
  
      }
  
  
      return deleted;
  
    }
  
  
    function getById(
      collection,
      id
    ) {
  
      const record =
        database[
          collection
        ]?.find(
          item =>
            String(
              item.id
            ) ===
            String(
              id
            )
        );
  
  
      return record
        ? clone(
            record
          )
        : null;
  
    }
  
  
    /* =======================================================
       STUDENTS
       ======================================================= */
  
    function getStudents() {
  
      return getCollection(
        "students"
      );
  
    }
  
  
    function getStudentById(
      id
    ) {
  
      return getById(
        "students",
        id
      );
  
    }
  
  
    function getStudentByNIM(
      nim
    ) {
  
      const student =
        database.students.find(
          item =>
            String(
              item.nim
            ) ===
            String(
              nim
            )
        );
  
  
      return student
        ? clone(
            student
          )
        : null;
  
    }
  
  
    /* =======================================================
       PROGRAMS
       ======================================================= */
  
    function getPrograms() {
  
      return getCollection(
        "programs"
      );
  
    }
  
  
    function getProgramById(
      id
    ) {
  
      return getById(
        "programs",
        id
      );
  
    }
  
  
    /* =======================================================
       REGULER
       ======================================================= */
  
    function getRegulars() {
  
      return getCollection(
        "regulars"
      );
  
    }
  
  
    function getRegularById(
      id
    ) {
  
      return getById(
        "regulars",
        id
      );
  
    }
  
  
    /* =======================================================
       SEMESTER
       ======================================================= */
  
    function getSemesters() {
  
      return getCollection(
        "semesters"
      );
  
    }
  
  
    function getSemesterById(
      id
    ) {
  
      return getById(
        "semesters",
        id
      );
  
    }
  
  
    /* =======================================================
       LECTURERS
       ======================================================= */
  
    function getLecturers() {
  
      return getCollection(
        "lecturers"
      );
  
    }
  
  
    function getLecturerById(
      id
    ) {
  
      return getById(
        "lecturers",
        id
      );
  
    }
  
  
    /* =======================================================
       COURSES
       ======================================================= */
  
    function getCourses() {
  
      return getCollection(
        "courses"
      );
  
    }
  
  
    function getCourseById(
      id
    ) {
  
      return getById(
        "courses",
        id
      );
  
    }
  
  
    function getCoursesBySemester(
      semesterId
    ) {
  
      return getCourses()
        .filter(
          course =>
            String(
              course.semesterId
            ) ===
            String(
              semesterId
            )
        );
  
    }
  
  
    /* =======================================================
       CLASSES
       ======================================================= */
  
    function getClasses() {
  
      return getCollection(
        "classes"
      );
  
    }
  
  
    function getClassById(
      id
    ) {
  
      return getById(
        "classes",
        id
      );
  
    }
  
  
    /* =======================================================
       TEACHING ASSIGNMENTS
       ======================================================= */
  
    function getTeachingAssignments() {
  
      return getCollection(
        "teachingAssignments"
      );
  
    }
  
  
    /* =======================================================
       SCHEDULES
       ======================================================= */
  
    function getSchedules() {
  
      return getCollection(
        "schedules"
      );
  
    }
  
  
    /* =======================================================
       ATTENDANCE
       ======================================================= */
  
    function getAttendance() {
  
      return getCollection(
        "attendance"
      );
  
    }
  
  
    /* =======================================================
       GRADES
       ======================================================= */
  
    function getGrades() {
  
      return getCollection(
        "grades"
      );
  
    }
  
  
    /* =======================================================
       RESET DATABASE
       ======================================================= */
  
    function resetDatabase() {
  
      const confirmed =
        window.confirm(
          "Reset seluruh database NEXORA LMS ke data awal?"
        );
  
  
      if (
        !confirmed
      ) {
  
        return false;
  
      }
  
  
      const freshDatabase =
        createDefaultDatabase();
  
  
      synchronizeProgramCatalog(
        freshDatabase
      );
  
  
      database =
        freshDatabase;
  
  
      saveDatabase(
        database
      );
  
  
      window.location.reload();
  
  
      return true;
  
    }
  
  
    /* =======================================================
       EXPORT DATABASE
       ======================================================= */
  
    function exportDatabase() {
  
      const blob =
        new Blob(
          [
            JSON.stringify(
              database,
              null,
              2
            )
          ],
          {
            type:
              "application/json"
          }
        );
  
  
      const url =
        URL.createObjectURL(
          blob
        );
  
  
      const link =
        document.createElement(
          "a"
        );
  
  
      link.href =
        url;
  
      link.download =
        "nexora-lms-database.json";
  
  
      document.body.appendChild(
        link
      );
  
      link.click();
  
      link.remove();
  
  
      URL.revokeObjectURL(
        url
      );
  
    }
  
  
    /* =======================================================
       IMPORT DATABASE
       ======================================================= */
  
    function importDatabaseFile(
      file
    ) {
  
      return new Promise(
        (
          resolve,
          reject
        ) => {
  
          const reader =
            new FileReader();
  
  
          reader.onload =
            event => {
  
              try {
  
                const imported =
                  JSON.parse(
                    event.target.result
                  );
  
  
                if (
                  !imported ||
                  typeof imported !==
                    "object"
                ) {
  
                  throw new Error(
                    "Format database tidak valid."
                  );
  
                }
  
  
                database =
                  imported;
  
  
                synchronizeProgramCatalog(
                  database
                );
  
  
                saveDatabase(
                  database
                );
  
  
                resolve(
                  clone(
                    database
                  )
                );
  
              } catch (
                error
              ) {
  
                reject(
                  error
                );
  
              }
  
            };
  
  
          reader.onerror =
            () => {
  
              reject(
                new Error(
                  "File tidak dapat dibaca."
                )
              );
  
            };
  
  
          reader.readAsText(
            file
          );
  
        }
      );
  
    }
  
  
    /* =======================================================
       AUTHENTICATION
       ======================================================= */
  
    function authenticate(
      username,
      password
    ) {
  
      const user =
        database.users.find(
          item =>
            normalize(
              item.username
            ) ===
            normalize(
              username
            ) &&
            String(
              item.password
            ) ===
            String(
              password
            ) &&
            item.status ===
            "Aktif"
        );
  
  
      if (
        !user
      ) {
  
        return null;
  
      }
  
  
      const session = {
  
        userId:
          user.id,
  
        username:
          user.username,
  
        role:
          user.role,
  
        name:
          user.name,
  
        lecturerId:
          user.lecturerId ||
          null,
  
        studentId:
          user.studentId ||
          null,
  
        loginAt:
          nowISO()
  
      };
  
  
      localStorage.setItem(
        "nexora_lms_session",
        JSON.stringify(
          session
        )
      );
  
  
      return clone(
        session
      );
  
    }
  
  
    function getSession() {
  
      const raw =
        localStorage.getItem(
          "nexora_lms_session"
        );
  
  
      if (!raw) {
  
        return null;
  
      }
  
  
      try {
  
        return JSON.parse(
          raw
        );
  
      } catch {
  
        return null;
  
      }
  
    }
  
  
    function logout() {
  
      localStorage.removeItem(
        "nexora_lms_session"
      );
  
    }
  
  
    /* =======================================================
       DASHBOARD STATISTICS
       ======================================================= */
  
    function getDashboardStats() {
  
      const students =
        database.students;
  
      const lecturers =
        database.lecturers;
  
      const courses =
        database.courses;
  
  
      const activeStudents =
        students.filter(
          student =>
            student.status ===
            "Aktif"
        ).length;
  
  
      const activeLecturers =
        lecturers.filter(
          lecturer =>
            lecturer.status ===
            "Aktif"
        ).length;
  
  
      const activeCourses =
        courses.filter(
          course =>
            course.status ===
            "Aktif"
        ).length;
  
  
      return {
  
        students:
          students.length,
  
        activeStudents,
  
        lecturers:
          lecturers.length,
  
        activeLecturers,
  
        courses:
          courses.length,
  
        activeCourses,
  
        programs:
          database.programs.length,
  
        semesters:
          database.semesters.length,
  
        regulars:
          database.regulars.length,
  
        classes:
          database.classes.length
  
      };
  
    }
  
  
    /* =======================================================
       PUBLIC API
       ======================================================= */
  
    window.NEXORA = {
  
      STORAGE_KEY,
  
      getDB:
        () =>
          clone(
            database
          ),
  
      saveDB:
        () =>
          saveDatabase(
            database
          ),
  
      resetDB:
        resetDatabase,
  
      exportDB:
        exportDatabase,
  
      importDB:
        importDatabaseFile,
  
  
      getCollection,

      setCollection,

      // Kompatibilitas untuk halaman Mahasiswa dan Dosen.
      // Keduanya menggunakan replaceRecords untuk menyimpan
      // seluruh koleksi ke database utama NEXORA.
      replaceRecords: setCollection,

      addRecord,
  
      updateRecord,
  
      deleteRecord,
  
      getById,
  
  
      getStudents,
  
      getStudentById,
  
      getStudentByNIM,
  
  
      getPrograms,
  
      getProgramById,
  
  
      getRegulars,
  
      getRegularById,
  
  
      getSemesters,
  
      getSemesterById,
  
  
      getLecturers,
  
      getLecturerById,
  
  
      getCourses,
  
      getCourseById,
  
      getCoursesBySemester,
  
  
      getClasses,
  
      getClassById,
  
  
      getTeachingAssignments,
  
      getSchedules,
  
      getAttendance,
  
      getGrades,
  
  
      authenticate,
  
      getSession,
  
      logout,
  
  
      getDashboardStats,
  
  
      generateId,
  
      escapeHTML
  
    };
  
  
    /* =======================================================
       BACKWARD COMPATIBILITY
       ======================================================= */
  
    window.getStudents =
      getStudents;
  
  
    window.saveStudents =
      function (
        students
      ) {
  
        setCollection(
          "students",
          students
        );
  
      };
  
  
    /* =======================================================
       DASHBOARD CHART
       ======================================================= */
  
    function initDashboardChart() {
  
      const chartCanvas =
        document.getElementById(
          "registrationChart"
        );
  
  
      if (
        !chartCanvas ||
        typeof Chart ===
          "undefined"
      ) {
  
        return;
  
      }
  
  
      if (
        chartCanvas._nexoraChart
      ) {
  
        chartCanvas
          ._nexoraChart
          .destroy();
  
      }
  
  
      const stats =
        getDashboardStats();
  
  
      chartCanvas._nexoraChart =
        new Chart(
          chartCanvas,
          {
  
            type:
              "line",
  
            data: {
  
              labels: [
                "Mar",
                "Apr",
                "Mei",
                "Jun",
                "Jul",
                "Agu",
                "Sep"
              ],
  
              datasets: [
  
                {
  
                  label:
                    "Mahasiswa Aktif",
  
                  data: [
  
                    Math.max(
                      stats.activeStudents -
                      900,
                      0
                    ),
  
                    Math.max(
                      stats.activeStudents -
                      780,
                      0
                    ),
  
                    Math.max(
                      stats.activeStudents -
                      620,
                      0
                    ),
  
                    Math.max(
                      stats.activeStudents -
                      470,
                      0
                    ),
  
                    Math.max(
                      stats.activeStudents -
                      320,
                      0
                    ),
  
                    Math.max(
                      stats.activeStudents -
                      160,
                      0
                    ),
  
                    stats.activeStudents
  
                  ],
  
                  tension:
                    0.35,
  
                  fill:
                    false
  
                }
  
              ]
  
            },
  
            options: {
  
              responsive:
                true,
  
              maintainAspectRatio:
                false,
  
              plugins: {
  
                legend: {
  
                  display:
                    true
  
                }
  
              },
  
              scales: {
  
                y: {
  
                  beginAtZero:
                    true
  
                }
  
              }
  
            }
  
          }
        );
  
    }
  
  
    /* =======================================================
       SIDEBAR
       ======================================================= */
  
    function initSidebar() {
  
      const menuToggle =
        document.getElementById(
          "menuToggle"
        );
  
      const sidebar =
        document.getElementById(
          "sidebar"
        );
  
  
      if (
        menuToggle &&
        sidebar
      ) {
  
        menuToggle.addEventListener(
          "click",
          function () {
  
            sidebar.classList.toggle(
              "open"
            );
  
          }
        );
  
      }
  
    }
  
  
    /* =======================================================
       DATA MAHASISWA
       ======================================================= */
  
    function initLegacyStudentTable() {
  
      const studentTable =
        document.getElementById(
          "studentTable"
        );
  
  
      if (
        !studentTable
      ) {
  
        return;
  
      }
  
  
      const studentSearch =
        document.getElementById(
          "studentSearch"
        );
  
      const statusFilter =
        document.getElementById(
          "statusFilter"
        );
  
  
      function renderStudents() {
  
        let students =
          getStudents();
  
  
        const search =
          normalize(
            studentSearch?.value
          );
  
  
        const status =
          statusFilter?.value ||
          "Semua Status";
  
  
        if (
          search
        ) {
  
          students =
            students.filter(
              student =>
                normalize(
                  student.name
                ).includes(
                  search
                ) ||
                normalize(
                  student.nim
                ).includes(
                  search
                )
            );
  
        }
  
  
        if (
          status !==
          "Semua Status"
        ) {
  
          students =
            students.filter(
              student =>
                student.status ===
                status
            );
  
        }
  
  
        const programs =
          getPrograms();
  
  
        const semesters =
          getSemesters();
  
  
        const regulars =
          getRegulars();
  
  
        studentTable.innerHTML =
          "";
  
  
        if (
          students.length ===
          0
        ) {
  
          studentTable.innerHTML =
            `
  
            <tr>
  
              <td
                colspan="6"
                style="
                  text-align:center;
                  padding:32px;
                  color:#8b95aa;
                "
              >
                Tidak ada data mahasiswa.
              </td>
  
            </tr>
  
          `;
  
          return;
  
        }
  
  
        students.forEach(
          student => {
  
            const program =
              programs.find(
                item =>
                  item.id ===
                  student.programId
              );
  
  
            const semester =
              semesters.find(
                item =>
                  item.id ===
                  student.semesterId
              );
  
  
            const regular =
              regulars.find(
                item =>
                  item.id ===
                  student.regularId
              );
  
  
            const row =
              document.createElement(
                "tr"
              );
  
  
            row.innerHTML =
              `
  
              <td>
                ${escapeHTML(
                  student.nim
                )}
              </td>
  
              <td>
  
                <div
                  style="
                    font-weight:600;
                  "
                >
                  ${escapeHTML(
                    student.name
                  )}
                </div>
  
                <div
                  style="
                    font-size:12px;
                    color:#8b95aa;
                    margin-top:4px;
                  "
                >
                  ${escapeHTML(
                    semester?.label ||
                    "-"
                  )}
                  ·
                  ${escapeHTML(
                    regular?.name ||
                    "-"
                  )}
                </div>
  
              </td>
  
              <td>
  
                <div>
                  ${escapeHTML(
                    program?.name ||
                    "-"
                  )}
                </div>
  
                <div
                  style="
                    font-size:11px;
                    color:#9aa3b5;
                    margin-top:3px;
                  "
                >
                  ${escapeHTML(
                    program?.faculty ||
                    ""
                  )}
                </div>
  
              </td>
  
              <td>
                ${escapeHTML(
                  student.year
                )}
              </td>
  
              <td>
  
                <span
                  class="status-badge"
                >
                  ${escapeHTML(
                    student.status
                  )}
                </span>
  
              </td>
  
              <td>
  
                <button
                  type="button"
                  class="edit-student"
                  data-id="${escapeHTML(
                    student.id
                  )}"
                >
                  Edit
                </button>
  
                <button
                  type="button"
                  class="delete-student"
                  data-id="${escapeHTML(
                    student.id
                  )}"
                  style="
                    margin-left:6px;
                  "
                >
                  Hapus
                </button>
  
              </td>
  
            `;
  
  
            studentTable.appendChild(
              row
            );
  
          }
        );
  
      }
  
  
      renderStudents();
  
  
      if (
        studentSearch
      ) {
  
        studentSearch.addEventListener(
          "input",
          renderStudents
        );
  
      }
  
  
      if (
        statusFilter
      ) {
  
        statusFilter.addEventListener(
          "change",
          renderStudents
        );
  
      }
  
  
      studentTable.addEventListener(
        "click",
        function (
          event
        ) {
  
          const editButton =
            event.target.closest(
              ".edit-student"
            );
  
  
          if (
            editButton
          ) {
  
            const id =
              editButton.dataset.id;
  
  
            const student =
              getStudentById(
                id
              );
  
  
            if (
              !student
            ) {
  
              alert(
                "Data mahasiswa tidak ditemukan."
              );
  
              return;
  
            }
  
  
            const newName =
              window.prompt(
                "Nama mahasiswa:",
                student.name
              );
  
  
            if (
              newName ===
                null ||
              newName.trim() ===
                ""
            ) {
  
              return;
  
            }
  
  
            updateRecord(
              "students",
              id,
              {
                name:
                  newName.trim()
              }
            );
  
  
            renderStudents();
  
  
            alert(
              "Data mahasiswa berhasil diperbarui."
            );
  
          }
  
  
          const deleteButton =
            event.target.closest(
              ".delete-student"
            );
  
  
          if (
            deleteButton
          ) {
  
            const id =
              deleteButton.dataset.id;
  
  
            const student =
              getStudentById(
                id
              );
  
  
            if (
              !student
            ) {
  
              alert(
                "Data mahasiswa tidak ditemukan."
              );
  
              return;
  
            }
  
  
            const confirmed =
              window.confirm(
                "Hapus data mahasiswa " +
                student.name +
                "?\n\nNIM: " +
                student.nim
              );
  
  
            if (
              !confirmed
            ) {
  
              return;
  
            }
  
  
            deleteRecord(
              "students",
              id
            );
  
  
            renderStudents();
  
  
            alert(
              "Data mahasiswa berhasil dihapus."
            );
  
          }
  
        }
      );
  
    }
  
  
    /* =======================================================
       FORM TAMBAH MAHASISWA
       ======================================================= */
  
    function initStudentForm() {
  
      const form =
        document.getElementById(
          "studentForm"
        );
  
  
      if (
        !form
      ) {
  
        return;
  
      }
  
  
      if (
        form.dataset
          .nexoraInitialized ===
        "true"
      ) {
  
        return;
  
      }
  
  
      form.dataset
        .nexoraInitialized =
        "true";
  
  
      const programSelect =
        form.querySelector(
          '[name="program"]'
        );
  
  
      if (
        programSelect
      ) {
  
        const programs =
          getPrograms();
  
  
        programSelect.innerHTML =
          `
  
          <option value="">
            Pilih Program Studi
          </option>
  
        `;
  
  
        /*
         * Kelompokkan Program Studi
         * berdasarkan Fakultas.
         */
  
        const grouped =
          {};
  
  
        programs
          .filter(
            program =>
              program.status ===
              "Aktif"
          )
          .forEach(
            program => {
  
              const faculty =
                program.faculty ||
                "Program Studi";
  
  
              if (
                !grouped[
                  faculty
                ]
              ) {
  
                grouped[
                  faculty
                ] = [];
  
              }
  
  
              grouped[
                faculty
              ].push(
                program
              );
  
            }
          );
  
  
        Object.keys(
          grouped
        ).sort().forEach(
          faculty => {
  
            const group =
              document.createElement(
                "optgroup"
              );
  
  
            group.label =
              faculty;
  
  
            grouped[
              faculty
            ].forEach(
              program => {
  
                const option =
                  document.createElement(
                    "option"
                  );
  
  
                option.value =
                  program.id;
  
  
                option.textContent =
                  program.level +
                  " — " +
                  program.name;
  
  
                group.appendChild(
                  option
                );
  
              }
            );
  
  
            programSelect.appendChild(
              group
            );
  
          }
        );
  
      }
  
  
      const semesterSelect =
        form.querySelector(
          '[name="semester"]'
        );
  
  
      if (
        semesterSelect
      ) {
  
        const semesters =
          getSemesters();
  
  
        semesterSelect.innerHTML =
          `
  
          <option value="">
            Pilih Semester
          </option>
  
        `;
  
  
        semesters.forEach(
          semester => {
  
            const option =
              document.createElement(
                "option"
              );
  
  
            option.value =
              semester.id;
  
  
            option.textContent =
              semester.label +
              " — " +
              semester.academicYear;
  
  
            semesterSelect.appendChild(
              option
            );
  
          }
        );
  
      }
  
  
      const regularSelect =
        form.querySelector(
          '[name="regular"]'
        );
  
  
      if (
        regularSelect
      ) {
  
        const regulars =
          getRegulars();
  
  
        regularSelect.innerHTML =
          `
  
          <option value="">
            Pilih Reguler
          </option>
  
        `;
  
  
        regulars
          .filter(
            regular =>
              regular.status ===
              "Aktif"
          )
          .forEach(
            regular => {
  
              const option =
                document.createElement(
                  "option"
                );
  
  
              option.value =
                regular.id;
  
  
              option.textContent =
                regular.code +
                " — " +
                regular.name;
  
  
              regularSelect.appendChild(
                option
              );
  
            }
          );
  
      }
  
  
      form.addEventListener(
        "submit",
        function (
          event
        ) {
  
          event.preventDefault();
  
  
          if (
            !form.checkValidity()
          ) {
  
            form.reportValidity();
  
            return;
  
          }
  
  
          const formData =
            new FormData(
              form
            );
  
  
          const nim =
            String(
              formData.get(
                "nim"
              ) ||
              ""
            ).trim();
  
  
          const name =
            String(
              formData.get(
                "name"
              ) ||
              ""
            ).trim();
  
  
          const email =
            String(
              formData.get(
                "email"
              ) ||
              ""
            ).trim();
  
  
          const programValue =
            String(
              formData.get(
                "program"
              ) ||
              ""
            ).trim();
  
  
          const year =
            String(
              formData.get(
                "year"
              ) ||
              ""
            ).trim();
  
  
          const semesterValue =
            String(
              formData.get(
                "semester"
              ) ||
              "sem_1"
            ).trim();
  
  
          const status =
            String(
              formData.get(
                "status"
              ) ||
              "Aktif"
            ).trim();
  
  
          const regularValue =
            String(
              formData.get(
                "regular"
              ) ||
              "reg_cs"
            ).trim();
  
  
          const classCode =
            String(
              formData.get(
                "classCode"
              ) ||
              ""
            ).trim();
  
  
          const phone =
            String(
              formData.get(
                "phone"
              ) ||
              ""
            ).trim();
  
  
          const gender =
            String(
              formData.get(
                "gender"
              ) ||
              ""
            ).trim();
  
  
          if (
            !programValue
          ) {
  
            alert(
              "Silakan pilih Program Studi."
            );
  
            return;
  
          }
  
  
          if (
            !semesterValue
          ) {
  
            alert(
              "Silakan pilih Semester."
            );
  
            return;
  
          }
  
  
          if (
            !regularValue
          ) {
  
            alert(
              "Silakan pilih Reguler."
            );
  
            return;
  
          }
  
  
          const duplicateNIM =
            database.students.some(
              student =>
                String(
                  student.nim
                ) ===
                String(
                  nim
                )
            );
  
  
          if (
            duplicateNIM
          ) {
  
            alert(
              "NIM tersebut sudah terdaftar."
            );
  
            return;
  
          }
  
  
          if (
            email
          ) {
  
            const duplicateEmail =
              database.students.some(
                student =>
                  normalize(
                    student.email
                  ) ===
                  normalize(
                    email
                  )
              );
  
  
            if (
              duplicateEmail
            ) {
  
              alert(
                "Email tersebut sudah terdaftar."
              );
  
              return;
  
            }
  
          }
  
  
          let programId =
            programValue;
  
  
          const programById =
            database.programs.find(
              program =>
                String(
                  program.id
                ) ===
                String(
                  programValue
                )
            );
  
  
          if (
            !programById
          ) {
  
            const programByName =
              database.programs.find(
                program =>
                  normalize(
                    program.name
                  ) ===
                  normalize(
                    programValue
                  )
              );
  
  
            if (
              programByName
            ) {
  
              programId =
                programByName.id;
  
            } else {
  
              alert(
                "Program Studi tidak valid."
              );
  
              return;
  
            }
  
          }
  
  
          let semesterId =
            semesterValue;
  
  
          if (
            /^\d+$/.test(
              semesterValue
            )
          ) {
  
            semesterId =
              "sem_" +
              semesterValue;
  
          }
  
  
          if (
            !database.semesters.some(
              semester =>
                semester.id ===
                semesterId
            )
          ) {
  
            alert(
              "Semester tidak valid."
            );
  
            return;
  
          }
  
  
          let regularId =
            regularValue;
  
  
          const regularById =
            database.regulars.find(
              regular =>
                String(
                  regular.id
                ) ===
                String(
                  regularValue
                )
            );
  
  
          if (
            !regularById
          ) {
  
            const regularByCode =
              database.regulars.find(
                regular =>
                  normalize(
                    regular.code
                  ) ===
                  normalize(
                    regularValue
                  )
              );
  
  
            if (
              regularByCode
            ) {
  
              regularId =
                regularByCode.id;
  
            } else {
  
              alert(
                "Reguler tidak valid."
              );
  
              return;
  
            }
  
          }
  
  
          addRecord(
            "students",
            {
  
              nim,
  
              name,
  
              email,
  
              programId,
  
              year,
  
              semesterId,
  
              regularId,
  
              classCode,
  
              phone,
  
              gender,
  
              status
  
            }
          );
  
  
          alert(
            "Data mahasiswa berhasil disimpan."
          );
  
  
          window.location.href =
            "data-master.html";
  
        }
      );
  
    }
  
  
    /* =======================================================
       DASHBOARD CARD DATA
       ======================================================= */
  
    function updateDashboardNumbers() {
  
      const stats =
        getDashboardStats();
  
  
      const mapping = {
  
        totalStudents:
          stats.students,
  
        activeStudents:
          stats.activeStudents,
  
        totalLecturers:
          stats.lecturers,
  
        totalCourses:
          stats.courses,
  
        totalPrograms:
          stats.programs,
  
        totalClasses:
          stats.classes
  
      };
  
  
      Object.keys(
        mapping
      ).forEach(
        key => {
  
          const element =
            document.querySelector(
              `[data-stat="${key}"]`
            );
  
  
          if (
            element
          ) {
  
            element.textContent =
              mapping[
                key
              ].toLocaleString(
                "id-ID"
              );
  
          }
  
        }
      );
  
    }
  
  
    /* =======================================================
       INITIALIZE
       ======================================================= */
  
    document.addEventListener(
      "DOMContentLoaded",
      function () {
  
        initSidebar();
  
        initDashboardChart();
  
        initLegacyStudentTable();
  
        initStudentForm();
  
        updateDashboardNumbers();
  
      }
    );
  
  
  })();