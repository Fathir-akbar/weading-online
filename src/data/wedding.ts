/**
 * Semua konten undangan ada di file ini.
 * Ganti data di sini tanpa perlu menyentuh komponen.
 * Foto ada di public/images.
 */

export type WeddingEvent = {
  id: string
  name: string
  start: string
  end: string
  timeLabel: string
  venue: string
  address: string
  mapsUrl: string
  mapsEmbedUrl: string
}

export const wedding = {
  // GANTI: semua teks bertanda [...] masih perlu diisi data aslinya.
  hashtag: '#FarrasLily',
  quote: {
    text: 'Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri, supaya kamu dapat ketenangan hati dan menjadikan kasih sayang di antara kamu. Sesungguhnya pada yang demikian itu benar-benar terdapat tanda-tanda kebesaran Allah bagi kaum yang berpikir.',
    source: 'QS. Ar-Rum: 21',
  },
  groom: {
    shortName: 'Farras',
    fullName: 'Farras', // isi nama lengkap di sini
    order: 'Putra',
    father: 'Bapak [nama ayah]',
    mother: 'Ibu [nama ibu]',
    instagram: 'https://instagram.com/', // isi link Instagram Farras
    photo: '/images/groom.jpg',
  },
  bride: {
    shortName: 'Lily',
    fullName: 'Lily', // isi nama lengkap di sini
    order: 'Putri',
    father: 'Bapak [nama ayah]',
    mother: 'Ibu [nama ibu]',
    instagram: 'https://instagram.com/', // isi link Instagram Lily
    photo: '/images/bride.jpg',
  },
  // Tanggal utama dipakai untuk countdown & judul.
  mainDate: '2027-01-31T09:00:00+07:00',
  dateLabel: 'Minggu, 31 Januari 2027',
  openingPhoto: '/images/opening.jpg',
  openingBgPhoto: '/images/opening-bg.jpg',
  closingPhoto: '/images/closing.jpg',
  events: [
    {
      id: 'akad',
      name: 'Akad Nikah',
      start: '2027-01-31T09:00:00+07:00',
      end: '2027-01-31T11:00:00+07:00',
      timeLabel: '09.00 — 11.00 WIB',
      venue: 'Masjid Al-Ikhlas',
      address: 'Jl. Cendrawasih No. 12, Bandung, Jawa Barat',
      mapsUrl: 'https://maps.google.com/?q=Masjid+Al+Ikhlas+Bandung',
      mapsEmbedUrl:
        'https://maps.google.com/maps?q=Masjid%20Al%20Ikhlas%20Bandung&t=&z=15&ie=UTF8&iwloc=&output=embed',
    },
    {
      id: 'resepsi',
      name: 'Resepsi',
      start: '2027-01-31T11:30:00+07:00',
      end: '2027-01-31T14:00:00+07:00',
      timeLabel: '11.30 — 14.00 WIB',
      venue: 'Graha Kartika Ballroom',
      address: 'Jl. Asia Afrika No. 88, Bandung, Jawa Barat',
      mapsUrl: 'https://maps.google.com/?q=Graha+Kartika+Ballroom+Bandung',
      mapsEmbedUrl:
        'https://maps.google.com/maps?q=Jl.%20Asia%20Afrika%20No.88%20Bandung&t=&z=15&ie=UTF8&iwloc=&output=embed',
    },
  ] satisfies WeddingEvent[],
  story: [
    {
      year: '2019',
      title: 'Pertama Bertemu',
      text: 'Berawal dari satu kelompok belajar di kampus, obrolan singkat tentang tugas berubah jadi percakapan yang tak pernah selesai.',
    },
    {
      year: '2022',
      title: 'Mulai Menjalani',
      text: 'Melewati jarak, jadwal yang padat, dan segala ketidakpastian — kami belajar bahwa pulang paling nyaman adalah pada satu nama.',
    },
    {
      year: '2026',
      title: 'Lamaran',
      text: 'Di depan keluarga besar, dengan doa yang sama, kami memilih untuk melangkah lebih jauh dan menjemput ridha.',
    },
    {
      year: '2027',
      title: 'Menikah',
      text: 'Dengan menyebut nama Allah, kami mengikat janji untuk saling menjaga, hari ini dan seterusnya.',
    },
  ],
  gallery: [
    '/images/gallery-1.jpg',
    '/images/gallery-2.jpg',
    '/images/gallery-3.jpg',
    '/images/gallery-4.jpg',
    '/images/gallery-5.jpg',
    '/images/gallery-6.jpg',
    '/images/gallery-7.jpg',
    '/images/gallery-8.jpg',
  ],
  gift: {
    note: 'Doa dan kehadiran Bapak/Ibu/Saudara/i adalah hadiah terindah bagi kami. Namun apabila ingin memberi tanda kasih, dapat disalurkan melalui:',
    accounts: [
      {
        id: 'bca',
        bank: 'BCA',
        number: '1234567890',
        holder: 'Lily',
        color: '#1B3A6B',
      },
      {
        id: 'mandiri',
        bank: 'Mandiri',
        number: '0987654321',
        holder: 'Farras',
        color: '#123C6E',
      },
    ],
    address: {
      label: 'Kirim Kado',
      name: 'Farras & Lily',
      detail: '[alamat lengkap penerima kado]',
    },
  },
  // Taruh file musik di public/audio/wedding.mp3. Kalau tidak ada, tombol musik otomatis disembunyikan.
  audio: '/audio/wedding.mp3',
  credit: 'Made with love',
}

export type Wedding = typeof wedding
