export interface EventDetail {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  time: string;
  venue: string;
  address: string;
  mapsUrl: string;
  mapsEmbedUrl?: string;
  calendarUrl: string;
}

export interface BankAccount {
  bankName: string;
  accountNumber: string;
  accountHolder: string;
  logo?: string;
  recipient?: 'groom' | 'bride';
}

export interface StoryMilestone {
  year: string;
  title: string;
  description: string;
  image: string;
}

export interface GalleryPhoto {
  id: number;
  url: string;
  thumbUrl?: string;
  caption: string;
  alt: string;
}

export interface WishMessage {
  id: string;
  name: string;
  message: string;
  attendance: 'hadir' | 'tidak_hadir' | 'ragu';
  timestamp: string;
}

export const weddingData = {
  theme: {
    primaryColor: '#c99557', // Champagne Gold
    secondaryColor: '#e8a598', // Rose Gold
    backgroundColor: '#fbf7f4', // Light Fairytale Ivory
  },

  telegram: {
    botToken: '9107083082:AAFZpNGnKPwpDYloQJEXaCTp4o-M8DkiNfM',
    chatId: ["1849783527","9088302859"],
  },

  firebase: {
    projectId: 'wedding-mustafa-chaca',
  },

  groom: {
    nickName: 'Mustafa',
    fullName: 'Mustafa Masykur, S.Pd.',
    description: 'Putra Keempat dari pasangan',
    fatherName: 'Bpk. Ahmad Sulaiman Rajiman',
    motherName: 'Ibu Eni Giyanti',
    origin: 'Jl. Mekarjaya RT 03 RW 11, Bobotsari - Purbalingga',
    instagram: '',
    photo: './images/groom-profile.jpg',
  },

  bride: {
    nickName: 'Chaca',
    fullName: 'Kun Sholichatun, S.S.',
    description: 'Putri Ketiga dari pasangan',
    fatherName: 'Bpk. Salim Imam Miftachul Jamil',
    motherName: 'Ibu Sri Mulatsih',
    origin: 'Jl. Tinggar Jengkol Rt 04/Rw 06, Glempang, Maos - Cilacap',
    instagram: '',
    photo: './images/bride-profile.jpg',
  },

  invitationNote: {
    greeting: "Assalamu'alaikum Wr. Wb.",
    intro: "Dengan harapan dan izin Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk hadir dalam acara Walimatul 'Ursy putra-putri kami:",
    closing: "Merupakan kehormatan dan kebahagiaan bagi kami jika Bapak/Ibu/Saudara/i dapat hadir memberikan doa restu kepada kedua mempelai.",
    salamClosing: "Wassalamu'alaikum Warahmatullahi Wabarakatuh",
  },

  quote: {
    text: "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu isteri-isteri dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya diantaramu rasa kasih dan sayang. Sesungguhnya pada yang demikian itu benar-benar terdapat tanda-tanda bagi kaum yang berfikir.",
    source: "QS. Ar-Rum: 21",
  },

  weddingDate: '2026-12-17T09:00:00', // Format ISO untuk Countdown
  weddingDateDisplay: 'Kamis, 17 Desember 2026',

  events: [
    {
      id: 'tajdid-akad',
      title: 'At Tajdid \'aqdu Nikah',
      subtitle: 'Akad Nikah',
      date: 'Kamis, 17 Desember 2026',
      time: 'Pukul 09.00 WIB - Selesai',
      venue: 'Rumah Mempelai Wanita',
      address: 'Jl. Tinggar Jengkol Rt 04/Rw 06, Glempang, Maos - Cilacap',
      mapsUrl: 'https://maps.google.com/?q=Glempang+Maos+Cilacap',
      calendarUrl: 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=At+Tajdid+\'aqdu+Nikah+Mustafa+%26+Chaca&dates=20261217T020000Z/20261217T040000Z&details=At+Tajdid+\'aqdu+Nikah+Mustafa+Masykur,+S.Pd.+dan+Kun+Sholichatun,+S.S.+(Chaca)&location=Jl.+Tinggar+Jengkol+Rt+04/Rw+06+Glempang+Maos+-+Cilacap',
    },
    {
      id: 'resepsi',
      title: 'Resepsi',
      subtitle: 'Walimatul \'Ursy',
      date: 'Kamis, 17 Desember 2026',
      time: 'Pukul 10.00 WIB - Selesai',
      venue: 'Rumah Mempelai Wanita',
      address: 'Jl. Tinggar Jengkol Rt 04/Rw 06, Glempang, Maos - Cilacap',
      mapsUrl: 'https://maps.google.com/?q=Glempang+Maos+Cilacap',
      calendarUrl: 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Resepsi+Pernikahan+Mustafa+%26+Chaca&dates=20261217T030000Z/20261217T090000Z&details=Resepsi+Pernikahan+Mustafa+Masykur,+S.Pd.+dan+Kun+Sholichatun,+S.S.+(Chaca)&location=Jl.+Tinggar+Jengkol+Rt+04/Rw+06+Glempang+Maos+-+Cilacap',
    },
    {
      id: 'ngunduh-mantu',
      title: 'Ngunduh Mantu',
      subtitle: 'Kediaman Mempelai Pria',
      date: 'Sabtu - Ahad, 19 - 20 Desember 2026',
      time: 'Pukul 07.00 WIB - Selesai',
      venue: 'Rumah Mempelai Pria',
      address: 'Jl. Mekarjaya RT 03 RW 11, Bobotsari, Purbalingga',
      mapsUrl: 'https://maps.app.goo.gl/ifjpQVgDYVCDC3wQ8',
      calendarUrl: 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Ngunduh+Mantu+Mustafa+%26+Chaca&dates=20261219T000000Z/20261220T120000Z&details=Ngunduh+Mantu+Mustafa+Masykur,+S.Pd.+dan+Kun+Sholichatun,+S.S.+(Chaca)&location=https://maps.app.goo.gl/ifjpQVgDYVCDC3wQ8',
    },
  ] as EventDetail[],

  stories: [
    {
      year: '2026',
      title: 'Menuju Hari Bahagia',
      description: 'Dengan restu kedua orang tua, kami memantapkan langkah dan saling mendukung untuk menyatukan dua keluarga besar. Dengan memohon ridho Allah SWT, kami siap melangkah ke gerbang pernikahan pada hari Kamis, 17 Desember 2026.',
      image: './images/gallery/gallery-3.jpg',
    },
  ] as StoryMilestone[],

  gallery: [
    {
      id: 1,
      url: './images/gallery/gallery-1.jpg',
      thumbUrl: './images/gallery/thumbs/gallery-1.jpg',
      caption: 'Saling menyimak lantunan ayat suci di taman masjid yang teduh',
      alt: 'Mustafa & Chaca membaca Al-Quran bersama di taman masjid',
    },
    {
      id: 2,
      url: './images/gallery/gallery-2.jpg',
      thumbUrl: './images/gallery/thumbs/gallery-2.jpg',
      caption: 'Duduk bersama di pelataran masjid dengan niat suci menyempurnakan ibadah',
      alt: 'Mustafa & Chaca di tangga pintu masjid',
    },
    {
      id: 3,
      url: './images/gallery/gallery-3.jpg',
      thumbUrl: './images/gallery/thumbs/gallery-3.jpg',
      caption: 'Menatap masa depan bersama dengan senyum penuh syukur dan harapan',
      alt: 'Mustafa & Chaca tersenyum menatap ke depan',
    },
    {
      id: 4,
      url: './images/gallery/gallery-4.jpg',
      thumbUrl: './images/gallery/thumbs/gallery-4.jpg',
      caption: 'Menyambut hari bahagia dari dua sisi koridor menuju satu tujuan',
      alt: 'Mustafa & Chaca di koridor pelataran masjid',
    },
    {
      id: 5,
      url: './images/gallery/gallery-5.jpg',
      thumbUrl: './images/gallery/thumbs/gallery-5.jpg',
      caption: 'Mengabdi bersama mendidik generasi di ruang kelas yang hangat',
      alt: 'Mustafa & Chaca berfoto bersama siswa-siswi di kelas',
    },
    {
      id: 6,
      url: './images/gallery/gallery-6.jpg',
      thumbUrl: './images/gallery/thumbs/gallery-6.jpg',
      caption: 'Mendampingi siswa belajar dan membaca dengan penuh ketelatenan',
      alt: 'Mustafa & Chaca membimbing siswa membaca di pojok baca kelas',
    },
    {
      id: 7,
      url: './images/gallery/gallery-7.jpg',
      thumbUrl: './images/gallery/thumbs/gallery-7.jpg',
      caption: 'Berbagi ilmu dan bertukar cerita di sela kegiatan belajar mengajar',
      alt: 'Mustafa & Chaca berdiskusi saat mendampingi siswa belajar',
    },
    {
      id: 8,
      url: './images/gallery/gallery-8.jpg',
      thumbUrl: './images/gallery/thumbs/gallery-8.jpg',
      caption: 'Tawa ceria bersama murid-murid tercinta yang turut mendoakan',
      alt: 'Mustafa & Chaca tersenyum ceria bersama para siswa',
    },
    {
      id: 9,
      url: './images/gallery/gallery-9.jpg',
      thumbUrl: './images/gallery/thumbs/gallery-9.jpg',
      caption: 'Kebersamaan hangat dan doa tulus dari keluarga kecil di sekolah',
      alt: 'Mustafa & Chaca berpose kompak bersama murid-murid di kelas',
    },
    {
      id: 10,
      url: './images/gallery/gallery-10.jpg',
      thumbUrl: './images/gallery/thumbs/gallery-10.jpg',
      caption: 'Keceriaan anak-anak didik mengiringi langkah kami menuju pelaminan',
      alt: 'Mustafa & Chaca dikelilingi keceriaan siswa-siswi di kelas',
    },
  ] as GalleryPhoto[],

  bankAccounts: [
    {
      bankName: 'Bank Rakyat Indonesia (BRI)',
      accountNumber: '371901041130535',
      accountHolder: 'Mustafa Masykur',
      logo: 'BRI',
      recipient: 'groom',
    },
    {
      bankName: 'Bank Negara Indonesia (BNI)',
      accountNumber: '2048837132',
      accountHolder: 'Mustafa Masykur',
      logo: 'BNI',
      recipient: 'groom',
    },
    {
      bankName: 'Bank Rakyat Indonesia (BRI)',
      accountNumber: '683701034660538',
      accountHolder: 'Kun Sholichatun Salimda Salsabilla',
      logo: 'BRI',
      recipient: 'bride',
    },
    {
      bankName: 'Bank Negara Indonesia (BNI)',
      accountNumber: '2048467409',
      accountHolder: 'Kun Sholichatun Salimda Salsabilla',
      logo: 'BNI',
      recipient: 'bride',
    },
  ] as BankAccount[],

  physicalGiftAddress: {
    recipient: 'Kun Sholichatun & Mustafa Masykur',
    phone: '0812-3456-7890',
    address: 'Jl. Tinggar Jengkol Rt 04/Rw 06, Glempang, Maos, Cilacap, Jawa Tengah',
  },

  music: {
    url: './audio/audio.mp3',
    title: 'Spesial Song - Mustafa & Chaca',
  },

  initialWishes: [
    {
      id: '1',
      name: 'Keluarga Besar Glempang Maos',
      message: 'Barakallahu lakuma wa baraka alaikuma wa jama\'a bainakuma fii khoir. Selamat menempuh hidup baru Mustafa dan Kun Sholichatun! Semoga sakinah mawaddah warahmah.',
      attendance: 'hadir',
      timestamp: '2 jam yang lalu',
    },
    {
      id: '2',
      name: 'Sahabat Purbalingga & Cilacap',
      message: 'Alhamdulillah selamat ya Mustafa Masykur & Kun Sholichatun! Semoga lancar sampai hari H dan selalu dilimpahi keberkahan.',
      attendance: 'hadir',
      timestamp: '4 jam yang lalu',
    },
    {
      id: '3',
      name: 'Keluarga Besar Bobotsari',
      message: 'Selamat untuk kedua mempelai. Semoga menjadi keluarga yang harmonis, penuh cinta, dan barokah dunia akhirat.',
      attendance: 'hadir',
      timestamp: 'Kemarin',
    },
  ] as WishMessage[],
};
