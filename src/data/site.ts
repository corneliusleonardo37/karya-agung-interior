export const site = {
  name: 'Karya Agung Interior',
  legalName: 'PT Karya Agung Jayabersama',
  tagline: 'Spesialis Kitchen Set dan Kabinet Custom',
  url: 'https://karyaagunginterior.com',

  whatsappNumber: '6281331874471',
  whatsappDisplay: '0813-3187-4471',

  instagram: '@karyaagung_interior',
  instagramUrl: 'https://www.instagram.com/karyaagung_interior',
  email: 'hello@karyaagunginterior.com',

  address: {
    streetAddress: 'Jl. Raya Kemiri No. 31, Kemiri, Kec. Sidoarjo',
    addressLocality: 'Kabupaten Sidoarjo',
    addressRegion: 'Jawa Timur',
    postalCode: '61234',
    addressCountry: 'ID',
  },
  areas: ['Tangerang Selatan, BSD, Serpong, Jakarta, Surabaya, Sidoarjo'],
};

export const localBusinessId = `${site.url}/#business`;

export function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const whatsappUrl = buildWhatsAppUrl(
  'Halo Karya Agung Interior, saya ingin konsultasi untuk pembuatan kitchen set/kabinet custom.'
);
