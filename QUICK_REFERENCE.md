# 🚀 Quick Reference Card

## 📦 Projekt Info

**Naziv:** Beauty Salon React App  
**Tip:** Single Page Application (SPA)  
**Status:** ✅ SPREMAN ZA DEPLOYMENT  
**Repository:** https://github.com/Slqven/izm_ispit_projekt_smb  
**Live URL:** https://slqven.github.io/izm_ispit_projekt_smb/

---

## ⚡ Quick Commands

### Development
```bash
npm start          # Pokreni dev server (localhost:3000)
npm run build      # Kreiraj production build
npm test           # Pokreni testove
```

### Deployment
```bash
npm run deploy     # Build + Deploy na GitHub Pages
```

### Git
```bash
git add .
git commit -m "message"
git push
```

---

## 📁 Važni Fileovi

| File | Lokacija | Svrha |
|------|----------|-------|
| **App.js** | `src/App.js` | Main app + routing |
| **package.json** | `package.json` | Dependencies + scripts |
| **Layout** | `src/components/Layout.js` | Navigation + layout |
| **Home** | `src/pages/Home.js` | Početna stranica |
| **Gallery** | `src/pages/Gallery.js` | Galerija slika |

---

## 🌐 URLs

### Lokalno
```
http://localhost:3000/
http://localhost:3000/gallery
http://localhost:3000/services
http://localhost:3000/about
http://localhost:3000/contact
```

### Production (nakon deploya)
```
https://slqven.github.io/izm_ispit_projekt_smb/
https://slqven.github.io/izm_ispit_projekt_smb/gallery
https://slqven.github.io/izm_ispit_projekt_smb/services
https://slqven.github.io/izm_ispit_projekt_smb/about
https://slqven.github.io/izm_ispit_projekt_smb/contact
```

---

## 🔧 Konfiguracija

### package.json
```json
"homepage": "https://slqven.github.io/izm_ispit_projekt_smb"
```

### App.js
```javascript
<BrowserRouter basename="/izm_ispit_projekt_smb">
```

**⚠️ Moraju biti ISTI!**

---

## 📱 Responsive Breakpoints

```css
/* Mobile */
@media (max-width: 767px) { }

/* Tablet */
@media (min-width: 768px) and (max-width: 1199px) { }

/* Desktop */
@media (min-width: 1200px) { }
```

---

## 🎨 Boje

```css
Primary:   #667eea
Secondary: #764ba2
Gradient:  linear-gradient(135deg, #667eea 0%, #764ba2 100%)
```

---

## 📊 Build Info

```
JS:  57.08 kB (gzipped)
CSS: 2.7 kB (gzipped)
```

---

## 🐛 Quick Fixes

### Blank stranica
```bash
# Provjeri homepage i basename
# Rebuild
npm run build
npm run deploy
```

### Slike ne rade
```bash
# Provjeri src/assets/
# Rebuild
npm run build
npm run deploy
```

### 404 na subpages
```bash
# Aktiviraj GitHub Pages
# Settings → Pages → gh-pages branch
```

---

## 📚 Dokumentacija

| File | Opis |
|------|------|
| **README.md** | Kompletna prezentacija |
| **GITHUB_DEPLOYMENT.md** | Deployment guide |
| **FINAL_SUMMARY.md** | Status i checklist |
| **QUICK_REFERENCE.md** | Ovaj file |

---

## ✅ Deployment Checklist

- [ ] `npm run build` - uspješan
- [ ] `build/` folder postoji
- [ ] Git repository kreiran
- [ ] Code pushtan na GitHub
- [ ] `npm run deploy` pokrenut
- [ ] GitHub Pages aktiviran
- [ ] Live site testiran

---

## 🎯 Features

- ✅ 5 stranica
- ✅ 28 slika u galeriji
- ✅ Modal viewer
- ✅ Kontakt forma
- ✅ Responzivni dizajn
- ✅ Animacije
- ✅ Client-side routing

---

## 📞 Help

**Problem?** Provjeri:
1. Console (F12)
2. Network tab
3. README.md
4. GITHUB_DEPLOYMENT.md

---

**Quick Start:**
```bash
git clone https://github.com/Slqven/izm_ispit_projekt_smb.git
cd izm_ispit_projekt_smb
npm install
npm start
```

**Quick Deploy:**
```bash
npm run deploy
```

---

**Made with ❤️ and React**
