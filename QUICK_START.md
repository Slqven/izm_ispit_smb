# 🚀 Quick Start Guide

## Prije Deployanja - OBAVEZNO!

### 1️⃣ Promijeni VASA-MAPA u package.json

Otvori [`package.json`](package.json) i na liniji 4 promijeni `VASA-MAPA` u svoje ime:

```json
"homepage": "https://front2.edukacija.online/tvoje-ime"
```

### 2️⃣ Promijeni VASA-MAPA u App.js

Otvori [`src/App.js`](src/App.js) i na liniji 10 promijeni `VASA-MAPA` u isto ime:

```javascript
<BrowserRouter basename="/tvoje-ime">
```

⚠️ **Imena moraju biti ISTA u oba fajla!**

---

## Testiranje Lokalno

```bash
# 1. Instaliraj dependencies (već napravljeno)
npm install

# 2. Pokreni development server
npm start
```

Browser će se otvoriti na `http://localhost:3000`

---

## Build za Production

```bash
npm run build
```

Ovo kreira `build` folder sa svim fileovima za upload.

---

## Upload na Server

1. Otvori `build` folder
2. Selektiraj **SVE** fileove unutar build foldera
3. Uploadaj ih u tvoj folder na serveru: `https://front2.edukacija.online/tvoje-ime/`

---

## Provjera

Testiraj ove linkove (zamijeni `tvoje-ime` sa svojim folderom):

- ✅ `https://front2.edukacija.online/tvoje-ime/`
- ✅ `https://front2.edukacija.online/tvoje-ime/gallery`
- ✅ `https://front2.edukacija.online/tvoje-ime/services`
- ✅ `https://front2.edukacija.online/tvoje-ime/about`
- ✅ `https://front2.edukacija.online/tvoje-ime/contact`

Sve stranice moraju raditi bez 404 greške!

---

## GitHub

```bash
# Inicijaliziraj git
git init
git add .
git commit -m "Beauty Salon project"

# Dodaj remote (zamijeni sa svojim username)
git remote add origin https://github.com/tvoj-username/izm-projekt.git
git branch -M main
git push -u origin main
```

---

## Predaja

```
IME: Tvoje Ime

GIT REPO: https://github.com/tvoj-username/izm-projekt

LIVE STRANICA: https://front2.edukacija.online/tvoje-ime/
```

---

Za detaljnije upute, pogledaj [`DEPLOYMENT_GUIDE.md`](DEPLOYMENT_GUIDE.md)
