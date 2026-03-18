# 🚀 Deployment Guide - Korak po Korak

## Prije Deployanja

### 1. Pripremi svoj GitHub Username i Folder Name

Odluči kako će se zvati tvoj folder na serveru. Na primjer:
- Ako se zoveš Ivan Horvat, možeš koristiti: `ihorvat`
- Ili bilo koje drugo ime: `moj-salon`, `beauty-project`, itd.

### 2. Ažuriraj package.json

Otvori [`package.json`](package.json:4) i promijeni liniju 4:

**PRIJE:**
```json
"homepage": "https://front2.edukacija.online/VASA-MAPA"
```

**POSLIJE (primjer):**
```json
"homepage": "https://front2.edukacija.online/ihorvat"
```

### 3. Ažuriraj App.js

Otvori [`src/App.js`](src/App.js:10) i promijeni liniju 10:

**PRIJE:**
```javascript
<BrowserRouter basename="/VASA-MAPA">
```

**POSLIJE (primjer):**
```javascript
<BrowserRouter basename="/ihorvat">
```

⚠️ **VAŽNO:** Ime foldera mora biti ISTO u oba fajla!

## Instalacija i Build

### 1. Instaliraj Dependencies

Otvori terminal u root folderu projekta i pokreni:

```bash
npm install
```

Ovo će instalirati sve potrebne pakete (React, React Router, itd.)

### 2. Testiraj Lokalno

Prije buildanja, testiraj da sve radi:

```bash
npm start
```

Otvori browser na `http://localhost:3000` i provjeri:
- ✅ Sve stranice se učitavaju
- ✅ Navigacija radi
- ✅ Slike se prikazuju
- ✅ Nema grešaka u konzoli (F12)

### 3. Napravi Production Build

Kada je sve OK, zaustavi development server (Ctrl+C) i pokreni:

```bash
npm run build
```

Ovo će kreirati `build` folder sa optimiziranim fileovima.

## Upload na Server

### 1. Pronađi Build Folder

Nakon što build završi, imat ćeš novi `build` folder u projektu.

### 2. Upload Fileove

Koristi FTP/SFTP klijent (FileZilla, WinSCP, ili drugi) da uploadaš:

**CIJELI SADRŽAJ** `build` foldera u tvoj folder na serveru:
```
https://front2.edukacija.online/TVOJ-FOLDER/
```

⚠️ **PAŽNJA:** Uploadaj SADRŽAJ build foldera, ne sam build folder!

Struktura na serveru treba biti:
```
/TVOJ-FOLDER/
  ├── index.html
  ├── static/
  │   ├── css/
  │   ├── js/
  │   └── media/
  ├── asset-manifest.json
  └── ...
```

## Testiranje Deploya

### 1. Provjeri Homepage

Otvori: `https://front2.edukacija.online/TVOJ-FOLDER/`

Trebala bi se učitati početna stranica.

### 2. Provjeri Direktne Linkove

Testiraj direktno:
- `https://front2.edukacija.online/TVOJ-FOLDER/gallery`
- `https://front2.edukacija.online/TVOJ-FOLDER/services`
- `https://front2.edukacija.online/TVOJ-FOLDER/about`
- `https://front2.edukacija.online/TVOJ-FOLDER/contact`

Sve stranice trebaju raditi BEZ 404 greške!

### 3. Provjeri Slike

- Otvori svaku stranicu
- Provjeri da se sve slike učitavaju
- Otvori Gallery stranicu i klikni na slike

### 4. Provjeri Network Tab

- Pritisni F12
- Idi na Network tab
- Refreshaj stranicu
- NE SMIJE biti crvenih grešaka!

## GitHub Repository

### 1. Inicijaliziraj Git (ako već nije)

```bash
git init
git add .
git commit -m "Initial commit - Beauty Salon project"
```

### 2. Kreiraj GitHub Repo

1. Idi na GitHub.com
2. Klikni "New repository"
3. Ime: `izm-projekt` (ili kako god želiš)
4. Kreiraj repository

### 3. Push na GitHub

```bash
git remote add origin https://github.com/TVOJ-USERNAME/izm-projekt.git
git branch -M main
git push -u origin main
```

## Predaja Projekta

Kopiraj ovaj format i popuni sa svojim podacima:

```
IME: [Tvoje Ime i Prezime]

GIT REPO: https://github.com/TVOJ-USERNAME/izm-projekt

LIVE STRANICA: https://front2.edukacija.online/TVOJ-FOLDER/
```

## ✅ Finalna Checklist

Prije predaje, provjeri:

- [ ] `package.json` ima točan `homepage` field
- [ ] `basename` u App.js odgovara tvom folderu
- [ ] `npm run build` prošao bez grešaka
- [ ] Fileovi uploadani na server
- [ ] Homepage radi (`/TVOJ-FOLDER/`)
- [ ] Sve podstranice rade direktno
- [ ] Sve slike se učitavaju
- [ ] F12 Network tab nema crvenih grešaka
- [ ] Kod je pushtan na GitHub
- [ ] README.md je ažuriran sa tvojim podacima

## 🆘 Troubleshooting

### Problem: 404 na podstranicama

**Rješenje:** Server mora biti konfiguriran da sve rute šalje na index.html. Kontaktiraj administratora servera.

### Problem: Slike se ne učitavaju

**Rješenje:** 
1. Provjeri da su slike u `src/assets` folderu
2. Provjeri da build proces nije izbacio greške
3. Provjeri putanje u kodu

### Problem: Blank stranica

**Rješenje:**
1. Provjeri da li `homepage` i `basename` odgovaraju
2. Otvori konzolu (F12) i provjeri greške
3. Provjeri da li su svi fileovi uploadani

### Problem: CSS ne radi

**Rješenje:**
1. Provjeri `homepage` u package.json
2. Rebuild projekt: `npm run build`
3. Re-upload fileove

## 📞 Dodatna Pomoć

Ako imaš problema:
1. Provjeri konzolu u browseru (F12)
2. Provjeri Network tab za greške
3. Provjeri da su svi fileovi uploadani
4. Provjeri da `homepage` i `basename` odgovaraju

---

Sretno sa deployanjem! 🚀
