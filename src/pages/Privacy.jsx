import React from 'react';
import { Shield, Eye, Lock, Database, UserCheck, Mail } from 'lucide-react';

const Privacy = () => {
  const sections = [
    {
      icon: Database,
      title: 'Toplanan Bilgiler',
      content: 'Ad, soyad, e-posta adresi, telefon numarası, ödeme bilgileri ve eğitim geçmişi gibi kişisel bilgilerinizi topluyoruz.'
    },
    {
      icon: Eye,
      title: 'Bilgi Kullanımı',
      content: 'Toplanan bilgiler sadece hizmet kalitesini artırmak, kişiselleştirilmiş eğitim deneyimi sunmak ve yasal yükümlülüklerimizi yerine getirmek için kullanılır.'
    },
    {
      icon: Lock,
      title: 'Veri Güvenliği',
      content: 'SSL şifreleme, güvenli sunucular ve düzenli güvenlik güncellemeleri ile verilerinizi koruyoruz.'
    },
    {
      icon: UserCheck,
      title: 'Haklarınız',
      content: 'Kişisel verilerinize erişim, düzeltme, silme ve taşınabilirlik haklarınız bulunmaktadır.'
    }
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 dark:bg-primary-900/20 rounded-full mb-6">
            <Shield className="w-8 h-8 text-primary-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Gizlilik Politikası
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Son güncelleme: 15 Ocak 2024
          </p>
        </div>

        {/* Introduction */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Giriş
          </h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Akademi İstanbul olarak, kişisel verilerinizin korunması bizim için önemlidir. 
            Bu gizlilik politikası, kişisel bilgilerinizi nasıl topladığımızı, kullandığımızı 
            ve koruduğumuzu açıklamaktadır. Hizmetlerimizi kullanarak bu politikayı kabul etmiş olursunuz.
          </p>
        </div>

        {/* Main Content */}
        <div className="space-y-8">
          {sections.map((section, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-8">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/20 rounded-lg flex items-center justify-center">
                    <section.icon className="w-6 h-6 text-primary-600" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-3">
                    {section.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {section.content}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Detailed Sections */}
        <div className="mt-12 space-y-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
              Toplanan Bilgi Türleri
            </h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                  Kişisel Bilgiler
                </h3>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
                  <li>Ad ve soyad</li>
                  <li>E-posta adresi</li>
                  <li>Telefon numarası</li>
                  <li>Doğum tarihi</li>
                  <li>Adres bilgileri</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                  Eğitim Bilgileri
                </h3>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
                  <li>Kurs kayıtları</li>
                  <li>Eğitim geçmişi</li>
                  <li>Sertifika bilgileri</li>
                  <li>İlerleme durumu</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                  Teknik Bilgiler
                </h3>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
                  <li>IP adresi</li>
                  <li>Tarayıcı bilgileri</li>
                  <li>Cihaz bilgileri</li>
                  <li>Kullanım istatistikleri</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
              Bilgilerin Kullanım Amaçları
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-3">
                  Hizmet Sunumu
                </h3>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
                  <li>Kurs kayıtları</li>
                  <li>Eğitim takibi</li>
                  <li>Sertifika verme</li>
                  <li>Teknik destek</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-3">
                  İletişim
                </h3>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
                  <li>Bildirimler</li>
                  <li>E-posta güncellemeleri</li>
                  <li>Pazarlama mesajları</li>
                  <li>Müşteri hizmetleri</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
              Veri Güvenliği
            </h2>
            <div className="space-y-4">
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Verilerinizin güvenliği için aşağıdaki önlemleri almaktayız:
              </p>
              <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-2">
                <li>SSL/TLS şifreleme protokolleri</li>
                <li>Güvenli sunucu altyapısı</li>
                <li>Düzenli güvenlik güncellemeleri</li>
                <li>Erişim kontrolü ve yetkilendirme</li>
                <li>Veri yedekleme sistemleri</li>
                <li>Personel eğitimi ve farkındalık</li>
              </ul>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
              Kullanıcı Hakları
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-3">
                  KVKK Kapsamında Haklarınız
                </h3>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
                  <li>Bilgi alma hakkı</li>
                  <li>Düzeltme hakkı</li>
                  <li>Silme hakkı</li>
                  <li>Taşınabilirlik hakkı</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-3">
                  Nasıl Kullanabilirsiniz
                </h3>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
                  <li>Hesap ayarlarından</li>
                  <li>E-posta ile talep</li>
                  <li>Müşteri hizmetleri</li>
                  <li>Yasal süreç</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="mt-12 bg-primary-50 dark:bg-primary-900/20 rounded-xl p-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 dark:bg-primary-900/20 rounded-full mb-4">
              <Mail className="w-6 h-6 text-primary-600" />
            </div>
            <h2 className="text-2xl font-semibold text-primary-800 dark:text-primary-200 mb-4">
              Sorularınız mı var?
            </h2>
            <p className="text-primary-700 dark:text-primary-300 mb-6">
              Gizlilik politikamız hakkında sorularınız için bizimle iletişime geçin.
            </p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <a
                href="/contact"
                className="btn-primary bg-primary-600 text-white hover:bg-primary-700"
              >
                İletişime Geç
              </a>
              <a
                href="mailto:privacy@akademiistanbul.com"
                className="btn-outline border-primary-600 text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20"
              >
                E-posta Gönder
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Privacy;

