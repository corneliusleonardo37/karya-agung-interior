import { whatsappUrl } from './site';

export const linkItems = [
  {
    title: 'Konsultasi via WhatsApp',
    description: 'Kirim foto area, ukuran kasar, lokasi proyek, dan referensi kabinet untuk estimasi awal.',
    href: whatsappUrl,
    isPrimary: true,
  },
  {
    title: 'Lihat portofolio',
    description: 'Foto hasil pengerjaan kitchen set, kabinet, lemari pakaian, wall panel, dan furnitur tanam.',
    href: '/portfolio/',
    isPrimary: false,
  },
  {
    title: 'Website utama',
    description: 'Cek layanan, harga awal, dan proses pemesanan.',
    href: '/',
    isPrimary: false,
  },
  {
    title: 'Instagram',
    description: 'Lihat foto proyek, proses produksi, dan contoh bahan kabinet.',
    href: 'https://instagram.com/karyaagung_interior',
    isPrimary: false,
  },
];
