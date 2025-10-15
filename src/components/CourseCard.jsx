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
    <div className="bg-white dark:bg-blue-100 rounded-3xl shadow-lg border-0 overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105 flex flex-col aspect-square">
      <div className="relative h-24">
        <img
          src={course.heroImage}
          alt={course.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-2 left-2">
          <span className={`px-2 py-1 rounded-full text-xs font-medium shadow-lg ${getDifficultyColor(course.meta.level)}`}>
            {getDifficultyText(course.meta.level)}
          </span>
        </div>
        {course.meta.priceTRY === 0 && (
          <div className="absolute top-2 right-2">
            <span className="bg-soft-green text-white px-2 py-1 rounded-full text-xs font-medium shadow-lg">
              Ücretsiz
            </span>
          </div>
        )}
      </div>
      
      {/* İçerik Alanı - Kalan alan */}
      <div className="p-3 flex flex-col flex-1">
        {/* Üniversite & Rating */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-gray-500 dark:text-gray-800 font-medium truncate">
            {course.university.name}
          </span>
          <div className="flex items-center space-x-1 flex-shrink-0">
            <Star className="w-3 h-3 text-yellow-400 fill-current" />
            <span className="text-xs font-semibold text-gray-900 dark:text-gray-900">
              {course.meta.rating}
            </span>
          </div>
        </div>

        {/* Kurs Başlığı */}
        <h3 className="text-sm font-bold text-gray-900 dark:text-gray-900 leading-tight line-clamp-2
                min-h-[3.2rem]">  {/* ~2 satır için sabit yükseklik */}
  {course.title}
</h3>
<hr className="border-t border-gray-200 dark:border-gray-400 mb-3" />
              {/* İstatistikler + Fiyat */}
{/* FOOTER: üçlü satır + buton birlikte, alta sabit */}
<div className="mt-auto">
  {/* İstatistikler + Fiyat (sabit yükseklik) */}
  <div className="h-6 mb-3 grid grid-cols-3 items-center justify-items-center 
                  text-center gap-3 text-xs text-gray-500 dark:text-gray-700">
    {/* Sol: Katılımcı */}
    <div className="flex items-center justify-center gap-1">
      <Users className="w-3 h-3" />
      <span>{course.meta.students.toLocaleString()}</span>
    </div>

    {/* Orta: Fiyat */}
    <div>
      {showPrice && (
        course.meta.priceTRY === 0 ? (
          <span className="text-soft-green font-bold text-sm">Ücretsiz</span>
        ) : (
          <span className="text-soft-blue font-bold text-sm">
            ₺{course.meta.priceTRY.toLocaleString()}
          </span>
        )
      )}
    </div>

    {/* Sağ: Saat */}
    <div className="flex items-center justify-center gap-1">
      <Clock className="w-3 h-3" />
      <span>{course.meta.hours}h</span>
    </div>
  </div>

  {/* Buton – her kartta aynı çizgide */}
  <Link
    to={`/course/${course.slug}`}
    className="w-full bg-soft-blue hover:bg-blue-600 text-white px-3 py-2 rounded-lg 
               font-semibold text-xs text-center block transition-all duration-300 shadow-md hover:shadow-lg"
  >
    Detayları Gör
  </Link>
</div>
      </div>
    </div>
  );
};

export default CourseCard;
