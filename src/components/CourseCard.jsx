import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Users, Clock } from 'lucide-react';

const CourseCard = ({ course, showPrice = true, showBorders = true }) => {
  const getDifficultyText = (level) => {
    switch (level) {
      case 'Beginner': return 'Başlangıç';
      case 'Intermediate': return 'Orta';
      case 'Advanced': return 'İleri';
      default: return 'Başlangıç';
    }
  };

  const getDifficultyColor = (level) => {
    switch (level) {
      case 'Beginner': return 'bg-green-100 text-green-800';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'Advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-green-100 text-green-800';
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg border-0 overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105 flex flex-col h-full">
      <div className="relative">
        <img
          src={course.heroImage}
          alt={course.title}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 rounded-full text-xs font-medium shadow-lg ${getDifficultyColor(course.meta.level)}`}>
            {getDifficultyText(course.meta.level)}
          </span>
        </div>
        {course.meta.priceTRY === 0 && (
          <div className="absolute top-4 right-4">
            <span className="bg-soft-green text-white px-3 py-1 rounded-full text-xs font-medium shadow-lg">
              Ücretsiz
            </span>
          </div>
        )}
      </div>
      
      {/* Bölüm 1: Üniversite & Rating */}
      <div className={`px-6 py-4 ${showBorders ? 'border-b border-gray-200' : ''}`}>
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-500 font-medium truncate">
            {course.university.name}
          </span>
          <div className="flex items-center space-x-1 flex-shrink-0">
            <Star className="w-3 h-3 text-yellow-400 fill-current" />
            <span className="text-xs font-semibold text-gray-900">
              {course.meta.rating}
            </span>
          </div>
        </div>
      </div>

      {/* Bölüm 2: Kurs Bilgileri - Flex-1 ile esnek alan */}
      <div className={`px-6 py-4 ${showBorders ? 'border-b border-gray-200' : ''} flex-1 flex flex-col`}>
        {/* Course Title */}
        <h3 className="text-base font-bold text-gray-900 mb-2 line-clamp-2 leading-tight">
          {course.title}
        </h3>
        
        {/* Short Description */}
        <p className="text-gray-600 text-xs mb-3 line-clamp-2 leading-relaxed">
          {course.subtitle}
        </p>
        
        {/* Course Statistics - Aligned */}
        <div className="flex items-center justify-between text-sm text-gray-500 mt-auto">
          {/* Enrollments - Left */}
          <div className="flex items-center space-x-1 whitespace-nowrap flex-shrink-0">
            <Users className="w-4 h-4" />
            <span>{course.meta.students.toLocaleString()}</span>
          </div>

          {/* Duration - Center */}
          <div className="flex items-center space-x-1 whitespace-nowrap flex-shrink-0">
            <Clock className="w-4 h-4" />
            <span>{course.meta.hours} saat</span>
          </div>
          
          {/* Price - Right */}
          {showPrice && (
            <div className="text-right flex-shrink-0">
              {course.meta.priceTRY === 0 ? (
                <span className="text-soft-green font-bold text-lg">Ücretsiz</span>
              ) : (
                <span className="text-soft-blue font-bold text-lg">
                  ₺{course.meta.priceTRY.toLocaleString()}
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Bölüm 3: Button - Sabit yükseklik */}
      <div className="px-6 py-4">
        <Link
          to={`/course/${course.slug}`}
          className="w-full bg-soft-blue hover:bg-blue-600 text-white px-4 py-2.5 rounded-lg font-semibold text-sm text-center block transition-all duration-300 shadow-md hover:shadow-lg"
        >
          Detayları Gör
        </Link>
      </div>
    </div>
  );
};

export default CourseCard;
