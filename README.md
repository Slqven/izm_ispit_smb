# Beauty Salon - React Web Aplikacija

<div align="center">

![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-6.20.0-CA4245?style=for-the-badge&logo=react-router&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Responsive](https://img.shields.io/badge/Responsive-Yes-success?style=for-the-badge)

**Moderna, responzivna web aplikacija za beauty salon**

[Live Demo](https://slqven.github.io/izm_ispit_projekt_smb/) | [GitHub Repo](https://github.com/Slqven/izm_ispit_projekt_smb)

</div>

---

# Beauty Salon – React Web Aplikacija

Ovaj projekt sam radio kao dio ispita, s ciljem da napravim moderniju web aplikaciju koristeći React. Ideja je bila da ne bude samo statična stranica, nego nešto što ima više stranica, interakciju i bolji user experience.

Radi se o jednostavnoj **SPA (Single Page Application)** aplikaciji za beauty salon.

Live demo: https://slqven.github.io/izm_ispit_projekt_smb/  
GitHub: https://github.com/Slqven/izm_ispit_projekt_smb  

---

## O projektu

Aplikacija simulira web stranicu beauty salona i sadrži osnovne stvari koje bi takva stranica trebala imati:

- početnu stranicu  
- galeriju slika  
- popis usluga  
- informacije o salonu  
- kontakt formu  

Navigacija između stranica radi bez reloada zahvaljujući React Routeru.

---

## Što sam naučio:
-Kroz ovaj projekt sam prošao osnove rada u Reactu:
--komponente i organizacija koda
--useState (upravljanje state-om)
--React Router (navigacija)
--rad s formama
--responsive dizajn u CSS-u
--osnovni deployment

## Napomena!
-Projekt nije zamišljen kao prava produkcijska aplikacija, nego kao demonstracija osnovnog znanja Reacta i frontenda.

## Dodatno.
-Kod izrade sam koristio dokumentaciju i internet, a u nekim dijelovima mi je pomogao i AI (više oko početnog setupa i sitnijih stvari), ali sam sve prošao i prilagodio da razumijem kako radi.



## Tehnologije

Koristio sam:

- React  
- React Router  
- CSS (bez dodatnih frameworka)  
- GitHub Pages za deploy  

Namjerno nisam koristio Bootstrap ili slične libraryje jer sam htio sam raditi styling.

---

## Funkcionalnosti

- SPA navigacija (bez reload-a)
- Galerija sa slikama (klik → veći prikaz)
- Modal za pregled slika
- Kontakt forma sa osnovnom validacijom
- Responsive dizajn (desktop + mobile)
- Jednostavne animacije i hover efekti

---

## Struktura projekta

Projekt je podijeljen na nekoliko dijelova:

- `components` – layout (header, footer)
- `pages` – svaka stranica posebno
- `assets` – slike

Time je kod pregledniji i lakši za održavanje.

---

## Pokretanje projekta

```bash
git clone https://github.com/Slqven/izm_ispit_projekt_smb.git
cd izm_ispit_projekt_smb
npm install
npm start
