import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  Play, 
  BookOpen, 
  Users, 
  Star, 
  TrendingUp, 
  Award,
  ChevronLeft,
  ChevronRight,
  Clock,
  Globe
} from 'lucide-react';
import { useStore } from '../store/useStore';

// Import components
import CourseCard from '../components/CourseCard';

// Import TypeScript data
import { COURSES } from '../data/courses';
import categoriesData from '../data/categories.json';

const Home = () => {
  const [featuredCourses, setFeaturedCourses] = useState([]);
  const [trendingCourses, setTrendingCourses] = useState([]);
  const [freeCourses, setFreeCourses] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const { isDarkMode } = useStore();

  useEffect(() => {
    // Use TypeScript data
    setFeaturedCourses(COURSES.slice(0, 8)); // 8 kurs göster
    setTrendingCourses(COURSES.slice(2, 10)); // 8 kurs göster
    setFreeCourses(COURSES.filter(course => course.meta.priceTRY === 0));
  }, []);



  const SeamlessSlider = ({ title, courses, showPrice = true }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [animationPosition, setAnimationPosition] = useState(0);
    const containerRef = useRef(null);
    const animationRef = useRef(null);
    const baseWidthRef = useRef(0);

    // Calculate base width once on mount
    useEffect(() => {
      if (containerRef.current) {
        const firstItem = containerRef.current.querySelector('.marquee-item');
        if (firstItem) {
          const rect = firstItem.getBoundingClientRect();
          baseWidthRef.current = rect.width + 24; // width + gap
        }
      }
    }, [courses]);

    useEffect(() => {
      // Check for reduced motion preference
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      
      if (prefersReducedMotion) {
        return; // Skip animation entirely
      }

      const animate = () => {
        if (!isHovered) {
          setAnimationPosition(prev => {
            // Just keep moving left continuously, no wrap logic
            return prev - 0.5;
          });
        }
        animationRef.current = requestAnimationFrame(animate);
      };

      animationRef.current = requestAnimationFrame(animate);

      return () => {
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current);
        }
      };
    }, [isHovered]);

    return (
      <div className="relative">
        <div 
          className="overflow-hidden"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div 
            ref={containerRef}
            className="flex gap-6"
            style={{
              transform: `translate3d(${animationPosition.toFixed(3)}px, 0, 0)`,
              willChange: 'transform',
              width: 'max-content'
            }}
          >
            {/* Duplicate content for seamless loop */}
            {[...courses, ...courses].map((course, index) => (
              <div 
                key={`${course.id}-${index}`} 
                className="flex-shrink-0 w-80 marquee-item"
              >
                <CourseCard course={course} showPrice={showPrice} showBorders={false} />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const Slider = ({ title, courses, showPrice = true, isAutoSlider = false }) => (
    <div className="relative">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
          {title}
        </h2>
      </div>
      
      {isAutoSlider ? (
        <SeamlessSlider title={title} courses={courses} showPrice={showPrice} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} showPrice={showPrice} showBorders={true} />
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-12 md:py-16">
        {/* Dynamic Gradient Background */}
        <div className={`absolute inset-0 ${isDarkMode ? 'hero-gradient-dark' : 'hero-gradient'}`}></div>
        
        {/* Floating Glow Effects */}
        <div className="absolute inset-0">
          <div className={`floating-glow floating-glow-1 ${isDarkMode ? 'floating-glow-dark-1' : ''}`}></div>
          <div className={`floating-glow floating-glow-2 ${isDarkMode ? 'floating-glow-dark-2' : ''}`}></div>
          <div className={`floating-glow floating-glow-3 ${isDarkMode ? 'floating-glow-dark-3' : ''}`}></div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 w-full">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm shadow-xl mb-4 border border-white/20 dark:border-gray-700/50">
                <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                  🚀 Yeni bir kariyer seni bekliyor!
                </span>
              </div>
              
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-black mb-4 leading-tight">
                <span className="block text-gray-900 dark:text-white mb-1">
                  Doğrulanmış Yetenek
                </span>
                <span className="block rgb-shimmer">
                  Kariyer Ekosistemi
                </span>
              </h1>
              
              <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed font-medium">
                Türkiye'nin önde gelen üniversitelerinden kaliteli eğitim içeriklerine 
                tek platformdan erişin. Kariyerinizi bir üst seviyeye taşıyın.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/catalog"
                  className="group relative px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white text-base font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1"
                >
                  <div className="flex items-center justify-center">
                    <BookOpen className="w-4 h-4 mr-2" />
                    Eğitimleri Keşfet
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-blue-500 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                </Link>
                
                <Link
                  to="/register"
                  className="group relative px-6 py-3 bg-white/90 dark:bg-gray-800/90 hover:bg-white dark:hover:bg-gray-800 text-gray-900 dark:text-white text-base font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 border border-gray-200/50 dark:border-gray-700/50"
                >
                  <div className="flex items-center justify-center">
                    <Users className="w-4 h-4 mr-2" />
                    Eğitim Yükle
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-xl opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Popüler Eğitim Kategorileri
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              İlgi alanınıza göre kursları keşfedin
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6">
            {categoriesData.map((category) => (
              <Link
                key={category.id}
                to={`/catalog?category=${category.name.toLowerCase()}`}
                className="group p-6 rounded-3xl bg-white hover:bg-gray-50 shadow-lg hover:shadow-xl transition-all duration-300 text-center border-0 hover:scale-105"
              >
                <div 
                  className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg"
                  style={{ backgroundColor: category.color + '20' }}
                >
                  <div 
                    className="w-8 h-8 rounded-xl"
                    style={{ backgroundColor: category.color }}
                  />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-gray-100 group-hover:text-soft-blue transition-colors text-sm">
                  {category.name}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      {featuredCourses.length > 0 && (
        <section className="py-20 bg-gray-50 dark:bg-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Slider title="Online Eğitim Programları" courses={featuredCourses} />
          </div>
        </section>
      )}

      {/* Trending Courses - Auto Slider */}
      {trendingCourses.length > 0 && (
        <section className="py-20 bg-white dark:bg-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Slider title="Bugün Yeni Bir İşiniz Olsun!" courses={trendingCourses} isAutoSlider={true} />
          </div>
        </section>
      )}

      {/* Free Courses */}
      {freeCourses.length > 0 && (
        <section className="py-20 bg-gray-50 dark:bg-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Slider title="Ücretsiz Eğitimler" courses={freeCourses} />
          </div>
        </section>
      )}

      {/* Trust Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Neden Akademi İstanbul?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Binlerce öğrenciye güvenilir eğitim hizmeti sunuyoruz
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center card-soft">
              <div className="w-20 h-20 bg-gradient-to-br from-soft-blue to-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Users className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                50,000+ Öğrenci
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                Aktif öğrenci sayımız her geçen gün artıyor
              </p>
            </div>
            
            <div className="text-center card-soft">
              <div className="w-20 h-20 bg-gradient-to-br from-soft-green to-green-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Award className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                Sertifikalı Eğitim
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                Tamamladığınız kurslar için resmi sertifika alın
              </p>
            </div>
            
            <div className="text-center card-soft">
              <div className="w-20 h-20 bg-gradient-to-br from-soft-orange to-orange-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <TrendingUp className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                Kariyer Gelişimi
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                Öğrendiklerinizle kariyerinizi bir üst seviyeye taşıyın
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-soft-blue to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Üniversite Sertifikası Kazanın
          </h2>
          <p className="text-xl text-blue-100 mb-12 max-w-3xl mx-auto">
            Tamamladığınız kurslar için Türkiye'nin önde gelen üniversitelerinden 
            resmi sertifika alın ve kariyerinizde fark yaratın.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              to="/catalog"
              className="bg-white text-soft-blue hover:bg-gray-100 px-10 py-5 rounded-2xl font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Sertifikalı Kursları Gör
            </Link>
            <Link
              to="/register"
              className="border-2 border-white text-white hover:bg-white hover:text-soft-blue px-10 py-5 rounded-2xl font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Hemen Başla
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
