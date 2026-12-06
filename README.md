# Makerindo Website

Website perusahaan Makerindo yang responsif, dibuat dengan React dan Vite.

## Fitur

- Halaman utama dengan bagian profil, proyek, produk, layanan, karier, FAQ, artikel, dan kontak.
- Pilihan bahasa Indonesia dan Inggris yang tersimpan di browser.
- Dark mode yang dapat diaktifkan dari tombol mengambang dan tersimpan setelah halaman dimuat ulang.
- Artikel dengan filter kategori dan tampilan detail.
- Tautan unduhan dokumen perusahaan.
- Tombol kontak melalui WhatsApp dan formulir yang menyiapkan email.

## Teknologi

- React dan JavaScript
- Vite
- Tailwind CSS
- React Router DOM
- i18next dan react-i18next
- Lucide React

## Persiapan

Pastikan Node.js dan npm sudah terpasang, lalu jalankan dari direktori proyek:

```bash
npm install
npm run dev
```

Vite akan menampilkan alamat lokal untuk membuka website di browser.

## Perintah

| Perintah | Kegunaan |
| --- | --- |
| `npm run dev` | Menjalankan server pengembangan |
| `npm run build` | Membuat build produksi di `dist/` |
| `npm run preview` | Meninjau build produksi secara lokal |

## Struktur Proyek

```text
public/
  docs/                 Dokumen yang dapat diunduh
src/
  components/           Bagian halaman dan komponen antarmuka
  data/                 Konten serta terjemahan JSON
  hooks/                Hook React
  pages/                Halaman aplikasi
  utils/                Konfigurasi i18n dan utilitas
```

Konten artikel, produk, proyek, layanan, dan terjemahan disimpan di `src/data/`. Data bahasa Inggris memiliki file terpisah dengan akhiran `.en.json`.

## Status Backend

Website saat ini berjalan sebagai frontend. Konten menggunakan berkas JSON lokal, dan formulir kontak membuka aplikasi email pengguna; layanan API maupun penyimpanan formulir di server belum dikonfigurasi.