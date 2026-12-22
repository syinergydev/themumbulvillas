# The Mumbul Villas & Retreat — Website (versi pratinjau)

Website statis (HTML, CSS, JavaScript tanpa framework). Siap dibuka langsung di browser atau di-deploy ke hosting statis.
Belum dipublikasikan. Deploy hanya setelah persetujuan pemilik.

## Cara membuka
- Buka `index.html` langsung di browser, atau
- Jalankan server lokal: `python3 -m http.server 8000` lalu buka http://localhost:8000

## Struktur
- `index.html` — beranda (hero carousel 3 foto, auto-play 5 detik)
- `tentang-kami.html`, `villa-dan-kamar.html`, `fasilitas.html`, `restoran-cafe.html`,
  `gathering-event.html`, `galeri.html`, `reservasi.html`, `kontak.html`
- `family-suite-villa-jagung.html`, `family-suite-villa-talas.html`, `superior-suite-villa-padi.html`,
  `superior-suite-villa-gandum.html`, `gembili.html`
- `assets/css/style.css` — desain (warna, tipografi, responsif, animasi, reduced-motion)
- `assets/js/main.js` — header, menu mobile, carousel, lightbox, filter galeri, tab menu, form reservasi, video
- `assets/img/` — foto WebP responsif (800 px dan 1600 px), logo mark putih transparan
- `assets/MENU-MIEBER-2025.pdf` — menu restoran (harga 2025, perlu konfirmasi)

## Alamat publik
- GitHub Pages: https://syinergydev.github.io/themumbulvillas/ (dipakai untuk canonical, Open Graph, dan sitemap).
- Semua link memakai path relatif (`villa-dan-kamar.html`, bukan `/villa-dan-kamar/`), jadi berjalan di subfolder.

## Perintah deploy (jalankan setelah disetujui)
    cd The-Mumbul-Villas-Website
    git init && git add . && git commit -m "Website The Mumbul Villas v2"
    git branch -M main
    git remote add origin https://github.com/synergydev/themumbulvillas.git
    git push -u origin main
Lalu aktifkan GitHub Pages di Settings > Pages (branch main, folder /root).

## Status fitur
- Tombol WhatsApp: aktif. Nomor utama 0822-9856-6148 (`wa.me/6282298566148`).
- Form reservasi: validasi tanggal (check-out harus setelah check-in, check-in tidak boleh lewat), jumlah tamu 1–50.
  Tombol membuka WhatsApp dengan pesan terisi. Tidak menyimpan data dan tidak menampilkan ketersediaan real-time.
- Ketersediaan dan harga: dikonfirmasi admin. Tidak ada sistem pembayaran.
- Video YouTube: video resmi kanal The Mumbul (HHVShXWo98g), lazy load setelah tombol putar ditekan.
- Peta: Google Maps embed dengan lazy loading (pin -7.6650917, 112.5930455).

## Hal yang masih perlu dikonfirmasi pemilik
1. Nama resmi merek (4 variasi di sumber publik).
2. Izin tertulis penggunaan foto, video, dan logo (semua aset berstatus "belum ada izin tertulis").
3. Domain resmi.
4. Rate card dan kebijakan pembatalan/deposit.
5. Jam check-out: 12.00 (Tiket) atau 11.00 (Google Maps). Website hanya menulis check-in 14.00.
6. Kapasitas Gembili: 8 kamar dan hingga 20 orang (Tiket), poster menulis "20 ROOMS (8 beds/room)".
7. Status UBI VILLA dan Porang Hotel (tidak ditampilkan di website).
8. Gym, karaoke, BBQ, dan api unggun (hanya dari ulasan, tidak ditampilkan).
9. Menu Mieber 2025 (harga perlu dikonfirmasi sebelum dianggap aktif).
10. Promo Holiday Season 2026–2027 (mulai Rp810.000 nett/malam): ketersediaan dan tipe villa.
