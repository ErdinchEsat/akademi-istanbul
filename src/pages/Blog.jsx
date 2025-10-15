import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Calendar, 
  User, 
  Tag, 
  Search, 
  Filter,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  TrendingUp,
  Star
} from 'lucide-react';

const Blog = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;

  const categories = [
    { id: 'all', name: 'Tümü', count: 12 },
    { id: 'technology', name: 'Teknoloji', count: 4 },
    { id: 'education', name: 'Eğitim', count: 3 },
    { id: 'career', name: 'Kariyer', count: 3 },
    { id: 'tips', name: 'İpuçları', count: 2 }
  ];

  const mockPosts = [
    {
      id: 1,
      title: 'React ile Modern Web Geliştirme: 2024 Rehberi',
      excerpt: 'React 18\'in yeni özelliklerini keşfedin ve modern web uygulamaları geliştirmeyi öğrenin.',
      content: 'React, günümüzün en popüler JavaScript kütüphanelerinden biridir...',
      author: 'Ayşe Demir',
      authorAvatar: 'https://via.placeholder.com/40x40/0ea5e9/ffffff?text=AD',
      date: '2024-01-15',
      readTime: '5 dk',
      category: 'technology',
      tags: ['React', 'JavaScript', 'Web Geliştirme'],
      image: 'https://via.placeholder.com/400x250/0ea5e9/ffffff?text=React+Guide',
      featured: true
    },
    {
      id: 2,
      title: 'Online Eğitimde Başarılı Olmanın 10 Altın Kuralı',
      excerpt: 'Online eğitimlerden maksimum verim almak için uygulamanız gereken stratejiler.',
      content: 'Online eğitim, geleneksel eğitim yöntemlerine göre farklı yaklaşımlar gerektirir...',
      author: 'Mehmet Kaya',
      authorAvatar: 'https://via.placeholder.com/40x40/10b981/ffffff?text=MK',
      date: '2024-01-12',
      readTime: '7 dk',
      category: 'education',
      tags: ['Online Eğitim', 'Başarı', 'Strateji'],
      image: 'https://via.placeholder.com/400x250/10b981/ffffff?text=Online+Learning',
      featured: false
    },
    {
      id: 3,
      title: 'Yazılım Geliştirici Olarak Kariyer Yolculuğu',
      excerpt: 'Yazılım geliştirme alanında kariyer yapmak isteyenler için kapsamlı rehber.',
      content: 'Yazılım geliştirme, günümüzün en hızlı büyüyen sektörlerinden biridir...',
      author: 'Can Yılmaz',
      authorAvatar: 'https://via.placeholder.com/40x40/ef4444/ffffff?text=CY',
      date: '2024-01-10',
      readTime: '8 dk',
      category: 'career',
      tags: ['Kariyer', 'Yazılım', 'Geliştirme'],
      image: 'https://via.placeholder.com/400x250/ef4444/ffffff?text=Career+Guide',
      featured: true
    },
    {
      id: 4,
      title: 'Python ile Veri Analizi: Başlangıç Rehberi',
      excerpt: 'Python kullanarak veri analizi yapmaya başlamak için temel kavramlar ve araçlar.',
      content: 'Python, veri analizi için en popüler programlama dillerinden biridir...',
      author: 'Zeynep Aksoy',
      authorAvatar: 'https://via.placeholder.com/40x40/8b5cf6/ffffff?text=ZA',
      date: '2024-01-08',
      readTime: '6 dk',
      category: 'technology',
      tags: ['Python', 'Veri Analizi', 'Programlama'],
      image: 'https://via.placeholder.com/400x250/8b5cf6/ffffff?text=Python+Data',
      featured: false
    },
    {
      id: 5,
      title: 'Etkili Öğrenme Teknikleri: Bilimsel Yaklaşım',
      excerpt: 'Bilimsel araştırmalara dayalı etkili öğrenme yöntemleri ve teknikleri.',
      content: 'Öğrenme süreci, sadece bilgiyi almak değil, aynı zamanda kalıcı hale getirmektir...',
      author: 'Elif Özkan',
      authorAvatar: 'https://via.placeholder.com/40x40/f59e0b/ffffff?text=EO',
      date: '2024-01-05',
      readTime: '9 dk',
      category: 'education',
      tags: ['Öğrenme', 'Bilim', 'Teknik'],
      image: 'https://via.placeholder.com/400x250/f59e0b/ffffff?text=Learning+Science',
      featured: false
    },
    {
      id: 6,
      title: 'Freelance Yazılım Geliştirme: Başlangıç İpuçları',
      excerpt: 'Freelance yazılım geliştirme işine başlamak isteyenler için pratik öneriler.',
      content: 'Freelance yazılım geliştirme, esnek çalışma saatleri ve bağımsızlık sunar...',
      author: 'Ali Veli',
      authorAvatar: 'https://via.placeholder.com/40x40/06b6d4/ffffff?text=AV',
      date: '2024-01-03',
      readTime: '6 dk',
      category: 'career',
      tags: ['Freelance', 'Yazılım', 'İş'],
      image: 'https://via.placeholder.com/400x250/06b6d4/ffffff?text=Freelance+Tips',
      featured: false
    }
  ];

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setPosts(mockPosts);
      setLoading(false);
    }, 500);
  }, []);

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const paginatedPosts = filteredPosts.slice(
    (currentPage - 1) * postsPerPage,
    currentPage * postsPerPage
  );

  const featuredPosts = posts.filter(post => post.featured);

  if (loading) {
    return (
      <div className="min-h-screen py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/3 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
                  <div className="h-48 bg-gray-200 dark:bg-gray-700"></div>
                  <div className="p-6">
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-full mb-2"></div>
                    <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-2/3"></div>
                  </div>
                </div>
              ))}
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
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Blog
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Eğitim, teknoloji ve kariyer konularında güncel içerikler ve uzman görüşleri.
          </p>
          
          {/* Search */}
          <div className="max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Blog yazılarında ara..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Featured Posts */}
            {currentPage === 1 && (
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                  Öne Çıkan Yazılar
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {featuredPosts.slice(0, 2).map((post) => (
                    <article key={post.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-md transition-shadow">
                      <div className="relative">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-48 object-cover"
                        />
                        <div className="absolute top-4 left-4">
                          <span className="bg-primary-600 text-white px-2 py-1 rounded-full text-xs font-medium">
                            Öne Çıkan
                          </span>
                        </div>
                      </div>
                      <div className="p-6">
                        <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mb-2">
                          <span>{post.category}</span>
                          <span>•</span>
                          <span>{post.readTime}</span>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2 line-clamp-2">
                          {post.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <img
                              src={post.authorAvatar}
                              alt={post.author}
                              className="w-8 h-8 rounded-full"
                            />
                            <div>
                              <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                                {post.author}
                              </p>
                              <p className="text-xs text-gray-500 dark:text-gray-400">
                                {new Date(post.date).toLocaleDateString('tr-TR')}
                              </p>
                            </div>
                          </div>
                          <Link
                            to={`/blog/${post.id}`}
                            className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 font-medium text-sm"
                          >
                            Devamını Oku →
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {/* All Posts */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                Tüm Yazılar
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {paginatedPosts.map((post) => (
                  <article key={post.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-md transition-shadow">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-6">
                      <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mb-2">
                        <span>{post.category}</span>
                        <span>•</span>
                        <span>{post.readTime}</span>
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2 line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <img
                            src={post.authorAvatar}
                            alt={post.author}
                            className="w-6 h-6 rounded-full"
                          />
                          <span className="text-sm text-gray-600 dark:text-gray-400">
                            {post.author}
                          </span>
                        </div>
                        <Link
                          to={`/blog/${post.id}`}
                          className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 font-medium text-sm"
                        >
                          Oku →
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center space-x-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="p-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                
                {Array.from({ length: totalPages }).map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentPage(index + 1)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium ${
                      currentPage === index + 1
                        ? 'bg-primary-600 text-white'
                        : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
                    }`}
                  >
                    {index + 1}
                  </button>
                ))}
                
                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="p-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="space-y-8">
              {/* Categories */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                  Kategoriler
                </h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`w-full flex items-center justify-between p-2 rounded-lg text-sm transition-colors ${
                        selectedCategory === category.id
                          ? 'bg-primary-100 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400'
                          : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
                      }`}
                    >
                      <span>{category.name}</span>
                      <span className="text-xs bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-full">
                        {category.count}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Popular Tags */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                  Popüler Etiketler
                </h3>
                <div className="flex flex-wrap gap-2">
                  {['React', 'Python', 'JavaScript', 'Eğitim', 'Kariyer', 'Teknoloji', 'Web Geliştirme', 'Veri Analizi'].map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-full text-sm hover:bg-primary-100 dark:hover:bg-primary-900/20 hover:text-primary-600 dark:hover:text-primary-400 cursor-pointer transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Newsletter */}
              <div className="bg-primary-50 dark:bg-primary-900/20 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-primary-800 dark:text-primary-200 mb-2">
                  Bültenimize Abone Olun
                </h3>
                <p className="text-primary-700 dark:text-primary-300 text-sm mb-4">
                  En güncel blog yazılarımızı e-posta ile alın.
                </p>
                <form className="space-y-3">
                  <input
                    type="email"
                    placeholder="E-posta adresiniz"
                    className="w-full px-3 py-2 border border-primary-300 dark:border-primary-700 rounded-lg bg-white dark:bg-primary-900 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
                  />
                  <button
                    type="submit"
                    className="w-full bg-primary-600 text-white py-2 px-4 rounded-lg hover:bg-primary-700 transition-colors text-sm font-medium"
                  >
                    Abone Ol
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;

