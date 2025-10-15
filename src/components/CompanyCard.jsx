import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Users, Star, ExternalLink } from 'lucide-react';

const CompanyCard = ({ company, companyCourses, totalStudents, averageRating }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-md transition-shadow">
      {/* 1. Katman - Logo ve Yazı */}
      <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-start space-x-4">
          <img
            src={company.logo}
            alt={company.name}
            className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
          />
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-1">
              {company.name}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2">
              {company.about}
            </p>
          </div>
        </div>
      </div>

      {/* 2. Katman - Kurs, Öğrenci, Puan */}
      <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex justify-center items-center space-x-8">
          <div className="text-center">
            <div className="flex items-center justify-center w-8 h-8 bg-primary-100 dark:bg-primary-900/20 rounded-lg mx-auto mb-1">
              <BookOpen className="w-4 h-4 text-primary-600" />
            </div>
            <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
              {companyCourses.length}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Kurs</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center w-8 h-8 bg-green-100 dark:bg-green-900/20 rounded-lg mx-auto mb-1">
              <Users className="w-4 h-4 text-green-600" />
            </div>
            <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
              {totalStudents.toLocaleString()}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Öğrenci</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center w-8 h-8 bg-yellow-100 dark:bg-yellow-900/20 rounded-lg mx-auto mb-1">
              <Star className="w-4 h-4 text-yellow-600" />
            </div>
            <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
              {averageRating}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Puan</p>
          </div>
        </div>
      </div>

      {/* 3. Katman - Butonlar */}
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          <Link
            to={`/companies/${company.id}`}
            className="flex-1 btn-primary text-center text-sm mr-2"
          >
            Profili Gör
          </Link>
          <a
            href={company.website}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 text-sm flex items-center justify-center w-10 h-10 flex-shrink-0 rounded-lg transition-colors duration-200"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default CompanyCard;
