import { useLang } from '../i18n/lang'

export const SECTION_IDS = {
  hero: 'top',
  ecosystem: 'ecosystem',
  intelligence: 'intelligence',
  connect: 'connect',
  experience: 'experience',
  individuals: 'individuals',
  partners: 'partners',
  contact: 'contact',
}

const POSITIONING = {
  selica: 'Healthcare Intelligence',
  selora: 'Beauty & Health Intelligence',
  selfit: 'Wellness Intelligence',
}

const SELERIS = 'https://seleris.ai'

export const LINKS = {
  playStore: 'https://play.google.com/store/search?q=blooxia&c=apps&hl=id',
  instagram: 'https://www.instagram.com/selerisindonesia/',
  linkedin: 'https://www.linkedin.com/company/seleris-meditekno-internasional-smi/',
  tiktok: 'https://www.tiktok.com/@selerisindonesia?lang=id-ID',
}

const COMPANY_HREFS = [`${SELERIS}/about/company`, `${SELERIS}/term-and-condition`, `${SELERIS}/privacy`, `${SELERIS}/security`]

function footer({ tagline, companyLinks, labels, disclaimer, copyright }) {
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
      { label: 'Seledoc', href: null, icon: 'seledoc.webp', color: '#0A54AB' },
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
    playStore: LINKS.playStore,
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
    },
    ui: {
      skip: 'Lewati ke konten utama',
      mainNav: 'Navigasi utama',
      openMenu: 'Buka menu',
      closeMenu: 'Tutup menu',
      changeLanguage: 'Ganti bahasa',
      backToTop: 'SELEDOC, kembali ke atas',
      logoAlt: 'SELEDOC — AI Teleconsultation & Telemedicine',
      concept: 'Ilustrasi konsep',
      inDevelopment: 'Dalam pengembangan',
      visitSite: 'Kunjungi situs',
      opensNewTab: '(membuka tab baru)',
    },
    nav: {
      items: [
        { href: '#ecosystem', label: 'Ekosistem' },
        { href: '#intelligence', label: 'Produk' },
        { href: '#experience', label: 'Telemedisin' },
        { href: '#individuals', label: 'Untuk Individu' },
        { href: '#partners', label: 'Untuk Bisnis' },
      ],
      cta: 'Diskusi Kemitraan',
    },
    products: {
      seledoc: {
        positioning: 'Telemedisin & Konsultasi Dokter Online',
        intro: 'SELEDOC adalah platform telemedisin dan konsultasi dokter online yang menaungi Selica, Selora, dan SelFit+.',
        focus: 'Telemedisin · Konsultasi',
      },
      selica: {
        positioning: POSITIONING.selica,
        intro: 'Selica menghadirkan kecerdasan kesehatan di bawah naungan SELEDOC.',
        focus: 'Kesehatan',
      },
      selora: {
        positioning: POSITIONING.selora,
        intro: 'Selora menghadirkan kecerdasan kecantikan dan kesehatan di bawah naungan SELEDOC.',
        focus: 'Kecantikan · Kesehatan',
      },
      selfit: {
        positioning: POSITIONING.selfit,
        intro: 'SelFit+ menghadirkan kecerdasan wellness di bawah naungan SELEDOC.',
        focus: 'Wellness',
      },
    },
    hero: {
      status: 'Dalam pengembangan · Pengenalan produk',
      kicker: 'Ekosistem Telemedisin & Kesehatan Digital Terintegrasi',
      titleLead: 'Layanan Kesehatan,',
      titleAccent: 'Terhubung Tanpa Batas.',
      body: 'Kenali ekosistem kesehatan digital yang menyatukan kecerdasan kesehatan, wellness, kecantikan, dan telemedisin dalam satu visi.',
      primary: 'Jelajahi Ekosistem Kami',
      secondary: 'Peluang Kemitraan',
      phoneTitle: 'Konsultasi Dokter Online',
      phoneSub: 'Telemedisin',
      doctor: 'Dokter',
      you: 'Anda',
      hub: 'Ekosistem SELEDOC',
      hubSub: '1 platform, 3 aplikasi',
    },
    ecosystem: {
      kicker: '02 — Ekosistem',
      title: 'Satu Ekosistem Kesehatan yang Saling Terhubung',
      body: 'SELEDOC adalah platform induk yang menaungi Selica, Selora, dan SelFit+ dalam satu ekosistem kesehatan digital. Pilih salah satu untuk melihat tempatnya.',
      hint: 'Arahkan atau ketuk tiap produk',
      role: 'Peran dalam ekosistem',
      core: 'Platform induk',
      member: 'Di bawah naungan SELEDOC',
      mapLabel: 'Peta ekosistem SELEDOC',
    },
    intelligence: {
      kicker: '03 — Platform & Aplikasi',
      title: 'Satu Platform, Tiga Kecerdasan',
      body: 'SELEDOC adalah platform induk yang menaungi Selica, Selora, dan SelFit+. Setiap aplikasi membawa fokus kecerdasannya sendiri di bawah satu naungan.',
      focus: 'Fokus',
      parent: 'Platform induk',
      houses: 'Menaungi tiga aplikasi',
    },
    connect: {
      kicker: '04 — Cara Ekosistem Terhubung',
      title: 'Dari Empat Identitas Menjadi Satu Pengalaman',
      disclaimer: 'Ilustrasi konseptual tentang visi ekosistem — bukan gambaran arsitektur teknis.',
      steps: [
        {
          title: 'Empat identitas',
          body: 'Selica, Selora, SelFit+, dan SELEDOC masing-masing berdiri dengan fokusnya sendiri: kesehatan, kecantikan, wellness, dan telemedisin.',
        },
        {
          title: 'Satu visi bersama',
          body: 'Keempatnya dipertemukan dalam satu ekosistem dengan arah yang sama: kesehatan digital yang saling terhubung.',
        },
        {
          title: 'Telemedisin di pusatnya',
          body: 'SELEDOC berada di pusat ekosistem sebagai platform telemedisin dan konsultasi dokter online.',
        },
        {
          title: 'Satu pengalaman yang terhubung',
          body: 'Kecerdasan kesehatan, kecantikan, dan wellness berpadu dengan telemedisin dalam satu visi pengalaman kesehatan digital.',
        },
      ],
    },
    experience: {
      kicker: '05 — Pengalaman Layanan Kesehatan',
      title: 'Konsultasi Kesehatan, Dibayangkan Ulang untuk Era Digital',
      body: 'SELEDOC sedang dikembangkan sebagai platform telemedisin dan konsultasi dokter online — arah ekosistem ini menuju pengalaman kesehatan digital yang modern.',
      pillars: [
        { title: 'Telemedisin', body: 'Layanan kesehatan jarak jauh sebagai inti platform SELEDOC.' },
        { title: 'Konsultasi dokter online', body: 'Arah utama pengalaman yang sedang dibangun.' },
        { title: 'Bagian dari ekosistem', body: 'Berdiri bersama Selica, Selora, dan SelFit+ dalam satu visi.' },
      ],
      statusTitle: 'Status: dalam pengembangan',
      statusBody: 'Fitur, ketersediaan, dan detail layanan akan diumumkan seiring perkembangan platform.',
      screenTitle: 'Ruang konsultasi',
      screenDoctor: 'Dokter',
      screenYou: 'Anda',
      screenNote: 'Antarmuka ilustratif',
    },
    individuals: {
      kicker: '06 — Untuk Individu',
      title: 'Kesehatan Digital yang Berpusat pada Anda',
      body: 'Visi SELEDOC sederhana: pengalaman kesehatan digital yang terhubung, dengan telemedisin sebagai bagiannya — sehingga perhatian pada kesehatan, wellness, dan kecantikan berada dalam satu ekosistem.',
      points: [
        { title: 'Visi yang terhubung', body: 'Satu ekosistem yang menyatukan beberapa sisi kesehatan Anda.' },
        { title: 'Telemedisin sebagai peran SELEDOC', body: 'Konsultasi dokter online adalah arah yang sedang dikembangkan.' },
        { title: 'Potensi akses yang lebih dekat', body: 'Kesehatan digital membuka peluang layanan yang terasa lebih dekat.' },
      ],
      cta: 'Kenali SELEDOC',
      you: 'Anda',
      rings: ['Kesehatan', 'Kecantikan', 'Wellness', 'Telemedisin'],
    },
    business: {
      kicker: '07 — Untuk Bisnis & Mitra',
      title: 'Bangun Masa Depan Kesehatan yang Terhubung Bersama Kami',
      body: 'Bagi perusahaan, institusi, dan calon mitra, SELEDOC membuka ruang diskusi untuk menjajaki kolaborasi dalam ekosistem kesehatan digital yang sedang kami bangun.',
      cards: [
        { title: 'Ekosistem kesehatan terhubung', body: 'Satu platform induk dengan tiga aplikasi.' },
        { title: 'Inovasi kesehatan digital', body: 'Telemedisin sebagai arah pengembangan platform.' },
        { title: 'Visi ekosistem yang lebih luas', body: 'Kesehatan, kecantikan, wellness, dan telemedisin dalam satu arah.' },
        { title: 'Peluang kolaborasi', body: 'Terbuka untuk menjajaki kemungkinan kerja sama.' },
      ],
      cta: 'Diskusikan Kemitraan',
    },
    final: {
      title: 'Mari Membangun Masa Depan Kesehatan yang Lebih Terhubung.',
      body: 'Kenali visi di balik SELEDOC dan jelajahi ekosistem kesehatan digital yang saling terhubung.',
      primary: 'Jelajahi Ekosistem',
      secondary: 'Diskusikan Kemitraan',
      pending: 'Kanal kontak resmi untuk kemitraan sedang disiapkan dan akan diumumkan segera.',
    },
    footer: footer({
      tagline:
        'Menghubungkan kecerdasan kesehatan, wellness, kecantikan, dan telemedisin dalam satu ekosistem kesehatan digital.',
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
      disclaimer:
        'Seluruh visual antarmuka di halaman ini merupakan ilustrasi konsep dan tidak mewakili fitur yang sudah tersedia.',
      copyright: '© 2023 Seleris Asia Pacific Technology. Seluruh hak cipta dilindungi',
    }),
  },
  en: {
    meta: {
      title: 'SELEDOC — Integrated Telemedicine & Digital Healthcare Ecosystem',
    },
    ui: {
      skip: 'Skip to main content',
      mainNav: 'Main navigation',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      changeLanguage: 'Change language',
      backToTop: 'SELEDOC, back to top',
      logoAlt: 'SELEDOC — AI Teleconsultation & Telemedicine',
      concept: 'Concept visual',
      inDevelopment: 'In development',
      visitSite: 'Visit site',
      opensNewTab: '(opens in a new tab)',
    },
    nav: {
      items: [
        { href: '#ecosystem', label: 'Ecosystem' },
        { href: '#intelligence', label: 'Products' },
        { href: '#experience', label: 'Telemedicine' },
        { href: '#individuals', label: 'For Individuals' },
        { href: '#partners', label: 'For Business' },
      ],
      cta: 'Discuss Partnership',
    },
    products: {
      seledoc: {
        positioning: 'Telemedicine & Online Doctor Consultation',
        intro: 'SELEDOC is the telemedicine and online doctor consultation platform that is home to Selica, Selora and SelFit+.',
        focus: 'Telemedicine · Consultation',
      },
      selica: {
        positioning: POSITIONING.selica,
        intro: 'Selica brings healthcare intelligence under the SELEDOC umbrella.',
        focus: 'Healthcare',
      },
      selora: {
        positioning: POSITIONING.selora,
        intro: 'Selora brings beauty and health intelligence under the SELEDOC umbrella.',
        focus: 'Beauty · Health',
      },
      selfit: {
        positioning: POSITIONING.selfit,
        intro: 'SelFit+ brings wellness intelligence under the SELEDOC umbrella.',
        focus: 'Wellness',
      },
    },
    hero: {
      status: 'In development · Product introduction',
      kicker: 'Integrated Telemedicine & Digital Healthcare Ecosystem',
      titleLead: 'Healthcare,',
      titleAccent: 'Connected Beyond Boundaries.',
      body: 'Discover a connected digital healthcare ecosystem bringing together healthcare intelligence, wellness, beauty, and telemedicine in one vision.',
      primary: 'Explore Our Ecosystem',
      secondary: 'Partnership Opportunities',
      phoneTitle: 'Online Doctor Consultation',
      phoneSub: 'Telemedicine',
      doctor: 'Doctor',
      you: 'You',
      hub: 'SELEDOC Ecosystem',
      hubSub: '1 platform, 3 apps',
    },
    ecosystem: {
      kicker: '02 — Ecosystem',
      title: 'A Connected Healthcare Ecosystem',
      body: 'SELEDOC is the parent platform that is home to Selica, Selora and SelFit+ in one digital healthcare ecosystem. Select one to see its place within it.',
      hint: 'Hover or tap each product',
      role: 'Role in the ecosystem',
      core: 'Parent platform',
      member: 'Under the SELEDOC umbrella',
      mapLabel: 'SELEDOC ecosystem map',
    },
    intelligence: {
      kicker: '03 — Platform & Apps',
      title: 'One Platform, Three Intelligences',
      body: 'SELEDOC is the parent platform for Selica, Selora and SelFit+. Each app brings its own focus of intelligence under one roof.',
      focus: 'Focus',
      parent: 'Parent platform',
      houses: 'Home to three apps',
    },
    connect: {
      kicker: '04 — How the Ecosystem Connects',
      title: 'From Four Identities to One Experience',
      disclaimer: 'A conceptual illustration of the ecosystem vision — not a technical architecture.',
      steps: [
        {
          title: 'Four identities',
          body: 'Selica, Selora, SelFit+ and SELEDOC each stand with their own focus: healthcare, beauty, wellness and telemedicine.',
        },
        {
          title: 'One shared vision',
          body: 'All four are brought together in one ecosystem with a shared direction: connected digital healthcare.',
        },
        {
          title: 'Telemedicine at the centre',
          body: 'SELEDOC sits at the centre of the ecosystem as its telemedicine and online doctor consultation platform.',
        },
        {
          title: 'One connected experience',
          body: 'Healthcare, beauty and wellness intelligence come together with telemedicine in one vision of digital healthcare.',
        },
      ],
    },
    experience: {
      kicker: '05 — Healthcare Experience',
      title: 'Healthcare Consultation, Reimagined for a Digital World',
      body: 'SELEDOC is being developed as a telemedicine and online doctor consultation platform — the ecosystem’s direction toward a modern digital healthcare experience.',
      pillars: [
        { title: 'Telemedicine', body: 'Remote healthcare as the core of the SELEDOC platform.' },
        { title: 'Online doctor consultation', body: 'The primary direction of the experience being built.' },
        { title: 'Part of an ecosystem', body: 'Standing alongside Selica, Selora and SelFit+ in one vision.' },
      ],
      statusTitle: 'Status: in development',
      statusBody: 'Features, availability and service details will be announced as the platform progresses.',
      screenTitle: 'Consultation room',
      screenDoctor: 'Doctor',
      screenYou: 'You',
      screenNote: 'Illustrative interface',
    },
    individuals: {
      kicker: '06 — For Individuals',
      title: 'Digital Healthcare, Centred on You',
      body: 'SELEDOC’s vision is simple: a connected digital healthcare experience with telemedicine as part of it — so attention to health, wellness and beauty lives within one ecosystem.',
      points: [
        { title: 'A connected vision', body: 'One ecosystem bringing several sides of your health together.' },
        { title: 'Telemedicine as SELEDOC’s role', body: 'Online doctor consultation is the direction being developed.' },
        { title: 'The potential of closer access', body: 'Digital healthcare opens the possibility of care that feels closer.' },
      ],
      cta: 'Discover SELEDOC',
      you: 'You',
      rings: ['Healthcare', 'Beauty', 'Wellness', 'Telemedicine'],
    },
    business: {
      kicker: '07 — For Business & Partners',
      title: 'Shape the Future of Connected Healthcare With Us',
      body: 'For companies, institutions and prospective partners, SELEDOC opens the conversation on exploring collaboration within the digital healthcare ecosystem we are building.',
      cards: [
        { title: 'Connected healthcare ecosystem', body: 'One parent platform with three apps.' },
        { title: 'Digital healthcare innovation', body: 'Telemedicine as the platform’s development direction.' },
        { title: 'A broader ecosystem vision', body: 'Healthcare, beauty, wellness and telemedicine in one direction.' },
        { title: 'Opportunities to collaborate', body: 'Open to exploring potential collaboration.' },
      ],
      cta: 'Discuss Partnership',
    },
    final: {
      title: 'Let’s Build a More Connected Healthcare Future.',
      body: 'Discover the vision behind SELEDOC and explore a connected digital healthcare ecosystem.',
      primary: 'Explore the Ecosystem',
      secondary: 'Discuss Partnership',
      pending: 'The official partnership contact channel is being prepared and will be announced soon.',
    },
    footer: footer({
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
      disclaimer:
        'All interface visuals on this page are concept illustrations and do not represent features that are currently available.',
      copyright: '© 2023 Seleris Asia Pacific Technology. All rights reserved',
    }),
  },
}

export function useContent() {
  return CONTENT[useLang()]
}
