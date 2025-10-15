export type CourseID =
  | "react-modern-web"
  | "python-data-ml"
  | "entrepreneurship"
  | "academic-writing"
  | "digital-marketing"
  | "python-fundamentals"
  | "data-viz"
  | "react-native";

export interface University { 
  id: string; 
  name: string; 
}

export interface Lesson { 
  id: string; 
  title: string; 
  durationMin: number; 
  week: number; 
}

export interface Week { 
  index: number; 
  title: string; 
  lessonIds: string[]; 
}

export interface CourseMeta {
  level: "Beginner" | "Intermediate" | "Advanced";
  rating: number; // 0..5
  priceTRY: number | 0; // 0 => Free
  hours: number; // total hours
  students: number;
}

export interface Course {
  id: CourseID;
  slug: string; // e.g. "react-ile-modern-web-gelistirme"
  title: string;
  subtitle: string;
  university: University;
  heroImage: string; // URL or import path
  meta: CourseMeta;
  badges?: string[]; // e.g. ["Ücretsiz", "Başlangıç"]
  weeks: Week[];
  lessons: Record<string, Lesson>; // map by lessonId
}

export const UNIVERSITIES: Record<string, University> = {
  itu: { id: "itu", name: "İstanbul Teknik Üniversitesi" },
  boun: { id: "boun", name: "Boğaziçi Üniversitesi" },
  sabanci: { id: "sabanci", name: "Sabancı Üniversitesi" },
  koc: { id: "koc", name: "Koç Üniversitesi" },
  bilgi: { id: "bilgi", name: "Bilgi Üniversitesi" },
};

