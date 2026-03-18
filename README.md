# 💇‍♀️ Beauty Salon - React Web Aplikacija

<div align="center">

![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-6.20.0-CA4245?style=for-the-badge&logo=react-router&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Responsive](https://img.shields.io/badge/Responsive-Yes-success?style=for-the-badge)

**Moderna, responzivna web aplikacija za beauty salon**

[Live Demo](https://slqven.github.io/izm_ispit_projekt_smb/) | [GitHub Repo](https://github.com/Slqven/izm_ispit_projekt_smb)

</div>

---

## 📋 Sadržaj

- [O Projektu](#-o-projektu)
- [Značajke](#-značajke)
- [Tehnologije](#-tehnologije)
- [Struktura Projekta](#-struktura-projekta)
- [Proces Izrade](#-proces-izrade-od-nule)
- [Instalacija](#-instalacija)
- [Deployment](#-deployment)
- [Stranice](#-stranice)
- [Responsive Design](#-responsive-design)
- [Screenshots](#-screenshots)

---

## 🎯 O Projektu

Beauty Salon je moderna **Single Page Application (SPA)** izgrađena u React-u. Projekt predstavlja potpuno funkcionalnu web aplikaciju za beauty salon sa galerijom, uslugama, informacijama i kontakt formom.

### Ključne Karakteristike:
- ✅ **Potpuno funkcionalna web aplikacija** (nije statična stranica)
- ✅ **Client-side routing** sa React Router-om
- ✅ **Responzivni dizajn** - optimiziran za desktop, tablet i mobile
- ✅ **Moderne animacije** i hover efekti
- ✅ **Image gallery** sa modal prikazom
- ✅ **Kontakt forma** sa validacijom
- ✅ **SEO optimiziran**

---

## ✨ Značajke

### 🎨 Dizajn
- Moderan gradient dizajn (purple/blue tema)
- Smooth animacije i transitions
- Hover efekti na svim interaktivnim elementima
- Sticky navigacija
- Responsive grid i flexbox layout

### 🖼️ Galerija
- 28 profesionalnih slika
- Modal viewer za prikaz u punoj veličini
- Lazy loading za optimizaciju performansi
- Grid layout sa hover efektima

### 📱 Responzivnost
- **Desktop** (1200px+) - Full layout sa svim elementima
- **Tablet** (768px - 1199px) - Prilagođen layout
- **Mobile** (< 768px) - Optimiziran za male ekrane
- Touch-friendly navigacija i elementi

### ⚡ Performanse
- Optimizirane slike
- Code splitting
- Lazy loading
- Production build optimizacija

---

## 🛠️ Tehnologije

### Frontend
```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-router-dom": "^6.20.0",
  "react-scripts": "5.0.1"
}
```

### Styling
- **CSS3** - Custom styling
- **Flexbox** - Layout
- **CSS Grid** - Gallery layout
- **Media Queries** - Responsive design
- **CSS Animations** - Smooth transitions

### Deployment
- **GitHub Pages** - Hosting
- **gh-pages** - Deployment tool

---

## 📁 Struktura Projekta

```
izm-projekt/
│
├── public/
│   └── index.html              # HTML template
│
├── src/
│   ├── assets/                 # Slike i media
│   │   ├── gallery-1.jpg       # Gallery slike (1-28)
│   │   ├── gallery-2.jpg
│   │   ├── ...
│   │   └── salon-bg.png        # Background slika
│   │
│   ├── components/             # React komponente
│   │   ├── Layout.js           # Layout wrapper sa navigacijom
│   │   └── Layout.css          # Layout styling
│   │
│   ├── pages/                  # Stranice aplikacije
│   │   ├── Home.js             # Početna stranica
│   │   ├── Home.css
│   │   ├── Gallery.js          # Galerija slika
│   │   ├── Gallery.css
│   │   ├── Services.js         # Usluge salona
│   │   ├── Services.css
│   │   ├── About.js            # O nama
│   │   ├── About.css
│   │   ├── Contact.js          # Kontakt forma
│   │   └── Contact.css
│   │
│   ├── App.js                  # Main app component
│   ├── App.css                 # Global styles
│   ├── index.js                # Entry point
│   └── index.css               # Base styles
│
├── .gitignore                  # Git ignore rules
├── package.json                # Dependencies & scripts
└── README.md                   # Dokumentacija
```

---

## 🔨 Proces Izrade (Od Nule)

### Korak 1: Inicijalizacija Projekta
```bash
# Kreiranje React aplikacije
npx create-react-app izm-projekt
cd izm-projekt
```

**Što sam napravio:**
- Inicijalizirao novi React projekt
- Instalirao osnovne dependencies (React, React-DOM, React Scripts)

---

### Korak 2: Instalacija React Router-a
```bash
npm install react-router-dom
```

**Što sam napravio:**
- Instalirao React Router za client-side routing
- Omogućio navigaciju između stranica bez page reload-a

---

### Korak 3: Konfiguracija package.json

**Dodao sam:**
```json
{
  "homepage": "https://slqven.github.io/izm_ispit_projekt_smb",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d build"
  },
  "devDependencies": {
    "gh-pages": "^6.1.0"
  }
}
```

**Zašto:**
- `homepage` - Definira gdje će aplikacija biti hostana
- `predeploy` - Automatski build prije deploya
- `deploy` - Deployment na GitHub Pages
- `gh-pages` - Tool za deployment

---

### Korak 4: Kreiranje Strukture Foldera

**Kreirao sam:**
```
src/
├── assets/      # Za slike
├── components/  # Za reusable komponente
└── pages/       # Za stranice
```

**Zašto:**
- Organizacija koda
- Lakše održavanje
- Jasna separacija odgovornosti

---

### Korak 5: Postavljanje React Router-a

**U [`src/App.js`](src/App.js):**
```javascript
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter basename="/izm_ispit_projekt_smb">
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="services" element={<Services />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
```

**Što sam postigao:**
- Client-side routing (SPA)
- Nested routes sa Layout-om
- Basename za GitHub Pages deployment

---

### Korak 6: Kreiranje Layout Komponente

**[`src/components/Layout.js`](src/components/Layout.js):**
```javascript
function Layout() {
  return (
    <div className="layout">
      <header className="header">
        <nav className="nav">
          <Link to="/">Beauty Salon</Link>
          <ul className="nav-menu">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </nav>
      </header>
      <main><Outlet /></main>
      <footer>© 2024 Beauty Salon</footer>
    </div>
  );
}
```

**Što sam postigao:**
- Sticky navigacija
- Reusable layout za sve stranice
- Footer na dnu

---

### Korak 7: Kreiranje Home Stranice

**[`src/pages/Home.js`](src/pages/Home.js):**

**Elementi:**
- Hero sekcija sa gradient pozadinom
- Feature cards (4 razloga zašto odabrati salon)
- Call-to-action sekcija
- Animacije (fadeInUp)

**CSS:**
- Gradient backgrounds
- Flexbox layout
- Keyframe animacije
- Responsive breakpoints

---

### Korak 8: Kreiranje Gallery Stranice

**[`src/pages/Gallery.js`](src/pages/Gallery.js):**

**Funkcionalnost:**
```javascript
const [selectedImage, setSelectedImage] = useState(null);

// Dinamičko učitavanje slika
const images = [];
for (let i = 1; i <= 28; i++) {
  images.push({
    id: i,
    src: require(`../assets/gallery-${i}.jpg`),
    alt: `Gallery image ${i}`
  });
}
```

**Što sam implementirao:**
- Grid layout za slike
- Modal viewer sa state managementom
- Hover efekti
- Click handlers za otvaranje/zatvaranje modala

---

### Korak 9: Kreiranje Services Stranice

**[`src/pages/Services.js`](src/pages/Services.js):**

**Struktura:**
```javascript
const services = [
  {
    id: 1,
    title: 'Haircut & Styling',
    description: '...',
    price: 'From $45',
    icon: '✂️'
  },
  // ... 6 usluga
];
```

**Što sam napravio:**
- Service cards sa ikonama
- Pricing informacije
- CTA buttons
- Responsive grid

---

### Korak 10: Kreiranje About Stranice

**[`src/pages/About.js`](src/pages/About.js):**

**Sekcije:**
- Priča o salonu
- Vrijednosti (4 value cards)
- Statistike (15+ godina, 10 stilista, 5000+ klijenata)

**Styling:**
- Card layout
- Gradient sekcije
- Hover efekti

---

### Korak 11: Kreiranje Contact Stranice

**[`src/pages/Contact.js`](src/pages/Contact.js):**

**Funkcionalnost:**
```javascript
const [formData, setFormData] = useState({
  name: '',
  email: '',
  phone: '',
  message: ''
});

const handleSubmit = (e) => {
  e.preventDefault();
  // Form handling
};
```

**Što sam implementirao:**
- Kontrolirani form sa state-om
- Input validacija (required fields)
- Submit handler
- Kontakt informacije

---

### Korak 12: Responsive Design

**Media Queries u svim CSS fileovima:**
```css
@media (max-width: 768px) {
  .nav {
    flex-direction: column;
  }
  
  .gallery-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .hero h1 {
    font-size: 2rem;
  }
}
```

**Što sam optimizirao:**
- Navigacija za mobile (hamburger friendly)
- Grid layouts (4 → 2 → 1 kolona)
- Font sizes
- Padding i margins
- Touch targets (min 44px)

---

### Korak 13: Dodavanje Slika

**Proces:**
1. Kopirao sve slike u `src/assets/`
2. Importao ih u Gallery.js sa `require()`
3. Optimizirao učitavanje sa lazy loading

**Slike:**
- 28 gallery slika (gallery-1.jpg do gallery-28.jpg)
- 1 background slika (salon-bg.png)

---

### Korak 14: Styling i Animacije

**Globalni Styles ([`src/App.css`](src/App.css)):**
```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  line-height: 1.6;
}
```

**Animacije:**
```css
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

---

### Korak 15: Testing i Debugging

**Što sam testirao:**
- ✅ Sve stranice se učitavaju
- ✅ Navigacija radi
- ✅ Slike se prikazuju
- ✅ Modal radi
- ✅ Form validacija
- ✅ Responsive na svim uređajima
- ✅ Nema console errors

**Tools:**
- Chrome DevTools
- Responsive mode
- Network tab
- Console

---

### Korak 16: Build i Optimizacija

```bash
npm run build
```

**Što build radi:**
- Minifikacija JS i CSS
- Optimizacija slika
- Code splitting
- Tree shaking
- Production optimizacije

**Output:**
```
build/
├── static/
│   ├── css/
│   ├── js/
│   └── media/
├── index.html
└── asset-manifest.json
```

---

### Korak 17: Git Setup

```bash
# Inicijalizacija
git init

# Dodavanje fileova
git add .

# Prvi commit
git commit -m "Initial commit: Beauty Salon React App"

# Povezivanje sa GitHub-om
git remote add origin https://github.com/Slqven/izm_ispit_projekt_smb.git

# Push
git branch -M main
git push -u origin main
```

---

### Korak 18: Deployment na GitHub Pages

```bash
# Instalacija gh-pages
npm install --save-dev gh-pages

# Deploy
npm run deploy
```

**Što se događa:**
1. `predeploy` script pokreće `npm run build`
2. Build kreira production fileove
3. `gh-pages` uploaduje build folder na gh-pages branch
4. GitHub Pages servira aplikaciju

---

## 💻 Instalacija

### Preduvjeti
- Node.js (v14+)
- npm ili yarn
- Git

### Lokalna Instalacija

```bash
# 1. Clone repository
git clone https://github.com/Slqven/izm_ispit_projekt_smb.git

# 2. Uđi u folder
cd izm_ispit_projekt_smb

# 3. Instaliraj dependencies
npm install

# 4. Pokreni development server
npm start
```

Aplikacija će se otvoriti na `http://localhost:3000`

---

## 🚀 Deployment

### GitHub Pages Deployment

```bash
# Build i deploy u jednoj komandi
npm run deploy
```

### Ručni Deployment

```bash
# 1. Build
npm run build

# 2. Deploy build folder
# (upload na hosting po izboru)
```

---

## 📱 Stranice

### 🏠 Home (`/`)
- Hero sekcija sa pozivom na akciju
- Feature cards
- CTA sekcija

### 🖼️ Gallery (`/gallery`)
- 28 slika u grid layoutu
- Modal viewer
- Hover efekti

### 💇 Services (`/services`)
- 6 beauty usluga
- Cijene
- Opisi

### ℹ️ About (`/about`)
- Priča o salonu
- Vrijednosti
- Statistike

### 📞 Contact (`/contact`)
- Kontakt forma
- Informacije
- Radno vrijeme

---

## 📱 Responsive Design

### Desktop (1200px+)
```css
.features-grid {
  grid-template-columns: repeat(4, 1fr);
}
```

### Tablet (768px - 1199px)
```css
.features-grid {
  grid-template-columns: repeat(2, 1fr);
}
```

### Mobile (< 768px)
```css
.features-grid {
  grid-template-columns: 1fr;
}

.nav {
  flex-direction: column;
}
```

---

## 📸 Screenshots

### Desktop View
![Desktop](https://via.placeholder.com/800x400/667eea/ffffff?text=Desktop+View)

### Mobile View
![Mobile](https://via.placeholder.com/400x800/764ba2/ffffff?text=Mobile+View)

### Gallery Modal
![Gallery](https://via.placeholder.com/800x400/667eea/ffffff?text=Gallery+Modal)

---

## 🎓 Što Sam Naučio

### React Koncepti
- ✅ Components i Props
- ✅ State Management (useState)
- ✅ Event Handling
- ✅ Conditional Rendering
- ✅ Lists i Keys
- ✅ Forms i Controlled Components

### React Router
- ✅ BrowserRouter
- ✅ Routes i Route
- ✅ Link komponenta
- ✅ Nested Routes
- ✅ Outlet
- ✅ Basename za deployment

### CSS
- ✅ Flexbox
- ✅ CSS Grid
- ✅ Media Queries
- ✅ Animations
- ✅ Transitions
- ✅ Responsive Design

### Tools
- ✅ npm
- ✅ Git i GitHub
- ✅ GitHub Pages
- ✅ Chrome DevTools

---

## 🔧 Troubleshooting

### Problem: Blank stranica nakon deploya
**Rješenje:** Provjeri `homepage` u package.json i `basename` u App.js

### Problem: 404 na subpages
**Rješenje:** GitHub Pages automatski handla routing za SPA

### Problem: Slike se ne učitavaju
**Rješenje:** Koristi `require()` ili import za slike u src/

---

## 📝 License

Ovaj projekt je kreiran za edukacijske svrhe.

---

## 👤 Autor

**Slaven**
- GitHub: [@Slqven](https://github.com/Slqven)
- Projekt: [izm_ispit_projekt_smb](https://github.com/Slqven/izm_ispit_projekt_smb)

---

## 🙏 Acknowledgments

- React dokumentacija
- React Router dokumentacija
- CSS-Tricks za responsive design
- GitHub Pages za hosting

---

<div align="center">

**⭐ Ako ti se sviđa projekt, daj mu zvjezdicu! ⭐**

Made with ❤️ and React

</div>
