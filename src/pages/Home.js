import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Dobrodošli u Beauty Salon</h1>
          <p>Transformirajte svoj izgled s našim profesionalnim uslugama ljepote</p>
          <div className="hero-buttons">
            <Link to="/services" className="btn btn-primary">Naše Usluge</Link>
            <Link to="/gallery" className="btn btn-secondary">Pogledaj Galeriju</Link>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2>Zašto Odabrati Nas</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">✨</div>
              <h3>Profesionalno Osoblje</h3>
              <p>Naši iskusni stilisti posvećeni su tome da izgledate i osjećate se najbolje.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💎</div>
              <h3>Premium Proizvodi</h3>
              <p>Koristimo samo proizvode najviše kvalitete za sve naše tretmane.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎨</div>
              <h3>Kreativni Dizajni</h3>
              <p>Od klasičnog do suvremenog, stvaramo stilove koji odgovaraju vašoj osobnosti.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⭐</div>
              <h3>Zadovoljstvo Kupaca</h3>
              <p>Vaše zadovoljstvo je naš prioritet. Garantiramo izvrsne rezultate.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container">
          <h2>Spremni Transformirati Svoj Izgled?</h2>
          <p>Zakažite termin danas i iskusite razliku</p>
          <Link to="/contact" className="btn btn-large">Kontaktirajte Nas</Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
