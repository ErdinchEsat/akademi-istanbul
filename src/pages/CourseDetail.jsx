import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Star, 
  Users, 
  Clock, 
  Globe, 
  Play, 
  CheckCircle, 
  BookOpen,
  Award,
  Share2,
  Heart,
  ChevronDown,
  ChevronUp,
  User,
  Calendar,
  Tag
} from 'lucide-react';
import { useStore } from '../store/useStore';

// Import mock data
import { COURSES, getCourseBySlug } from '../data/courses.ts';
import categoriesData from '../data/categories.json';
import companiesData from '../data/companies.json';
import reviewsData from '../data/reviews/1.json';

const CourseDetail = () => {
  const { slug } = useParams();
  const [course, setCourse] = useState(null);
  const [company, setCompany] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [activeTab, setActiveTab] = useState('about');
  const [showFullDescription, setShowFullDescription] = useState(false);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [showEnrollModal, setShowEnrollModal] = useState(false);

  const { addToCart, addNotification } = useStore();

  useEffect(() => {
    // Find course by slug
    const foundCourse = getCourseBySlug(slug);
    if (foundCourse) {
      setCourse(foundCourse);
      setCompany(companiesData.find(c => c.id === foundCourse.university.id));
      setReviews(reviewsData);
    }
  }, [slug]);

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <BookOpen className="w-8 h-8 text-gray-400" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
            Kurs bulunamadı
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mb-6">
            Aradığınız kurs mevcut değil veya kaldırılmış olabilir.
          </p>
          <Link to="/catalog" className="btn-primary">
            Tüm Kursları Gör
          </Link>
        </div>
      </div>
    );
  }

  const handleEnroll = () => {
    if (course.meta.priceTRY === 0) {
      setIsEnrolled(true);
      addNotification({
        type: 'success',
        title: 'Kayıt Başarılı!',
        message: 'Ücretsiz kursa başarıyla kayıt oldunuz.'
      });
    } else {
      setShowEnrollModal(true);
    }
  };

  const handleAddToCart = () => {
    addToCart(course);
    addNotification({
      type: 'success',
      title: 'Sepete Eklendi',
      message: 'Kurs sepetinize başarıyla eklendi.'
    });
  };

  const handlePurchase = () => {
    setIsEnrolled(true);
    setShowEnrollModal(false);
    addNotification({
      type: 'success',
      title: 'Satın Alma Başarılı!',
      message: 'Kursu başarıyla satın aldınız.'
    });
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'advanced': return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const getDifficultyText = (difficulty) => {
    switch (difficulty) {
      case 'beginner': return 'Başlangıç';
      case 'intermediate': return 'Orta';
      case 'advanced': return 'İleri';
      default: return 'Bilinmiyor';
    }
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Course Header */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-8 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Course Info */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {course.university.name}
                </span>
                <span className="text-gray-300 dark:text-gray-600">•</span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(course.meta.level.toLowerCase())}`}>
                  {getDifficultyText(course.meta.level.toLowerCase())}
                </span>
                {course.meta.priceTRY === 0 && (
                  <span className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400 px-2 py-1 rounded-full text-xs font-medium">
                    Ücretsiz
                  </span>
                )}
              </div>

              <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                {course.title}
              </h1>

              <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
                {course.subtitle}
              </p>

              <div className="flex items-center space-x-6 mb-6">
                <div className="flex items-center space-x-1">
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  <span className="font-semibold text-gray-900 dark:text-gray-100">
                    {course.meta.rating}
                  </span>
                  <span className="text-gray-500 dark:text-gray-400">({course.meta.students.toLocaleString()} öğrenci)</span>
                </div>
                <div className="flex items-center space-x-1 text-gray-500 dark:text-gray-400">
                  <Clock className="w-4 h-4" />
                  <span>{course.meta.hours} saat</span>
                </div>
                <div className="flex items-center space-x-1 text-gray-500 dark:text-gray-400">
                  <Globe className="w-4 h-4" />
                  <span>Türkçe</span>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <button
                  onClick={handleEnroll}
                  disabled={isEnrolled}
                  className={`btn-primary ${isEnrolled ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {isEnrolled ? 'Kayıtlısınız' : course.meta.priceTRY === 0 ? 'Ücretsiz Kayıt Ol' : 'Kayıt Ol'}
                </button>
                
                {course.meta.priceTRY > 0 && !isEnrolled && (
                  <button
                    onClick={handleAddToCart}
                    className="btn-outline"
                  >
                    Sepete Ekle
                  </button>
                )}

                <button className="p-3 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors">
                  <Heart className="w-5 h-5" />
                </button>
                <button className="p-3 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Course Image */}
            <div className="lg:col-span-1">
              <img
                src={course.heroImage}
                alt={course.title}
                className="w-full h-64 object-cover rounded-lg"
              />
            </div>
          </div>
        </div>

        {/* Course Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Tabs */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 mb-8">
              <div className="border-b border-gray-200 dark:border-gray-700">
                <nav className="flex space-x-8 px-6">
                  {['about', 'curriculum', 'instructor', 'reviews'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`py-4 px-1 border-b-2 font-medium text-sm ${
                        activeTab === tab
                          ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
                      }`}
                    >
                      {tab === 'about' && 'Hakkında'}
                      {tab === 'curriculum' && 'Müfredat'}
                      {tab === 'instructor' && 'Eğitmen'}
                      {tab === 'reviews' && 'Yorumlar'}
                    </button>
                  ))}
                </nav>
              </div>

              <div className="p-6">
                {/* About Tab */}
                {activeTab === 'about' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                        Bu Kurs Hakkında
                      </h3>
                      <div className={`text-gray-600 dark:text-gray-400 ${showFullDescription ? '' : 'line-clamp-6'}`}>
                        {course.subtitle}
                      </div>
                      <button
                        onClick={() => setShowFullDescription(!showFullDescription)}
                        className="mt-2 text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 font-medium"
                      >
                        {showFullDescription ? 'Daha Az Göster' : 'Devamını Oku'}
                      </button>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
                        Bu Kursta Öğrenecekleriniz
                      </h4>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        <li className="flex items-start space-x-2">
                          <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-600 dark:text-gray-400">Kurs içeriği detayları</span>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
                        Gereksinimler
                      </h4>
                      <ul className="space-y-2">
                        <li className="flex items-start space-x-2">
                          <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0" />
                          <span className="text-gray-600 dark:text-gray-400">Temel bilgisayar kullanımı</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0" />
                          <span className="text-gray-600 dark:text-gray-400">İlgili alan bilgisi</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                )}

                {/* Curriculum Tab */}
                {activeTab === 'curriculum' && (
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                      Kurs Müfredatı
                    </h3>
                    <div className="space-y-4">
                      <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-medium text-gray-900 dark:text-gray-100">Hafta 1: React Temelleri</h4>
                            <p className="text-sm text-gray-500 dark:text-gray-400">4 ders • 1 saat 30 dakika</p>
                          </div>
                          <ChevronDown className="w-5 h-5 text-gray-400" />
                        </div>
                      </div>
                      <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-medium text-gray-900 dark:text-gray-100">Hafta 2: React Hooks</h4>
                            <p className="text-sm text-gray-500 dark:text-gray-400">3 ders • 1 saat 20 dakika</p>
                          </div>
                          <ChevronDown className="w-5 h-5 text-gray-400" />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Instructor Tab */}
                {activeTab === 'instructor' && (
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                      Eğitmen
                    </h3>
                    <div className="flex items-start space-x-4">
                      <div className="w-16 h-16 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center">
                        <User className="w-8 h-8 text-gray-400" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                          {course.university.name} Eğitmeni
                        </h4>
                        <p className="text-gray-600 dark:text-gray-400 mb-2">
                          Uzman Eğitmen
                        </p>
                        <p className="text-gray-600 dark:text-gray-400">
                          Bu kurs {course.university.name} tarafından verilmektedir.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Reviews Tab */}
                {activeTab === 'reviews' && (
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                      Öğrenci Yorumları
                    </h3>
                    <div className="space-y-6">
                      {reviews.map((review) => (
                        <div key={review.id} className="border-b border-gray-200 dark:border-gray-700 pb-6 last:border-b-0">
                          <div className="flex items-start space-x-3">
                            <img
                              src={review.user.avatar}
                              alt={review.user.name}
                              className="w-10 h-10 rounded-full"
                            />
                            <div className="flex-1">
                              <div className="flex items-center space-x-2 mb-2">
                                <h4 className="font-medium text-gray-900 dark:text-gray-100">
                                  {review.user.name}
                                </h4>
                                <div className="flex items-center space-x-1">
                                  {[...Array(5)].map((_, i) => (
                                    <Star
                                      key={i}
                                      className={`w-4 h-4 ${
                                        i < review.rating
                                          ? 'text-yellow-400 fill-current'
                                          : 'text-gray-300 dark:text-gray-600'
                                      }`}
                                    />
                                  ))}
                                </div>
                              </div>
                              <p className="text-gray-600 dark:text-gray-400 mb-2">
                                {review.text}
                              </p>
                              <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                                <span>{new Date(review.date).toLocaleDateString('tr-TR')}</span>
                                <span>{review.helpful} kişi faydalı buldu</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 sticky top-8">
              <div className="text-center mb-6">
                <div className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                  {course.meta.priceTRY === 0 ? 'Ücretsiz' : `₺${course.meta.priceTRY.toLocaleString()}`}
                </div>
                {course.meta.priceTRY > 0 && (
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    Tek seferlik ödeme
                  </div>
                )}
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Süre</span>
                  <span className="font-medium text-gray-900 dark:text-gray-100">{course.meta.hours} saat</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Seviye</span>
                  <span className="font-medium text-gray-900 dark:text-gray-100">
                    {getDifficultyText(course.meta.level.toLowerCase())}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Dil</span>
                  <span className="font-medium text-gray-900 dark:text-gray-100">
                    Türkçe
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Öğrenci Sayısı</span>
                  <span className="font-medium text-gray-900 dark:text-gray-100">
                    {course.meta.students.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  onClick={handleEnroll}
                  disabled={isEnrolled}
                  className={`w-full btn-primary ${isEnrolled ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {isEnrolled ? 'Kayıtlısınız' : course.meta.priceTRY === 0 ? 'Ücretsiz Kayıt Ol' : 'Kayıt Ol'}
                </button>
                
                {course.meta.priceTRY > 0 && !isEnrolled && (
                  <button
                    onClick={handleAddToCart}
                    className="w-full btn-outline"
                  >
                    Sepete Ekle
                  </button>
                )}

                {isEnrolled && (
                  <Link
                    to={`/course/${course.slug}/learn`}
                    className="w-full btn-primary flex items-center justify-center"
                  >
                    <Play className="w-4 h-4 mr-2" />
                    Öğrenmeye Başla
                  </Link>
                )}
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-3">
                  Bu Kurs İçerir:
                </h4>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Ömür boyu erişim</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Mobil ve masaüstü erişim</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Sertifika</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>30 gün para iade garantisi</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Enroll Modal */}
        {showEnrollModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl max-w-md w-full p-6">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Kursa Kayıt Ol
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                "{course.title}" kursuna kayıt olmak istediğinizden emin misiniz?
              </p>
              <div className="flex items-center justify-between mb-6">
                <span className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  ₺{course.meta.priceTRY.toLocaleString()}
                </span>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  Tek seferlik ödeme
                </span>
              </div>
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowEnrollModal(false)}
                  className="flex-1 btn-secondary"
                >
                  İptal
                </button>
                <button
                  onClick={handlePurchase}
                  className="flex-1 btn-primary"
                >
                  Satın Al
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseDetail;
