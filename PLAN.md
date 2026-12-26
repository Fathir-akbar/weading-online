# Plan — Undangan Farras & Lily

Catatan progres & sisa pekerjaan. Update file ini setiap ada data/perubahan baru.
Semua konten undangan ada di `src/data/wedding.ts` (kecuali metadata di `index.html`).

## Status

- [x] Desain & struktur halaman (Cover, Opening, Couple, SaveTheDate, Events, Story, Gallery, Gift, RSVP, Closing, FloatingNav, AudioPlayer)
- [x] Ganti identitas dummy Raka & Salsabila → **Farras & Lily**
- [x] Hashtag → `#FarrasLily`
- [x] `?to=Nama` untuk nama tamu: tampil di cover, sapaan pembuka ("Kepada … kami mengundang …"), dan auto-isi form RSVP
- [x] Undangan tetap single page (nama lewat query string, bukan route `/nama`)
- [x] Judul & meta (`title`, `og:title`, `og:description`) → Farras & Lily
- [ ] Data asli dari om (lihat checklist di bawah)
- [x] Foto asli (foto prewedding dari Drive: groom, bride, 8 galeri, closing → `public/images/`)
- [ ] Musik latar
- [ ] RSVP tersambung ke database
- [ ] Domain + `og:image` absolut

## Data dari client (sudah diisi, 25 Des 2026)

- Mempelai: Farras (Bapak Herman, Ibu Samsuarni, IG @afarras27) & April (Bapak Purwanto, Ibu Herdiana, IG @apriliapurwanto)
- Nama "Lily" diganti jadi **April**; hashtag jadi `#FarrasApril` (perlu konfirmasi)
- Akad: 09.00–11.00 WIB, Rumah Mempelai Wanita (alamat & peta belum ada)
- Intimate Wedding Lunch: 13.30–16.30 WIB, Room VIP Gaharu, Rumah Kayu, Jl. Arif Rahman Hakim No. 45, Jagabaya III
- Cerita: 2019, 2020, 2021, 2023, 2026, 2027 (sudah asli)
- Tanda kasih: BCA 2940950832 a.n. Aprilia Purwanto; alamat kado dihapus sampai ada data
- Parameter `?bb=ud` → "Kami Mengundang"; `?bb=` lain/kosong → "Kami Meminta Doa"
- Masih kurang: alamat & peta akad, alamat kirim kado, musik, gelar/nama lengkap, RSVP database, domain/og:image

## Checklist data dari om (isi di `src/data/wedding.ts`)

- [ ] Nama lengkap Farras (+ gelar) → `groom.fullName`
- [ ] Nama lengkap Lily (+ gelar) → `bride.fullName`
- [ ] Nama Bapak & Ibu Farras → `groom.father`, `groom.mother`
- [ ] Nama Bapak & Ibu Lily → `bride.father`, `bride.mother`
- [ ] Urutan anak (mis. "Putra pertama") → `groom.order`, `bride.order`
- [ ] Instagram Farras & Lily → `groom.instagram`, `bride.instagram`
- [ ] Tanggal & jam akad → `events[0]` + `mainDate`
- [ ] Tanggal & jam resepsi → `events[1]`
- [ ] Label tanggal panjang (mis. "Sabtu, 12 Juni 2027") → `dateLabel`
- [ ] Nama & alamat venue akad + link Google Maps (`mapsUrl`, `mapsEmbedUrl`)
- [ ] Nama & alamat venue resepsi + link Google Maps
- [ ] Cerita (`story`): tahun, judul, teks
- [ ] Rekening/e-wallet hadiah + nama pemilik → `gift.accounts`
- [ ] Alamat kirim kado → `gift.address`
- [ ] Ayat/quote (sekarang QS. Ar-Rum: 21) — opsional diganti
- [ ] Hashtag final — sekarang `#FarrasLily`
- [ ] File musik `public/audio/wedding.mp3` — opsional

Nilai yang masih dummy/penanda: `[nama ayah]`, `[nama ibu]`, `[alamat lengkap penerima kado]`,
tanggal 12 Juni 2027, venue Bandung, dan semua foto `picsum.photos`.

## Foto

Sudah diisi dari folder Drive prewedding (pilihan foto terbaik, sudah dikompres):
`public/images/groom.jpg`, `bride.jpg`, `gallery-1..8.jpg`, `closing.jpg`.
Pilihan sumber (nama file Drive): groom = IMG_6541, bride = IMG_6563,
galeri = IMG_6577, 6624, 6622, 6587, 6614, 6609, 6630, 6585, closing = IMG_6626.
Untuk foto baru: taruh di `public/images/`, ganti nilai di `wedding.ts` jadi `'/images/namafile.jpg'`, sisi terpanjang ±1100–1600px.

## Link tamu

```
https://domain-kamu.com/?to=Nama%20Tamu
```

Spasi boleh pakai `+` (`?to=April+%26+Partner`), sudah didukung.

## RSVP & ucapan

Sekarang disimpan di `localStorage` (`wedding:wishes:v1`) — hanya terlihat di perangkat tamu.
Untuk produksi: ganti `loadWishes`/`submit` di `src/components/Rsvp.tsx` dengan API
(Supabase atau Google Sheets via Apps Script).

## Deploy

Build statis → Vercel / Netlify / GitHub Pages. Setelah punya domain, ganti `og:image`
di `index.html` dengan URL absolut foto 1200×630.

## Referensi desain

- https://ivy.inviteable.id/denisya-rifqi/
- https://by.punakawandigital.id/arsy-azzan/
- https://undangnikah.id/zaiz-desi/
- https://the.invisimple.id/danangnadia/
