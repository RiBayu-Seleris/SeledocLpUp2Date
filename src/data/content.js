import { useLang } from '../i18n/lang'

const SELERIS = 'https://seleris.ai'

export const LINKS = {
  instagram: 'https://www.instagram.com/selerisindonesia/?igsh=MXJ1Y3c1ZnFtZGdhNA%3D%3D#',
  linkedin: 'https://www.linkedin.com/company/seleris-meditekno-internasional-smi/posts/?feedView=all',
  tiktok: 'https://www.tiktok.com/@selerisindonesia?lang=id-ID',
}

const COMPANY_HREFS = [`${SELERIS}/about/company`, `${SELERIS}/term-and-condition`, `${SELERIS}/privacy`, `${SELERIS}/security`]

function footer({ tagline, companyLinks, labels, disclaimer, copyright }) {
  return {
    legalName: 'PT Seleris Meditekno Internasional',
    tagline,
    products: [
      { label: "Credit Cover", href: "https://seleris.ai/product/credit-cover", icon: "credit-cover.webp", color: "#E84C7F" },
      { label: "Assure", href: "https://seleris.ai/product/assure", icon: "assure.webp", color: "#2AB857" },
      { label: "Shield", href: "https://seleris.ai/product/shield", icon: "shield.webp", color: "#2EC4B6" },
      { label: "Credit", href: "https://seleris.ai/product/seleris-credit", icon: "credit.webp", color: "#1485CB" },
      { label: "Selica", href: "https://seleriscare.ai/", icon: "care.webp", color: "#13B89C" },
      { label: "Drive", href: "https://selerisauto.ai", icon: "drive.webp", color: "#7CC417" },
      { label: "Proper", href: "https://lp-proper.seleris.ai", icon: "proper.webp", color: "#26DCA2" },
      { label: "Selfit+", href: "https://lp-selfit.seleris.ai/", icon: "selfit.webp", color: "#01A3E8" },
      { label: "Selora", href: "https://lp-selora.seleris.ai/", icon: "selora.webp", color: "#087BC1" },
      { label: "Aurora", href: "https://auroracare.ai/", icon: "aurora.webp", color: "#16D2A4" },
      { label: "Doctex", href: "https://doctex.id/", icon: "doctex.webp", color: "#4B1C8F" },
      { label: "Seledoc", href: null, icon: "seledoc.webp", color: "#0A54AB" },
    ],
    companyLinks: companyLinks.map((label, index) => ({ label, href: COMPANY_HREFS[index] })),
    offices: [
      {
        name: 'Seleris Asia Pacific Technology Pte.Ltd',
        address: '18 Robinson Road #15-01 Singapore 048547.',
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
    labels,
    disclaimer,
    copyright,
    socials: [
      { id: 'instagram', label: 'Instagram Seleris', href: LINKS.instagram },
      { id: 'linkedin', label: 'LinkedIn Seleris', href: LINKS.linkedin },
      { id: 'tiktok', label: 'TikTok Seleris', href: LINKS.tiktok },
    ],
  }
}

export const CONTENT = {
  id: {
    meta: {
      title: 'SELEDOC — Ekosistem Telemedisin & Kesehatan Digital Terintegrasi',
      description: 'Kenali SELEDOC, platform telemedisin dalam pengembangan yang menaungi Selica, Selora, dan SelFit+.',
    },
    ui: {
      skip: 'Lewati ke konten utama',
      mainNav: 'Navigasi utama',
      openMenu: 'Buka menu',
      closeMenu: 'Tutup menu',
      changeLanguage: 'Ganti bahasa',
      backToTop: 'SELEDOC, kembali ke atas',
      concept: 'Ilustrasi konsep',
      inDevelopment: 'Dalam pengembangan',
    },
    nav: {
      items: [
        { href: '#ecosystem', label: 'Ekosistem' },
        { href: '#intelligence', label: 'Aplikasi' },
        { href: '#experience', label: 'Telemedisin' },
        { href: '#individuals', label: 'Individu' },
        { href: '#partners', label: 'Bisnis' },
      ],
      cta: 'Kemitraan',
    },
    hero: {
      kicker: 'Platform telemedisin terintegrasi',
      titleLead: 'Kesehatan digital,',
      titleAccent: 'saling terhubung.',
      body: 'SELEDOC menghubungkan konsultasi dokter online dengan Selica, Selora, dan SelFit+ dalam satu ekosistem kesehatan digital.',
      primary: 'Jelajahi Ekosistem',
      secondary: 'Peluang Kemitraan',
    },
    ecosystem: {
      kicker: 'Ekosistem SELEDOC',
      title: 'Satu platform, tiga aplikasi.',
      body: 'SELEDOC menaungi Selica, Selora, dan SelFit+. Pilih aplikasi untuk melihat perannya dalam ekosistem.',
      parent: 'Platform induk',
      role: 'Telemedisin & konsultasi dokter online',
      apps: 'Aplikasi dalam ekosistem SELEDOC',
      scrollGuide: 'Gulir untuk merangkai ekosistem',
      explore: 'Kenali',
    },
    intelligence: { kicker: 'Aplikasi dalam ekosistem', title: 'Tiga fokus, satu ekosistem.' },
    products: {
      selica: {
        positioning: 'Healthcare Intelligence',
        intro: 'berfokus pada kesehatan.',
        body: 'Selica membawa fokus kecerdasan kesehatan ke dalam ekosistem SELEDOC.',
      },
      selora: {
        positioning: 'Beauty & Health Intelligence',
        intro: 'berfokus pada kecantikan dan kesehatan.',
        body: 'Selora membawa fokus kecantikan dan kesehatan ke dalam ekosistem SELEDOC.',
      },
      selfit: {
        positioning: 'Wellness Intelligence',
        intro: 'berfokus pada wellness.',
        body: 'SelFit+ membawa fokus kebugaran dan kesejahteraan ke dalam ekosistem SELEDOC.',
      },
    },
    experience: {
      kicker: 'Telemedisin',
      title: 'Konsultasi dokter online dalam satu ekosistem.',
      body: 'SELEDOC sedang dikembangkan untuk menghubungkan konsultasi dokter online dengan ekosistem Selica, Selora, dan SelFit+.',
      pending: 'Detail layanan dan ketersediaannya akan diumumkan seiring perkembangan platform.',
      alt: 'Ilustrasi seorang pasien sedang berkonsultasi dengan dokter melalui layar.',
    },
    individuals: {
      kicker: 'Untuk individu',
      title: 'Kesehatan digital yang lebih dekat.',
      body: 'SELEDOC membawa kesehatan, kecantikan, wellness, dan telemedisin ke dalam satu visi pengalaman kesehatan digital.',
      cta: 'Kenali arah layanan',
    },
    business: {
      kicker: 'Untuk bisnis & mitra',
      title: 'Jajaki kemitraan bersama SELEDOC.',
      body: 'Kami membuka ruang diskusi bagi perusahaan, institusi, dan calon mitra yang ingin menjajaki kolaborasi dalam ekosistem kesehatan digital.',
      topics: [
        { title: 'Ekosistem terintegrasi', body: 'Tiga aplikasi dengan fokus kesehatan, kecantikan, dan wellness.', icon: 'network' },
        { title: 'Pengembangan telemedisin', body: 'Konsultasi dokter online menjadi arah pengembangan platform.', icon: 'video' },
        { title: 'Peluang kolaborasi', body: 'Ruang diskusi untuk menjajaki kemungkinan kerja sama.', icon: 'handshake' },
      ],
      cta: 'Lihat informasi kemitraan',
    },
    final: {
      title: 'Mari tetap terhubung.',
      body: 'Kenali ekosistem SELEDOC dan jajaki peluang kerja sama.',
      primary: 'Jelajahi Ekosistem',
      secondary: 'Diskusikan Kemitraan',
      pending: 'Kanal resmi untuk kemitraan sedang disiapkan dan akan diumumkan seiring perkembangan platform.',
    },
    footer: footer({
      tagline: "Mentransformasi industri asuransi dan industri kesehatan agar lebih efisien, akurat, dan dapat diakses oleh semua orang.",
      companyLinks: ["Tentang", "Syarat & Ketentuan", "Kebijakan Privasi", "Keamanan"],
      labels: {"products": "Produk", "company": "Perusahaan", "stayConnected": "Tetap Terhubung", "phone": "Telepon", "email": "Email", "getApp": "Unduh Aplikasi"},
      copyright: "© 2023 Seleris Asia Pacific Technology. Seluruh hak cipta dilindungi",
      disclaimer: 'SELEDOC sedang dalam pengembangan. Visual di halaman ini menggambarkan konsep produk.',
    }),
  },
  en: {
    meta: {
      title: 'SELEDOC — Integrated Telemedicine & Digital Healthcare Ecosystem',
      description: 'Discover SELEDOC, a telemedicine platform in development that brings together Selica, Selora, and SelFit+.',
    },
    ui: {
      skip: 'Skip to main content',
      mainNav: 'Main navigation',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      changeLanguage: 'Change language',
      backToTop: 'SELEDOC, back to top',
      concept: 'Concept illustration',
      inDevelopment: 'In development',
    },
    nav: {
      items: [
        { href: '#ecosystem', label: 'Ecosystem' },
        { href: '#intelligence', label: 'Applications' },
        { href: '#experience', label: 'Telemedicine' },
        { href: '#individuals', label: 'Individuals' },
        { href: '#partners', label: 'Business' },
      ],
      cta: 'Partnerships',
    },
    hero: {
      kicker: 'Integrated telemedicine platform',
      titleLead: 'Digital healthcare,',
      titleAccent: 'connected.',
      body: 'SELEDOC connects online doctor consultations with Selica, Selora, and SelFit+ in one digital healthcare ecosystem.',
      primary: 'Explore the Ecosystem',
      secondary: 'Partnership Opportunities',
    },
    ecosystem: {
      kicker: 'The SELEDOC ecosystem',
      title: 'One platform, three applications.',
      body: 'SELEDOC brings together Selica, Selora, and SelFit+. Select an application to see its role in the ecosystem.',
      parent: 'Parent platform',
      role: 'Telemedicine & online doctor consultation',
      apps: 'Applications in the SELEDOC ecosystem',
      scrollGuide: 'Scroll to assemble the ecosystem',
      explore: 'Discover',
    },
    intelligence: { kicker: 'Ecosystem applications', title: 'Three areas of focus, one ecosystem.' },
    products: {
      selica: {
        positioning: 'Healthcare Intelligence',
        intro: 'focuses on healthcare.',
        body: 'Selica brings a focus on healthcare intelligence to the SELEDOC ecosystem.',
      },
      selora: {
        positioning: 'Beauty & Health Intelligence',
        intro: 'focuses on beauty and health.',
        body: 'Selora brings a focus on beauty and health to the SELEDOC ecosystem.',
      },
      selfit: {
        positioning: 'Wellness Intelligence',
        intro: 'focuses on wellness.',
        body: 'SelFit+ brings a focus on fitness and well-being to the SELEDOC ecosystem.',
      },
    },
    experience: {
      kicker: 'Telemedicine',
      title: 'Online doctor consultation in one ecosystem.',
      body: 'SELEDOC is being developed to connect online doctor consultations with the ecosystem of Selica, Selora, and SelFit+.',
      pending: 'Service details and availability will be announced as the platform develops.',
      alt: 'Illustration of a patient consulting a doctor on a screen.',
    },
    individuals: {
      kicker: 'For individuals',
      title: 'Bringing digital healthcare closer.',
      body: 'SELEDOC brings healthcare, beauty, wellness, and telemedicine together in a vision for digital healthcare.',
      cta: 'Explore our telemedicine vision',
    },
    business: {
      kicker: 'For businesses & partners',
      title: 'Explore a partnership with SELEDOC.',
      body: 'We welcome conversations with companies, institutions, and prospective partners interested in collaborating within our digital healthcare ecosystem.',
      topics: [
        { title: 'An integrated ecosystem', body: 'Three applications focused on healthcare, beauty, and wellness.', icon: 'network' },
        { title: 'Telemedicine development', body: 'Online doctor consultation is central to the platform’s development.', icon: 'video' },
        { title: 'Opportunities to collaborate', body: 'A conversation to explore potential ways to work together.', icon: 'handshake' },
      ],
      cta: 'View partnership information',
    },
    final: {
      title: 'Let’s stay connected.',
      body: 'Discover the SELEDOC ecosystem and explore opportunities to work together.',
      primary: 'Explore the Ecosystem',
      secondary: 'Discuss Partnership',
      pending: 'The official partnership contact channel will be announced as the platform develops.',
    },
    footer: footer({
      tagline: "Transform the insurance and healthcare industries by making them more efficient, accurate, and accessible for everyone.",
      companyLinks: ["About", "Terms", "Privacy", "Security"],
      labels: {"products": "Products", "company": "Company", "stayConnected": "Stay Connects", "phone": "Phone", "email": "Email", "getApp": "Get The App"},
      copyright: "© 2023 Seleris Asia Pacific Technology. All rights reserved",
      disclaimer: 'SELEDOC is in development. Visuals on this page illustrate the product concept.',
    }),
  },
}

export function useContent() {
  return CONTENT[useLang()]
}
