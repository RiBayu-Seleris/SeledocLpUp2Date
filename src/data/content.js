import { useLang } from '../i18n/lang'

export const SECTION_IDS = {
  hero: 'top',
  ecosystem: 'ecosystem',
  intelligence: 'intelligence',
  connect: 'connect',
  experience: 'experience',
  individuals: 'individuals',
  partners: 'partners',
  glance: 'glance',
  faq: 'faq',
  contact: 'contact',
  footerContact: 'footer-contact',
}

const SELERIS = 'https://seleris.ai'

export const LINKS = {
  app: 'https://seledoc.seleris.ai/masuk',
  playStore: 'https://play.google.com/store/search?q=blooxia&c=apps',
  instagram: 'https://www.instagram.com/selerisindonesia/',
  linkedin: 'https://www.linkedin.com/company/seleris-meditekno-internasional-smi/',
  tiktok: 'https://www.tiktok.com/@selerisindonesia?lang=id-ID',
}

const COMPANY_HREFS = [`${SELERIS}/about/company`, `${SELERIS}/term-and-condition`, `${SELERIS}/privacy`, `${SELERIS}/security`]

function footer({ lang, tagline, companyLinks, socials, labels, copyright }) {
  return {
    legalName: 'PT Seleris Meditekno Internasional',
    tagline,
    products: [
      { label: 'Credit Cover', href: `${SELERIS}/product/credit-cover`, icon: 'credit-cover.webp', color: '#E84C7F' },
      { label: 'Assure', href: `${SELERIS}/product/assure`, icon: 'assure.webp', color: '#2AB857' },
      { label: 'Shield', href: `${SELERIS}/product/shield`, icon: 'shield.webp', color: '#2EC4B6' },
      { label: 'Credit', href: `${SELERIS}/product/seleris-credit`, icon: 'credit.webp', color: '#1485CB' },
      { label: 'Selica', href: 'https://seleriscare.ai/', icon: 'care.webp', color: '#13B89C' },
      { label: 'Drive', href: 'https://selerisauto.ai', icon: 'drive.webp', color: '#7CC417' },
      { label: 'Proper', href: 'https://lp-proper.seleris.ai', icon: 'proper.webp', color: '#26DCA2' },
      { label: 'Selfit+', href: 'https://lp-selfit.seleris.ai/', icon: 'selfit.webp', color: '#01A3E8' },
      { label: 'Selora', href: 'https://lp-selora.seleris.ai/', icon: 'selora.webp', color: '#087BC1' },
      { label: 'Aurora', href: 'https://auroracare.ai/', icon: 'aurora.webp', color: '#16D2A4' },
      { label: 'Doctex', href: 'https://doctex.id/', icon: 'doctex.webp', color: '#4B1C8F' },
      { label: 'Seledoc', href: LINKS.app, icon: 'seledoc.webp', color: '#0A54AB' },
    ],
    companyLinks: companyLinks.map((label, index) => ({ label, href: COMPANY_HREFS[index] })),
    offices: [
      {
        name: 'Seleris Asia Pacific Technology Pte.Ltd',
        address: '18 Robinson Road #15‑01 Singapore 048547.',
        map: 'https://maps.app.goo.gl/DrebGjYQbBHyY8DF8',
      },
      {
        name: 'PT Seleris Meditekno Internasional',
        address: 'Graha SMI, Jl. Raya Ragunan No. 29 A, Jakarta Selatan, Indonesia 12540',
        map: 'https://maps.app.goo.gl/ywhqmCdfhGod9Mps6',
      },
    ],
    phone: { label: '+62 (21) 7883 5193', href: 'tel:+622178835193' },
    email: { label: 'info@seleris.ai', href: 'mailto:info@seleris.ai' },
    playStore: `${LINKS.playStore}&hl=${lang}`,
    labels,
    copyright,
    socials: [
      { id: 'instagram', label: socials[0], href: LINKS.instagram },
      { id: 'linkedin', label: socials[1], href: LINKS.linkedin },
      { id: 'tiktok', label: socials[2], href: LINKS.tiktok },
    ],
  }
}

