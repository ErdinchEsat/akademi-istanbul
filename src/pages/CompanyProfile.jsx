import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Globe, 
  Twitter, 
  Linkedin, 
  Youtube, 
  Users, 
  BookOpen, 
  Star, 
  ExternalLink,
  MapPin,
  Calendar,
  Award
} from 'lucide-react';

// Import mock data
import companiesData from '../data/companies.json';
import coursesData from '../data/courses.json';

const CompanyProfile = () => {
  const { id } = useParams();
  const [company, setCompany] = useState(null);
  const [companyCourses, setCompanyCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const foundCompany = companiesData.find(c => c.id === id);
      if (foundCompany) {
        setCompany(foundCompany);
        setCompanyCourses(coursesData.filter(course => course.companyId === id));
      }
      setLoading(false);
    }, 500);
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/3 mb-4"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="md:col-span-2 space-y-6">
                <div className="h-64 bg-gray-200 dark:bg-gray-700 rounded"></div>
                <div className="h-32 bg-gray-200 dark:bg-gray-700 rounded"></div>
              </div>
              <div className="h-96 bg-gray-200 dark:bg-gray-700 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!company) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <BookOpen className="w-8 h-8 text-gray-400" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
            Kurum bulunamadı
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mb-6">
            Aradığınız kurum mevcut değil veya kaldırılmış olabilir.
          </p>
          <Link to="/companies" className="btn-primary">
            Tüm Kurumları Gör
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Company Header */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden mb-8">
          {/* Banner */}
          <div className="h-64 bg-gradient-to-r from-primary-500 to-primary-600 relative">
            <div className="absolute inset-0 bg-black bg-opacity-20"></div>
            <div className="absolute bottom-6 left-6 right-6">
              <div className="flex items-end space-x-6">
                <img
                  src={company.logo}
                  alt={company.name}
                  className="w-24 h-24 rounded-xl shadow-lg"
                />
                <div className="flex-1 text-white">
                  <h1 className="text-3xl font-bold mb-2">{company.name}</h1>
                  <p className="text-primary-100 text-lg">{company.about}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Company Info */}
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                  Hakkımızda
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                  {company.about}
                </p>

                {/* Social Links */}
                <div className="flex items-center space-x-4">
                  <a
                    href={company.socialLinks?.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-gray-400 hover:text-blue-400 transition-colors"
                  >
                    <Twitter className="w-5 h-5" />
                  </a>
                  <a
                    href={company.socialLinks?.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a
                    href={company.socialLinks?.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <Youtube className="w-5 h-5" />
                  </a>
                  <a
                    href={company.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-gray-400 hover:text-primary-600 transition-colors"
                  >
                    <Globe className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Stats */}
              <div className="space-y-4">
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <div className="flex items-center space-x-3 mb-2">
                    <Users className="w-5 h-5 text-primary-600" />
                    <span className="font-semibold text-gray-900 dark:text-gray-100">
                      {company.stats.students.toLocaleString()} Öğrenci
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Aktif öğrenci sayısı
                  </p>
                </div>

                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <div className="flex items-center space-x-3 mb-2">
                    <BookOpen className="w-5 h-5 text-primary-600" />
                    <span className="font-semibold text-gray-900 dark:text-gray-100">
                      {company.stats.courses} Kurs
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Yayınlanan kurs sayısı
                  </p>
                </div>

                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <div className="flex items-center space-x-3 mb-2">
                    <Star className="w-5 h-5 text-yellow-500" />
                    <span className="font-semibold text-gray-900 dark:text-gray-100">
                      {company.stats.rating} Puan
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Ortalama kurs puanı
                  </p>
                </div>

                <a
                  href={company.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full btn-primary flex items-center justify-center"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Web Sitesini Ziyaret Et
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Courses Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              Kurslar ({companyCourses.length})
            </h2>
            <Link
              to={`/catalog?company=${company.id}`}
              className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 font-medium"
            >
              Tümünü Gör
            </Link>
          </div>

          {companyCourses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {companyCourses.map((course) => (
                <div key={course.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-md transition-shadow">
                  <div className="relative">
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        course.difficulty === 'beginner' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' :
                        course.difficulty === 'intermediate' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400' :
                        'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                      }`}>
                        {course.difficulty === 'beginner' ? 'Başlangıç' : 
                         course.difficulty === 'intermediate' ? 'Orta' : 'İleri'}
                      </span>
                    </div>
                    {course.isFree && (
                      <div className="absolute top-4 right-4">
                        <span className="bg-green-600 text-white px-2 py-1 rounded-full text-xs font-medium">
                          Ücretsiz
                        </span>
                      </div>
                    )}
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {course.duration}
                      </span>
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                          {course.rating}
                        </span>
                      </div>
                    </div>
                    
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2 line-clamp-2">
                      {course.title}
                    </h3>
                    
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                      {course.shortDescription}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                        <div className="flex items-center space-x-1">
                          <Users className="w-4 h-4" />
                          <span>{course.enrollments.toLocaleString()}</span>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        {course.isFree ? (
                          <span className="text-green-600 font-semibold">Ücretsiz</span>
                        ) : (
                          <span className="text-primary-600 font-semibold">
                            ₺{course.price.toLocaleString()}
                          </span>
                        )}
                      </div>
                    </div>
                    
                    <Link
                      to={`/course/${course.slug}`}
                      className="mt-4 w-full btn-primary text-center block"
                    >
                      Detayları Gör
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                Henüz kurs yok
              </h3>
              <p className="text-gray-500 dark:text-gray-400">
                Bu kurum henüz kurs yayınlamamış.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CompanyProfile;
