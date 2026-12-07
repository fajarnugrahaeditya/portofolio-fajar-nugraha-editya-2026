# Portofolio Fajar Nugraha Editya (2026)

Vite + Vue 3 + Tailwind CSS 4. Animasi: GSAP (ScrollTrigger), Motion, Lenis.

## Menjalankan
    npm install
    npm run dev       # pengembangan, buka http://localhost:5173
    npm run build     # hasil produksi di folder dist
    npm run preview   # coba hasil build

## Struktur
- `src/data/portfolio.js` : semua isi teks dan daftar nama foto (edit di sini untuk mengubah konten)
- `src/App.vue` : susunan halaman
- `src/components/` : satu file per section, plus NavMenu, SectionDots, QaCard, CertCard, ImageLightbox
- `src/lib/animations.js` : GSAP, Motion, Lenis, observer section, zoom foto
- `src/lib/state.js` : state bersama (section aktif, instance Lenis)
- `src/style.css` : Tailwind, tema warna, glass, pixel, bar indikator
- `public/images/` : semua foto (.webp)

## Deploy ke Vercel
Import repository di vercel.com. Framework terdeteksi Vite otomatis (Build `npm run build`, Output `dist`).

## Sebelum versi final
- Hapus baris `<meta name="robots" content="noindex">` di `index.html`.
- Tambahkan `public/images/og-portofolio.webp` dan ubah `og:image` di `index.html` jadi URL lengkap.