export const CONTENT = {
  id: {
    meta: {
      title: 'SELEDOC: Platform Telemedisin yang Menaungi Selica, Selora, dan SelFit+',
      description:
        'SELEDOC adalah platform telemedisin dan konsultasi dokter online yang menaungi Selica, Selora, dan SelFit+. Saat ini dalam pengembangan.',
      locale: 'id_ID',
    },
    ui: {
      skip: 'Lewati ke konten utama',
      mainNav: 'Navigasi utama',
      openMenu: 'Buka menu',
      closeMenu: 'Tutup menu',
      changeLanguage: 'Ganti bahasa',
      backToTop: 'SELEDOC, kembali ke atas',
      logoAlt: 'Logo SELEDOC',
      opensNewTab: '(membuka tab baru)',
    },
    nav: {
      items: [
        { href: '#ecosystem', label: 'Ekosistem' },
        { href: '#intelligence', label: 'Aplikasi' },
        { href: '#experience', label: 'Telemedisin' },
        { href: '#individuals', label: 'Untuk Individu' },
        { href: '#partners', label: 'Untuk Bisnis' },
      ],
      cta: 'Buka Aplikasi',
    },
    apps: {
      selica: {
        positioning: 'Kecerdasan Kesehatan',
        text: 'Platform kesehatan yang mengotomatiskan pemantauan kondisi pengguna dan memberikan wawasan preventif secara langsung.',
        visit: 'Kenali Selica',
        screenAlt: 'Tampilan aplikasi Selica di tiga ponsel',
      },
      selora: {
        positioning: 'Kecerdasan Kecantikan & Kesehatan',
        text: 'Teknologi analisis wajah berbasis AI untuk kesehatan kulit yang membantu memahami karakteristik kulit melalui wawasan yang terukur dan personal bagi setiap pengguna.',
        visit: 'Kenali Selora',
        screenAlt: 'Tampilan aplikasi Selora di tiga ponsel',
      },
      selfit: {
        positioning: 'Kecerdasan Kebugaran',
        text: 'Platform kebugaran berbasis AI yang membantu pengguna mengenali indikator kesehatan dan menemukan panduan personal yang sesuai kebutuhan masing-masing.',
        visit: 'Kenali SelFit+',
        screenAlt: 'Tampilan aplikasi SelFit+ di tiga ponsel',
      },
    },
    hero: {
      title: [
        "Layanan kesehatan,",
        "terhubung tanpa batas."
      ],
      body: "Kenali ekosistem kesehatan digital yang menyatukan kecerdasan kesehatan, kebugaran, kecantikan, dan telemedisin dalam satu visi.",
      primary: "Jelajahi Ekosistem",
      secondary: "Peluang Kemitraan",
      photoAlt: "Dokter berbincang dengan pasien di ruang konsultasi",
      call: {
        title: "Konsultasi Online",
        note: "Bersama Dokter"
      }
    },
    statement: {
      text: [
        "SELEDOC adalah platform telemedisin dan konsultasi dokter online. Di bawah payungnya, tiga aplikasi membawa kecerdasan yang berbeda untuk ",
        "kesehatan",
        ", ",
        "kecantikan",
        ", dan ",
        "kebugaran",
        " Anda."
      ]
    },
    ecosystem: {
      eyebrow: "Ekosistem SELEDOC",
      title: [
        "Satu Ekosistem untuk ",
        "Tiga Solusi",
        " Kesehatan Digital"
      ],
      body: "SELEDOC adalah platform induk yang menaungi Selica, Selora, dan SelFit+ dalam satu ekosistem kesehatan digital yang terintegrasi.",
      points: [
        {
          title: "Terintegrasi",
          body: "Satu platform, tiga solusi kesehatan."
        },
        {
          title: "Berbasis AI",
          body: "Analisis cepat, akurat, dan personal."
        },
        {
          title: "Menyeluruh",
          body: "Mendukung kesehatan, kecantikan, dan kebugaran Anda."
        }
      ],
      sceneLabel: "SELEDOC menaungi tiga aplikasi",
      open: "Lihat aplikasi"
    },
    showcase: {
      eyebrow: "Ekosistem SELEDOC",
      title: [
        "Tiga aplikasi, ",
        "satu ekosistem",
        " kesehatan digital"
      ],
      progress: "Pilih aplikasi"
    },
    experience: {
      eyebrow: "SELEDOC",
      title: [
        "Konsultasi kesehatan, dibayangkan ulang untuk ",
        "era digital"
      ],
      body: "SELEDOC adalah platform telemedisin dan konsultasi dokter online yang menghubungkan layanan kesehatan digital dalam satu ekosistem, menuju pengalaman kesehatan yang modern.",
      pillars: [
        {
          title: "Telemedisin",
          body: "Layanan kesehatan jarak jauh sebagai inti platform SELEDOC."
        },
        {
          title: "Konsultasi dokter online",
          body: "Arah utama pengalaman yang sedang dibangun."
        },
        {
          title: "Payung ekosistem",
          body: "Menaungi Selica, Selora, dan SelFit+ dalam satu visi."
        }
      ],
      photoAlt: "Ilustrasi antarmuka konsultasi dokter SELEDOC pada ponsel",
      concept: "Ilustrasi konsep"
    },
    individuals: {
      eyebrow: "Visi SELEDOC",
      title: [
        "Kesehatan digital yang berpusat ",
        "pada Anda"
      ],
      body: "Visi SELEDOC adalah menghadirkan pengalaman kesehatan digital yang terhubung, dengan telemedisin sebagai bagian di dalamnya. Menghubungkan perhatian terhadap kesehatan, kebugaran, dan kecantikan dalam satu ekosistem.",
      points: [
        {
          title: "Visi yang terhubung",
          body: "Satu ekosistem yang menyatukan berbagai kebutuhan kesehatan."
        },
        {
          title: "Telemedisin sebagai peran SELEDOC",
          body: "Mengembangkan pengalaman konsultasi dokter online."
        },
        {
          title: "Akses kesehatan lebih dekat",
          body: "Membuka peluang pengalaman layanan kesehatan digital yang lebih mudah dijangkau."
        }
      ],
      cta: "Kenali SELEDOC",
      homeAlt: "Seorang perempuan berkonsultasi dengan dokter lewat panggilan video di ponsel",
      pairAlt: "Tangan memegang ponsel yang menampilkan layanan konsultasi dokter online"
    },
    connect: {
      title: [
        "Tiga kecerdasan,",
        "satu payung."
      ],
      body: "Selica, Selora, dan SelFit+ hadir dalam satu ekosistem terintegrasi melalui SELEDOC untuk pengalaman kesehatan digital yang lebih menyeluruh.",
      labels: [
        "Skrining Kesehatan",
        "Analisis Kecantikan dan Kulit",
        "Kebugaran dan Gaya Hidup"
      ],
      steps: [
        {
          title: "Tiga keahlian",
          body: "Selica, Selora, dan SelFit+ membawa fokusnya masing-masing: kesehatan, kecantikan, dan kebugaran."
        },
        {
          title: "Satu arah",
          body: "Ketiganya berada di bawah SELEDOC, dengan arah yang sama: kesehatan digital yang saling terhubung."
        },
        {
          title: "Telemedisin di pusatnya",
          body: "SELEDOC menjadi platform induk untuk telemedisin dan konsultasi dokter online."
        },
        {
          title: "Satu pengalaman",
          body: "Semuanya berpadu dalam satu visi: pengalaman kesehatan digital yang menyeluruh."
        }
      ]
    },
    business: {
      eyebrow: "Kolaborasi bersama SELEDOC",
      title: [
        "Bangun masa depan kesehatan yang ",
        "terhubung bersama kami."
      ],
      body: "Bagi perusahaan, institusi, dan calon mitra, SELEDOC membuka ruang diskusi untuk menjajaki kolaborasi dalam ekosistem kesehatan digital yang sedang kami bangun.",
      tiles: [
        {
          title: "Ekosistem kesehatan terhubung",
          body: "Satu platform induk dengan tiga aplikasi."
        },
        {
          title: "Inovasi kesehatan digital",
          body: "Telemedisin sebagai arah pengembangan platform."
        },
        {
          title: "Peluang kolaborasi",
          body: "Terbuka untuk menjajaki kemungkinan kerja sama."
        },
        {
          title: "Visi ekosistem yang lebih luas",
          body: "Kesehatan, kecantikan, kebugaran, dan telemedisin dalam satu arah."
        }
      ],
      cta: "Diskusikan Kemitraan",
      photoAlt: "Tim berdiskusi di ruang rapat dengan layar bertema kesehatan digital"
    },
    glance: {
      eyebrow: "SELEDOC Sekilas",
      title: [
        "Satu ekosistem, ",
        "dalam sekilas"
      ],
      body: "Gambaran singkat bagaimana SELEDOC menyatukan layanan kesehatan digital di bawah satu payung.",
      stats: [
        {
          value: "1",
          title: "Platform induk",
          body: "Payung untuk telemedisin dan konsultasi dokter online."
        },
        {
          value: "3",
          title: "Aplikasi dalam satu payung",
          body: "Masing-masing membawa kecerdasan yang berbeda."
        },
        {
          value: "4",
          title: "Bidang dalam satu visi",
          body: "Bergerak bersama menuju kesehatan digital yang terhubung."
        }
      ],
      fields: [
        "Kesehatan",
        "Kecantikan",
        "Kebugaran",
        "Telemedisin"
      ],
      status: "Dalam pengembangan"
    },
    faq: {
      eyebrow: "Tanya Jawab SELEDOC",
      title: [
        "Pertanyaan yang ",
        "Sering Diajukan"
      ],
      cta: "Hubungi Kami",
      items: [
        {
          question: "Apa itu SELEDOC?",
          answer: "SELEDOC adalah platform telemedisin yang dikembangkan untuk menghadirkan pengalaman kesehatan digital yang terhubung, mulai dari konsultasi dokter online hingga berbagai layanan kesehatan pendukung."
        },
        {
          question: "Layanan apa saja yang tersedia di SELEDOC?",
          answer: "Telemedisin dan konsultasi dokter online menjadi fokus pengembangan SELEDOC. Detail dan ketersediaan layanan akan diumumkan seiring perkembangan platform."
        },
        {
          question: "Siapa saja yang dapat menggunakan SELEDOC?",
          answer: "Visi SELEDOC berpusat pada individu yang ingin mengenal kesehatan, kecantikan, dan kebugaran dalam satu ekosistem digital. Detail ketersediaan layanan akan diumumkan seiring perkembangan platform."
        },
        {
          question: "Bagaimana cara menjalin kolaborasi dengan SELEDOC?",
          answer: "SELEDOC membuka ruang diskusi bagi perusahaan, institusi, dan calon mitra. Kanal kontak resmi kemitraan sedang disiapkan. Informasi kontak umum tersedia di bagian Tetap Terhubung."
        },
        {
          question: "Apakah SELEDOC sudah dapat digunakan saat ini?",
          answer: "SELEDOC masih dalam tahap pengembangan. Fitur, ketersediaan, dan detail layanan akan diumumkan seiring perkembangan platform."
        }
      ]
    },
    final: {
      eyebrow: "Bergabung Bersama SELEDOC",
      title: [
        "Mari membangun masa depan kesehatan yang ",
        "lebih terhubung"
      ],
      body: "Kenali visi di balik SELEDOC dan jelajahi ekosistem kesehatan digital yang saling terhubung.",
      primary: "Jelajahi Ekosistem",
      secondary: "Diskusikan Kemitraan",
      pending: "Kanal kontak resmi untuk kemitraan sedang disiapkan dan akan diumumkan segera.",
      photoAlt: "Dokter tersenyum sambil memegang tablet"
    },
    footer: footer({
      lang: 'id',
      socials: ['Instagram Seleris', 'LinkedIn Seleris', 'TikTok Seleris'],
      tagline: 'Menghubungkan kecerdasan kesehatan, kebugaran, kecantikan, dan telemedisin dalam satu ekosistem kesehatan digital.',
      companyLinks: ['Tentang', 'Syarat & Ketentuan', 'Kebijakan Privasi', 'Keamanan'],
      labels: {
        products: 'Produk',
        company: 'Perusahaan',
        stayConnected: 'Tetap Terhubung',
        phone: 'Telepon',
        email: 'Email',
        getTheApp: 'Unduh Aplikasi',
        playStoreAlt: 'Unduh di Google Play',
      },
      copyright: '© 2023 Seleris Asia Pacific Technology. Seluruh hak cipta dilindungi',
    }),
  },
  en: {
    meta: {
      title: 'SELEDOC: The Telemedicine Platform Behind Selica, Selora and SelFit+',
      description:
        'SELEDOC is a telemedicine and online doctor consultation platform, and the umbrella for Selica, Selora and SelFit+. Currently in development.',
      locale: 'en_US',
    },
    ui: {
      skip: 'Skip to main content',
      mainNav: 'Main navigation',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      changeLanguage: 'Change language',
      backToTop: 'SELEDOC, back to top',
      logoAlt: 'SELEDOC logo',
      opensNewTab: '(opens in a new tab)',
    },
    nav: {
      items: [
        { href: '#ecosystem', label: 'Ecosystem' },
        { href: '#intelligence', label: 'Apps' },
        { href: '#experience', label: 'Telemedicine' },
        { href: '#individuals', label: 'For Individuals' },
        { href: '#partners', label: 'For Business' },
      ],
      cta: 'Go to App',
    },
    apps: {
      selica: {
        positioning: 'Healthcare Intelligence',
        text: 'A health platform that automates the monitoring of users’ conditions and delivers preventive insights in real time.',
        visit: 'Explore Selica',
        screenAlt: 'The Selica app shown on three phones',
      },
      selora: {
        positioning: 'Beauty & Health Intelligence',
        text: 'AI-powered facial analysis technology for skin health that helps every user understand their skin characteristics through measurable, personalized insights.',
        visit: 'Explore Selora',
        screenAlt: 'The Selora app shown on three phones',
      },
      selfit: {
        positioning: 'Wellness Intelligence',
        text: 'An AI-powered wellness platform that helps users recognize their health indicators and find personal guidance tailored to their own needs.',
        visit: 'Explore SelFit+',
        screenAlt: 'The SelFit+ app shown on three phones',
      },
    },
    hero: {
      title: [
        "Healthcare, connected",
        "beyond boundaries."
      ],
      body: "Explore a digital healthcare ecosystem that brings together health, wellness, beauty and telemedicine in one vision.",
      primary: "Explore the Ecosystem",
      secondary: "Partnership Opportunities",
      photoAlt: "A doctor talking with a patient in a consultation room",
      call: {
        title: "Online Consultation",
        note: "With a Doctor"
      }
    },
    statement: {
      text: [
        "SELEDOC is a telemedicine and online doctor consultation platform. Under its umbrella, three apps bring different kinds of intelligence to your ",
        "health",
        ", ",
        "beauty",
        " and ",
        "wellness",
        "."
      ]
    },
    ecosystem: {
      eyebrow: "SELEDOC Ecosystem",
      title: [
        "One Ecosystem for ",
        "Three Digital Healthcare Solutions"
      ],
      body: "SELEDOC is the parent platform that brings Selica, Selora and SelFit+ together in one integrated digital healthcare ecosystem.",
      points: [
        {
          title: "Integrated",
          body: "One platform, three healthcare solutions."
        },
        {
          title: "AI-powered",
          body: "Fast, accurate and personalized analysis."
        },
        {
          title: "Comprehensive",
          body: "Supporting your health, beauty and wellness."
        }
      ],
      sceneLabel: "SELEDOC brings three apps under one umbrella",
      open: "See the app"
    },
    showcase: {
      eyebrow: "SELEDOC Ecosystem",
      title: [
        "Three apps, ",
        "one digital healthcare ecosystem"
      ],
      progress: "Choose an app"
    },
    experience: {
      eyebrow: "SELEDOC",
      title: [
        "Healthcare consultation, reimagined for ",
        "the digital age"
      ],
      body: "SELEDOC is a telemedicine and online doctor consultation platform that brings digital health services together in one ecosystem, moving toward a modern healthcare experience.",
      pillars: [
        {
          title: "Telemedicine",
          body: "Remote healthcare as the core of the SELEDOC platform."
        },
        {
          title: "Online doctor consultations",
          body: "The main focus of the experience in development."
        },
        {
          title: "One ecosystem",
          body: "Bringing Selica, Selora and SelFit+ together in one vision."
        }
      ],
      photoAlt: "Concept illustration of the SELEDOC doctor consultation interface on a phone",
      concept: "Concept illustration"
    },
    individuals: {
      eyebrow: "SELEDOC Vision",
      title: [
        "Digital healthcare centered ",
        "on you"
      ],
      body: "SELEDOC’s vision is to create a connected digital healthcare experience that includes telemedicine. It brings health, wellness and beauty together in one ecosystem.",
      points: [
        {
          title: "A connected vision",
          body: "One ecosystem bringing together different healthcare needs."
        },
        {
          title: "Telemedicine as SELEDOC’s role",
          body: "Developing an online doctor consultation experience."
        },
        {
          title: "Healthcare closer to you",
          body: "Opening up possibilities for more accessible digital healthcare."
        }
      ],
      cta: "Discover SELEDOC",
      homeAlt: "A woman consulting a doctor over a video call on her phone",
      pairAlt: "A hand holding a phone showing an online doctor consultation screen"
    },
    connect: {
      title: [
        "Three kinds of intelligence,",
        "one umbrella."
      ],
      body: "Selica, Selora and SelFit+ come together through SELEDOC in one integrated ecosystem for a more comprehensive digital healthcare experience.",
      labels: [
        "Health Screening",
        "Beauty & Skin Analysis",
        "Wellness & Lifestyle"
      ],
      steps: [
        {
          title: "Three areas of expertise",
          body: "Selica, Selora and SelFit+ each bring their own focus: health, beauty and wellness."
        },
        {
          title: "One direction",
          body: "SELEDOC brings them together around one goal: connected digital healthcare."
        },
        {
          title: "Telemedicine at the center",
          body: "SELEDOC is the parent platform for telemedicine and online doctor consultations."
        },
        {
          title: "One experience",
          body: "They share a vision for a more comprehensive digital healthcare experience."
        }
      ]
    },
    business: {
      eyebrow: "Partner with SELEDOC",
      title: [
        "Build the future of ",
        "connected healthcare with us."
      ],
      body: "SELEDOC welcomes companies, institutions and prospective partners to explore collaboration within the digital healthcare ecosystem we are building.",
      tiles: [
        {
          title: "Connected healthcare ecosystem",
          body: "One parent platform with three apps."
        },
        {
          title: "Digital healthcare innovation",
          body: "Telemedicine guides the platform’s development."
        },
        {
          title: "Partnership opportunities",
          body: "Open to exploring ways to work together."
        },
        {
          title: "A broader ecosystem vision",
          body: "Health, beauty, wellness and telemedicine moving in one direction."
        }
      ],
      cta: "Discuss Partnership",
      photoAlt: "A team meeting in front of a digital healthcare display"
    },
    glance: {
      eyebrow: "SELEDOC at a Glance",
      title: [
        "One ecosystem, ",
        "at a glance"
      ],
      body: "A quick look at how SELEDOC brings digital healthcare together under one umbrella.",
      stats: [
        {
          value: "1",
          title: "Parent platform",
          body: "The umbrella for telemedicine and online doctor consultations."
        },
        {
          value: "3",
          title: "Apps under one umbrella",
          body: "Each one brings its own kind of intelligence."
        },
        {
          value: "4",
          title: "Areas, one vision",
          body: "Moving together toward connected digital healthcare."
        }
      ],
      fields: [
        "Health",
        "Beauty",
        "Wellness",
        "Telemedicine"
      ],
      status: "In development"
    },
    faq: {
      eyebrow: "SELEDOC Q&A",
      title: [
        "Frequently Asked ",
        "Questions"
      ],
      cta: "Contact Us",
      items: [
        {
          question: "What is SELEDOC?",
          answer: "SELEDOC is a telemedicine platform in development to provide a connected digital healthcare experience, from online doctor consultations to supporting health services."
        },
        {
          question: "What services are available on SELEDOC?",
          answer: "Telemedicine and online doctor consultations are the focus of SELEDOC’s development. Service details and availability will be announced as the platform develops."
        },
        {
          question: "Who can use SELEDOC?",
          answer: "SELEDOC’s vision centers on individuals who want to explore health, beauty and wellness within one digital ecosystem. Service availability will be announced as the platform develops."
        },
        {
          question: "How can I partner with SELEDOC?",
          answer: "SELEDOC welcomes discussions with companies, institutions and prospective partners. The official partnership contact channel is in preparation. General contact information is available in Stay Connected."
        },
        {
          question: "Can I use SELEDOC now?",
          answer: "SELEDOC is currently in development. Features, availability and service details will be announced as the platform develops."
        }
      ]
    },
    final: {
      eyebrow: "Join SELEDOC",
      title: [
        "Let’s build a ",
        "more connected",
        " healthcare future"
      ],
      body: "Discover the vision behind SELEDOC and explore a connected digital healthcare ecosystem.",
      primary: "Explore the Ecosystem",
      secondary: "Discuss Partnership",
      pending: "The official partnership contact channel is being prepared and will be announced soon.",
      photoAlt: "A doctor smiling while holding a tablet"
    },
    footer: footer({
      lang: 'en',
      socials: ['Seleris on Instagram', 'Seleris on LinkedIn', 'Seleris on TikTok'],
      tagline: 'Connecting healthcare intelligence, wellness, beauty, and telemedicine in one digital healthcare ecosystem.',
      companyLinks: ['About', 'Terms', 'Privacy', 'Security'],
      labels: {
        products: 'Products',
        company: 'Company',
        stayConnected: 'Stay Connected',
        phone: 'Phone',
        email: 'Email',
        getTheApp: 'Get The App',
        playStoreAlt: 'Get it on Google Play',
      },
      copyright: '© 2023 Seleris Asia Pacific Technology. All rights reserved',
    }),
  },
}

export function useContent() {
  return CONTENT[useLang()]
}
