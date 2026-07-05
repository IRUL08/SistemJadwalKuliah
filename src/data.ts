export const MATA_KULIAH = [
  {
    id: 'MK1',
    nama: 'Pemrograman Mobile',
    kode: 'IF-401',
    sks: 3,
    dosen: 'Dr. Ahmad Fauzi',
  },
  {
    id: 'MK2',
    nama: 'Basis Data Lanjut',
    kode: 'IF-312',
    sks: 3,
    dosen: 'Dr. Sari Dewi',
  },
  {
    id: 'MK3',
    nama: 'Kecerdasan Buatan',
    kode: 'IF-405',
    sks: 3,
    dosen: 'Dr. Rizal Hakim',
  },
  {
    id: 'MK4',
    nama: 'Jaringan Komputer',
    kode: 'IF-308',
    sks: 2,
    dosen: 'Dr. Putri Indah',
  },
  {
    id: 'MK5',
    nama: 'Rekayasa Perangkat Lunak',
    kode: 'IF-402',
    sks: 3,
    dosen: 'Dr. Hendra Putra',
  },
];

export const PERTEMUAN = [
  { id: 'P1', matkul: 'Pemrograman Mobile', pertemuan: 1, topik: 'Pengenalan React Native', tanggal: '4 Sep 2025' },
  { id: 'P2', matkul: 'Basis Data Lanjut', pertemuan: 1, topik: 'Review SQL Dasar', tanggal: '5 Sep 2025' },
  { id: 'P3', matkul: 'Kecerdasan Buatan', pertemuan: 1, topik: 'Intro AI & Machine Learning', tanggal: '6 Sep 2025' },
  { id: 'P4', matkul: 'Pemrograman Mobile', pertemuan: 2, topik: 'Komponen & Props', tanggal: '11 Sep 2025' },
  { id: 'P5', matkul: 'Jaringan Komputer', pertemuan: 1, topik: 'Model OSI & TCP/IP', tanggal: '12 Sep 2025' },
  { id: 'P6', matkul: 'Rekayasa Perangkat Lunak', pertemuan: 1, topik: 'SDLC', tanggal: '13 Sep 2025' },
  { id: 'P7', matkul: 'Basis Data Lanjut', pertemuan: 2, topik: 'Normalisasi Database', tanggal: '19 Sep 2025' },
  { id: 'P8', matkul: 'Kecerdasan Buatan', pertemuan: 2, topik: 'Search Algorithms', tanggal: '20 Sep 2025' },
  { id: 'P9', matkul: 'Pemrograman Mobile', pertemuan: 3, topik: 'State & Lifecycle', tanggal: '25 Sep 2025' },
  { id: 'P10', matkul: 'Jaringan Komputer', pertemuan: 2, topik: 'Routing Protocol', tanggal: '26 Sep 2025' },
];

export const JADWAL_HARIAN = [
  {
    title: 'Senin',
    data: [
      { id: 'J1', matkul: 'Pemrograman Mobile', ruangan: 'Ruang A201', waktu: '08.00 - 10.30' },
      { id: 'J2', matkul: 'Kecerdasan Buatan', ruangan: 'Ruang B102', waktu: '13.00 - 15.30' },
    ],
  },
  {
    title: 'Selasa',
    data: [
      { id: 'J3', matkul: 'Basis Data Lanjut', ruangan: 'Ruang C301', waktu: '09.00 - 11.30' },
      { id: 'J4', matkul: 'Jaringan Komputer', ruangan: 'Lab Jaringan', waktu: '13.00 - 14.40' },
    ],
  },
  {
    title: 'Rabu',
    data: [
      { id: 'J5', matkul: 'Rekayasa Perangkat Lunak', ruangan: 'Ruang A301', waktu: '10.00 - 12.30' },
    ],
  },
];
