import React, { useState, useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { 
  Search, 
  Filter, 
  SortAsc, 
  Grid, 
  List, 
  Star, 
  Users, 
  Clock,
  ChevronDown,
  X,
  SlidersHorizontal
} from 'lucide-react';
import { useStore } from '../store/useStore';

// Import components
import CourseCard from '../components/CourseCard';

// Import TypeScript data
import { COURSES } from '../data/courses';
import categoriesData from '../data/categories.json';

const Catalog = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const coursesPerPage = 12;
  
  // Filter states
  const [selectedInstructors, setSelectedInstructors] = useState([]);
  const [selectedEducationTypes, setSelectedEducationTypes] = useState([]);
  const [selectedEducationLevels, setSelectedEducationLevels] = useState([]);

  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    selectedDifficulty,
    setSelectedDifficulty,
    priceFilter,
    setPriceFilter,
    sortBy,
    setSortBy
  } = useStore();

  // Filter and sort courses
  const filteredCourses = useMemo(() => {
    let filtered = [...COURSES];
    
    console.log('Total courses:', filtered.length);
    console.log('Selected instructors:', selectedInstructors);

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(course =>
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.university.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Instructor filter - only apply if filters are selected
    if (selectedInstructors.length > 0) {
      console.log('Applying instructor filter...');
      filtered = filtered.filter(course => {
        const universityName = course.university.name.toLowerCase();
        const matches = selectedInstructors.some(instructor => {
          const instructorLower = instructor.toLowerCase();
          console.log(`Checking instructor: ${instructorLower} against university: ${universityName}`);
          // Check for exact and partial matches
          if (instructorLower === 'boğaziçi') {
            const result = universityName.includes('boğaziçi') || universityName.includes('bogazici');
            console.log(`Boğaziçi match result: ${result}`);
            return result;
          }
          if (instructorLower === 'istanbul teknik') {
            const result = universityName.includes('istanbul teknik') || universityName.includes('itü') || universityName.includes('itu') || universityName.includes('teknik');
            console.log(`İTÜ match result: ${result}`);
            return result;
          }
          const result = universityName.includes(instructorLower);
          console.log(`Generic match result: ${result}`);
          return result;
        });
        console.log(`Course: ${course.title}, University: ${course.university.name}, Matches: ${matches}`);
        return matches;
      });
      console.log('After instructor filter:', filtered.length);
    }

    // Education type filter - only apply if filters are selected
    if (selectedEducationTypes.length > 0) {
      filtered = filtered.filter(course => {
        if (selectedEducationTypes.includes('free') && course.meta.priceTRY === 0) return true;
        if (selectedEducationTypes.includes('paid') && course.meta.priceTRY > 0) return true;
        return false;
      });
    }

    // Education level filter - only apply if filters are selected
    if (selectedEducationLevels.length > 0) {
      filtered = filtered.filter(course => {
        const level = course.meta.level.toLowerCase();
        return selectedEducationLevels.some(selectedLevel => {
          if (selectedLevel === 'basic') return level === 'beginner';
          if (selectedLevel === 'intermediate') return level === 'intermediate';
          if (selectedLevel === 'advanced') return level === 'advanced';
          return false;
        });
      });
    }

    // Difficulty filter
    if (selectedDifficulty) {
      filtered = filtered.filter(course => course.meta.level.toLowerCase() === selectedDifficulty);
    }

    // Price filter
    if (priceFilter === 'free') {
      filtered = filtered.filter(course => course.meta.priceTRY === 0);
    } else if (priceFilter === 'paid') {
      filtered = filtered.filter(course => course.meta.priceTRY > 0);
    }

    // Sort
    switch (sortBy) {
      case 'newest':
        // Skip for now as we don't have createdAt in new structure
        break;
      case 'oldest':
        // Skip for now as we don't have createdAt in new structure
        break;
      case 'rating':
        filtered.sort((a, b) => b.meta.rating - a.meta.rating);
        break;
      case 'price-low':
        filtered.sort((a, b) => a.meta.priceTRY - b.meta.priceTRY);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.meta.priceTRY - a.meta.priceTRY);
        break;
      case 'enrollments':
        filtered.sort((a, b) => b.meta.students - a.meta.students);
        break;
      default: // relevance
        // Keep original order for relevance
        break;
    }

    return filtered;
  }, [searchQuery, selectedCategory, selectedDifficulty, priceFilter, sortBy, selectedInstructors, selectedEducationTypes, selectedEducationLevels]);

  // Pagination
  const totalPages = Math.ceil(filteredCourses.length / coursesPerPage);
  const paginatedCourses = filteredCourses.slice(
    (currentPage - 1) * coursesPerPage,
    currentPage * coursesPerPage
  );

  // Update URL params
  useEffect(() => {
    const params = new URLSearchParams();
    if (searchQuery) params.set('search', searchQuery);
    if (selectedCategory) params.set('category', selectedCategory.id);
    if (selectedDifficulty) params.set('difficulty', selectedDifficulty);
    if (priceFilter !== 'all') params.set('price', priceFilter);
    if (sortBy !== 'relevance') params.set('sort', sortBy);
    if (currentPage > 1) params.set('page', currentPage.toString());
    
    setSearchParams(params);
  }, [searchQuery, selectedCategory, selectedDifficulty, priceFilter, sortBy, currentPage, setSearchParams]);

  // Load from URL params
  useEffect(() => {
    const search = searchParams.get('search');
    const category = searchParams.get('category');
    const difficulty = searchParams.get('difficulty');
    const price = searchParams.get('price');
    const sort = searchParams.get('sort');
    const page = searchParams.get('page');

    if (search) setSearchQuery(search);
    if (category) {
      const cat = categoriesData.find(c => c.id === category);
      if (cat) setSelectedCategory(cat);
    }
    if (difficulty) setSelectedDifficulty(difficulty);
    if (price) setPriceFilter(price);
    if (sort) setSortBy(sort);
    if (page) setCurrentPage(parseInt(page));
  }, [searchParams, setSearchQuery, setSelectedCategory, setSelectedDifficulty, setPriceFilter, setSortBy]);

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory(null);
    setSelectedDifficulty(null);
    setPriceFilter('all');
    setSortBy('relevance');
    setCurrentPage(1);
    setSelectedInstructors([]);
    setSelectedEducationTypes([]);
    setSelectedEducationLevels([]);
  };

  // Filter handlers
  const handleInstructorChange = (instructor, checked) => {
    if (checked) {
      setSelectedInstructors(prev => [...prev, instructor]);
    } else {
      setSelectedInstructors(prev => prev.filter(i => i !== instructor));
    }
  };

  const handleEducationTypeChange = (type, checked) => {
    if (checked) {
      setSelectedEducationTypes(prev => [...prev, type]);
    } else {
      setSelectedEducationTypes(prev => prev.filter(t => t !== type));
    }
  };

  const handleEducationLevelChange = (level, checked) => {
    if (checked) {
      setSelectedEducationLevels(prev => [...prev, level]);
    } else {
      setSelectedEducationLevels(prev => prev.filter(l => l !== level));
    }
  };


  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100">
                Online Eğitimler ve Üniversite Sertifikalı Kurslar
              </h1>
            </div>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-3">
            {categoriesData.map((category, index) => (
              <button
                key={category.id}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  index === 0 
                    ? 'bg-blue-100 text-blue-800 border border-blue-200' 
                    : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
                } dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 dark:hover:bg-gray-700`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Search and Sort Bar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Eğitim Ara..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>
          <div className="sm:w-64">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="relevance">Kursları Sırala</option>
              <option value="newest">En Yeni</option>
              <option value="oldest">En Eski</option>
              <option value="rating">En Yüksek Puan</option>
              <option value="price-low">Fiyat (Düşük-Yüksek)</option>
              <option value="price-high">Fiyat (Yüksek-Düşük)</option>
              <option value="enrollments">En Popüler</option>
            </select>
          </div>
        </div>

        {/* Main Content Layout */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Sidebar - Filters */}
          <div className="lg:w-80 flex-shrink-0">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Filtre</h3>
                <ChevronDown className="w-5 h-5 text-gray-400" />
              </div>

              {/* EĞİTİMCİLER Section */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-3">EĞİTİMCİLER</h4>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input 
                      type="checkbox" 
                      checked={selectedInstructors.includes('boğaziçi')}
                      onChange={(e) => handleInstructorChange('boğaziçi', e.target.checked)}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600" 
                    />
                    <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">Boğaziçi Üniversitesi</span>
                  </label>
                  <label className="flex items-center">
                    <input 
                      type="checkbox" 
                      checked={selectedInstructors.includes('istanbul teknik')}
                      onChange={(e) => handleInstructorChange('istanbul teknik', e.target.checked)}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600" 
                    />
                    <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">İstanbul Teknik Üniversitesi</span>
                  </label>
                </div>
              </div>

              {/* EĞİTİM TİPİ Section */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-3">EĞİTİM TİPİ</h4>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input 
                      type="checkbox" 
                      checked={selectedEducationTypes.includes('free')}
                      onChange={(e) => handleEducationTypeChange('free', e.target.checked)}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600" 
                    />
                    <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">Ücretsiz Eğitimler</span>
                  </label>
                  <label className="flex items-center">
                    <input 
                      type="checkbox" 
                      checked={selectedEducationTypes.includes('paid')}
                      onChange={(e) => handleEducationTypeChange('paid', e.target.checked)}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600" 
                    />
                    <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">Ücretli Eğitimler</span>
                  </label>
                </div>
              </div>

              {/* EĞİTİM SEVİYESİ Section */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-3">EĞİTİM SEVİYESİ</h4>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input 
                      type="checkbox" 
                      checked={selectedEducationLevels.includes('basic')}
                      onChange={(e) => handleEducationLevelChange('basic', e.target.checked)}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600" 
                    />
                    <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">Temel Seviye</span>
                  </label>
                  <label className="flex items-center">
                    <input 
                      type="checkbox" 
                      checked={selectedEducationLevels.includes('intermediate')}
                      onChange={(e) => handleEducationLevelChange('intermediate', e.target.checked)}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600" 
                    />
                    <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">Orta Seviye</span>
                  </label>
                  <label className="flex items-center">
                    <input 
                      type="checkbox" 
                      checked={selectedEducationLevels.includes('advanced')}
                      onChange={(e) => handleEducationLevelChange('advanced', e.target.checked)}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600" 
                    />
                    <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">İleri Seviye</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content Area - Course Listing */}
          <div className="flex-1">
            {/* Course Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginatedCourses.map((course) => (
                <CourseCard key={course.id} course={course} showBorders={false} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-12 flex justify-center">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed dark:bg-gray-800 dark:border-gray-600 dark:text-gray-400 dark:hover:bg-gray-700"
                  >
                    Önceki
                  </button>
                  
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`px-3 py-2 text-sm font-medium rounded-lg ${
                        currentPage === page
                          ? 'bg-primary-600 text-white'
                          : 'text-gray-500 bg-white border border-gray-300 hover:bg-gray-50 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-400 dark:hover:bg-gray-700'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                  
                  <button
                    onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                    disabled={currentPage === totalPages}
                    className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed dark:bg-gray-800 dark:border-gray-600 dark:text-gray-400 dark:hover:bg-gray-700"
                  >
                    Sonraki
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* No Results */}
        {paginatedCourses.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
              Kurs bulunamadı
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mb-6">
              Arama kriterlerinize uygun kurs bulunamadı. Filtreleri değiştirmeyi deneyin.
            </p>
            <button
              onClick={clearFilters}
              className="btn-primary"
            >
              Filtreleri Temizle
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Catalog;
