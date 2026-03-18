# 🚀 GitHub Deployment Guide

## Brzi Pregled

Projekt je **spreman za deployment** na GitHub Pages!

---

## 📋 Preduvjeti

- ✅ Git instaliran
- ✅ GitHub account
- ✅ Repository kreiran: `https://github.com/Slqven/izm_ispit_projekt_smb.git`

---

## 🔧 Deployment Koraci

### 1️⃣ Inicijaliziraj Git (ako već nije)

```bash
git init
```

### 2️⃣ Dodaj sve fileove

```bash
git add .
```

### 3️⃣ Napravi prvi commit

```bash
git commit -m "Initial commit: Beauty Salon React App"
```

### 4️⃣ Poveži sa GitHub repository-jem

```bash
git remote add origin https://github.com/Slqven/izm_ispit_projekt_smb.git
```

### 5️⃣ Push na GitHub

```bash
git branch -M main
git push -u origin main
```

### 6️⃣ Deploy na GitHub Pages

```bash
npm run deploy
```

**Što se događa:**
1. Automatski se pokreće `npm run build`
2. Kreira se production build
3. Build se uploaduje na `gh-pages` branch
4. GitHub Pages automatski servira aplikaciju

---

## 🌐 Live URL

Nakon deploya, aplikacija će biti dostupna na:

```
https://slqven.github.io/izm_ispit_projekt_smb/
```

---

## ✅ Provjera Deploya

### 1. Provjeri GitHub Pages Settings

1. Idi na GitHub repository
2. Settings → Pages
3. Source treba biti: `gh-pages` branch
4. URL će biti prikazan

### 2. Testiraj Stranice

Provjeri da sve stranice rade:

- ✅ `https://slqven.github.io/izm_ispit_projekt_smb/`
- ✅ `https://slqven.github.io/izm_ispit_projekt_smb/gallery`
- ✅ `https://slqven.github.io/izm_ispit_projekt_smb/services`
- ✅ `https://slqven.github.io/izm_ispit_projekt_smb/about`
- ✅ `https://slqven.github.io/izm_ispit_projekt_smb/contact`

### 3. Provjeri Slike

- Otvori Gallery stranicu
- Provjeri da se sve slike učitavaju
- Klikni na sliku da otvoriš modal

### 4. Provjeri Responzivnost

- Otvori DevTools (F12)
- Toggle device toolbar
- Testiraj na različitim veličinama ekrana

---

## 🔄 Update Deploya

Kada napraviš promjene:

```bash
# 1. Commit promjene
git add .
git commit -m "Update: opis promjena"

# 2. Push na GitHub
git push

# 3. Re-deploy
npm run deploy
```

---

## 📁 Build Folder

Build folder sadrži:

```
build/
├── static/
│   ├── css/
│   │   └── main.4e56077e.css (2.7 kB gzipped)
│   ├── js/
│   │   └── main.ec1b4633.js (57.08 kB gzipped)
│   └── media/
│       ├── gallery-1.jpg
│       ├── gallery-2.jpg
│       └── ... (sve slike)
├── index.html
├── asset-manifest.json
└── ...
```

---

## 🎯 Konfiguracija

### package.json

```json
{
  "homepage": "https://slqven.github.io/izm_ispit_projekt_smb",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d build"
  }
}
```

### src/App.js

```javascript
<BrowserRouter basename="/izm_ispit_projekt_smb">
```

**VAŽNO:** `homepage` i `basename` moraju biti usklađeni!

---

## 🐛 Troubleshooting

### Problem: 404 Not Found

**Uzrok:** GitHub Pages još nije aktiviran

**Rješenje:**
1. Idi na Settings → Pages
2. Odaberi `gh-pages` branch kao source
3. Sačekaj 1-2 minute

---

### Problem: Blank stranica

**Uzrok:** Krivi `homepage` ili `basename`

**Rješenje:**
1. Provjeri `homepage` u package.json
2. Provjeri `basename` u App.js
3. Rebuild: `npm run build`
4. Redeploy: `npm run deploy`

---

### Problem: Slike se ne učitavaju

**Uzrok:** Slike nisu u build folderu

**Rješenje:**
1. Provjeri da su slike u `src/assets/`
2. Rebuild: `npm run build`
3. Provjeri `build/static/media/` folder
4. Redeploy: `npm run deploy`

---

### Problem: CSS ne radi

**Uzrok:** Krivi putevi u buildu

**Rješenje:**
1. Provjeri `homepage` u package.json
2. Rebuild i redeploy

---

## 📊 Build Statistika

```
File sizes after gzip:

  57.08 kB  build\static\js\main.ec1b4633.js
  2.7 kB    build\static\css\main.4e56077e.css
```

**Optimizacije:**
- ✅ Minifikacija JS i CSS
- ✅ Gzip kompresija
- ✅ Code splitting
- ✅ Tree shaking
- ✅ Image optimization

---

## 🔐 GitHub Pages Settings

### Preporučene Postavke

1. **Source:** `gh-pages` branch
2. **Enforce HTTPS:** ✅ Enabled
3. **Custom domain:** (optional)

---

## 📝 Git Workflow

### Svakodnevni Workflow

```bash
# 1. Napravi promjene u kodu
# 2. Testiraj lokalno
npm start

# 3. Commit promjene
git add .
git commit -m "Feature: opis promjene"

# 4. Push na GitHub
git push

# 5. Deploy
npm run deploy
```

---

## 🎉 Gotovo!

Tvoja aplikacija je sada live na:

**https://slqven.github.io/izm_ispit_projekt_smb/**

---

## 📚 Dodatni Resursi

- [GitHub Pages Docs](https://docs.github.com/en/pages)
- [Create React App Deployment](https://create-react-app.dev/docs/deployment/)
- [gh-pages Package](https://www.npmjs.com/package/gh-pages)

---

**Sretno! 🚀**
