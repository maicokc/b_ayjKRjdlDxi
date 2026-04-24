'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

type Language = 'id' | 'en'
type Theme = 'bright' | 'dark'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  theme: Theme
  setTheme: (theme: Theme) => void
  t: (key: string) => string
}

const translations: Record<Language, Record<string, string>> = {
  id: {
    'nav.about': 'Tentang',
    'nav.skills': 'Keahlian',
    'nav.projects': 'Proyek',
    'nav.experience': 'Pengalaman',
    'nav.contact': 'Hubungi',
    'hero.welcome': 'Selamat datang di portfolio saya',
    'hero.role': 'Spesialis AI-Augmented Systems & UX',
    'hero.description': 'Berbasis di Indonesia. Spesialisasi dalam sistem administratif, manajemen data, desain UI/UX, dan alur kerja berbantuan AI. Saya menggabungkan keahlian praktis dengan alat AI modern untuk memberikan solusi digital yang terstruktur dan andal.',
    'hero.explore': 'Jelajahi Karya Saya',
    'hero.cv': 'Download CV',
    'about.title': 'Tentang',
    'about.intro': 'Saya adalah profesional digital yang terinspirasi oleh AI dengan passion untuk menciptakan sistem digital yang terorganisir dan fungsional. Dengan pengalaman di manajemen administratif, pemrosesan data, dan desain visual, saya membantu organisasi menyederhanakan alur kerja dan meningkatkan kejelasan operasional.',
    'about.approach': 'Pendekatan saya menggabungkan keahlian praktis lapangan dengan alat AI terkini untuk memaksimalkan efisiensi dan akurasi. Baik mengorganisir dokumen yang tersebar ke dalam sistem yang dapat dicari, memvalidasi dan membersihkan dataset kompleks, atau merancang antarmuka yang intuitif, saya fokus pada pengiriman hasil yang solid secara teknis dan berpusat pada pengguna.',
    'about.philosophy': 'Saya percaya pada kekuatan pemikiran terstruktur, perhatian detail yang teliti, dan desain berpusat pada manusia. Semua pekerjaan saya telah ditinjau dan disempurnakan secara menyeluruh untuk memastikan memenuhi standar kualitas dan keandalan tertinggi.',
    'about.tagline': 'Solusi Digital, Desain, dan AI dalam Satu Sistem.',
    'about.viewportfolio': 'Lihat Portfolio',
    'about.contact': 'Hubungi Saya',
    'skills.title': 'Keahlian',
    'admin': 'Administratif & Organisasi',
    'data': 'Manajemen Data',
    'design': 'Desain & UX',
    'aitools': 'AI & Alat',
    'projects.title': 'Proyek',
    'projects.dataorg': 'Organisasi Data & Dokumen',
    'projects.dataorg_desc': 'File dan data diorganisir ke dalam format terstruktur untuk akses dan penggunaan yang mudah.',
    'projects.dataorg_outcome': 'Data & file yang bersih dan terstruktur dengan baik',
    'projects.uilayout': 'Desain Tata Letak UI',
    'projects.uilayout_desc': 'Buat tata letak antarmuka yang sederhana dan jelas yang berfokus pada kegunaan.',
    'projects.uilayout_outcome': 'Antarmuka yang bersih dan mudah digunakan',
    'projects.graphic': 'Desain Grafis & Cetak',
    'projects.graphic_desc': 'Materi visual dirancang untuk kebutuhan digital dan cetak.',
    'projects.graphic_outcome': 'Aset desain siap pakai',
    'projects.aiworkflow': 'Dukungan Alur Kerja AI',
    'projects.aiworkflow_desc': 'Alat AI digunakan untuk membantu dengan strukturisasi tugas, organisasi, dan efisiensi alur kerja.',
    'projects.aiworkflow_outcome': 'Proses kerja lebih cepat dan efisien',
    'projects.keyresult': 'Hasil Utama',
    'experience.title': 'Pengalaman',
    'experience.aispecialist': 'Spesialis AI-Augmented Systems & UX',
    'experience.freelance': 'Freelance / Proyek Pribadi',
    'experience.present': 'Saat Ini',
    'experience.licensing': 'Konsultan Lisensi',
    'experience.regulatory': 'Layanan Regulasi & Lisensi',
    'experience.previous': 'Peran Sebelumnya',
    'experience.designer': 'Desainer Visual & Cetak',
    'experience.design': 'Layanan Desain Grafis & Cetak',
    'experience.operations': 'Dukungan Operasi & Teknisi',
    'experience.catering': 'Layanan Katering, Acara & Teknis',
    'contact.title': 'Hubungi Saya',
    'contact.message': 'Mari kita diskusikan proyek atau sekedar bersapa',
    'contact.social': 'Terhubung di Media Sosial',
    'contact.description': 'Baik Anda memiliki proyek di pikiran, ingin berkolaborasi, atau hanya ingin membicarakan AI, desain, dan solusi digital—saya di sini dan siap membantu.',
    'contact.button': 'Kirim Email',
    'contact.copyright': '© 2024 Muhammad Amirul Ikhsan. Semua hak dilindungi.',
    'contact.tagline': 'Solusi Digital, Desain, dan AI dalam Satu Sistem.',
    'nav.certificates': 'Sertifikat',
    'certificates.title': 'Sertifikat & Penghargaan',
    'certificates.bnsp': 'Sertifikasi Kompetensi BNSP: Artificial Intelligence (AI)',
    'certificates.bnsp_issuer': 'LSP Artificial Intelligence Indonesia (BNSP)',
    'certificates.bnsp_desc': 'Sertifikasi nasional yang memvalidasi kompetensi teknis dalam implementasi AI untuk pemrosesan dan analisis data profesional menggunakan algoritma cerdas.',
    'certificates.iaia': 'Pelatihan Profesional: AI untuk Pemrosesan Data',
    'certificates.iaia_issuer': 'Asosiasi AI Indonesia (IAIA)',
    'certificates.iaia_desc': 'Pelatihan intensif tentang aplikasi praktis AI dalam alur kerja data modern dan arsitektur sistem berbasis artificial intelligence.',
    'certificates.hackathon': 'Peserta Hackathon Nasional – Cybertech 2025',
    'certificates.hackathon_issuer': 'Politeknik Negeri Padang',
    'certificates.hackathon_desc': 'Kompetisi pengembangan teknologi nasional yang fokus pada inovasi digital, pengembangan game, dan pemecahan masalah kompleks di bawah tekanan.',
    'certificates.mentor': 'Mentor Desain Grafis – Pusat Pelatihan Siswa Berprestasi',
    'certificates.mentor_issuer': 'UIN Imam Bonjol Padang',
    'certificates.mentor_desc': 'Peran kepemimpinan dalam membimbing pengembangan kreativitas visual, kurasi karya, dan penguasaan teknis desain grafis hingga standar kompetisi internasional.',
  },
  en: {
    'nav.about': 'About',
    'nav.skills': 'Skills',
    'nav.projects': 'Projects',
    'nav.experience': 'Experience',
    'nav.contact': 'Contact',
    'hero.welcome': 'Welcome to my portfolio',
    'hero.role': 'AI-Augmented Systems & UX Specialist',
    'hero.description': 'Based in Indonesia. Specializing in administrative systems, data management, UI/UX design, and AI-assisted workflows. I combine practical expertise with modern AI tools to deliver structured and reliable digital solutions.',
    'hero.explore': 'Explore My Work',
    'hero.cv': 'Download CV',
    'about.title': 'About',
    'about.intro': 'I am an AI-augmented digital professional with a passion for creating organized, functional digital systems. With experience spanning administrative management, data processing, and visual design, I help organizations streamline their workflows and improve operational clarity.',
    'about.approach': 'My approach combines practical field expertise with cutting-edge AI tools to maximize efficiency and accuracy. Whether organizing scattered documents into searchable systems, validating and cleaning complex datasets, or designing intuitive interfaces, I focus on delivering results that are both technically sound and user-centered.',
    'about.philosophy': 'I believe in the power of structured thinking, meticulous attention to detail, and human-centered design. All my work is thoroughly reviewed and refined to ensure it meets the highest standards of quality and reliability.',
    'about.tagline': 'Digital Solutions, Design, and AI in One System.',
    'about.viewportfolio': 'View Portfolio',
    'about.contact': 'Contact Me',
    'skills.title': 'Skills',
    'admin': 'Administrative & Organization',
    'data': 'Data Management',
    'design': 'Design & UX',
    'aitools': 'AI & Tools',
    'projects.title': 'Projects',
    'projects.dataorg': 'Data & Document Organization',
    'projects.dataorg_desc': 'Files and data are organized into a structured format for easy access and use.',
    'projects.dataorg_outcome': 'Clean and well structured data & files',
    'projects.uilayout': 'UI Layout Design',
    'projects.uilayout_desc': 'Create a simple and clear interface layout that focuses on usability.',
    'projects.uilayout_outcome': 'Clean and easy to use interface',
    'projects.graphic': 'Graphic Design & Print',
    'projects.graphic_desc': 'Visual materials designed for digital and print needs.',
    'projects.graphic_outcome': 'Ready-to-use design assets',
    'projects.aiworkflow': 'AI Workflow Support',
    'projects.aiworkflow_desc': 'AI tools used to help with task structuring, organization, and workflow efficiency.',
    'projects.aiworkflow_outcome': 'The work process is faster and more efficient',
    'projects.keyresult': 'Key Results',
    'experience.title': 'Experience',
    'experience.aispecialist': 'AI-Augmented Systems & UX Specialist',
    'experience.freelance': 'Freelance / Personal Projects',
    'experience.present': 'Present',
    'experience.licensing': 'Licensing Consultant',
    'experience.regulatory': 'Regulatory & Licensing Services',
    'experience.previous': 'Previous Role',
    'experience.designer': 'Visual & Print Designer',
    'experience.design': 'Graphic Design & Print Services',
    'experience.operations': 'Operations Support & Technician',
    'experience.catering': 'Catering, Events & Technical Services',
    'contact.title': 'Get in Touch',
    'contact.message': "Let's discuss a project or just say hi",
    'contact.social': 'Connect on Social',
    'contact.description': 'Whether you have a project in mind, want to collaborate, or just want to chat about AI, design, and digital solutions—I\'m here and ready to help.',
    'contact.button': 'Send an Email',
    'contact.copyright': '© 2024 Muhammad Amirul Ikhsan. All rights reserved.',
    'contact.tagline': 'Digital Solutions, Design, and AI in One System.',
    'nav.certificates': 'Certificates',
    'certificates.title': 'Certificates & Achievements',
    'certificates.bnsp': 'BNSP Competency Certification: Artificial Intelligence (AI)',
    'certificates.bnsp_issuer': 'LSP Artificial Intelligence Indonesia (BNSP)',
    'certificates.bnsp_desc': 'National certification that validates technical competency in the implementation of AI for professional data processing and analysis using intelligent algorithms.',
    'certificates.iaia': 'Professional Training: AI for Data Processing',
    'certificates.iaia_issuer': 'Indonesian AI Association (IAIA)',
    'certificates.iaia_desc': 'Intensive training on practical applications of AI in modern data workflows and artificial intelligence-based system architectures.',
    'certificates.hackathon': 'National Hackathon Participant – Cybertech 2025',
    'certificates.hackathon_issuer': 'Padang State Polytechnic',
    'certificates.hackathon_desc': 'National technology development competition that focuses on digital innovation, game development, and solving complex problems under pressure.',
    'certificates.mentor': 'Graphic Design Mentor – Training Center for Achieving Students',
    'certificates.mentor_issuer': 'UIN Imam Bonjol Padang',
    'certificates.mentor_desc': 'Leadership role in guiding the development of visual creativity, curation of work, and technical mastery of graphic design to international competition standards.',
  },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en')
  const [theme, setTheme] = useState<Theme>('bright')

  const t = (key: string): string => {
    return translations[language][key] || key
  }

  // Update HTML element with dark class
  useEffect(() => {
    const htmlElement = document.documentElement
    if (theme === 'dark') {
      htmlElement.classList.add('dark')
    } else {
      htmlElement.classList.remove('dark')
    }
  }, [theme])

  return (
    <LanguageContext.Provider value={{ language, setLanguage, theme, setTheme, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return context
}
