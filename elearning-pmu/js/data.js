// ============================================================
// DATA.JS — Data Dummy Realistik PMU 2026/2027
// Jabatan Perdagangan, Politeknik Mukah Sarawak
// ============================================================

const PMU_DATA = {

  // --- MAKLUMAT SISTEM ---
  sistem: {
    sesi: "2026/2027",
    semester: "Semester 1",
    jabatan: "Jabatan Perdagangan",
    institusi: "Politeknik Mukah Sarawak (PMU)",
    penyelaras: "Pn. Siti Norzaharah Binti Zulkifli",
    emailPenyelaras: "penyelaras.elearning@pmu.edu.my",
    mingguSemasa: 10,
    jumlahMinggu: 16
  },

  // --- KELAYAKAN LOG MASUK ---
  auth: {
    penyelaras: { username: "penyelaras", password: "pmu2027", nama: "Pn. Siti Norzaharah Binti Zulkifli", peranan: "penyelaras" }
  },

  // --- SENARAI PENSYARAH (20 orang) ---
  pensyarah: [
    { id: "P001", nama: "Awang Annuar Bin Awang Mansor", kod: "AA001", kursus: ["BBM2013","BBM2023","DPA3013"], jabatan: "Perakaunan", status: "patuh", skorKPI: 92, aktivitiMingguIni: 3, totalAktiviti: 28 },
    { id: "P002", nama: "Ida Ruzana Binti Che Man", kod: "IR002", kursus: ["BBM3013","BBM3023","DKA2013"], jabatan: "Perakaunan", status: "patuh", skorKPI: 88, aktivitiMingguIni: 2, totalAktiviti: 25 },
    { id: "P003", nama: "Masraya Binti Sait", kod: "MS003", kursus: ["DBM2013","DBM2023","DBM3013"], jabatan: "Pemasaran", status: "dalam_proses", skorKPI: 71, aktivitiMingguIni: 1, totalAktiviti: 18 },
    { id: "P004", nama: "Nurul Fatihah Binti Ahmad", kod: "NF004", kursus: ["DPA2013","DPA2023","DKA3013"], jabatan: "Perakaunan", status: "patuh", skorKPI: 95, aktivitiMingguIni: 4, totalAktiviti: 32 },
    { id: "P005", nama: "Shatila Binti Shani", kod: "SS005", kursus: ["DBM3023","DBM3033","DBP2013"], jabatan: "Pengurusan Perniagaan", status: "tidak_patuh", skorKPI: 45, aktivitiMingguIni: 0, totalAktiviti: 9 },
    { id: "P006", nama: "Siti Khadijah Binti Sebli Joney", kod: "SK006", kursus: ["DBP2023","DBP3013","DKA2023"], jabatan: "Pengurusan Perniagaan", status: "patuh", skorKPI: 89, aktivitiMingguIni: 3, totalAktiviti: 27 },
    { id: "P007", nama: "Nur Riana Binti Abdul Rahim", kod: "NR007", kursus: ["BBM2013","DPA3023","DBM2033"], jabatan: "Pemasaran", status: "dalam_proses", skorKPI: 67, aktivitiMingguIni: 1, totalAktiviti: 15 },
    { id: "P008", nama: "Aiesah Binti Karim", kod: "AK008", kursus: ["DKA3023","DKA3033","DBP3023"], jabatan: "Perakaunan", status: "patuh", skorKPI: 91, aktivitiMingguIni: 3, totalAktiviti: 30 },
    { id: "P009", nama: "Mohd Rodzi Bin Abdul Hamid", kod: "MR009", kursus: ["DBM3043","DBP3033","BBM3033"], jabatan: "Pengurusan Perniagaan", status: "tidak_patuh", skorKPI: 38, aktivitiMingguIni: 0, totalAktiviti: 7 },
    { id: "P010", nama: "Sadiah Anak Gon", kod: "SG010", kursus: ["BBM2023","DPA2033","DBM2043"], jabatan: "Perakaunan", status: "patuh", skorKPI: 86, aktivitiMingguIni: 2, totalAktiviti: 24 },
    { id: "P011", nama: "Tayie Anak Ankus", kod: "TA011", kursus: ["DBP2033","DBP2043","DKA2033"], jabatan: "Pengurusan Perniagaan", status: "patuh", skorKPI: 93, aktivitiMingguIni: 4, totalAktiviti: 31 },
    { id: "P012", nama: "Suhaimi Bin Sibir", kod: "SB012", kursus: ["DBM2053","DPA3033","BBM3043"], jabatan: "Pemasaran", status: "dalam_proses", skorKPI: 74, aktivitiMingguIni: 1, totalAktiviti: 20 },
    { id: "P013", nama: "Hasnah Binti Ngah", kod: "HN013", kursus: ["DKA3043","DBP3043","DBM3053"], jabatan: "Perakaunan", status: "patuh", skorKPI: 87, aktivitiMingguIni: 2, totalAktiviti: 26 },
    { id: "P014", nama: "Darlia Binti Saini", kod: "DS014", kursus: ["DBM2063","DPA2043","DKA2043"], jabatan: "Pemasaran", status: "patuh", skorKPI: 90, aktivitiMingguIni: 3, totalAktiviti: 29 },
    { id: "P015", nama: "Annatasia Anak Ambang", kod: "AA015", kursus: ["BBM2033","DBP2053","DBM3063"], jabatan: "Pengurusan Perniagaan", status: "tidak_patuh", skorKPI: 52, aktivitiMingguIni: 0, totalAktiviti: 11 },
    { id: "P016", nama: "Joanna Phua Ley Ching", kod: "JP016", kursus: ["DPA3043","DKA3053","DBP3053"], jabatan: "Perakaunan", status: "patuh", skorKPI: 94, aktivitiMingguIni: 4, totalAktiviti: 33 },
    { id: "P017", nama: "Ahmad Fadzillah Bin Mohd Noor", kod: "AF017", kursus: ["DBM2073","BBM3053","DKA2053"], jabatan: "Pemasaran", status: "dalam_proses", skorKPI: 69, aktivitiMingguIni: 1, totalAktiviti: 17 },
    { id: "P018", nama: "Nurul Hidayah Binti Hassan", kod: "NH018", kursus: ["DBP2063","DPA2053","DBM3073"], jabatan: "Pengurusan Perniagaan", status: "patuh", skorKPI: 85, aktivitiMingguIni: 2, totalAktiviti: 23 },
    { id: "P019", nama: "Mohd Faizal Bin Sulaiman", kod: "MF019", kursus: ["DKA3063","DBP3063","BBM2043"], jabatan: "Perakaunan", status: "patuh", skorKPI: 88, aktivitiMingguIni: 3, totalAktiviti: 27 },
    { id: "P020", nama: "Rozita Binti Mohd Daud", kod: "RM020", kursus: ["DBM2083","DPA3053","DKA2063"], jabatan: "Pemasaran", status: "dalam_proses", skorKPI: 63, aktivitiMingguIni: 1, totalAktiviti: 16 }
  ],

  // --- SENARAI KURSUS (27 kursus) ---
  kursus: [
    { id: "BBM2013", nama: "Prinsip Perakaunan", program: "Diploma Perakaunan", kredit: 3, pensyarahId: "P001", pelajar: 32, statusCIDOS: "aktif", bahanDimuat: 18, aktivitiMinggu: [1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0], forum: 5, kuiz: 3, tugasan: 2 },
    { id: "BBM2023", nama: "Matematik Perniagaan", program: "Diploma Perakaunan", kredit: 3, pensyarahId: "P001", pelajar: 28, statusCIDOS: "aktif", bahanDimuat: 15, aktivitiMinggu: [1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0], forum: 4, kuiz: 2, tugasan: 2 },
    { id: "BBM3013", nama: "Perakaunan Kewangan", program: "Diploma Perakaunan", kredit: 3, pensyarahId: "P002", pelajar: 30, statusCIDOS: "aktif", bahanDimuat: 16, aktivitiMinggu: [1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0], forum: 3, kuiz: 4, tugasan: 2 },
    { id: "BBM3023", nama: "Perakaunan Kos", program: "Diploma Perakaunan", kredit: 3, pensyarahId: "P002", pelajar: 25, statusCIDOS: "aktif", bahanDimuat: 14, aktivitiMinggu: [1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0], forum: 2, kuiz: 3, tugasan: 1 },
    { id: "DBM2013", nama: "Pengenalan Perniagaan", program: "Diploma Pengurusan Perniagaan", kredit: 3, pensyarahId: "P003", pelajar: 35, statusCIDOS: "aktif", bahanDimuat: 10, aktivitiMinggu: [1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0], forum: 2, kuiz: 1, tugasan: 1 },
    { id: "DBM2023", nama: "Pengurusan Am", program: "Diploma Pengurusan Perniagaan", kredit: 3, pensyarahId: "P003", pelajar: 33, statusCIDOS: "aktif", bahanDimuat: 9, aktivitiMinggu: [1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0], forum: 1, kuiz: 2, tugasan: 1 },
    { id: "DPA2013", nama: "Undang-undang Perniagaan", program: "Diploma Perakaunan", kredit: 3, pensyarahId: "P004", pelajar: 29, statusCIDOS: "aktif", bahanDimuat: 20, aktivitiMinggu: [1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0], forum: 6, kuiz: 4, tugasan: 3 },
    { id: "DPA2023", nama: "Pengurusan Kewangan", program: "Diploma Perakaunan", kredit: 3, pensyarahId: "P004", pelajar: 27, statusCIDOS: "aktif", bahanDimuat: 19, aktivitiMinggu: [1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0], forum: 5, kuiz: 3, tugasan: 3 },
    { id: "DBM3013", nama: "Pengurusan Pemasaran", program: "Diploma Pengurusan Perniagaan", kredit: 3, pensyarahId: "P003", pelajar: 31, statusCIDOS: "aktif", bahanDimuat: 11, aktivitiMinggu: [1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0], forum: 2, kuiz: 2, tugasan: 1 },
    { id: "DBM3023", nama: "Pengurusan Sumber Manusia", program: "Diploma Pengurusan Perniagaan", kredit: 3, pensyarahId: "P005", pelajar: 28, statusCIDOS: "tidak_aktif", bahanDimuat: 4, aktivitiMinggu: [1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0], forum: 0, kuiz: 1, tugasan: 0 },
    { id: "DBM3033", nama: "Pengurusan Operasi", program: "Diploma Pengurusan Perniagaan", kredit: 3, pensyarahId: "P005", pelajar: 26, statusCIDOS: "tidak_aktif", bahanDimuat: 3, aktivitiMinggu: [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0], forum: 0, kuiz: 0, tugasan: 0 },
    { id: "DBP2013", nama: "Pengenalan Perbankan", program: "Diploma Perbankan", kredit: 3, pensyarahId: "P005", pelajar: 30, statusCIDOS: "tidak_aktif", bahanDimuat: 5, aktivitiMinggu: [1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0], forum: 0, kuiz: 1, tugasan: 0 },
    { id: "DBP2023", nama: "Produk dan Perkhidmatan Kewangan", program: "Diploma Perbankan", kredit: 3, pensyarahId: "P006", pelajar: 32, statusCIDOS: "aktif", bahanDimuat: 17, aktivitiMinggu: [1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0], forum: 4, kuiz: 3, tugasan: 2 },
    { id: "DKA2013", nama: "Komputer dalam Perakaunan", program: "Diploma Perakaunan", kredit: 3, pensyarahId: "P002", pelajar: 29, statusCIDOS: "aktif", bahanDimuat: 13, aktivitiMinggu: [1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0], forum: 3, kuiz: 2, tugasan: 2 },
    { id: "DKA2023", nama: "Sistem Maklumat Pengurusan", program: "Diploma Perakaunan", kredit: 3, pensyarahId: "P006", pelajar: 27, statusCIDOS: "aktif", bahanDimuat: 16, aktivitiMinggu: [1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0], forum: 3, kuiz: 3, tugasan: 2 },
    { id: "DPA3013", nama: "Perakaunan Percukaian", program: "Diploma Perakaunan", kredit: 3, pensyarahId: "P001", pelajar: 24, statusCIDOS: "aktif", bahanDimuat: 15, aktivitiMinggu: [1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0], forum: 4, kuiz: 3, tugasan: 2 },
    { id: "DPA3023", nama: "Audit dan Kawalan Dalaman", program: "Diploma Perakaunan", kredit: 3, pensyarahId: "P007", pelajar: 26, statusCIDOS: "aktif", bahanDimuat: 9, aktivitiMinggu: [1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0], forum: 2, kuiz: 2, tugasan: 1 },
    { id: "DKA3023", nama: "E-Commerce", program: "Diploma Perakaunan", kredit: 3, pensyarahId: "P008", pelajar: 31, statusCIDOS: "aktif", bahanDimuat: 18, aktivitiMinggu: [1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0], forum: 5, kuiz: 3, tugasan: 3 },
    { id: "DBM3043", nama: "Keusahawanan", program: "Diploma Pengurusan Perniagaan", kredit: 3, pensyarahId: "P009", pelajar: 34, statusCIDOS: "tidak_aktif", bahanDimuat: 3, aktivitiMinggu: [1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0], forum: 0, kuiz: 0, tugasan: 0 },
    { id: "BBM2033", nama: "Statistik Perniagaan", program: "Diploma Perakaunan", kredit: 3, pensyarahId: "P015", pelajar: 30, statusCIDOS: "tidak_aktif", bahanDimuat: 6, aktivitiMinggu: [1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0], forum: 1, kuiz: 1, tugasan: 0 },
    { id: "DBM2033", nama: "Komunikasi Perniagaan", program: "Diploma Pengurusan Perniagaan", kredit: 3, pensyarahId: "P007", pelajar: 28, statusCIDOS: "aktif", bahanDimuat: 8, aktivitiMinggu: [1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0], forum: 2, kuiz: 1, tugasan: 1 },
    { id: "DBP3013", nama: "Undang-undang Perbankan", program: "Diploma Perbankan", kredit: 3, pensyarahId: "P008", pelajar: 25, statusCIDOS: "aktif", bahanDimuat: 17, aktivitiMinggu: [1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0], forum: 4, kuiz: 3, tugasan: 2 },
    { id: "DPA2033", nama: "Perakaunan Pengurusan", program: "Diploma Perakaunan", kredit: 3, pensyarahId: "P010", pelajar: 27, statusCIDOS: "aktif", bahanDimuat: 14, aktivitiMinggu: [1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0], forum: 3, kuiz: 2, tugasan: 2 },
    { id: "DBP2033", nama: "Pasaran Modal", program: "Diploma Perbankan", kredit: 3, pensyarahId: "P011", pelajar: 29, statusCIDOS: "aktif", bahanDimuat: 19, aktivitiMinggu: [1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0], forum: 5, kuiz: 4, tugasan: 3 },
    { id: "DBP2043", nama: "Pengurusan Risiko", program: "Diploma Perbankan", kredit: 3, pensyarahId: "P011", pelajar: 26, statusCIDOS: "aktif", bahanDimuat: 18, aktivitiMinggu: [1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0], forum: 4, kuiz: 3, tugasan: 2 },
    { id: "DKA2033", nama: "Teknologi Maklumat dalam Perniagaan", program: "Diploma Perakaunan", kredit: 3, pensyarahId: "P011", pelajar: 31, statusCIDOS: "aktif", bahanDimuat: 20, aktivitiMinggu: [1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0], forum: 6, kuiz: 4, tugasan: 3 },
    { id: "DBM2053", nama: "Ekonomi Asas", program: "Diploma Pengurusan Perniagaan", kredit: 3, pensyarahId: "P012", pelajar: 33, statusCIDOS: "aktif", bahanDimuat: 11, aktivitiMinggu: [1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0], forum: 2, kuiz: 2, tugasan: 1 }
  ],

  // --- TREND BULANAN (Jan-Jun 2027) ---
  trendBulanan: {
    bulan: ["Jan", "Feb", "Mac", "Apr", "Mei", "Jun"],
    aktivitiDimuat: [45, 78, 92, 115, 134, 156],
    pensyarahPatuh: [10, 12, 13, 15, 16, 14],
    kursusAktif: [18, 20, 22, 24, 23, 22]
  },

  // --- STATISTIK RINGKAS ---
  get statistik() {
    const patuh = this.pensyarah.filter(p => p.status === "patuh").length;
    const tidakPatuh = this.pensyarah.filter(p => p.status === "tidak_patuh").length;
    const dalamProses = this.pensyarah.filter(p => p.status === "dalam_proses").length;
    const kursusAktif = this.kursus.filter(k => k.statusCIDOS === "aktif").length;
    const totalAktiviti = this.pensyarah.reduce((s, p) => s + p.totalAktiviti, 0);
    const avgKPI = Math.round(this.pensyarah.reduce((s, p) => s + p.skorKPI, 0) / this.pensyarah.length);
    return { patuh, tidakPatuh, dalamProses, kursusAktif, totalAktiviti, avgKPI,
      totalPensyarah: this.pensyarah.length, totalKursus: this.kursus.length,
      peratusPatuh: Math.round((patuh / this.pensyarah.length) * 100) };
  },

  // --- NOTIFIKASI ---
  notifikasi: [
    { id: 1, jenis: "amaran", mesej: "Shatila Binti Shani belum memuat naik aktiviti minggu ini", masa: "2 jam lepas", dibaca: false },
    { id: 2, jenis: "amaran", mesej: "Mohd Rodzi Bin Abdul Hamid — tiada aktiviti selama 3 minggu berturut-turut", masa: "5 jam lepas", dibaca: false },
    { id: 3, jenis: "amaran", mesej: "Annatasia Anak Ambang — kadar KPI di bawah 60%", masa: "1 hari lepas", dibaca: false },
    { id: 4, jenis: "info", mesej: "Laporan Pematuhan Minggu 10 berjaya dijana", masa: "2 hari lepas", dibaca: true },
    { id: 5, jenis: "info", mesej: "Nurul Fatihah Binti Ahmad mencapai KPI 95% — cemerlang!", masa: "3 hari lepas", dibaca: true },
    { id: 6, jenis: "amaran", mesej: "3 kursus CIDOS masih belum diaktifkan — DBM3023, DBM3033, DBP2013", masa: "3 hari lepas", dibaca: false },
    { id: 7, jenis: "info", mesej: "Seminar e-Learning PMU dijadualkan pada 15 Disember 2026", masa: "1 minggu lepas", dibaca: true }
  ]
};
