# 🚀 Deployment Guide - Akademi İstanbul

Bu rehber, Akademi İstanbul projesini çeşitli platformlara deploy etmek için gerekli adımları içerir.

## 📋 Ön Hazırlık

### 1. Build Test
```bash
# Production build oluştur
npm run build

# Build'i test et
npm run preview
```

### 2. Environment Variables
Proje şu anda environment variable kullanmıyor, ancak gelecekte eklenebilir:
```bash
# .env dosyası oluştur (gerekirse)
VITE_API_URL=https://api.akademi-istanbul.com
VITE_APP_NAME=Akademi İstanbul
```

## 🌐 Deployment Seçenekleri

### 1. 🟢 Vercel (Önerilen)

#### Otomatik Deploy (GitHub ile)
1. GitHub'da yeni repository oluştur
2. Projeyi GitHub'a push et:
   ```bash
   git remote add origin https://github.com/yourusername/akademi-istanbul.git
   git push -u origin main
   ```
3. [Vercel](https://vercel.com) hesabı oluştur
4. "New Project" > GitHub repository'yi seç
5. Framework: Vite
6. Build Command: `npm run build`
7. Output Directory: `dist`
8. Deploy!

#### Manuel Deploy
```bash
# Vercel CLI yükle
npm i -g vercel

# Deploy
vercel

# Production deploy
vercel --prod
```

### 2. 🔵 Netlify

#### Drag & Drop
1. `npm run build` ile build oluştur
2. [Netlify](https://netlify.com) > "Sites" > "Add new site"
3. `dist` klasörünü sürükle-bırak

#### Netlify CLI
```bash
# Netlify CLI yükle
npm i -g netlify-cli

# Build
npm run build

# Deploy
netlify deploy --prod --dir=dist
```

#### GitHub ile Otomatik
1. GitHub repository'yi Netlify'e bağla
2. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
3. Deploy!

### 3. 🟡 GitHub Pages

#### GitHub Actions ile
1. `.github/workflows/deploy.yml` oluştur:
```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build
        run: npm run build
      
      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

2. Repository Settings > Pages
3. Source: GitHub Actions
4. Deploy!

#### Manuel GitHub Pages
```bash
# Build
npm run build

# gh-pages branch oluştur
git checkout --orphan gh-pages
git rm -rf .
cp -r dist/* .
git add .
git commit -m "Deploy to GitHub Pages"
git push origin gh-pages
```

### 4. 🔴 Firebase Hosting

```bash
# Firebase CLI yükle
npm i -g firebase-tools

# Login
firebase login

# Initialize
firebase init hosting

# Build
npm run build

# Deploy
firebase deploy
```

### 5. 🟣 AWS S3 + CloudFront

```bash
# AWS CLI yükle
npm i -g aws-cli

# Build
npm run build

# S3'e upload
aws s3 sync dist/ s3://your-bucket-name --delete

# CloudFront cache invalidate
aws cloudfront create-invalidation --distribution-id YOUR_DISTRIBUTION_ID --paths "/*"
```

## 🔧 Build Optimizasyonları

### 1. Bundle Analysis
```bash
# Bundle analyzer
npm i -g vite-bundle-analyzer
vite-bundle-analyzer dist
```

### 2. Performance Optimizations
```javascript
// vite.config.js
export default {
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          router: ['react-router-dom'],
          ui: ['lucide-react']
        }
      }
    }
  }
}
```

### 3. Compression
```bash
# Gzip compression (Vercel/Netlify otomatik yapar)
# Manuel için:
npm i -g serve
serve -s dist --listen 3000
```

## 📊 Monitoring & Analytics

### 1. Vercel Analytics
```bash
# Vercel Analytics ekle
npm i @vercel/analytics

# main.jsx'e ekle
import { Analytics } from '@vercel/analytics/react'
```

### 2. Google Analytics
```html
<!-- index.html'e ekle -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### 3. Error Tracking (Sentry)
```bash
npm i @sentry/react @sentry/vite-plugin
```

## 🔒 Security Headers

### Netlify
`_headers` dosyası oluştur:
```
/*
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
```

### Vercel
`vercel.json` oluştur:
```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        }
      ]
    }
  ]
}
```

## 🚀 CI/CD Pipeline

### GitHub Actions (Full Pipeline)
```yaml
name: CI/CD Pipeline

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
      - run: npm ci
      - run: npm run lint
      - run: npm run build

  deploy:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
      - run: npm ci
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

## 📱 Mobile Optimization

### PWA Support
```bash
# PWA plugin
npm i vite-plugin-pwa

# vite.config.js'e ekle
import { VitePWA } from 'vite-plugin-pwa'

export default {
  plugins: [
    VitePWA({
      registerType: 'autoUpdate',
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg}']
      }
    })
  ]
}
```

## 🔍 SEO Optimization

### Meta Tags
```html
<!-- index.html -->
<meta name="description" content="Türkiye'nin önde gelen üniversitelerinden kaliteli eğitim içeriklerine tek platformdan erişim sağlayın.">
<meta name="keywords" content="eğitim, online kurs, üniversite, İTÜ, Boğaziçi, Sabancı, Koç, Bilgi">
<meta property="og:title" content="Akademi İstanbul - Modern Eğitim Platformu">
<meta property="og:description" content="Türkiye'nin önde gelen üniversitelerinden kaliteli eğitim içeriklerine tek platformdan erişim sağlayın.">
<meta property="og:image" content="/og-image.jpg">
```

### Sitemap
```bash
# Sitemap oluştur
npm i -g sitemap-generator-cli
sitemap-generator https://your-domain.com
```

## 🎯 Deployment Checklist

- [ ] Build test edildi (`npm run build`)
- [ ] Environment variables ayarlandı
- [ ] Domain name seçildi
- [ ] SSL certificate aktif
- [ ] Analytics eklendi
- [ ] Error tracking kuruldu
- [ ] Performance monitoring aktif
- [ ] SEO meta tags eklendi
- [ ] Mobile responsive test edildi
- [ ] Cross-browser test yapıldı
- [ ] Security headers eklendi
- [ ] Backup strategy belirlendi

## 🆘 Troubleshooting

### Build Hataları
```bash
# Cache temizle
rm -rf node_modules package-lock.json
npm install

# Build tekrar dene
npm run build
```

### Routing Sorunları
```javascript
// SPA routing için redirect
// Vercel: vercel.json
// Netlify: _redirects
// Apache: .htaccess
```

### Performance Sorunları
```bash
# Bundle analyze
npm run build -- --analyze

# Lighthouse audit
npm i -g lighthouse
lighthouse https://your-domain.com
```

---

**🎉 Başarılı deployment için yukarıdaki adımları takip edin!**
