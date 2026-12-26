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
  hashtag: '#FarrasApril',
  quote: {
    text: 'Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri, supaya kamu dapat ketenangan hati dan menjadikan kasih sayang di antara kamu. Sesungguhnya pada yang demikian itu benar-benar terdapat tanda-tanda kebesaran Allah bagi kaum yang berpikir.',
    source: 'QS. Ar-Rum: 21',
  },
  groom: {
    shortName: 'Farras',
    fullName: 'Farras',
    order: 'Putra',
    father: 'Bapak Herman',
    mother: 'Ibu Samsuarni',
    instagram: 'https://www.instagram.com/afarras27',
    photo: '/images/groom.jpg',
  },
  bride: {
    shortName: 'April',
    fullName: 'April',
    order: 'Putri',
    father: 'Bapak Purwanto',
    mother: 'Ibu Herdiana',
    instagram: 'https://www.instagram.com/apriliapurwanto',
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
      venue: 'Rumah Mempelai Wanita',
      address: '',
      mapsUrl: '',
      mapsEmbedUrl: '',
    },
    {
      id: 'lunch',
      name: 'Intimate Wedding Lunch',
      start: '2027-01-31T13:30:00+07:00',
      end: '2027-01-31T16:30:00+07:00',
      timeLabel: '13.30 — 16.30 WIB',
      venue: 'Room VIP Gaharu, Rumah Kayu',
      address: 'Jl. Arif Rahman Hakim No. 45, Jagabaya III',
      mapsUrl: 'https://maps.google.com/?q=Jl.+Arif+Rahman+Hakim+No.45+Jagabaya+III',
      mapsEmbedUrl:
        'https://maps.google.com/maps?q=Jl.%20Arif%20Rahman%20Hakim%20No.45%20Jagabaya%20III&t=&z=15&ie=UTF8&iwloc=&output=embed',
    },
  ] satisfies WeddingEvent[],
  story: [
    {
      year: '2019',
      title: 'Sebuah Pertemuan',
      text: 'Dipertemukan di kampus ITERA, berada di kelas yang sama, dan menjadi rival dalam mata kuliah Matematika.',
    },
    {
      year: '2020',
      title: 'Mulai Dekat',
      text: 'Berawal dari Farras yang membantu April memahami mata kuliah Algoritma dan Struktur Data, perlahan tumbuh kedekatan di antara kami.',
    },
    {
      year: '2021',
      title: 'Awal Kisah Kita',
      text: 'Di Kampung Vietnam, Farras dan April resmi menjadi sepasang kekasih, memulai perjalanan cinta yang hingga kini terus kami jaga.',
    },
    {
      year: '2023',
      title: 'Tumbuh Bersama',
      text: 'Menyelesaikan perjalanan perkuliahan dan merayakan kelulusan bersama, menjadi salah satu pencapaian berharga dalam kisah kami.',
    },
    {
      year: '2026',
      title: 'Satu Langkah Lebih Dekat',
      text: 'Dengan keyakinan dan restu keluarga, kami mengikat janji untuk melangkah menuju masa depan bersama.',
    },
    {
      year: '2027',
      title: 'Selamanya Dimulai',
      text: 'Kini, kami siap memulai babak baru kehidupan, mengikat cinta dalam sebuah pernikahan dan melanjutkan perjalanan bersama.',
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
        number: '2940950832',
        holder: 'Aprilia Purwanto',
        color: '#1B3A6B',
      },
    ],
        address: {
      label: 'Kirim Kado',
      name: 'Farras & April',
      detail: 'Alamat pengiriman kado dapat dibuka melalui tautan Google Maps berikut.',
      mapsUrl: 'https://maps.app.goo.gl/z1byecur4apSQ1RU7',
    },
  },
    // Musik latar dari folder public/music.
  audio: '/music/Kembang%20Perawan_spotdown.org.mp3',
  credit: 'Made with love',
}

export type Wedding = typeof wedding
