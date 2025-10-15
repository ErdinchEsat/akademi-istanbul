# 🎓 Akademi İstanbul

Türkiye'nin önde gelen üniversitelerinden kaliteli eğitim içeriklerine tek platformdan erişim sağlayan modern eğitim platformu.

## ✨ Özellikler

- 🎯 **Udemy Tarzı Video Player**: Sol panelde ders listesi, sağ panelde video oynatıcı
- 🏛️ **Üniversite Entegrasyonu**: İTÜ, Boğaziçi, Sabancı, Koç, Bilgi gibi önde gelen üniversiteler
- 📱 **Responsive Tasarım**: Mobil, tablet ve masaüstü uyumlu
- 🌙 **Dark Mode**: Koyu ve açık tema desteği
- 🎨 **Soft UI Tasarım**: Modern, yumuşak köşeli arayüz
- ⚡ **Performans**: Lazy loading ve code splitting ile hızlı yükleme
- 🔄 **Seamless Slider**: Otomatik kaydırmalı kurs bölümleri
- 💾 **Local Storage**: İlerleme takibi ve kullanıcı verileri

## 🚀 Teknolojiler

- **Frontend**: React 18, Vite
- **Styling**: Tailwind CSS 3.4.0
- **Routing**: React Router v6
- **State Management**: Zustand
- **Icons**: Lucide React
- **Animations**: CSS Animations + Framer Motion
- **TypeScript**: Type definitions for data structures

## 📦 Kurulum

```bash
# Repository'yi klonlayın
git clone https://github.com/yourusername/akademi-istanbul.git

# Proje dizinine gidin
cd akademi-istanbul

# Bağımlılıkları yükleyin
npm install

# Geliştirme sunucusunu başlatın
npm run dev
```

## 🛠️ Geliştirme

```bash
# Geliştirme sunucusu
npm run dev

# Production build
npm run build

# Build'i önizleme
npm run preview

# Linting
npm run lint
```

## 📁 Proje Yapısı

```
src/
├── components/          # Yeniden kullanılabilir bileşenler
│   ├── Layout/         # Navbar, Footer
│   ├── UI/            # Skeleton, Notification, Accessibility
│   ├── CompanyCard.jsx # Şirket kartı bileşeni
│   └── CourseCard.jsx # Kurs kartı bileşeni
├── data/              # Mock veriler
│   ├── courses.ts     # TypeScript kurs verileri
│   ├── companies.json # Üniversite verileri
│   └── categories.json # Kategori verileri
├── pages/             # Sayfa bileşenleri
│   ├── Home.jsx       # Ana sayfa
│   ├── Catalog.jsx    # Katalog sayfası
│   ├── CoursePlayer.jsx # Video oynatıcı
│   └── Companies.jsx  # Üniversiteler sayfası
├── state/             # State management
│   └── progress.ts    # İlerleme takibi
├── store/             # Zustand store
│   └── useStore.js    # Global state
└── types/             # TypeScript tipleri
```

## 🎯 Ana Özellikler

### 🎬 Video Player
- Udemy tarzı iki panel layout
- Sol panelde haftalık ders listesi
- Sağ panelde video oynatıcı
- İlerleme takibi ve localStorage kaydı
- Video kalitesi ve hız kontrolü

### 🏛️ Üniversite Entegrasyonu
- 5 önde gelen Türk üniversitesi
- Her üniversite için ayrı profil sayfası
- Kurs sayısı, öğrenci sayısı, puan bilgileri
- Üniversite web sitesine direkt link

### 🎨 Modern UI/UX
- Soft UI tasarım dili
- Yumuşak köşeler ve gölgeler
- Gradient arka planlar
- Smooth animasyonlar
- Accessibility desteği

### 📱 Responsive Design
- Mobil-first yaklaşım
- Tablet ve masaüstü optimizasyonu
- Touch-friendly arayüz
- Adaptive layout

## 🌟 Öne Çıkan Bileşenler

### SeamlessSlider
- Otomatik sağdan sola kaydırma
- 60fps smooth animasyon
- Hover'da duraklama
- Tab inactive'da durma
- `prefers-reduced-motion` desteği

### CompanyCard
- 3 katmanlı tasarım
- Logo, açıklama, istatistikler
- Merkezi hizalama
- Responsive layout

### CourseCard
- Kurs bilgileri
- Fiyat ve süre bilgisi
- Üniversite logosu
- Rating sistemi

## 🎨 Tasarım Sistemi

### Renkler
- **Primary**: Mavi tonları (#3b82f6)
- **Secondary**: Yeşil, turuncu, pembe, mor
- **Neutral**: Gri tonları
- **Dark Mode**: Koyu tema desteği

### Tipografi
- **Font**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700, 800
- **Responsive**: Mobil, tablet, desktop

### Spacing
- **Padding**: 4, 6, 8, 12, 16, 20, 24px
- **Margin**: 4, 6, 8, 12, 16, 20, 24px
- **Gap**: 4, 6, 8, 12, 16, 20, 24px

## 🚀 Deployment

### Vercel (Önerilen)
```bash
# Vercel CLI ile
npm i -g vercel
vercel

# GitHub ile otomatik deploy
# Repository'yi GitHub'a push edin
# Vercel'de projeyi bağlayın
```

### Netlify
```bash
# Build
npm run build

# Netlify CLI ile
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

### GitHub Pages
```bash
# Build
npm run build

# GitHub Pages için
# Repository Settings > Pages
# Source: Deploy from a branch
# Branch: gh-pages
```

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## 🤝 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Commit yapın (`git commit -m 'Add amazing feature'`)
4. Push yapın (`git push origin feature/amazing-feature`)
5. Pull Request oluşturun

## 📞 İletişim

- **Proje**: Akademi İstanbul
- **GitHub**: [@yourusername](https://github.com/yourusername)
- **Email**: your.email@example.com

---

⭐ Bu projeyi beğendiyseniz yıldız vermeyi unutmayın!