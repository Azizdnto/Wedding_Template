# Undangan Pernikahan (Next.js)

Website undangan pernikahan berbentuk landing page, dengan halaman lokasi terpisah di `/lokasi`.

## Menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:3000

## Yang perlu kamu ubah

Semua isi diatur di **satu file**: `data/wedding.js`
- Nama mempelai (pria & wanita), nama orang tua, Instagram
- Tanggal acara (untuk hitung mundur) + teks tanggal
- Daftar acara (Akad & Resepsi): waktu & tempat
- Lokasi: nama gedung, alamat, peta Google Maps (`mapsEmbed`) & tombol arah (`mapsLink`)

### Ganti peta Google Maps
1. Buka Google Maps, cari lokasimu.
2. Klik **Share** -> tab **Embed a map** -> **Copy HTML**.
3. Ambil URL di dalam `src="..."`, tempel ke `venue.mapsEmbed`.

### Ganti foto
Taruh di folder `public/photos/`:
- `couple.jpg` (foto besar di hero)
- `groom.jpg`, `bride.jpg` (foto mempelai)
- `g1.jpg` .. `g4.jpg` (galeri)

### Ganti lagu
Taruh file `song.mp3` di folder `public/music/` (timpa file placeholder).

## Struktur halaman
- `/`         -> landing page (cover -> ucapan -> mempelai -> hitung mundur -> acara -> galeri -> tombol lokasi)
- `/lokasi`   -> halaman lokasi (peta + petunjuk arah + jadwal)
