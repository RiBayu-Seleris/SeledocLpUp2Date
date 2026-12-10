import { useLang } from '../i18n/lang'

const navIds = ['top', 'ecosystem', 'how-it-works', 'services', 'partners']

export const COMPANY = {
  name: 'PT Seleris Meditekno Internasional',
  email: 'info@seleris.ai',
  phone: '+62 (21) 7883 5193',
  address: 'Graha SMI, Jl. Raya Ragunan No. 29 A, Jakarta Selatan, Indonesia 12540',
  map: 'https://maps.app.goo.gl/ywhqmCdfhGod9Mps6',
  privacy: 'https://seleris.ai/privacy',
  terms: 'https://seleris.ai/term-and-condition',
  socials: [
    { id: 'instagram', label: 'Instagram Seleris', href: 'https://www.instagram.com/selerisindonesia/' },
    { id: 'linkedin', label: 'LinkedIn Seleris', href: 'https://www.linkedin.com/company/seleris-meditekno-internasional-smi/posts/?feedView=all' },
    { id: 'tiktok', label: 'TikTok Seleris', href: 'https://www.tiktok.com/@selerisindonesia?lang=id-ID' },
  ],
}

export const CONTENT = {
  id: {
    meta: {
      title: 'SELEDOC | Platform Telemedisin dan Kesehatan Terintegrasi',
      description: 'SELEDOC menghubungkan skrining SELICA, analisis SELORA, dan pemantauan SELFIT+ dengan konsultasi medis serta perawatan berkelanjutan.',
      locale: 'id_ID',
    },
    ui: {
      skip: 'Lewati ke konten utama', mainNav: 'Navigasi utama', openMenu: 'Buka menu',
      closeMenu: 'Tutup menu', changeLanguage: 'Ganti bahasa', backToTop: 'SELEDOC, kembali ke beranda',
      concept: 'Ilustrasi konsep', illustration: 'Foto ilustratif', primary: 'Kenali SELEDOC',
      partner: 'Jalin Kemitraan', official: 'Kunjungi situs resmi', next: 'Lihat perjalanan layanan',
    },
    nav: { labels: ['Beranda', 'Ekosistem', 'Cara Kerja', 'Layanan', 'Kemitraan'] },
    hero: {
      label: 'AI Teleconsultation & Telemedicine',
      lead: 'Tiga Kecerdasan.',
      accent: 'Satu Platform Kesehatan Terintegrasi.',
      body: 'Menghubungkan kecerdasan kesehatan, kecantikan, dan kebugaran dengan konsultasi medis serta perawatan berkelanjutan dalam satu platform terintegrasi.',
      physician: 'Dokter di ruang konsultasi dengan pencahayaan alami.',
      platform: 'Aplikasi dalam ekosistem SELEDOC',
      consultation: 'Konsultasi dokter', insight: 'Hasil terintegrasi', followup: 'Tindak lanjut', you: 'Anda',
    },
    ecosystem: {
      label: 'Ekosistem SELEDOC', title: 'Satu Platform. Tiga Aplikasi Cerdas.',
      body: 'SELICA, SELORA, dan SELFIT+ membawa wawasan dari tiga bidang ke SELEDOC, tempat hasilnya dapat ditinjau bersama dokter.',
      parent: 'Platform kesehatan terintegrasi', link: 'Hasil & rekomendasi',
      pause: 'Jeda orbit', resume: 'Putar orbit',
      platforms: [
        { role: 'Kecerdasan Kesehatan', position: 'Kecerdasan Kesehatan', body: 'Skrining kesehatan berbasis kamera membantu mengenali risiko yang dapat dibahas lebih lanjut bersama dokter.', features: ['Skrining kesehatan dengan rPPG', 'Analisis risiko penyakit', 'Hasil dan rekomendasi terhubung ke SELEDOC'] },
        { role: 'Kecerdasan Kecantikan & Kesehatan', position: 'Kecerdasan Kecantikan & Kesehatan', body: 'Analisis wajah dan kulit memberi konteks untuk konsultasi estetika atau dermatologi melalui SELEDOC.', features: ['Analisis wajah dan kulit', 'Skor kesehatan dan kebugaran', 'Konsultasi estetika dan dermatologi'] },
        { role: 'Kecerdasan Kebugaran', position: 'Kecerdasan Kebugaran', body: 'Pantau kebiasaan sehari-hari dan gunakan wawasan kebugaran sebagai bahan diskusi bersama dokter jika diperlukan.', features: ['Pemantauan gaya hidup dan aktivitas', 'Skor kebugaran', 'Rekomendasi terhubung ke SELEDOC'] },
      ],
    },
    journey: {
      label: 'Cara kerja', title: 'Dari Kecerdasan Menuju Perawatan Terintegrasi.',
      body: 'Mulai dari skrining dan pahami langkah berikutnya bersama dokter.',
      note: 'Hasil analisis membantu diskusi dengan dokter. Diagnosis dan keputusan medis ditentukan oleh dokter.',
      steps: [
        { title: 'Skrining & Analisis', short: 'Skrining', body: 'Mulai dengan skrining kesehatan di SELICA, analisis kulit di SELORA, atau pemantauan aktivitas di SELFIT+.', items: ['Skrining kesehatan', 'Analisis kulit', 'Pemantauan wellness'] },
        { title: 'Wawasan Kesehatan Terintegrasi', short: 'Hasil', body: 'Hasil analisis dan rekomendasi terhubung ke SELEDOC sebagai bahan untuk meninjau kondisi dan menentukan langkah berikutnya.', items: ['Hasil dari aplikasi', 'Rekomendasi', 'Bahan konsultasi'] },
        { title: 'Konsultasi Medis', short: 'Konsultasi', body: 'Diskusikan hasil dan keluhan Anda dengan dokter umum atau spesialis melalui SELEDOC.', items: ['Dokter umum dan spesialis', 'Peninjauan hasil'] },
        { title: 'Resep & Rujukan', short: 'Tindak lanjut', body: 'Jika diperlukan, dokter dapat memberikan resep digital, rujukan laboratorium atau fasilitas kesehatan, serta rekomendasi tindak lanjut.', items: ['Resep digital', 'Rujukan laboratorium', 'Rujukan fasilitas kesehatan'] },
        { title: 'Perawatan Berkelanjutan', short: 'Pemantauan', body: 'Lanjutkan pemantauan kesehatan dan tindak lanjuti saran dokter sesuai kebutuhan Anda.', items: ['Pemantauan aktivitas', 'Tindak lanjut perawatan'] },
      ],
    },
    services: {
      label: 'Layanan SELEDOC', title: 'Lebih dari Sekadar Konsultasi.',
      body: 'Dari peninjauan hasil hingga tindak lanjut, temukan bagaimana dokter dapat mendampingi perjalanan kesehatan Anda.',
      items: [
        { title: 'Telekonsultasi Dokter Umum & Spesialis', short: 'Telekonsultasi dokter', body: 'Diskusikan keluhan dan kebutuhan kesehatan Anda secara daring dengan dokter umum atau spesialis.', detail: 'Konsultasi medis daring' },
        { title: 'Peninjauan Hasil Kesehatan Terintegrasi', short: 'Peninjauan hasil kesehatan', body: 'Dokter dapat meninjau hasil SELICA, SELORA, dan SELFIT+ bersama Anda dalam konsultasi.', detail: 'Hasil dari aplikasi ekosistem' },
        { title: 'Resep Digital', short: 'Resep digital', body: 'Dokter dapat memberi resep digital sesuai penilaian, hasil konsultasi, dan kebutuhan medis Anda.', detail: 'e-Recipe sesuai penilaian dokter' },
        { title: 'Rujukan Laboratorium', short: 'Rujukan laboratorium', body: 'Jika perlu pemeriksaan lebih lanjut, dokter dapat memberikan rujukan untuk pemeriksaan laboratorium.', detail: 'Pemeriksaan lanjutan sesuai kebutuhan' },
        { title: 'Rujukan Fasilitas Kesehatan', short: 'Rujukan fasilitas kesehatan', body: 'Jika diperlukan layanan tatap muka, dokter dapat memberikan rujukan ke fasilitas kesehatan atau rumah sakit.', detail: 'Rujukan klinik atau rumah sakit' },
        { title: 'Tindak Lanjut & Perawatan Berkelanjutan', short: 'Tindak lanjut perawatan', body: 'Lanjutkan pemantauan dan tindak lanjuti rekomendasi bersama dokter sesuai kebutuhan kesehatan Anda.', detail: 'Pemantauan dan tindak lanjut' },
      ],
    },
    individuals: {
      label: 'Untuk individu', title: 'Akses Lebih Mudah. Perawatan Lebih Terhubung.',
      body: 'Bawa hasil analisis ke konsultasi daring dan pahami apa yang perlu Anda lakukan setelahnya.',
      points: ['Diskusikan hasil analisis dengan dokter', 'Pahami rekomendasi tindak lanjut', 'Lanjutkan pemantauan sesuai kebutuhan'],
      alt: 'Seorang perempuan menggunakan laptop di rumah.',
    },
    partners: {
      label: 'Untuk mitra kesehatan', title: 'Menghubungkan Masa Depan Layanan Kesehatan.',
      body: 'Kami membuka ruang kolaborasi bagi klinik, rumah sakit, penyedia layanan kesehatan, dan perusahaan yang ingin menghubungkan skrining digital, konsultasi, dan tindak lanjut.',
      alt: 'Dua tenaga kesehatan berdiskusi di depan laptop di klinik.',
      topics: ['Klinik & rumah sakit', 'Penyedia layanan kesehatan', 'Program kesehatan perusahaan'],
    },
    closing: {
      title: 'Kesehatan Anda, Lebih Terhubung.',
      body: 'Tiga sumber wawasan. Satu platform untuk mendiskusikan hasil dan melanjutkan perawatan.',
    },
    footer: {
      tagline: 'Platform kesehatan terintegrasi yang menaungi SELICA, SELORA, dan SELFIT+.',
      ecosystem: 'Ekosistem kami', information: 'Informasi', contact: 'Kontak',
      generalContact: 'Kontak umum Seleris', privacy: 'Kebijakan Privasi Seleris',
      terms: 'Syarat & Ketentuan Seleris', social: 'Media sosial Seleris',
      copyright: 'Hak cipta dilindungi.',
    },
  },
  en: {
    meta: {
      title: 'SELEDOC | Connected Healthcare and Telemedicine Platform',
      description: 'SELEDOC connects SELICA screening, SELORA analysis, and SELFIT+ monitoring with medical consultations and continuous care.',
      locale: 'en_US',
    },
    ui: {
      skip: 'Skip to main content', mainNav: 'Main navigation', openMenu: 'Open menu',
      closeMenu: 'Close menu', changeLanguage: 'Change language', backToTop: 'SELEDOC, back to home',
      concept: 'Concept illustration', illustration: 'Illustrative photo', primary: 'Discover SELEDOC',
      partner: 'Partner With Us', official: 'Visit official website', next: 'Explore the care journey',
    },
    nav: { labels: ['Home', 'Ecosystem', 'How It Works', 'Services', 'Partnerships'] },
    hero: {
      label: 'AI Teleconsultation & Telemedicine',
      lead: 'Three Intelligences.',
      accent: 'One Connected Healthcare Platform.',
      body: 'Connecting healthcare, beauty, and wellness intelligence with medical consultations and continuous care through one unified platform.',
      physician: 'A doctor in a naturally lit consultation room.',
      platform: 'Apps in the SELEDOC ecosystem',
      consultation: 'Medical consultation', insight: 'Integrated insights', followup: 'Follow-up care', you: 'You',
    },
    ecosystem: {
      label: 'The SELEDOC ecosystem', title: 'One Platform. Three Intelligent Applications.',
      body: 'SELICA, SELORA, and SELFIT+ bring insights from three fields into SELEDOC, where you can review them with a doctor.',
      parent: 'Unified healthcare platform', link: 'Insights & recommendations',
      pause: 'Pause orbit', resume: 'Play orbit',
      platforms: [
        { role: 'Healthcare Intelligence', position: 'Healthcare Intelligence', body: 'Camera-based health screening helps identify risks you can discuss further with a doctor.', features: ['rPPG health screening', 'Disease risk analysis', 'Results and recommendations connected to SELEDOC'] },
        { role: 'Beauty & Health Intelligence', position: 'Beauty & Health Intelligence', body: 'Facial and skin analysis offers context for an aesthetic or dermatology consultation through SELEDOC.', features: ['Facial and skin analysis', 'Health and wellness scores', 'Aesthetic and dermatology consultations'] },
        { role: 'Wellness Intelligence', position: 'Wellness Intelligence', body: 'Track everyday habits and bring your wellness insights into a consultation when you need one.', features: ['Lifestyle and activity monitoring', 'Wellness score', 'Recommendations connected to SELEDOC'] },
      ],
    },
    journey: {
      label: 'How it works', title: 'From Intelligence to Connected Care.',
      body: 'Start with screening and explore your next steps with a doctor.',
      note: 'Analysis can inform the conversation. Your doctor makes diagnoses and medical decisions.',
      steps: [
        { title: 'Screening & Analysis', short: 'Screening', body: 'Start with health screening in SELICA, skin analysis in SELORA, or activity monitoring in SELFIT+.', items: ['Health screening', 'Skin analysis', 'Wellness monitoring'] },
        { title: 'Integrated Health Insights', short: 'Insights', body: 'Results and recommendations are connected to SELEDOC so you can review them and discuss the next step.', items: ['Application results', 'Recommendations', 'Consultation context'] },
        { title: 'Medical Consultation', short: 'Consultation', body: 'Use SELEDOC to discuss your results and concerns with a general practitioner or specialist.', items: ['General practitioners and specialists', 'Results review'] },
        { title: 'Prescription & Referral', short: 'Next steps', body: 'When appropriate, your doctor can issue a digital prescription, a referral to a lab or healthcare facility, or follow-up advice.', items: ['Digital prescription', 'Laboratory referral', 'Healthcare facility referral'] },
        { title: 'Continuous Care', short: 'Monitoring', body: 'Keep monitoring your health and follow up on your doctor’s recommendations as needed.', items: ['Activity monitoring', 'Follow-up care'] },
      ],
    },
    services: {
      label: 'SELEDOC services', title: 'More Than a Consultation.',
      body: 'From results review through follow-up, see how a doctor can support your healthcare journey.',
      items: [
        { title: 'General & Specialist Teleconsultation', short: 'Doctor teleconsultation', body: 'Discuss your concerns and healthcare needs online with a general practitioner or specialist.', detail: 'Online medical consultation' },
        { title: 'Integrated Health Insights Review', short: 'Health insights review', body: 'Your doctor can review insights from SELICA, SELORA, and SELFIT+ with you during the consultation.', detail: 'Results from the ecosystem apps' },
        { title: 'Digital Prescription', short: 'Digital prescription', body: 'Your doctor can issue a digital prescription based on their assessment and your medical needs.', detail: 'e-Recipe based on medical assessment' },
        { title: 'Laboratory Referral', short: 'Laboratory referral', body: 'If further testing is appropriate, your doctor can refer you for a laboratory examination.', detail: 'Further testing when appropriate' },
        { title: 'Healthcare Facility Referral', short: 'Healthcare facility referral', body: 'If in-person care is appropriate, your doctor can refer you to a healthcare facility or hospital.', detail: 'Clinic or hospital referral' },
        { title: 'Follow-up & Continuous Care', short: 'Follow-up care', body: 'Continue monitoring your health and follow up on recommendations with your doctor as needed.', detail: 'Monitoring and follow-up' },
      ],
    },
    individuals: {
      label: 'For individuals', title: 'Better Access. More Connected Care.',
      body: 'Bring your results into an online consultation and get a clearer view of what to do next.',
      points: ['Discuss your results with a doctor', 'Understand follow-up recommendations', 'Continue monitoring as needed'],
      alt: 'A woman using a laptop at home.',
    },
    partners: {
      label: 'For healthcare partners', title: 'Connecting the Future of Healthcare.',
      body: 'We welcome conversations with clinics, hospitals, care providers, and businesses interested in connecting digital screening, consultations, and follow-up.',
      alt: 'Two healthcare professionals discussing a laptop in a clinic.',
      topics: ['Clinics & hospitals', 'Healthcare providers', 'Corporate healthcare programs'],
    },
    closing: {
      title: 'Your Health. Connected.',
      body: 'Three sources of insight. One platform to discuss results and continue care.',
    },
    footer: {
      tagline: 'The unified healthcare platform connecting SELICA, SELORA, and SELFIT+.',
      ecosystem: 'Our ecosystem', information: 'Information', contact: 'Contact',
      generalContact: 'Seleris general contact', privacy: 'Seleris Privacy Policy',
      terms: 'Seleris Terms & Conditions', social: 'Seleris social media',
      copyright: 'All rights reserved.',
    },
  },
}

for (const { nav, ui } of Object.values(CONTENT)) {
  nav.items = navIds.map((id, i) => ({ href: '#' + id, label: nav.labels[i] }))
  nav.cta = ui.partner
}

export function useContent() {
  return CONTENT[useLang()]
}