export const COURSES_BY_ID: Record<CourseID, Course> = {
  "react-modern-web": {
    id: "react-modern-web",
    slug: "react-ile-modern-web-gelistirme",
    title: "React ile Modern Web Geliştirme",
    subtitle: "React, Redux ve modern JavaScript ile profesyonel web uygulamaları geliştirin.",
    university: UNIVERSITIES.itu,
    heroImage: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=225&fit=crop&crop=center",
    meta: { level: "Intermediate", rating: 4.8, priceTRY: 299, hours: 45, students: 1250 },
    badges: [],
    weeks: [
      { index: 1, title: "React Fundamentals", lessonIds: ["r1", "r2", "r3"] },
      { index: 2, title: "State & Redux", lessonIds: ["r4", "r5"] },
    ],
    lessons: {
      r1: { id: "r1", title: "JSX & Components", durationMin: 40, week: 1 },
      r2: { id: "r2", title: "Props & State", durationMin: 50, week: 1 },
      r3: { id: "r3", title: "Hooks Overview", durationMin: 45, week: 1 },
      r4: { id: "r4", title: "Redux Toolkit", durationMin: 60, week: 2 },
      r5: { id: "r5", title: "Routing", durationMin: 55, week: 2 },
    },
  },
  "python-data-ml": {
    id: "python-data-ml",
    slug: "python-ile-veri-bilimi-ve-makine-ogrenmesi",
    title: "Python ile Veri Bilimi ve Makine Öğrenmesi",
    subtitle: "Veri analizi, görselleştirme ve makine öğrenmesi algoritmaları.",
    university: UNIVERSITIES.boun,
    heroImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=225&fit=crop&crop=center",
    meta: { level: "Intermediate", rating: 4.9, priceTRY: 0, hours: 60, students: 3200 },
    badges: ["Ücretsiz"],
    weeks: [
      { index: 1, title: "Python Temelleri ve Veri Manipülasyonu", lessonIds: ["pdm1", "pdm2", "pdm3", "pdm4"] },
      { index: 2, title: "Veri Görselleştirme", lessonIds: ["pdm5", "pdm6", "pdm7"] },
      { index: 3, title: "Makine Öğrenmesi Temelleri", lessonIds: ["pdm8", "pdm9", "pdm10"] },
      { index: 4, title: "Gelişmiş Makine Öğrenmesi", lessonIds: ["pdm11", "pdm12", "pdm13"] }
    ],
    lessons: {
      pdm1: { id: "pdm1", title: "Python Kurulumu ve Jupyter Notebook", durationMin: 25, week: 1 },
      pdm2: { id: "pdm2", title: "NumPy ile Sayısal Hesaplamalar", durationMin: 35, week: 1 },
      pdm3: { id: "pdm3", title: "Pandas ile Veri Manipülasyonu", durationMin: 42, week: 1 },
      pdm4: { id: "pdm4", title: "Veri Temizleme ve Ön İşleme", durationMin: 38, week: 1 },
      pdm5: { id: "pdm5", title: "Matplotlib ile Temel Grafikler", durationMin: 32, week: 2 },
      pdm6: { id: "pdm6", title: "Seaborn ile İstatistiksel Görselleştirme", durationMin: 36, week: 2 },
      pdm7: { id: "pdm7", title: "Plotly ile İnteraktif Görselleştirme", durationMin: 28, week: 2 },
      pdm8: { id: "pdm8", title: "Makine Öğrenmesi Kavramları", durationMin: 40, week: 3 },
      pdm9: { id: "pdm9", title: "Sınıflandırma Algoritmaları", durationMin: 45, week: 3 },
      pdm10: { id: "pdm10", title: "Regresyon Algoritmaları", durationMin: 38, week: 3 },
      pdm11: { id: "pdm11", title: "Ensemble Methods", durationMin: 42, week: 4 },
      pdm12: { id: "pdm12", title: "Clustering Algoritmaları", durationMin: 35, week: 4 },
      pdm13: { id: "pdm13", title: "Model Optimizasyonu ve Hyperparameter Tuning", durationMin: 33, week: 4 }
    }
  },
  "entrepreneurship": {
    id: "entrepreneurship",
    slug: "girisimcilik-ve-is-kurma-rehberi",
    title: "Girişimcilik ve İş Kurma Rehberi",
    subtitle: "Kendi işinizi kurmak için gerekli bilgi ve beceriler.",
    university: UNIVERSITIES.sabanci,
    heroImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=225&fit=crop&crop=face",
    meta: { level: "Beginner", rating: 4.7, priceTRY: 199, hours: 35, students: 890 },
    badges: [],
    weeks: [
      { index: 1, title: "Girişimcilik Temelleri", lessonIds: ["ent1", "ent2", "ent3", "ent4"] },
      { index: 2, title: "İş Fikri Geliştirme ve Pazar Analizi", lessonIds: ["ent5", "ent6", "ent7"] },
      { index: 3, title: "İş Planı ve Finansal Planlama", lessonIds: ["ent8", "ent9", "ent10"] },
      { index: 4, title: "Finansman ve Yatırım", lessonIds: ["ent11", "ent12", "ent13"] }
    ],
    lessons: {
      ent1: { id: "ent1", title: "Girişimcilik Nedir ve Neden Önemli?", durationMin: 22, week: 1 },
      ent2: { id: "ent2", title: "Girişimcilik Ekosistemi", durationMin: 28, week: 1 },
      ent3: { id: "ent3", title: "Girişimci Zihniyeti ve Özellikleri", durationMin: 25, week: 1 },
      ent4: { id: "ent4", title: "Başarılı Girişimci Örnekleri", durationMin: 30, week: 1 },
      ent5: { id: "ent5", title: "İş Fikri Bulma Teknikleri", durationMin: 32, week: 2 },
      ent6: { id: "ent6", title: "Pazar Araştırması ve Analizi", durationMin: 35, week: 2 },
      ent7: { id: "ent7", title: "Rekabet Analizi ve Farklılaşma", durationMin: 28, week: 2 },
      ent8: { id: "ent8", title: "İş Planı Yapısı ve Hazırlama", durationMin: 38, week: 3 },
      ent9: { id: "ent9", title: "Finansal Planlama ve Bütçe", durationMin: 42, week: 3 },
      ent10: { id: "ent10", title: "Risk Analizi ve Yönetimi", durationMin: 26, week: 3 },
      ent11: { id: "ent11", title: "Finansman Kaynakları ve Seçimi", durationMin: 34, week: 4 },
      ent12: { id: "ent12", title: "Yatırımcı Sunumu ve Pitch Deck", durationMin: 40, week: 4 },
      ent13: { id: "ent13", title: "Yatırım Anlaşmaları ve Hukuki Süreçler", durationMin: 31, week: 4 }
    }
  },
  "academic-writing": {
    id: "academic-writing",
    slug: "ingilizce-akademik-yazma",
    title: "İngilizce Akademik Yazma",
    subtitle: "Akademik yazma becerilerinizi geliştirin.",
    university: UNIVERSITIES.koc,
    heroImage: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=225&fit=crop&crop=center",
    meta: { level: "Beginner", rating: 4.6, priceTRY: 149, hours: 25, students: 2100 },
    badges: [],
    weeks: [
      { index: 1, title: "Akademik Yazma Temelleri", lessonIds: ["aw1", "aw2", "aw3"] },
      { index: 2, title: "Araştırma ve Kaynak Kullanımı", lessonIds: ["aw4", "aw5", "aw6"] },
      { index: 3, title: "Akademik Metin Türleri", lessonIds: ["aw7", "aw8", "aw9"] },
      { index: 4, title: "Düzenleme ve Sunum", lessonIds: ["aw10", "aw11", "aw12"] }
    ],
    lessons: {
      aw1: { id: "aw1", title: "Akademik Yazma Nedir?", durationMin: 20, week: 1 },
      aw2: { id: "aw2", title: "Akademik Yazma Stili ve Tonu", durationMin: 25, week: 1 },
      aw3: { id: "aw3", title: "Akademik Yazma Formatları", durationMin: 22, week: 1 },
      aw4: { id: "aw4", title: "Akademik Araştırma Yöntemleri", durationMin: 28, week: 2 },
      aw5: { id: "aw5", title: "Kaynak Bulma ve Değerlendirme", durationMin: 32, week: 2 },
      aw6: { id: "aw6", title: "Plagiarism ve Etik Kurallar", durationMin: 26, week: 2 },
      aw7: { id: "aw7", title: "Essay Yazma Teknikleri", durationMin: 30, week: 3 },
      aw8: { id: "aw8", title: "Research Paper Hazırlama", durationMin: 35, week: 3 },
      aw9: { id: "aw9", title: "Literature Review Yazma", durationMin: 28, week: 3 },
      aw10: { id: "aw10", title: "Proofreading ve Editing", durationMin: 24, week: 4 },
      aw11: { id: "aw11", title: "Citation ve Referencing", durationMin: 29, week: 4 },
      aw12: { id: "aw12", title: "Akademik Sunum Teknikleri", durationMin: 33, week: 4 }
    }
  },
  "digital-marketing": {
    id: "digital-marketing",
    slug: "dijital-pazarlama-ve-sosyal-medya-stratejileri",
    title: "Dijital Pazarlama ve Sosyal Medya Stratejileri",
    subtitle: "Başarılı olmak için araçlar ve yöntemler.",
    university: UNIVERSITIES.bilgi,
    heroImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=225&fit=crop&crop=center",
    meta: { level: "Beginner", rating: 4.5, priceTRY: 0, hours: 40, students: 4500 },
    badges: ["Ücretsiz"],
    weeks: [
      { index: 1, title: "Dijital Pazarlama Temelleri", lessonIds: ["dm1", "dm2", "dm3"] },
      { index: 2, title: "Sosyal Medya Pazarlaması", lessonIds: ["dm4", "dm5", "dm6"] },
      { index: 3, title: "SEO ve Content Marketing", lessonIds: ["dm7", "dm8", "dm9"] },
      { index: 4, title: "Analytics ve Performance", lessonIds: ["dm10", "dm11", "dm12"] }
    ],
    lessons: {
      dm1: { id: "dm1", title: "Dijital Pazarlama Nedir?", durationMin: 25, week: 1 },
      dm2: { id: "dm2", title: "Dijital Pazarlama Stratejisi", durationMin: 32, week: 1 },
      dm3: { id: "dm3", title: "Dijital Pazarlama Kanalları", durationMin: 28, week: 1 },
      dm4: { id: "dm4", title: "Sosyal Medya Platformları", durationMin: 35, week: 2 },
      dm5: { id: "dm5", title: "Sosyal Medya İçerik Stratejisi", durationMin: 30, week: 2 },
      dm6: { id: "dm6", title: "Sosyal Medya Reklamları", durationMin: 38, week: 2 },
      dm7: { id: "dm7", title: "SEO Temelleri", durationMin: 40, week: 3 },
      dm8: { id: "dm8", title: "Content Marketing Stratejisi", durationMin: 33, week: 3 },
      dm9: { id: "dm9", title: "Email Marketing", durationMin: 29, week: 3 },
      dm10: { id: "dm10", title: "Google Analytics ve Web Analytics", durationMin: 36, week: 4 },
      dm11: { id: "dm11", title: "Sosyal Medya Analytics", durationMin: 28, week: 4 },
      dm12: { id: "dm12", title: "Dijital Pazarlama Raporlama", durationMin: 31, week: 4 }
    }
  },
  "python-fundamentals": {
    id: "python-fundamentals",
    slug: "python-programlamaya-temelleri",
    title: "Python Programlamaya Temelleri",
    subtitle: "Python temelleri ve uygulamalar.",
    university: UNIVERSITIES.itu,
    heroImage: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&h=225&fit=crop&crop=center",
    meta: { level: "Beginner", rating: 4.7, priceTRY: 199, hours: 35, students: 3200 },
    badges: [],
    weeks: [
      { index: 1, title: "Python Temelleri", lessonIds: ["pf1", "pf2", "pf3"] },
      { index: 2, title: "Kontrol Yapıları ve Fonksiyonlar", lessonIds: ["pf4", "pf5", "pf6"] },
      { index: 3, title: "Veri Yapıları ve Dosya İşlemleri", lessonIds: ["pf7", "pf8", "pf9"] },
      { index: 4, title: "Object-Oriented Programming", lessonIds: ["pf10", "pf11", "pf12"] }
    ],
    lessons: {
      pf1: { id: "pf1", title: "Python Kurulumu ve İlk Adımlar", durationMin: 22, week: 1 },
      pf2: { id: "pf2", title: "Veri Tipleri ve Değişkenler", durationMin: 28, week: 1 },
      pf3: { id: "pf3", title: "String ve List İşlemleri", durationMin: 32, week: 1 },
      pf4: { id: "pf4", title: "If-Else ve Karşılaştırma Operatörleri", durationMin: 25, week: 2 },
      pf5: { id: "pf5", title: "For ve While Döngüleri", durationMin: 30, week: 2 },
      pf6: { id: "pf6", title: "Fonksiyon Tanımlama ve Kullanımı", durationMin: 35, week: 2 },
      pf7: { id: "pf7", title: "Dictionary ve Tuple", durationMin: 28, week: 3 },
      pf8: { id: "pf8", title: "Set ve List Comprehension", durationMin: 26, week: 3 },
      pf9: { id: "pf9", title: "Dosya Okuma ve Yazma", durationMin: 33, week: 3 },
      pf10: { id: "pf10", title: "Class ve Object Kavramları", durationMin: 38, week: 4 },
      pf11: { id: "pf11", title: "Method ve Constructor", durationMin: 32, week: 4 },
      pf12: { id: "pf12", title: "Inheritance ve Encapsulation", durationMin: 29, week: 4 }
    }
  },
  "data-viz": {
    id: "data-viz",
    slug: "veri-analizi-ve-gorsellestirme",
    title: "Veri Analizi ve Görselleştirme",
    subtitle: "Etkileyici görselleştirmeler oluşturun.",
    university: UNIVERSITIES.boun,
    heroImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=225&fit=crop&crop=center",
    meta: { level: "Intermediate", rating: 4.8, priceTRY: 299, hours: 42, students: 2100 },
    badges: [],
    weeks: [
      { index: 1, title: "Veri Analizi Temelleri", lessonIds: ["dv1", "dv2", "dv3"] },
      { index: 2, title: "Veri Temizleme ve Hazırlama", lessonIds: ["dv4", "dv5", "dv6"] },
      { index: 3, title: "İstatistiksel Analiz", lessonIds: ["dv7", "dv8", "dv9"] },
      { index: 4, title: "Veri Görselleştirme", lessonIds: ["dv10", "dv11", "dv12"] }
    ],
    lessons: {
      dv1: { id: "dv1", title: "Veri Analizi Nedir?", durationMin: 24, week: 1 },
      dv2: { id: "dv2", title: "Veri Türleri ve Kaynakları", durationMin: 28, week: 1 },
      dv3: { id: "dv3", title: "Veri Analizi Araçları", durationMin: 32, week: 1 },
      dv4: { id: "dv4", title: "Veri Kalitesi ve Problemleri", durationMin: 30, week: 2 },
      dv5: { id: "dv5", title: "Veri Temizleme Teknikleri", durationMin: 35, week: 2 },
      dv6: { id: "dv6", title: "Veri Dönüştürme ve Normalizasyon", durationMin: 28, week: 2 },
      dv7: { id: "dv7", title: "Temel İstatistik Kavramları", durationMin: 38, week: 3 },
      dv8: { id: "dv8", title: "Korelasyon ve Regresyon", durationMin: 42, week: 3 },
      dv9: { id: "dv9", title: "Hipotez Testleri", durationMin: 36, week: 3 },
      dv10: { id: "dv10", title: "Görselleştirme Prensipleri", durationMin: 29, week: 4 },
      dv11: { id: "dv11", title: "Matplotlib ve Seaborn", durationMin: 40, week: 4 },
      dv12: { id: "dv12", title: "Dashboard ve Raporlama", durationMin: 33, week: 4 }
    }
  },
  "react-native": {
    id: "react-native",
    slug: "react-native-ile-mobil-uygulama-gelistirme",
    title: "React Native ile Mobil Uygulama Geliştirme",
    subtitle: "iOS ve Android için tek kod tabanı.",
    university: UNIVERSITIES.sabanci,
    heroImage: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=225&fit=crop&crop=center",
    meta: { level: "Intermediate", rating: 4.6, priceTRY: 399, hours: 50, students: 1800 },
    badges: [],
    weeks: [
      { index: 1, title: "React Native Temelleri", lessonIds: ["rn1", "rn2", "rn3"] },
      { index: 2, title: "Components ve Navigation", lessonIds: ["rn4", "rn5", "rn6"] },
      { index: 3, title: "State Management ve API", lessonIds: ["rn7", "rn8", "rn9"] },
      { index: 4, title: "Native Features ve Deployment", lessonIds: ["rn10", "rn11", "rn12"] }
    ],
    lessons: {
      rn1: { id: "rn1", title: "React Native Nedir?", durationMin: 26, week: 1 },
      rn2: { id: "rn2", title: "Geliştirme Ortamı Kurulumu", durationMin: 35, week: 1 },
      rn3: { id: "rn3", title: "İlk React Native Projesi", durationMin: 32, week: 1 },
      rn4: { id: "rn4", title: "Temel Components", durationMin: 38, week: 2 },
      rn5: { id: "rn5", title: "Styling ve Layout", durationMin: 42, week: 2 },
      rn6: { id: "rn6", title: "React Navigation", durationMin: 45, week: 2 },
      rn7: { id: "rn7", title: "State ve Props", durationMin: 33, week: 3 },
      rn8: { id: "rn8", title: "API Entegrasyonu", durationMin: 40, week: 3 },
      rn9: { id: "rn9", title: "Context API ve Redux", durationMin: 36, week: 3 },
      rn10: { id: "rn10", title: "Native Modules", durationMin: 44, week: 4 },
      rn11: { id: "rn11", title: "Platform Specific Code", durationMin: 32, week: 4 },
      rn12: { id: "rn12", title: "Build ve Deployment", durationMin: 38, week: 4 }
    }
  },
};

export const COURSES: Course[] = Object.values(COURSES_BY_ID);

export function getCourseBySlug(slug: string): Course | undefined {
  return COURSES.find(c => c.slug === slug);
}

export function getInviteFromUrl(url: string) {
  const u = new URL(url, window.location.origin);
  return u.searchParams.get("invite");
}
