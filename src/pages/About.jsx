import React from 'react';
import { 
  Users, 
  BookOpen, 
  Award, 
  Globe, 
  Target, 
  Heart,
  CheckCircle,
  Star,
  TrendingUp,
  Shield,
  Zap
} from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Users, value: '50.000+', label: 'Mutlu Öğrenci', color: 'text-blue-600' },
    { icon: BookOpen, value: '200+', label: 'Uzmanlık Kursu', color: 'text-green-600' },
    { icon: Award, value: '15+', label: 'Üniversite Partneri', color: 'text-yellow-600' },
    { icon: Globe, value: '5', label: 'Dil Desteği', color: 'text-purple-600' }
  ];

  const values = [
    {
      icon: Target,
      title: 'Hedef Odaklı Eğitim',
      description: 'Her kurs, belirli kariyer hedeflerine ulaşmak için tasarlanmıştır.'
    },
    {
      icon: Heart,
      title: 'Öğrenci Merkezli',
      description: 'Öğrencilerimizin başarısı bizim en büyük motivasyonumuzdur.'
    },
    {
      icon: Shield,
      title: 'Kalite Garantisi',
      description: 'Tüm kurslarımız uzman eğitmenler tarafından hazırlanır.'
    },
    {
      icon: Zap,
      title: 'Sürekli Güncelleme',
      description: 'İçeriklerimiz sürekli güncellenir ve geliştirilir.'
    }
  ];

  const features = [
    'Üniversite onaylı sertifikalar',
    '7/24 teknik destek',
    'Mobil uyumlu platform',
    'İnteraktif öğrenme deneyimi',
    'Uzman eğitmen kadrosu',
    'Esnek ödeme seçenekleri'
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 dark:from-primary-800 dark:to-primary-950 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
            Geleceğinizi Şekillendiren <br className="hidden sm:inline" /> Eğitim Platformu
          </h1>
          <p className="text-lg sm:text-xl mb-10 max-w-3xl mx-auto opacity-90">
            Akademi İstanbul, Türkiye'nin önde gelen üniversitelerinden kaliteli eğitim içeriklerine 
            tek platformdan erişim sağlayan modern bir online eğitim platformudur.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 mb-4 ${stat.color}`}>
                  <stat.icon className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                  {stat.value}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                Misyonumuz
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
                Türkiye'deki eğitim kalitesini artırmak ve herkesin kaliteli eğitime erişimini sağlamak 
                için çalışıyoruz. Üniversitelerimizle işbirliği içinde, güncel ve pratik eğitim içerikleri 
                sunarak öğrencilerimizin kariyerlerinde başarılı olmalarını destekliyoruz.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                Teknoloji ve eğitimi birleştirerek, öğrenme deneyimini daha etkili ve erişilebilir hale getiriyoruz.
              </p>
            </div>
            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-8">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Vizyonumuz
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Türkiye'nin en büyük ve en güvenilir online eğitim platformu olmak, 
                öğrencilerimizin hayallerini gerçekleştirmelerine yardımcı olmak.
              </p>
              <div className="space-y-3">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Değerlerimiz
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Eğitimde kalite, güvenilirlik ve öğrenci odaklı yaklaşımımızla fark yaratıyoruz.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-100 dark:bg-primary-900/20 text-primary-600 mb-4">
                  <value.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Ekibimiz
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Alanında uzman eğitmenlerimiz ve deneyimli teknik ekibimizle 
              size en kaliteli eğitim deneyimini sunuyoruz.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 text-center">
              <div className="w-20 h-20 bg-primary-100 dark:bg-primary-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-10 h-10 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                Eğitmen Kadrosu
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Alanında uzman, deneyimli eğitmenlerimizle kaliteli eğitim içerikleri üretiyoruz.
              </p>
            </div>
            
            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 text-center">
              <div className="w-20 h-20 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                Teknik Ekip
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Modern teknolojiler kullanarak platformumuzu sürekli geliştiriyoruz.
              </p>
            </div>
            
            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 text-center">
              <div className="w-20 h-20 bg-yellow-100 dark:bg-yellow-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-10 h-10 text-yellow-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                Destek Ekibi
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                7/24 teknik destek ve öğrenci danışmanlığı hizmeti sunuyoruz.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600 dark:bg-primary-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Hemen Başlayın
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Kariyerinizi bir üst seviyeye taşıyacak eğitimlerle tanışın.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <a
              href="/catalog"
              className="btn-secondary bg-white text-primary-600 hover:bg-gray-100"
            >
              Kursları Keşfet
            </a>
            <a
              href="/register"
              className="btn-outline border-white text-white hover:bg-white hover:text-primary-600"
            >
              Ücretsiz Kayıt Ol
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

