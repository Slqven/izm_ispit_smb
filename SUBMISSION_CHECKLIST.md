# ✅ Submission Checklist

Prije nego što predaš projekt, provjeri sve ove stavke:

## 📝 Konfiguracija

- [ ] **package.json** - `homepage` field ima tvoj folder name
  - Linija 4: `"homepage": "https://front2.edukacija.online/TVOJ-FOLDER"`
  
- [ ] **src/App.js** - `basename` ima isti folder name
  - Linija 10: `<BrowserRouter basename="/TVOJ-FOLDER">`
  
- [ ] Imena u oba fajla su **IDENTIČNA**

## 🔨 Build Process

- [ ] `npm install` prošao uspješno
- [ ] `npm start` radi lokalno bez grešaka
- [ ] `npm run build` kreirao build folder bez grešaka
- [ ] Build folder sadrži:
  - [ ] index.html
  - [ ] static folder (css, js, media)
  - [ ] asset-manifest.json

## 🌐 Deployment

- [ ] Uploadani **SVI** fileovi iz build foldera
- [ ] Fileovi su u pravom folderu na serveru
- [ ] Struktura na serveru je ispravna (index.html u root-u tvog foldera)

## 🧪 Testing - Homepage

- [ ] `https://front2.edukacija.online/TVOJ-FOLDER/` se učitava
- [ ] Navigacija je vidljiva
- [ ] Hero sekcija se prikazuje
- [ ] Feature cards se prikazuju
- [ ] Nema grešaka u konzoli (F12)

## 🧪 Testing - Subpages (Direktni Linkovi)

- [ ] `/gallery` - Galerija se učitava direktno
- [ ] `/services` - Services stranica radi
- [ ] `/about` - About stranica radi
- [ ] `/contact` - Contact stranica radi
- [ ] **NEMA 404** grešaka na bilo kojoj stranici

## 🖼️ Testing - Images

- [ ] Sve slike u galeriji se učitavaju
- [ ] Klik na sliku otvara modal
- [ ] Modal se može zatvoriti
- [ ] Salon background slika se vidi na home page-u
- [ ] Nema broken image ikona

## 🔍 Testing - Network Tab

- [ ] Otvori F12 Developer Tools
- [ ] Idi na Network tab
- [ ] Refreshaj stranicu
- [ ] **NEMA CRVENIH** grešaka
- [ ] Sve slike imaju status 200
- [ ] CSS i JS fileovi se učitavaju (status 200)

## 🔗 Testing - Navigation

- [ ] Klik na "Home" u navigaciji radi
- [ ] Klik na "Gallery" u navigaciji radi
- [ ] Klik na "Services" u navigaciji radi
- [ ] Klik na "About" u navigaciji radi
- [ ] Klik na "Contact" u navigaciji radi
- [ ] Browser back button radi
- [ ] Browser forward button radi

## 📱 Testing - Responsive

- [ ] Stranica radi na desktop-u
- [ ] Stranica radi na tablet-u (resize browser)
- [ ] Stranica radi na mobile-u (resize browser)
- [ ] Navigacija je responsive

## 🐙 GitHub

- [ ] Repository je kreiran na GitHub-u
- [ ] Svi fileovi su pushani
- [ ] README.md je vidljiv
- [ ] package.json je vidljiv
- [ ] src folder je vidljiv sa svim fileovima
- [ ] .gitignore je prisutan (node_modules ne smije biti pushtan)

## 📋 Submission Format

Provjeri da imaš sve podatke:

```
IME: [Tvoje puno ime]

GIT REPO: https://github.com/[tvoj-username]/[repo-name]

LIVE STRANICA: https://front2.edukacija.online/[tvoj-folder]/
```

## 🎯 Final Check

- [ ] Sve stavke iznad su označene ✅
- [ ] Testirao si na najmanje 2 različita browsera
- [ ] Poslao si link prijatelju da testira
- [ ] Spreman si za predaju!

---

## 🆘 Ako nešto ne radi

### Homepage se ne učitava
→ Provjeri `homepage` u package.json i `basename` u App.js

### 404 na subpages
→ Server konfiguracija ili krivi basename

### Slike se ne učitavaju
→ Provjeri da su u src/assets i da je build prošao OK

### CSS ne radi
→ Rebuild projekt i re-upload fileove

### Blank stranica
→ Otvori konzolu (F12) i provjeri greške

---

**Sretno! 🚀**
