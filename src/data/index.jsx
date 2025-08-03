import { Crown, User, Shield, Star } from 'lucide-react';

export const eventPhotos = {
  'fesdulo-2023': [
    'https://picsum.photos/400/300?random=1',
    'https://picsum.photos/400/300?random=2',
    'https://picsum.photos/400/300?random=3',
    'https://picsum.photos/400/300?random=4',
    'https://picsum.photos/400/300?random=5',
    'https://picsum.photos/400/300?random=6'
  ],
  'fesdulo-2024': [
    'https://picsum.photos/400/300?random=7',
    'https://picsum.photos/400/300?random=8',
    'https://picsum.photos/400/300?random=9',
    'https://picsum.photos/400/300?random=10'
  ],
'fesdulo-2025': [
  './fesdulo2025/fesdulo-1.jpg',
  './fesdulo2025/fesdulo-2.jpg',
  './fesdulo2025/fesdulo-3.jpg',
  './fesdulo2025/fesdulo-4.jpg',
  './fesdulo2025/fesdulo-5.jpg',
  './fesdulo2025/fesdulo-6.jpg',
  './fesdulo2025/fesdulo-7.jpg',
  './fesdulo2025/fesdulo-8.jpg',
  './fesdulo2025/fesdulo-9.jpg',
  './fesdulo2025/fesdulo-10.jpg',
  './fesdulo2025/fesdulo-11.jpg',
  './fesdulo2025/fesdulo-12.jpg',
  './fesdulo2025/fesdulo-13.jpg',
  './fesdulo2025/fesdulo-14.jpg',
  './fesdulo2025/fesdulo-15.jpg',
  './fesdulo2025/fesdulo-16.jpg',
  './fesdulo2025/fesdulo-17.jpg',
  './fesdulo2025/fesdulo-18.jpg',
  './fesdulo2025/fesdulo-19.jpg',
  './fesdulo2025/fesdulo-20.jpg',
  './fesdulo2025/fesdulo-21.jpg',
  './fesdulo2025/fesdulo-22.jpg',
  './fesdulo2025/fesdulo-23.jpg',
  './fesdulo2025/fesdulo-24.jpg',
  './fesdulo2025/fesdulo-25.jpg',
  './fesdulo2025/fesdulo-26.jpg',
  './fesdulo2025/fesdulo-27.jpg',
  './fesdulo2025/fesdulo-28.jpg',
  './fesdulo2025/fesdulo-29.jpg',
  './fesdulo2025/fesdulo-30.jpg',
  './fesdulo2025/fesdulo-31.jpg'
],


  'fesmangga-2024': [
    'https://picsum.photos/400/300?random=14',
    'https://picsum.photos/400/300?random=15',
    'https://picsum.photos/400/300?random=16',
    'https://picsum.photos/400/300?random=17',
    'https://picsum.photos/400/300?random=18'
  ]
};

export const events = [
  {
    id: 'fesdulo-2023',
    title: 'Fesdulo 2023',
    description: 'Festival Durian Lokal yang menampilkan berbagai kegiatan menarik seperti bimbingan teknologi dan kontes mewarnai untuk anak-anak.',
    date: '15-17 Desember 2023',
    activities: ['Bimbingan Teknologi', 'Kontes Mewarnai'],
    photos: eventPhotos['fesdulo-2023']
  },
  {
    id: 'fesdulo-2024',
    title: 'Fesdulo 2024',
    description: 'Kelanjutan dari Festival Durian Lokal dengan berbagai inovasi dan kegiatan yang lebih beragam.',
    date: '1 Desember 2024',
    activities: ['Workshop Agrikultur', 'Pameran Produk Lokal', 'Seminar Teknologi'],
    photos: eventPhotos['fesdulo-2024']
  },
  {
    id: 'fesdulo-2025',
    title: 'FESDULO Karawang 2025: Festival Durian Loji yang Membanggakan Daerah',
    description: 'Festival Durian Lokal tahun 2025 dengan tema keberlanjutan dan inovasi pertanian.',
    date: '18-20 Desember 2025',
    activities: ['Workshop Agrikultur', 'Pameran Produk Lokal', 'Seminar Teknologi', 'Kompetisi Inovasi'],
    photos: eventPhotos['fesdulo-2025'] // Menggunakan semua 31 foto dari eventPhotos
  },
  {
    id: 'fesmangga-2024',
    title: 'Fesmangga 2024',
    description: 'Festival Mangga yang memamerkan berbagai varietas mangga lokal dan produk olahannya.',
    date: '5-7 Juni 2024',
    activities: ['Pameran Mangga', 'Kompetisi Kuliner', 'Workshop Pengolahan'],
    photos: eventPhotos['fesmangga-2024']
  }
];

export const dewanPengawas = [
  { name: 'Ivan Kuntara', position: 'Ketua', icon: Crown },
  { name: 'Hendi', position: 'Sekretaris', icon: User },
  { name: 'Nandang', position: 'Anggota', icon: Shield },
  { name: 'Sari Nurmiasih', position: 'Anggota', icon: Shield },
  { name: 'Mahdan', position: 'Anggota', icon: Shield },
  { name: 'Dedi Sudrajat', position: 'Anggota', icon: Shield }
];

export const pengurusInti = [
  { name: 'Nani Dwi Astuti', position: 'Ketua', icon: Crown },
  { name: 'Didi Ruhiyat', position: 'Wakil Ketua', icon: Star },
  { name: 'Hafidz Ilman Albana', position: 'Sekretaris', icon: User },
  { name: 'Fyar Fathurrohman', position: 'Bendahara', icon: User }
];

export const divisi = [
  {
    name: 'Divisi Pengembangan Alumni dan Organisasi',
    ketua: 'Mohamad Ramdoni',
    sekretaris: 'Otih Rohayati',
    anggota: ['Opang Santika', 'Herdi', 'Aa Rahmat']
  },
  {
    name: 'Divisi Media Publikasi dan Humas',
    ketua: 'Deden Jaelani Firdaus',
    sekretaris: 'Indah Nurul',
    anggota: ['Tita Neneng', 'Lia Anggraeni', 'Aang Ansori']
  },
  {
    name: 'Divisi Inovasi dan Teknologi',
    ketua: 'Ajud Tarjudin',
    sekretaris: 'Cecep Khoer A',
    anggota: ['Yayat Ruhiyat', 'Fathan N']
  },
  {
    name: 'Divisi Sosial dan Kesejahteraan',
    ketua: 'Sely Septiani',
    sekretaris: 'Listiani',
    anggota: ['Yesi Distianingsih', 'Lis', 'Cita']
  },
  {
    name: 'Divisi Kerjasama dan Bisnis',
    ketua: 'Alghie D',
    sekretaris: 'Rika S',
    anggota: ['Rd Ade Komarudin']
  }
];