
# Screlia Multitool Community Edition v2.4

[Türkçe](#türkçe) | [English](#english)

---

## Türkçe

React, Vite, TypeScript ve Firebase altyapısı üzerine kurulu modüler, tam yığın geliştirici araç paneli ve çalışma alanı platformu.

### Özellikler

- **Çoklu dashboard yapısı:** Kod stüdyosu, hava durumu takibi, haber akışı ve not yöneticisini tek merkezde bir araya getirir.
- **Yapay zeka entegrasyonu:** Akıllı kodlama ve içerik desteği için Gemini AI ile servis mimarisi içerir.
- **Veri yönetimi:** Firebase Firestore güvenlik kuralları ve Drizzle ORM şemalarıyla yapılandırılmıştır.
- **Güvenlik ve yetkilendirme:** Rol tabanlı erişim denetimi ile oturum yönetimi ara yazılımları sunar.
- **Çoklu dil desteği:** Özel çeviri kancalarıyla uluslararasılaştırmayı destekler.

### Teknoloji Yığını

| Kategori | Teknoloji |
| --- | --- |
| Ön yüz | React 18, TypeScript, Vite |
| Stil yapılandırması | Tailwind CSS, PostCSS |
| Arka yüz | Node.js, Bun Runtime |
| Veritabanı ve kimlik doğrulama | Firebase Admin, Firestore, Drizzle ORM |
| Dağıtım | Netlify, Firebase Applets |

### Proje Dizini

```text
.
├── src/
│   ├── components/     # Arayüz bileşenleri: Layout, FeedbackModal, SmoothText
│   ├── context/        # React Context yapıları: Settings, Notes
│   ├── db/             # Drizzle ORM şemaları ve yapılandırmaları
│   ├── hooks/          # Özel kancalar: useTranslation
│   ├── lib/            # Firebase istemci ve Admin SDK yapılandırmaları
│   ├── pages/          # Chat, CodeStudio, News, Notes, Weather, Settings
│   └── services/       # Yapay zeka servis entegrasyonları
├── firestore.rules     # Firestore güvenlik kuralları
├── netlify.toml        # Netlify dağıtım yapılandırması
└── server.ts           # Sunucu giriş noktası
```

### Kurulum ve Çalıştırma

#### Gereksinimler

- Node.js 18 veya daha yeni bir sürüm ya da Bun
- npm veya pnpm

#### Kurulum

1. Depoyu klonlayın:

   ```bash
   git clone https://github.com/kullanici-adi/screlia-multitool.git
   cd screlia-multitool
   ```

2. Bağımlılıkları yükleyin:

   ```bash
   npm install
   # veya
   bun install
   ```

3. Ana dizinde `.env` dosyasını oluşturun:

   ```env
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
   VITE_FIREBASE_PROJECT_ID=your_project_id
   GEMINI_API_KEY=your_gemini_key
   ```

4. Geliştirme sunucusunu başlatın:

   ```bash
   npm run dev
   # veya
   bun dev
   ```

### Lisans

Bu proje MIT Lisansı kapsamında lisanslanmıştır. Ayrıntılar için [LICENSE](LICENSE) dosyasına bakın.

---

## English

A modular, full-stack developer tools dashboard and workspace platform built with React, Vite, TypeScript, and Firebase.

### Features

- **Multi-dashboard architecture:** Brings Code Studio, Weather Tracker, News Feed, and Notes Manager together in one central hub.
- **AI integration:** Includes Gemini AI and a service layer for coding and content assistance.
- **Data management:** Uses Firebase Firestore security rules and Drizzle ORM schemas.
- **Security and authentication:** Provides role-based access control and session management middleware.
- **Multi-language support:** Supports internationalization through custom translation hooks.

### Tech Stack

| Category | Technology |
| --- | --- |
| Frontend | React 18, TypeScript, Vite |
| Styling | Tailwind CSS, PostCSS |
| Backend | Node.js, Bun Runtime |
| Database and authentication | Firebase Admin, Firestore, Drizzle ORM |
| Deployment | Netlify, Firebase Applets |

### Project Structure

```text
.
├── src/
│   ├── components/     # UI components: Layout, FeedbackModal, SmoothText
│   ├── context/        # React Context structures: Settings, Notes
│   ├── db/             # Drizzle ORM schemas and configuration
│   ├── hooks/          # Custom hooks: useTranslation
│   ├── lib/            # Firebase client and Admin SDK configuration
│   ├── pages/          # Chat, CodeStudio, News, Notes, Weather, Settings
│   └── services/       # AI service integrations
├── firestore.rules     # Firestore security rules
├── netlify.toml        # Netlify deployment configuration
└── server.ts           # Server entry point
```

### Installation and Usage

#### Prerequisites

- Node.js 18 or later, or Bun
- npm or pnpm

#### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/username/screlia-multitool.git
   cd screlia-multitool
   ```

2. Install dependencies:

   ```bash
   npm install
   # or
   bun install
   ```

3. Create a `.env` file in the project root:

   ```env
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
   VITE_FIREBASE_PROJECT_ID=your_project_id
   GEMINI_API_KEY=your_gemini_key
   ```

4. Start the development server:

   ```bash
   npm run dev
   # or
   bun dev
   ```

### License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.
