import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  Users, 
  Star, 
  TrendingUp, 
  BookOpen,
  Calendar,
  DollarSign,
  BarChart3,
  Settings,
  Upload,
  Save,
  X
} from 'lucide-react';
import { useStore } from '../store/useStore';

// Import mock data
import { COURSES } from '../data/courses.ts';
import categoriesData from '../data/categories.json';

const CompanyDashboard = () => {
  const [activeTab, setActiveTab] = useState('courses');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  const { user, addNotification } = useStore();

  // Mock company courses (in real app, this would be filtered by company)
  useEffect(() => {
    setTimeout(() => {
      setCourses(COURSES.slice(0, 3)); // Show first 3 courses as "company's courses"
      setLoading(false);
    }, 500);
  }, []);

  const [newCourse, setNewCourse] = useState({
    title: '',
    category: '',
    price: '',
    difficulty: 'beginner',
    language: 'tr',
    description: '',
    shortDescription: '',
    whatYouWillLearn: [],
    requirements: [],
    tags: []
  });

  const [newLearningPoint, setNewLearningPoint] = useState('');
  const [newRequirement, setNewRequirement] = useState('');
  const [newTag, setNewTag] = useState('');

  const handleCreateCourse = () => {
    const course = {
      id: Date.now().toString(),
      slug: newCourse.title.toLowerCase().replace(/\s+/g, '-'),
      title: newCourse.title,
      companyId: '1', // Mock company ID
      categoryIds: [newCourse.category],
      difficulty: newCourse.difficulty,
      language: newCourse.language,
      price: parseInt(newCourse.price) || 0,
      isFree: parseInt(newCourse.price) === 0,
      rating: 0,
      enrollments: 0,
      thumbnail: 'https://via.placeholder.com/400x225/0ea5e9/ffffff?text=New+Course',
      shortDescription: newCourse.shortDescription,
      longDescription: newCourse.description,
      whatYouWillLearn: newCourse.whatYouWillLearn,
      requirements: newCourse.requirements,
      tags: newCourse.tags,
      createdAt: new Date().toISOString(),
      duration: '0 saat',
      instructor: {
        name: user?.name || 'Eğitmen',
        title: 'Kurs Eğitmeni',
        avatar: user?.avatar || 'https://via.placeholder.com/80x80/0ea5e9/ffffff?text=E',
        bio: 'Bu kursun eğitmeni'
      }
    };

    setCourses(prev => [course, ...prev]);
    setShowCreateModal(false);
    resetForm();
    addNotification({
      type: 'success',
      title: 'Kurs Oluşturuldu!',
      message: 'Yeni kurs başarıyla oluşturuldu.'
    });
  };

  const handleEditCourse = (course) => {
    setEditingCourse(course);
    setNewCourse({
      title: course.title,
      category: course.categoryIds[0] || '',
      price: course.price.toString(),
      difficulty: course.difficulty,
      language: course.language,
      description: course.longDescription,
      shortDescription: course.shortDescription,
      whatYouWillLearn: course.whatYouWillLearn,
      requirements: course.requirements,
      tags: course.tags
    });
    setShowEditModal(true);
  };

  const handleUpdateCourse = () => {
    setCourses(prev => prev.map(course => 
      course.id === editingCourse.id 
        ? { ...course, ...newCourse, slug: newCourse.title.toLowerCase().replace(/\s+/g, '-') }
        : course
    ));
    setShowEditModal(false);
    setEditingCourse(null);
    resetForm();
    addNotification({
      type: 'success',
      title: 'Kurs Güncellendi!',
      message: 'Kurs bilgileri başarıyla güncellendi.'
    });
  };

  const handleDeleteCourse = (courseId) => {
    setCourses(prev => prev.filter(course => course.id !== courseId));
    addNotification({
      type: 'info',
      title: 'Kurs Silindi',
      message: 'Kurs başarıyla silindi.'
    });
  };

  const resetForm = () => {
    setNewCourse({
      title: '',
      category: '',
      price: '',
      difficulty: 'beginner',
      language: 'tr',
      description: '',
      shortDescription: '',
      whatYouWillLearn: [],
      requirements: [],
      tags: []
    });
  };

  const addLearningPoint = () => {
    if (newLearningPoint.trim()) {
      setNewCourse(prev => ({
        ...prev,
        whatYouWillLearn: [...prev.whatYouWillLearn, newLearningPoint.trim()]
      }));
      setNewLearningPoint('');
    }
  };

  const addRequirement = () => {
    if (newRequirement.trim()) {
      setNewCourse(prev => ({
        ...prev,
        requirements: [...prev.requirements, newRequirement.trim()]
      }));
      setNewRequirement('');
    }
  };

  const addTag = () => {
    if (newTag.trim()) {
      setNewCourse(prev => ({
        ...prev,
        tags: [...prev.tags, newTag.trim()]
      }));
      setNewTag('');
    }
  };

  const removeItem = (array, index) => {
    setNewCourse(prev => ({
      ...prev,
      [array]: prev[array].filter((_, i) => i !== index)
    }));
  };

  if (loading) {
    return (
      <div className="min-h-screen py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/3 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2 space-y-6">
                <div className="h-64 bg-gray-200 dark:bg-gray-700 rounded"></div>
              </div>
              <div className="h-96 bg-gray-200 dark:bg-gray-700 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Kurslarınızı yönetin ve istatistikleri görüntüleyin
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center">
              <div className="p-3 bg-primary-100 dark:bg-primary-900/20 rounded-lg">
                <BookOpen className="w-6 h-6 text-primary-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Toplam Kurs</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{courses.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-lg">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Toplam Öğrenci</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {courses.reduce((sum, course) => sum + (course.meta?.students || 0), 0).toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center">
              <div className="p-3 bg-yellow-100 dark:bg-yellow-900/20 rounded-lg">
                <Star className="w-6 h-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Ortalama Puan</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {courses.length > 0 ? (courses.reduce((sum, course) => sum + (course.meta?.rating || 0), 0) / courses.length).toFixed(1) : '0.0'}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                <DollarSign className="w-6 h-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Toplam Gelir</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  ₺{courses.reduce((sum, course) => sum + ((course.meta?.priceTRY || 0) * (course.meta?.students || 0)), 0).toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 mb-8">
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="flex space-x-8 px-6">
              {['courses', 'applications', 'settings'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab
                      ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
                  }`}
                >
                  {tab === 'courses' && 'Kurslarım'}
                  {tab === 'applications' && 'Başvurular'}
                  {tab === 'settings' && 'Ayarlar'}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {/* Courses Tab */}
            {activeTab === 'courses' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                    Kurslarım ({courses.length})
                  </h2>
                  <button
                    onClick={() => setShowCreateModal(true)}
                    className="btn-primary flex items-center"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Yeni Kurs Oluştur
                  </button>
                </div>

                {courses.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {courses.map((course) => (
                      <div key={course.id} className="bg-gray-50 dark:bg-gray-700 rounded-xl p-6">
                        <div className="flex items-start justify-between mb-4">
                          <img
                            src={course.heroImage}
                            alt={course.title}
                            className="w-full h-32 object-cover rounded-lg"
                          />
                        </div>
                        
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                          {course.title}
                        </h3>
                        
                        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                          {course.subtitle}
                        </p>
                        
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                            <div className="flex items-center space-x-1">
                              <Users className="w-4 h-4" />
                              <span>{(course.meta?.students || 0).toLocaleString()}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Star className="w-4 h-4 text-yellow-400 fill-current" />
                              <span>{course.meta?.rating || 0}</span>
                            </div>
                          </div>
                          
                          <div className="text-right">
                            {course.meta?.priceTRY === 0 ? (
                              <span className="text-green-600 font-semibold">Ücretsiz</span>
                            ) : (
                              <span className="text-primary-600 font-semibold">
                                ₺{(course.meta?.priceTRY || 0).toLocaleString()}
                              </span>
                            )}
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => handleEditCourse(course)}
                            className="flex-1 btn-secondary text-sm"
                          >
                            <Edit className="w-4 h-4 mr-1" />
                            Düzenle
                          </button>
                          <button
                            onClick={() => handleDeleteCourse(course.id)}
                            className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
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
                    <p className="text-gray-500 dark:text-gray-400 mb-6">
                      İlk kursunuzu oluşturmaya başlayın!
                    </p>
                    <button
                      onClick={() => setShowCreateModal(true)}
                      className="btn-primary"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      İlk Kursu Oluştur
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Applications Tab */}
            {activeTab === 'applications' && (
              <div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
                  Başvurular
                </h2>
                <div className="text-center py-12">
                  <div className="w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Calendar className="w-12 h-12 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                    Henüz başvuru yok
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400">
                    Kurslarınıza başvuru yapıldığında burada görünecek.
                  </p>
                </div>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
                  Hesap Ayarları
                </h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Kurum Adı
                    </label>
                    <input
                      type="text"
                      defaultValue="Akademi İstanbul"
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      E-posta
                    </label>
                    <input
                      type="email"
                      defaultValue="info@akademiistanbul.com"
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Açıklama
                    </label>
                    <textarea
                      rows={4}
                      defaultValue="Türkiye'nin önde gelen üniversitelerinden kaliteli eğitim içeriklerine tek platformdan erişim sağlayan modern bir online eğitim platformudur."
                      className="input-field"
                    />
                  </div>
                  <button className="btn-primary">
                    <Save className="w-4 h-4 mr-2" />
                    Değişiklikleri Kaydet
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Create Course Modal */}
        {showCreateModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                    Yeni Kurs Oluştur
                  </h3>
                  <button
                    onClick={() => {
                      setShowCreateModal(false);
                      resetForm();
                    }}
                    className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Kurs Başlığı *
                      </label>
                      <input
                        type="text"
                        value={newCourse.title}
                        onChange={(e) => setNewCourse(prev => ({ ...prev, title: e.target.value }))}
                        className="input-field"
                        placeholder="Kurs başlığını girin"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Kategori *
                      </label>
                      <select
                        value={newCourse.category}
                        onChange={(e) => setNewCourse(prev => ({ ...prev, category: e.target.value }))}
                        className="input-field"
                      >
                        <option value="">Kategori seçin</option>
                        {categoriesData.map(category => (
                          <option key={category.id} value={category.id}>
                            {category.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Fiyat (₺)
                      </label>
                      <input
                        type="number"
                        value={newCourse.price}
                        onChange={(e) => setNewCourse(prev => ({ ...prev, price: e.target.value }))}
                        className="input-field"
                        placeholder="0"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Seviye
                      </label>
                      <select
                        value={newCourse.difficulty}
                        onChange={(e) => setNewCourse(prev => ({ ...prev, difficulty: e.target.value }))}
                        className="input-field"
                      >
                        <option value="beginner">Başlangıç</option>
                        <option value="intermediate">Orta</option>
                        <option value="advanced">İleri</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Dil
                      </label>
                      <select
                        value={newCourse.language}
                        onChange={(e) => setNewCourse(prev => ({ ...prev, language: e.target.value }))}
                        className="input-field"
                      >
                        <option value="tr">Türkçe</option>
                        <option value="en">English</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Kısa Açıklama *
                    </label>
                    <input
                      type="text"
                      value={newCourse.shortDescription}
                      onChange={(e) => setNewCourse(prev => ({ ...prev, shortDescription: e.target.value }))}
                      className="input-field"
                      placeholder="Kurs hakkında kısa açıklama"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Detaylı Açıklama
                    </label>
                    <textarea
                      rows={4}
                      value={newCourse.description}
                      onChange={(e) => setNewCourse(prev => ({ ...prev, description: e.target.value }))}
                      className="input-field"
                      placeholder="Kurs hakkında detaylı açıklama"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bu Kursta Öğrenecekleriniz
                    </label>
                    <div className="space-y-2">
                      <div className="flex space-x-2">
                        <input
                          type="text"
                          value={newLearningPoint}
                          onChange={(e) => setNewLearningPoint(e.target.value)}
                          className="flex-1 input-field"
                          placeholder="Öğrenme hedefi ekle"
                          onKeyPress={(e) => e.key === 'Enter' && addLearningPoint()}
                        />
                        <button
                          type="button"
                          onClick={addLearningPoint}
                          className="btn-secondary"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="space-y-1">
                        {newCourse.whatYouWillLearn.map((point, index) => (
                          <div key={index} className="flex items-center justify-between bg-gray-50 dark:bg-gray-700 rounded-lg px-3 py-2">
                            <span className="text-sm text-gray-900 dark:text-gray-100">{point}</span>
                            <button
                              onClick={() => removeItem('whatYouWillLearn', index)}
                              className="text-gray-400 hover:text-red-500"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Gereksinimler
                    </label>
                    <div className="space-y-2">
                      <div className="flex space-x-2">
                        <input
                          type="text"
                          value={newRequirement}
                          onChange={(e) => setNewRequirement(e.target.value)}
                          className="flex-1 input-field"
                          placeholder="Gereksinim ekle"
                          onKeyPress={(e) => e.key === 'Enter' && addRequirement()}
                        />
                        <button
                          type="button"
                          onClick={addRequirement}
                          className="btn-secondary"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="space-y-1">
                        {newCourse.requirements.map((req, index) => (
                          <div key={index} className="flex items-center justify-between bg-gray-50 dark:bg-gray-700 rounded-lg px-3 py-2">
                            <span className="text-sm text-gray-900 dark:text-gray-100">{req}</span>
                            <button
                              onClick={() => removeItem('requirements', index)}
                              className="text-gray-400 hover:text-red-500"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex space-x-3">
                    <button
                      onClick={() => {
                        setShowCreateModal(false);
                        resetForm();
                      }}
                      className="flex-1 btn-secondary"
                    >
                      İptal
                    </button>
                    <button
                      onClick={handleCreateCourse}
                      disabled={!newCourse.title || !newCourse.category || !newCourse.shortDescription}
                      className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Save className="w-4 h-4 mr-2" />
                      Kursu Oluştur
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Edit Course Modal */}
        {showEditModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                    Kursu Düzenle
                  </h3>
                  <button
                    onClick={() => {
                      setShowEditModal(false);
                      setEditingCourse(null);
                      resetForm();
                    }}
                    className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Same form as create modal */}
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Kurs Başlığı *
                      </label>
                      <input
                        type="text"
                        value={newCourse.title}
                        onChange={(e) => setNewCourse(prev => ({ ...prev, title: e.target.value }))}
                        className="input-field"
                        placeholder="Kurs başlığını girin"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Kategori *
                      </label>
                      <select
                        value={newCourse.category}
                        onChange={(e) => setNewCourse(prev => ({ ...prev, category: e.target.value }))}
                        className="input-field"
                      >
                        <option value="">Kategori seçin</option>
                        {categoriesData.map(category => (
                          <option key={category.id} value={category.id}>
                            {category.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Fiyat (₺)
                      </label>
                      <input
                        type="number"
                        value={newCourse.price}
                        onChange={(e) => setNewCourse(prev => ({ ...prev, price: e.target.value }))}
                        className="input-field"
                        placeholder="0"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Seviye
                      </label>
                      <select
                        value={newCourse.difficulty}
                        onChange={(e) => setNewCourse(prev => ({ ...prev, difficulty: e.target.value }))}
                        className="input-field"
                      >
                        <option value="beginner">Başlangıç</option>
                        <option value="intermediate">Orta</option>
                        <option value="advanced">İleri</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Dil
                      </label>
                      <select
                        value={newCourse.language}
                        onChange={(e) => setNewCourse(prev => ({ ...prev, language: e.target.value }))}
                        className="input-field"
                      >
                        <option value="tr">Türkçe</option>
                        <option value="en">English</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Kısa Açıklama *
                    </label>
                    <input
                      type="text"
                      value={newCourse.shortDescription}
                      onChange={(e) => setNewCourse(prev => ({ ...prev, shortDescription: e.target.value }))}
                      className="input-field"
                      placeholder="Kurs hakkında kısa açıklama"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Detaylı Açıklama
                    </label>
                    <textarea
                      rows={4}
                      value={newCourse.description}
                      onChange={(e) => setNewCourse(prev => ({ ...prev, description: e.target.value }))}
                      className="input-field"
                      placeholder="Kurs hakkında detaylı açıklama"
                    />
                  </div>

                  <div className="flex space-x-3">
                    <button
                      onClick={() => {
                        setShowEditModal(false);
                        setEditingCourse(null);
                        resetForm();
                      }}
                      className="flex-1 btn-secondary"
                    >
                      İptal
                    </button>
                    <button
                      onClick={handleUpdateCourse}
                      disabled={!newCourse.title || !newCourse.category || !newCourse.shortDescription}
                      className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Save className="w-4 h-4 mr-2" />
                      Değişiklikleri Kaydet
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CompanyDashboard;
