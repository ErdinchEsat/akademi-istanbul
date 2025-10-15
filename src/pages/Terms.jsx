import React from 'react';
import { FileText, CheckCircle, AlertTriangle, Users, BookOpen, Shield, Mail } from 'lucide-react';

const Terms = () => {
  const sections = [
    {
      icon: Users,
      title: 'Kullanıcı Sorumlulukları',
      content: 'Kullanıcılar, platformu yasalara uygun şekilde kullanmak ve diğer kullanıcılara saygı göstermekle yükümlüdür.'
    },
    {
      icon: BookOpen,
      title: 'Eğitim İçerikleri',
      content: 'Tüm eğitim içerikleri telif hakkı koruması altındadır ve sadece kişisel kullanım için lisanslanmıştır.'
    },
    {
      icon: Shield,
      title: 'Güvenlik',
      content: 'Hesap güvenliğinizden sorumlusunuz. Şifrenizi güvenli tutun ve şüpheli aktiviteleri bildirin.'
    },
    {
      icon: AlertTriangle,
      title: 'Kısıtlamalar',
      content: 'Platformu zararlı amaçlarla kullanmak, içerikleri kopyalamak veya başkalarının haklarını ihlal etmek yasaktır.'
    }
  ];

  const userRights = [
    'Eğitim içeriklerine erişim',
    'Teknik destek alma',
    'Hesap bilgilerini güncelleme',
    'İptal ve iade hakları',
    'Gizlilik koruması',
    'Adil muamele görme'
  ];

  const userObligations = [
    'Yasalara uygun kullanım',
    'Hesap güvenliğini sağlama',
    'Telif haklarına saygı',
    'Diğer kullanıcılara saygı',
    'Doğru bilgi verme',
    'Ödeme yükümlülüklerini yerine getirme'
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 dark:bg-primary-900/20 rounded-full mb-6">
            <FileText className="w-8 h-8 text-primary-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Kullanım Şartları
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
            Bu kullanım şartları, Akademi İstanbul platformunu kullanırken uymanız gereken 
            kuralları ve koşulları belirler. Platformu kullanarak bu şartları kabul etmiş 
            olursunuz. Lütfen dikkatle okuyun.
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
              Kullanıcı Hakları ve Yükümlülükleri
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4 flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                  Haklarınız
                </h3>
                <ul className="space-y-2">
                  {userRights.map((right, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-600 dark:text-gray-400">{right}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4 flex items-center">
                  <AlertTriangle className="w-5 h-5 text-orange-600 mr-2" />
                  Yükümlülükleriniz
                </h3>
                <ul className="space-y-2">
                  {userObligations.map((obligation, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <AlertTriangle className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-600 dark:text-gray-400">{obligation}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
              Ödeme ve İade Politikası
            </h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                  Ödeme Koşulları
                </h3>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
                  <li>Tüm ödemeler peşin olarak yapılır</li>
                  <li>Kredi kartı, banka kartı ve dijital cüzdan kabul edilir</li>
                  <li>Ödeme bilgileriniz güvenli şekilde işlenir</li>
                  <li>Fiyatlar KDV dahildir</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                  İade Koşulları
                </h3>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
                  <li>Kurs başlamadan önce %100 iade</li>
                  <li>İlk 7 gün içinde %100 iade</li>
                  <li>7-30 gün arası %50 iade</li>
                  <li>30 gün sonrası iade yapılmaz</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
              Fikri Mülkiyet Hakları
            </h2>
            <div className="space-y-4">
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Platform üzerindeki tüm içerikler, yazılım, tasarım, marka ve diğer fikri mülkiyet 
                hakları Akademi İstanbul'a aittir. Bu içerikleri izinsiz kullanmak yasaktır.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                    İzin Verilen Kullanım
                  </h3>
                  <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
                    <li>Kişisel eğitim amaçlı</li>
                    <li>Kaynak göstererek alıntı</li>
                    <li>Eğitim notları tutma</li>
                    <li>Kendi projelerinizde kullanma</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                    Yasak Kullanımlar
                  </h3>
                  <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
                    <li>Ticari amaçlı dağıtım</li>
                    <li>İçerikleri kopyalama</li>
                    <li>Reverse engineering</li>
                    <li>Telif hakkı ihlali</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
              Hizmet Kesintileri ve Değişiklikler
            </h2>
            <div className="space-y-4">
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Platformumuzu sürekli geliştirmek için güncellemeler yapabilir, geçici kesintiler 
                yaşayabiliriz. Bu durumlar hakkında önceden bilgilendirme yapmaya çalışırız.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                    Planlı Bakımlar
                  </h3>
                  <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
                    <li>Önceden duyuru yapılır</li>
                    <li>Genellikle gece saatlerinde</li>
                    <li>Maksimum 2 saat sürer</li>
                    <li>Kritik güncellemeler için</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                    Acil Durumlar
                  </h3>
                  <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
                    <li>Güvenlik açıkları</li>
                    <li>Sistem arızaları</li>
                    <li>DDoS saldırıları</li>
                    <li>Doğal afetler</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
              Hesap Askıya Alma ve Sonlandırma
            </h2>
            <div className="space-y-4">
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Kullanım şartlarını ihlal eden hesaplar askıya alınabilir veya sonlandırılabilir. 
                Bu durumda önceden uyarı verilir ve itiraz hakkınız bulunur.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                    Askıya Alma Sebepleri
                  </h3>
                  <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
                    <li>Spam veya kötüye kullanım</li>
                    <li>Telif hakkı ihlali</li>
                    <li>Yasadışı içerik paylaşımı</li>
                    <li>Diğer kullanıcıları rahatsız etme</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                    İtiraz Süreci
                  </h3>
                  <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
                    <li>E-posta ile itiraz edebilirsiniz</li>
                    <li>7 gün içinde değerlendirilir</li>
                    <li>Gerekçeli yanıt verilir</li>
                    <li>Yasal süreç hakkınız saklıdır</li>
                  </ul>
                </div>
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
              Kullanım şartları hakkında sorularınız için bizimle iletişime geçin.
            </p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <a
                href="/contact"
                className="btn-primary bg-primary-600 text-white hover:bg-primary-700"
              >
                İletişime Geç
              </a>
              <a
                href="mailto:legal@akademiistanbul.com"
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

export default Terms;

