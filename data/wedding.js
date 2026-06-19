// ====== SATU-SATUNYA TEMPAT MENGATUR ISI UNDANGAN ======
// Ubah nama, tanggal, acara, dan lokasi di file ini.

export const wedding = {
  groom: {
    name: "Rangga",
    full: "Rangga Aditya Pratama",
    parents: "Putra dari Bapak Soemarno & Ibu Lestari",
    instagram: "rangga.aditya",
  },
  bride: {
    name: "Cinta",
    full: "Cinta Maharani Putri",
    parents: "Putri dari Bapak Hendra & Ibu Wulandari",
    instagram: "cinta.maharani",
  },

  // Tanggal acara untuk hitung mundur.
  // Format: new Date(tahun, bulan, tanggal, jam, menit, detik) -> bulan 0=Jan, 11=Des
  date: new Date(2026, 11, 12, 8, 0, 0),
  dateText: "Sabtu, 12 Desember 2026",

  quote:
    "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya. (QS. Ar-Rum: 21)",

  events: [
    {
      title: "Akad Nikah",
      time: "08.00 - 10.00 WIB",
      place: "Perum. Wahana Pondok Gede Blok H5 No. 20",
    },
    {
      title: "Resepsi",
      time: "11.00 - 14.00 WIB",
      place: "Perum. Wahana Pondok Gede Blok H5 No. 20",
    },
  ],

  venue: {
    name: "Perum. Wahana Pondok Gede",
    address: "Blok H5 No. 20, Pondok Gede, Bekasi",
    // Ganti dengan lokasimu: di Google Maps -> Share -> Embed a map -> salin URL di src
    mapsEmbed:
      "https://maps.google.com/maps?q=-6.3405086,106.9362627&t=&z=17&ie=UTF8&iwloc=&output=embed",
    // Tombol petunjuk arah (rute ke titik koordinat)
    mapsLink:
      "https://www.google.com/maps/dir/?api=1&destination=-6.3405086,106.9362627",
  },

  // Alur cerita: pacaran sampai menikah (halaman /cerita)
  story: [
    {
      year: "2019",
      title: "Pertama Bertemu",
      text: "Takdir mempertemukan kami di sebuah acara kampus. Obrolan singkat yang ternyata menjadi awal dari segalanya.",
      photo: "/photos/story1.jpg",
    },
    {
      year: "2020",
      title: "Resmi Berpacaran",
      text: "Setelah saling mengenal lebih dekat, kami memberanikan diri untuk berkomitmen menjalani hari-hari bersama.",
      photo: "/photos/story2.jpg",
    },
    {
      year: "2025",
      title: "Lamaran",
      text: "Di hadapan keluarga, sebuah janji diucapkan. Langkah kecil menuju hari yang lebih besar.",
      photo: "/photos/story3.jpg",
    },
    {
      year: "2026",
      title: "Menuju Pernikahan",
      text: "Dengan restu kedua keluarga, kami siap menyatukan dua hati dalam ikatan yang suci.",
      photo: "/photos/story4.jpg",
    },
  ],

  hero: "/photos/couple.jpg",
  gallery: [
    "/photos/g1.jpg",
    "/photos/g2.jpg",
    "/photos/g3.jpg",
    "/photos/g4.jpg",
  ],
  music: "/music/song.mp3",
};
