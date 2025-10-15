import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send,
  MessageCircle,
  Headphones,
  FileText
} from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      alert('Mesajınız başarıyla gönderildi! En kısa sürede size dönüş yapacağız.');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  const contactMethods = [
    {
      icon: Mail,
      title: 'E-posta',
      description: '7/24 e-posta desteği',
      contact: 'info@akademiistanbul.com',
      color: 'text-blue-600'
    },
    {
      icon: Phone,
      title: 'Telefon',
      description: 'Pazartesi-Cuma 09:00-18:00',
      contact: '+90 212 123 45 67',
      color: 'text-green-600'
    },
    {
      icon: MapPin,
      title: 'Adres',
      description: 'İstanbul, Türkiye',
      contact: 'Maslak Mahallesi, Büyükdere Caddesi',
      color: 'text-red-600'
    },
    {
      icon: Clock,
      title: 'Çalışma Saatleri',
      description: 'Hafta içi 09:00-18:00',
      contact: 'Cumartesi 10:00-16:00',
      color: 'text-purple-600'
    }
  ];

  const faqs = [
    {
      question: 'Kurslara nasıl kayıt olabilirim?',
      answer: 'Kurslara kayıt olmak için önce ücretsiz hesap oluşturmanız gerekiyor. Ardından istediğiniz kursu sepete ekleyip ödeme yapabilirsiniz.'
    },
    {
      question: 'Sertifikalar geçerli mi?',
      answer: 'Evet, tüm sertifikalarımız üniversite onaylıdır ve iş hayatında geçerlidir.'
    },
    {
      question: 'Mobil cihazlarda kullanabilir miyim?',
      answer: 'Evet, platformumuz tüm mobil cihazlarda mükemmel çalışır. iOS ve Android uygulamalarımız da mevcuttur.'
    },
    {
      question: 'Teknik destek nasıl alabilirim?',
      answer: '7/24 teknik destek hizmetimiz mevcuttur. E-posta, telefon veya canlı destek ile bize ulaşabilirsiniz.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 dark:from-primary-800 dark:to-primary-950 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mb-6">
            İletişime Geçin
          </h1>
          <p className="text-lg sm:text-xl mb-10 max-w-3xl mx-auto opacity-90">
            Sorularınız, önerileriniz veya destek talepleriniz için bizimle iletişime geçin. 
            Size en kısa sürede dönüş yapacağız.
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactMethods.map((method, index) => (
              <div key={index} className="text-center">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 mb-4 ${method.color}`}>
                  <method.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                  {method.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-2">
                  {method.description}
                </p>
                <p className="text-primary-600 dark:text-primary-400 font-medium">
                  {method.contact}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                Mesaj Gönderin
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Ad Soyad *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="input-field"
                      placeholder="Adınız ve soyadınız"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      E-posta *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="input-field"
                      placeholder="ornek@email.com"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Konu *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="input-field"
                    placeholder="Mesaj konusu"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Mesaj *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="input-field"
                    placeholder="Mesajınızı buraya yazın..."
                  />
                </div>
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    'Gönderiliyor...'
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Mesajı Gönder
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Contact Info & FAQ */}
            <div className="space-y-8">
              {/* Contact Info */}
              <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-8">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
                  Hızlı İletişim
                </h3>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <MessageCircle className="w-5 h-5 text-primary-600" />
                    <div>
                      <p className="font-medium text-gray-900 dark:text-gray-100">Canlı Destek</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">7/24 online destek</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Headphones className="w-5 h-5 text-green-600" />
                    <div>
                      <p className="font-medium text-gray-900 dark:text-gray-100">Telefon Desteği</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">+90 212 123 45 67</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <FileText className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="font-medium text-gray-900 dark:text-gray-100">E-posta Desteği</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">info@akademiistanbul.com</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* FAQ */}
              <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-8">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
                  Sık Sorulan Sorular
                </h3>
                
                <div className="space-y-4">
                  {faqs.map((faq, index) => (
                    <div key={index} className="border-b border-gray-200 dark:border-gray-700 pb-4 last:border-b-0">
                      <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-2">
                        {faq.question}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Ofisimizi Ziyaret Edin
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              İstanbul Maslak'taki ofisimizde sizi ağırlamaktan mutluluk duyarız.
            </p>
          </div>
          
          <div className="bg-gray-200 dark:bg-gray-800 rounded-xl h-96 flex items-center justify-center">
            <div className="text-center text-gray-500 dark:text-gray-400">
              <MapPin className="w-16 h-16 mx-auto mb-4" />
              <p className="text-lg">Harita burada görünecek</p>
              <p className="text-sm">Maslak Mahallesi, Büyükdere Caddesi, İstanbul</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;

