# Undangan Pernikahan Online

Website undangan pernikahan satu halaman (React + Vite + Tailwind CSS v4 + Framer Motion).

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # hasil di folder dist/
npm run preview  # cek hasil build
```

## Kustomisasi

Hampir semua konten ada di **`src/data/wedding.ts`**:

- `groom` / `bride` — nama, orang tua, link Instagram, foto
- `mainDate`, `dateLabel` — dipakai untuk countdown dan judul
- `events` — Akad/Resepsi: jam, lokasi, link & embed Google Maps
- `story`, `gallery`, `gift`, `quote`, `hashtag`
- `audio` — path musik latar

### Ganti foto

Semua foto saat ini memakai placeholder dari `picsum.photos`. Untuk foto asli:

1. Taruh file di `public/images/` (mis. `public/images/cover.jpg`).
2. Ubah nilai foto di `wedding.ts` menjadi `'/images/cover.jpg'`.
3. Ideal 1600px sisi terpanjang, format `.webp`/`.jpg` terkompresi agar cepat dibuka di HP.

### Musik latar

Taruh lagu di `public/audio/wedding.mp3`. Selama file belum ada, tombol musik otomatis disembunyikan (tidak error). Musik diputar setelah tamu menekan "Buka Undangan" karena kebijakan autoplay browser.

### Link tamu

Bagikan link dengan parameter nama:

```
https://domain-kamu.com/?to=Nama%20Tamu
```

Nama akan tampil di cover, di sapaan pembuka ("Kepada … kami mengundang …"), dan otomatis terisi di form RSVP. Spasi boleh ditulis `+`. Tanpa parameter, tampil "Tamu Undangan".

Nama diambil dari query string `?to=`, jadi undangan tetap satu halaman (tanpa route terpisah).

## RSVP & ucapan

Saat ini RSVP dan ucapan disimpan di `localStorage` browser (cukup untuk demo, tapi **tidak terlihat oleh pemilik undangan** dan hanya ada di perangkat tamu). Untuk produksi, ganti `loadWishes`/`submit` di `src/components/Rsvp.tsx` dengan API, misalnya Supabase atau Google Sheets via Apps Script.

## Deploy

Build statis, bisa langsung ke Vercel / Netlify / GitHub Pages. Setelah punya domain, ganti `og:image` di `index.html` dengan URL absolut foto asli (1200×630) agar preview WhatsApp tampil bagus.
