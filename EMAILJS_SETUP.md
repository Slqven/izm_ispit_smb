# 📧 EmailJS Setup Guide

## Što je EmailJS?

EmailJS je besplatni servis koji omogućava slanje emailova direktno iz JavaScript-a bez backend servera.

---

## 🚀 Setup Koraci

### 1. Kreiraj EmailJS Account

1. Idi na https://www.emailjs.com/
2. Klikni "Sign Up" (besplatno)
3. Registriraj se sa svojim emailom

---

### 2. Dodaj Email Service

1. Nakon logina, idi na "Email Services"
2. Klikni "Add New Service"
3. Odaberi svoj email provider (Gmail, Outlook, itd.)
4. Za Gmail:
   - Klikni "Connect Account"
   - Prijavi se sa svojim Gmail accountom (slaven.minauf@gmail.com)
   - Dozvoli pristup
5. Kopiraj **Service ID** (npr. `service_abc123`)

---

### 3. Kreiraj Email Template

1. Idi na "Email Templates"
2. Klikni "Create New Template"
3. Postavi template:

**Template Name:** Beauty Salon Booking

**Subject:** Nova booking poruka od {{from_name}}

**Content:**
```
Nova booking poruka sa Beauty Salon stranice!

Od: {{from_name}}
Email: {{from_email}}
Telefon: {{phone}}

Poruka:
{{message}}

---
Ova poruka je poslana sa Beauty Salon web stranice.
```

4. U "To Email" postavi: `{{to_email}}`
5. Klikni "Save"
6. Kopiraj **Template ID** (npr. `template_xyz789`)

---

### 4. Dobij Public Key

1. Idi na "Account" → "General"
2. Pronađi "Public Key"
3. Kopiraj **Public Key** (npr. `user_abc123xyz`)

---

### 5. Ažuriraj Contact.js

Otvori [`src/pages/Contact.js`](src/pages/Contact.js) i zamijeni:

```javascript
const serviceID = 'service_YOUR_ID';      // Tvoj Service ID
const templateID = 'template_YOUR_ID';    // Tvoj Template ID
const publicKey = 'YOUR_PUBLIC_KEY';      // Tvoj Public Key
```

Sa svojim podacima:

```javascript
const serviceID = 'service_abc123';       // Primjer
const templateID = 'template_xyz789';     // Primjer
const publicKey = 'user_abc123xyz';       // Primjer
```

---

## 🧪 Testiranje

### Lokalno Testiranje

1. Pokreni development server:
```bash
npm start
```

2. Idi na Contact stranicu
3. Popuni formu
4. Klikni "Send Message"
5. Provjeri svoj email (slaven.minauf@gmail.com)

---

## 📝 Trenutna Funkcionalnost

**Bez EmailJS konfiguracije:**
- Forma prikazuje success poruku
- Email se NE šalje (jer nema konfiguracije)
- Forma se resetuje nakon 5 sekundi

**Sa EmailJS konfiguracijom:**
- Forma prikazuje success poruku
- Email SE ŠALJE na slaven.minauf@gmail.com
- Forma se resetuje nakon 5 sekundi

---

## 🔧 Alternativa: Formspree

Ako ne želiš koristiti EmailJS, možeš koristiti Formspree:

1. Idi na https://formspree.io/
2. Registriraj se (besplatno)
3. Kreiraj novi form
4. Dobij form endpoint URL
5. Ažuriraj Contact.js da koristi Formspree

---

## 💡 Napomena

Za sada, forma radi i prikazuje success poruku, ali email se neće slati dok ne konfiguriraš EmailJS ili Formspree.

Ako želiš da email funkcionira, slijedi korake iznad i ažuriraj Contact.js sa svojim podacima.

---

## 🎯 Što Radi Sada

✅ Services gumbovi redirectaju na Contact stranicu  
✅ Contact forma prikazuje success poruku  
✅ Forma se resetuje nakon 5 sekundi  
✅ Poruka: "Hvala vam na povjerenju! Javiti ćemo vam se u što kraćem roku!"  
⏳ Email slanje (čeka EmailJS konfiguraciju)

---

## 📚 Dodatni Resursi

- [EmailJS Documentation](https://www.emailjs.com/docs/)
- [EmailJS React Guide](https://www.emailjs.com/docs/examples/reactjs/)
- [Formspree Documentation](https://help.formspree.io/)

---

**Za sada možeš deployati stranicu i email funkcionalnost dodati kasnije!**
