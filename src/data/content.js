import { useLang } from '../i18n/lang'

export const SECTION_IDS = {
  hero: 'top',
  ecosystem: 'ecosystem',
  intelligence: 'intelligence',
  connect: 'connect',
  experience: 'experience',
  individuals: 'individuals',
  partners: 'partners',
  faq: 'faq',
  contact: 'contact',
}

const SELERIS = 'https://seleris.ai'

export const LINKS = {
  playStore: 'https://play.google.com/store/search?q=blooxia&c=apps',
  instagram: 'https://www.instagram.com/selerisindonesia/',
  linkedin: 'https://www.linkedin.com/company/seleris-meditekno-internasional-smi/',
  tiktok: 'https://www.tiktok.com/@selerisindonesia?lang=id-ID',
}

const COMPANY_HREFS = [`${SELERIS}/about/company`, `${SELERIS}/term-and-condition`, `${SELERIS}/privacy`, `${SELERIS}/security`]

function footer({ lang, tagline, companyLinks, socials, labels, disclaimer, copyright }) {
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
    playStore: `${LINKS.playStore}&hl=${lang}`,
    labels,
    disclaimer,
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
      cta: 'Diskusi Kemitraan',
    },
    apps: {
      selica: {
        positioning: 'Kecerdasan Kesehatan',
        tag: ['Skrining Kesehatan', 'Berbasis AI'],
        text: 'Platform kesehatan yang mengotomatiskan pemantauan kondisi pengguna dan memberikan wawasan preventif secara langsung.',
        visit: 'Kunjungi situs Selica',
        personAlt: 'Seorang pria memegang ponsel di depan wajahnya',
        screenAlt: 'Tampilan aplikasi Selica di tiga ponsel',
        sceneAlt: 'Dua ponsel dengan aplikasi Selica di atas alas batu',
      },
      selora: {
        positioning: 'Kecerdasan Kecantikan & Kesehatan',
        tag: ['Analisis Kulit', 'Berbasis AI'],
        text: 'Teknologi analisis wajah berbasis AI untuk kesehatan kulit yang membantu memahami karakteristik kulit melalui wawasan yang terukur dan personal bagi setiap pengguna.',
        visit: 'Kunjungi situs Selora',
        personAlt: 'Seorang perempuan tersenyum sambil menyentuh wajahnya',
        screenAlt: 'Dasbor hasil analisis kulit Selora di laptop',
        sceneAlt: 'Potret perempuan menghadap kamera',
      },
      selfit: {
        positioning: 'Kecerdasan Kebugaran',
        tag: ['Panduan Kebugaran', 'Berbasis AI'],
        text: 'Platform kebugaran berbasis AI yang membantu pengguna mengenali indikator kesehatan dan menemukan panduan personal yang sesuai kebutuhan masing-masing.',
        visit: 'Kunjungi situs SelFit+',
        personAlt: 'Seorang perempuan berjaket biru menatap ke atas',
        screenAlt: 'Laporan kebugaran SelFit+ di ponsel',
        sceneAlt: 'Potret perempuan berjaket biru di dalam lingkaran cahaya',
      },
    },
    hero: {
      eyebrow: 'Ekosistem SELEDOC',
      title: ['Layanan kesehatan,', 'terhubung tanpa batas.'],
      body: 'SELEDOC adalah ekosistem layanan kesehatan digital yang menaungi Selica, Selora, dan SelFit+, menghadirkan telemedisin dan konsultasi dokter online untuk kesehatan, kecantikan, dan kebugaran dalam satu platform terintegrasi.',
      primary: 'Jelajahi Ekosistem',
      secondary: 'Diskusi Kemitraan',
      photoAlt: 'Dokter berbincang dengan pasien di ruang konsultasi yang terang',
      call: { title: 'Konsultasi Online', note: 'Bersama Dokter' },
    },
    statement: {
      text: 'SELEDOC adalah platform telemedisin{consult} dan konsultasi dokter online. Di bawah payungnya, tiga aplikasi membawa kecerdasan yang berbeda untuk kesehatan, kecantikan, dan {fitness}kebugaran Anda.',
      status: 'Masih dalam pengembangan',
      note: 'Fitur, ketersediaan, dan detail layanan akan diumumkan seiring perkembangan platform.',
    },
    ecosystem: {
      title: 'Satu payung untuk tiga aplikasi',
      body: 'SELEDOC adalah platform induk yang menaungi Selica, Selora, dan SelFit+ dalam satu ekosistem kesehatan digital.',
      sceneLabel: 'Payung SELEDOC menaungi Selica, Selora, dan SelFit+',
      open: 'Lihat aplikasi',
    },
    showcase: {
      title: 'Kenali ketiga aplikasinya',
      body: 'Setiap aplikasi punya fokus dan identitasnya sendiri, semuanya di bawah naungan SELEDOC.',
      previous: 'Aplikasi sebelumnya',
      next: 'Aplikasi berikutnya',
      progress: 'Pilih aplikasi',
    },
    experience: {
      title: 'Konsultasi kesehatan, dibayangkan ulang untuk era digital',
      body: 'SELEDOC sedang dikembangkan sebagai platform telemedisin dan konsultasi dokter online, arah ekosistem ini menuju pengalaman kesehatan digital yang modern.',
      pillars: [
        { title: 'Telemedisin', body: 'Layanan kesehatan jarak jauh sebagai inti platform SELEDOC.' },
        { title: 'Konsultasi dokter online', body: 'Arah utama pengalaman yang sedang dibangun.' },
        { title: 'Payung ekosistem', body: 'Menaungi Selica, Selora, dan SelFit+ dalam satu visi.' },
      ],
      photoAlt: 'Dokter perempuan berjas putih berdiri di klinik yang terang',
    },
    individuals: {
      title: 'Kesehatan digital yang berpusat pada Anda',
      body: 'Visi SELEDOC sederhana: pengalaman kesehatan digital yang terhubung, dengan telemedisin sebagai bagiannya, sehingga perhatian pada kesehatan, kebugaran, dan kecantikan berada dalam satu ekosistem.',
      points: [
        { title: 'Visi yang terhubung', body: 'Satu ekosistem yang menyatukan beberapa sisi kesehatan Anda.' },
        { title: 'Telemedisin sebagai peran SELEDOC', body: 'Konsultasi dokter online adalah arah yang sedang dikembangkan.' },
        { title: 'Potensi akses yang lebih dekat', body: 'Kesehatan digital membuka peluang layanan yang terasa lebih dekat.' },
      ],
      cta: 'Kenali SELEDOC',
      homeAlt: 'Seorang perempuan menggunakan laptop di ruang tamu',
      pairAlt: 'Dokter dan pasien melihat tablet bersama',
    },
    connect: {
      title: ['Tiga kecerdasan,', 'satu payung.'],
      steps: [
        { title: 'Tiga keahlian', body: 'Selica, Selora, dan SelFit+ membawa fokusnya masing-masing: kesehatan, kecantikan, dan kebugaran.' },
        { title: 'Satu arah', body: 'Ketiganya berada di bawah SELEDOC dengan arah yang sama: kesehatan digital yang saling terhubung.' },
        { title: 'Telemedisin di pusatnya', body: 'SELEDOC menjadi platform induk untuk telemedisin dan konsultasi dokter online.' },
        { title: 'Satu pengalaman', body: 'Semuanya berpadu dalam satu visi pengalaman kesehatan digital.' },
      ],
    },
    business: {
      title: 'Bangun masa depan kesehatan yang terhubung bersama kami',
      body: 'Bagi perusahaan, institusi, dan calon mitra, SELEDOC membuka ruang diskusi untuk menjajaki kolaborasi dalam ekosistem kesehatan digital yang sedang kami bangun.',
      tiles: [
        { title: 'Ekosistem kesehatan terhubung', body: 'Satu platform induk dengan tiga aplikasi.' },
        { title: 'Inovasi kesehatan digital', body: 'Telemedisin sebagai arah pengembangan platform.' },
        { title: 'Visi ekosistem yang lebih luas', body: 'Kesehatan, kecantikan, kebugaran, dan telemedisin dalam satu arah.' },
        { title: 'Peluang kolaborasi', body: 'Terbuka untuk menjajaki kemungkinan kerja sama.' },
      ],
      cta: 'Diskusikan Kemitraan',
      photoAlt: 'Dua tenaga kesehatan berdiskusi di depan laptop',
    },
    faq: {
      title: 'Yang sering ditanyakan tentang SELEDOC',
      items: [
        {
          question: 'Apa itu SELEDOC?',
          answer: 'SELEDOC adalah platform telemedisin dan konsultasi dokter online yang menaungi tiga aplikasi: Selica, Selora, dan SelFit+.',
        },
        {
          question: 'Apa hubungan SELEDOC dengan Selica, Selora, dan SelFit+?',
          answer:
            'SELEDOC adalah platform induknya. Di bawahnya, Selica membawa kecerdasan kesehatan, Selora membawa kecerdasan kecantikan dan kesehatan, dan SelFit+ membawa kecerdasan kebugaran.',
        },
        {
          question: 'Apakah SELEDOC sudah bisa digunakan?',
          answer:
            'Belum. SELEDOC masih dalam tahap pengembangan. Fitur, ketersediaan, dan detail layanan akan diumumkan seiring perkembangan platform.',
        },
        {
          question: 'Di mana saya bisa mengenal ketiga aplikasinya?',
          answer: 'Selica, Selora, dan SelFit+ punya situs resmi masing-masing. Tautannya tersedia di bagian Aplikasi pada halaman ini.',
        },
        {
          question: 'Siapa yang dapat menjajaki kemitraan?',
          answer:
            'Perusahaan, institusi, dan calon mitra yang tertarik berkolaborasi dalam ekosistem kesehatan digital ini. Kanal kontak resminya sedang disiapkan.',
        },
      ],
    },
    final: {
      title: 'Mari membangun masa depan kesehatan yang lebih terhubung',
      body: 'Kenali visi di balik SELEDOC dan jelajahi ekosistem kesehatan digital yang saling terhubung.',
      primary: 'Jelajahi Ekosistem',
      secondary: 'Diskusikan Kemitraan',
      pending: 'Kanal kontak resmi untuk kemitraan sedang disiapkan dan akan diumumkan segera.',
      photoAlt: 'Dokter muda memegang tablet dan menatap ke depan sambil tersenyum',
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
      disclaimer:
        'SELEDOC masih dalam pengembangan. Foto orang di halaman ini bersifat ilustratif, dan tampilan aplikasi berasal dari situs resmi Selica, Selora, dan SelFit+.',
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
      cta: 'Discuss Partnership',
    },
    apps: {
      selica: {
        positioning: 'Healthcare Intelligence',
        tag: ['AI-Based', 'Health Screening'],
        text: 'A health platform that automates the monitoring of users’ conditions and delivers preventive insights in real time.',
        visit: 'Visit the Selica site',
        personAlt: 'A man holding a phone in front of his face',
        screenAlt: 'The Selica app shown on three phones',
        sceneAlt: 'Two phones running the Selica app on a stone plinth',
      },
      selora: {
        positioning: 'Beauty & Health Intelligence',
        tag: ['Beauty & Health', 'Intelligence'],
        text: 'AI-powered facial analysis technology for skin health that helps every user understand their skin characteristics through measurable, personalized insights.',
        visit: 'Visit the Selora site',
        personAlt: 'A smiling woman touching her face',
        screenAlt: 'The Selora skin analysis dashboard on a laptop',
        sceneAlt: 'Portrait of a woman facing the camera',
      },
      selfit: {
        positioning: 'Wellness Intelligence',
        tag: ['Wellness', 'Intelligence'],
        text: 'An AI-powered wellness platform that helps users recognize their health indicators and find personal guidance tailored to their own needs.',
        visit: 'Visit the SelFit+ site',
        personAlt: 'A woman in a blue jacket looking up',
        screenAlt: 'A SelFit+ wellness report on a phone',
        sceneAlt: 'Portrait of a woman in a blue jacket inside a ring of light',
      },
    },
    hero: {
      eyebrow: 'SELEDOC Ecosystem',
      title: ['Healthcare, connected', 'beyond boundaries.'],
      body: 'SELEDOC is a digital healthcare ecosystem and the umbrella for Selica, Selora and SelFit+, bringing telemedicine and online doctor consultation for health, beauty and wellness into one integrated platform.',
      primary: 'Explore the Ecosystem',
      secondary: 'Discuss Partnership',
      photoAlt: 'A doctor talking with a patient in a bright consultation room',
      call: { title: 'Online Consultation', note: 'With a Doctor' },
    },
    statement: {
      text: 'SELEDOC is a telemedicine{consult} and online doctor consultation platform. Under its umbrella, three apps each bring a different intelligence to your health, beauty, and {fitness}wellness.',
      status: 'Still in development',
      note: 'Features, availability and service details will be announced as the platform progresses.',
    },
    ecosystem: {
      title: 'One umbrella for three apps',
      body: 'SELEDOC is the parent platform that shelters Selica, Selora and SelFit+ in one digital healthcare ecosystem.',
      sceneLabel: 'The SELEDOC umbrella sheltering Selica, Selora and SelFit+',
      open: 'See the app',
    },
    showcase: {
      title: 'Meet the three apps',
      body: 'Each app has its own focus and identity, all under the SELEDOC umbrella.',
      previous: 'Previous app',
      next: 'Next app',
      progress: 'Choose an app',
    },
    experience: {
      title: 'Healthcare consultation, reimagined for a digital world',
      body: 'SELEDOC is being developed as a telemedicine and online doctor consultation platform, the ecosystem’s direction toward a modern digital healthcare experience.',
      pillars: [
        { title: 'Telemedicine', body: 'Remote healthcare as the core of the SELEDOC platform.' },
        { title: 'Online doctor consultation', body: 'The primary direction of the experience being built.' },
        { title: 'The ecosystem’s umbrella', body: 'Sheltering Selica, Selora and SelFit+ in one vision.' },
      ],
      photoAlt: 'A doctor in a white coat standing in a bright clinic',
    },
    individuals: {
      title: 'Digital healthcare, centred on you',
      body: 'SELEDOC’s vision is simple: a connected digital healthcare experience with telemedicine as part of it, so attention to health, wellness and beauty lives within one ecosystem.',
      points: [
        { title: 'A connected vision', body: 'One ecosystem bringing several sides of your health together.' },
        { title: 'Telemedicine as SELEDOC’s role', body: 'Online doctor consultation is the direction being developed.' },
        { title: 'The potential of closer access', body: 'Digital healthcare opens the possibility of care that feels closer.' },
      ],
      cta: 'Discover SELEDOC',
      homeAlt: 'A woman using a laptop in her living room',
      pairAlt: 'A doctor and a patient looking at a tablet together',
    },
    connect: {
      title: ['Three intelligences,', 'one umbrella.'],
      steps: [
        { title: 'Three areas of expertise', body: 'Selica, Selora and SelFit+ each bring their own focus: health, beauty and wellness.' },
        { title: 'One direction', body: 'All three sit under SELEDOC with a shared direction: connected digital healthcare.' },
        { title: 'Telemedicine at the centre', body: 'SELEDOC is the parent platform for telemedicine and online doctor consultation.' },
        { title: 'One experience', body: 'Everything comes together in one vision of digital healthcare.' },
      ],
    },
    business: {
      title: 'Shape the future of connected healthcare with us',
      body: 'For companies, institutions and prospective partners, SELEDOC opens the conversation on exploring collaboration within the digital healthcare ecosystem we are building.',
      tiles: [
        { title: 'Connected healthcare ecosystem', body: 'One parent platform with three apps.' },
        { title: 'Digital healthcare innovation', body: 'Telemedicine as the platform’s development direction.' },
        { title: 'A broader ecosystem vision', body: 'Healthcare, beauty, wellness and telemedicine in one direction.' },
        { title: 'Opportunities to collaborate', body: 'Open to exploring potential collaboration.' },
      ],
      cta: 'Discuss Partnership',
      photoAlt: 'Two healthcare professionals talking in front of a laptop',
    },
    faq: {
      title: 'What people ask about SELEDOC',
      items: [
        {
          question: 'What is SELEDOC?',
          answer: 'SELEDOC is a telemedicine and online doctor consultation platform that serves as the umbrella for three apps: Selica, Selora and SelFit+.',
        },
        {
          question: 'How is SELEDOC related to Selica, Selora and SelFit+?',
          answer:
            'SELEDOC is their parent platform. Under it, Selica brings healthcare intelligence, Selora brings beauty and health intelligence, and SelFit+ brings wellness intelligence.',
        },
        {
          question: 'Can I use SELEDOC now?',
          answer: 'Not yet. SELEDOC is still in development. Features, availability and service details will be announced as the platform progresses.',
        },
        {
          question: 'Where can I learn more about the three apps?',
          answer: 'Selica, Selora and SelFit+ each have their own official site. You will find the links in the Apps section of this page.',
        },
        {
          question: 'Who can explore a partnership?',
          answer:
            'Companies, institutions and prospective partners interested in collaborating within this digital healthcare ecosystem. The official contact channel is being prepared.',
        },
      ],
    },
    final: {
      title: 'Let’s build a more connected healthcare future',
      body: 'Discover the vision behind SELEDOC and explore a connected digital healthcare ecosystem.',
      primary: 'Explore the Ecosystem',
      secondary: 'Discuss Partnership',
      pending: 'The official partnership contact channel is being prepared and will be announced soon.',
      photoAlt: 'A young doctor holding a tablet and smiling as she looks ahead',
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
      disclaimer:
        'SELEDOC is still in development. Photos of people on this page are illustrative, and app screens come from the official Selica, Selora and SelFit+ sites.',
      copyright: '© 2023 Seleris Asia Pacific Technology. All rights reserved',
    }),
  },
}

export function useContent() {
  return CONTENT[useLang()]
}
