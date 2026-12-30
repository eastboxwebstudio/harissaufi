import type { Lang } from '../config';

export const LANGUAGES: Record<Lang, { label: string; short: string; htmlLang: string }> = {
  ms: { label: 'Bahasa Melayu', short: 'BM', htmlLang: 'ms-MY' },
  en: { label: 'English', short: 'EN', htmlLang: 'en-MY' },
};

type Dict = {
  nav: { home: string; about: string; services: string; estate: string; consultation: string; contact: string };
  cta: {
    book: string;
    bookLong: string;
    exploreServices: string;
    knowFirm: string;
    aboutUs: string;
    contactUs: string;
    estateAdvice: string;
    startConsultation: string;
    discuss: string;
    readMore: string;
    viewAllServices: string;
    backHome: string;
  };
  common: {
    skip: string;
    menu: string;
    close: string;
    openMenu: string;
    top: string;
    whatsapp: string;
    callUs: string;
    emailUs: string;
    directions: string;
    hours: string;
    address: string;
    telephone: string;
    email: string;
    maps: string;
    externalNote: string;
    newTab: string;
    language: string;
    breadcrumb: string;
    page: string;
  };
  header: { hoursLabel: string; consultationLabel: string };
  footer: {
    blurb: string;
    navTitle: string;
    servicesTitle: string;
    contactTitle: string;
    hoursTitle: string;
    legalTitle: string;
    disclaimerShort: string;
    rights: string;
    privacy: string;
    credit: string;
    formNote: string;
  };
  form: {
    notice: string;
    title: string;
    description: string;
  };
};

export const ui: Record<Lang, Dict> = {
  ms: {
    nav: {
      home: 'Laman Utama',
      about: 'Tentang Kami',
      services: 'Perkhidmatan Guaman',
      estate: 'Perancangan Harta',
      consultation: 'Konsultasi',
      contact: 'Hubungi',
    },
    cta: {
      book: 'Tempah Konsultasi',
      bookLong: 'Dapatkan Konsultasi',
      exploreServices: 'Terokai Perkhidmatan Kami',
      knowFirm: 'Kenali Firma Kami',
      aboutUs: 'Maklumat Lanjut Mengenai Firma',
      contactUs: 'Hubungi Kami',
      estateAdvice: 'Dapatkan Nasihat Mengenai Perancangan Harta',
      startConsultation: 'Mulakan Konsultasi Anda',
      discuss: 'Bincang dengan kami',
      readMore: 'Baca lanjut',
      viewAllServices: 'Lihat semua bidang amalan',
      backHome: 'Kembali ke laman utama',
    },
    common: {
      skip: 'Langkau ke kandungan utama',
      menu: 'Menu',
      close: 'Tutup',
      openMenu: 'Buka menu navigasi',
      top: 'Kembali ke atas',
      whatsapp: 'WhatsApp',
      callUs: 'Hubungi',
      emailUs: 'E-mel',
      directions: 'Arahan ke pejabat',
      hours: 'Waktu operasi',
      address: 'Alamat',
      telephone: 'Telefon',
      email: 'E-mel',
      maps: 'Google Maps',
      externalNote: 'Pautan luar dibuka dalam tab baharu.',
      newTab: '(buka dalam tab baharu)',
      language: 'Bahasa',
      breadcrumb: 'Jejak navigasi',
      page: 'Halaman',
    },
    header: {
      hoursLabel: 'Jumaat 9:00 pagi – 6:00 petang',
      consultationLabel: 'Konsultasi melalui borang rasmi',
    },
    footer: {
      blurb:
        'Khidmat nasihat guaman Syarie dan pandangan undang-undang berkaitan hal ehwal orang Islam, termasuk isu kekeluargaan dan perancangan harta.',
      navTitle: 'Navigasi',
      servicesTitle: 'Bidang Amalan',
      contactTitle: 'Hubungi',
      hoursTitle: 'Waktu Operasi',
      legalTitle: 'Maklumat',
      disclaimerShort:
        'Maklumat di laman web ini disediakan untuk tujuan informasi umum dan bukan merupakan nasihat guaman khusus.',
      rights: 'Hak cipta terpelihara.',
      privacy: 'Notis Privasi',
      credit: 'Peguam Syarie · Sungai Siput Utara, Perak',
      formNote:
        'Semua permohonan konsultasi diproses melalui borang rasmi Google Forms yang dibuka dalam tab baharu.',
    },
    form: {
      notice:
        'Anda akan dibawa ke borang konsultasi rasmi Google Forms. Borang tersebut meminta maklumat peribadi termasuk nombor kad pengenalan dan alamat. Sila rujuk notis privasi firma dan pastikan anda memahami tujuan pengumpulan maklumat sebelum menghantar borang.',
      title: 'Konsultasi Nasihat Guaman Syarie',
      description:
        'Menyediakan solusi terhadap masalah serta isu berkaitan hal ehwal orang Islam melalui nasihat guaman serta pandangan undang-undang secara dokumentasi.',
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About Us',
      services: 'Legal Services',
      estate: 'Estate Planning',
      consultation: 'Consultation',
      contact: 'Contact',
    },
    cta: {
      book: 'Book a Consultation',
      bookLong: 'Book a Consultation',
      exploreServices: 'Explore Our Services',
      knowFirm: 'Get to Know the Firm',
      aboutUs: 'More About the Firm',
      contactUs: 'Contact Us',
      estateAdvice: 'Request Estate Planning Advice',
      startConsultation: 'Start Your Consultation',
      discuss: 'Discuss with us',
      readMore: 'Read more',
      viewAllServices: 'View all areas of practice',
      backHome: 'Return to the homepage',
    },
    common: {
      skip: 'Skip to main content',
      menu: 'Menu',
      close: 'Close',
      openMenu: 'Open navigation menu',
      top: 'Back to top',
      whatsapp: 'WhatsApp',
      callUs: 'Call',
      emailUs: 'Email',
      directions: 'Get directions',
      hours: 'Operating hours',
      address: 'Address',
      telephone: 'Telephone',
      email: 'Email',
      maps: 'Google Maps',
      externalNote: 'External links open in a new tab.',
      newTab: '(opens in a new tab)',
      language: 'Language',
      breadcrumb: 'Breadcrumb',
      page: 'Page',
    },
    header: {
      hoursLabel: 'Friday 9:00 am – 6:00 pm',
      consultationLabel: 'Consultation via official form',
    },
    footer: {
      blurb:
        'Syariah legal consultation and legal opinions on matters concerning Muslims, including family matters and estate planning.',
      navTitle: 'Navigation',
      servicesTitle: 'Areas of Practice',
      contactTitle: 'Contact',
      hoursTitle: 'Operating Hours',
      legalTitle: 'Information',
      disclaimerShort:
        'The information on this website is provided for general information only and does not constitute specific legal advice.',
      rights: 'All rights reserved.',
      privacy: 'Privacy Notice',
      credit: 'Peguam Syarie · Sungai Siput Utara, Perak',
      formNote:
        'All consultation requests are processed through the official Google Form, which opens in a new tab.',
    },
    form: {
      notice:
        'You will be directed to the official Google Forms consultation form. The form requests personal information including identity card number and address. Please read the firm’s privacy notice and ensure you understand the purpose of the collection before submitting.',
      title: 'Syariah Legal Consultation',
      description:
        'Providing solutions to problems and issues concerning Muslims through legal consultation and documented legal opinions.',
    },
  },
};

export function t(lang: Lang) {
  return ui[lang];
}
