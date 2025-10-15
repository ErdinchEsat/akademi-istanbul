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
    weeks: [], 
    lessons: {}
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
    weeks: [], 
    lessons: {}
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
    weeks: [], 
    lessons: {}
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
    weeks: [], 
    lessons: {}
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
    weeks: [], 
    lessons: {}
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
    weeks: [], 
    lessons: {}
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
    weeks: [], 
    lessons: {}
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
