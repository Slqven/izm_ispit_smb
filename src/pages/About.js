import React from 'react';
import './About.css';

function About() {
  return (
    <div className="about-page">
      <div className="container">
        <h1>O Nama</h1>
        
        <section className="about-intro">
          <p>
            Dobrodošli u Beauty Salon, gdje se ljepota susreće sa stručnošću. Već više od 15 godina 
            posvećeni smo tome da naši klijenti izgledaju i osjećaju se najbolje.
          </p>
        </section>

        <section className="about-story">
          <h2>Naša Priča</h2>
          <div className="story-content">
            <p>
              Osnovan 2009. godine, Beauty Salon započeo je s jednostavnom vizijom: stvoriti 
              prostor dobrodošlice gdje svatko može iskusiti profesionalne usluge ljepote 
              u opuštajućem i luksuznom okruženju.
            </p>
            <p>
              Ono što je započelo kao mali salon s samo tri stilista preraslo je u 
              potpunu destinaciju ljepote, nudeći sve od šišanja i bojanja do šminkanja 
              i usluga za nokte. Naš uspjeh izgrađen je na našoj predanosti izvrsnosti, 
              kontinuiranoj edukaciji i iskrenoj brizi za svakog klijenta koji prođe kroz naša vrata.
            </p>
          </div>
        </section>

        <section className="about-values">
          <h2>Naše Vrijednosti</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">🌟</div>
              <h3>Izvrsnost</h3>
              <p>Težimo savršenstvu u svakoj usluzi koju pružamo, koristeći samo najbolje proizvode i tehnike.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">❤️</div>
              <h3>Briga</h3>
              <p>Vaše zadovoljstvo i udobnost su naši glavni prioriteti. Tretiramo svakog klijenta kao obitelj.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">📚</div>
              <h3>Edukacija</h3>
              <p>Naš tim se kontinuirano educira o najnovijim trendovima i tehnikama kako bi vam pružio najbolje.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🌱</div>
              <h3>Održivost</h3>
              <p>Posvećeni smo korištenju ekoloških proizvoda i održivih praksi.</p>
            </div>
          </div>
        </section>

        <section className="about-team">
          <h2>Naš Tim</h2>
          <p className="team-intro">
            Naš talentirani tim stilista i profesionalaca ljepote strastveni su prema 
            svom zanatu i posvećeni pomaganju vam da postignete svoje ciljeve ljepote.
          </p>
          <div className="team-stats">
            <div className="stat">
              <div className="stat-number">15+</div>
              <div className="stat-label">Godina Iskustva</div>
            </div>
            <div className="stat">
              <div className="stat-number">10</div>
              <div className="stat-label">Stručnih Stilista</div>
            </div>
            <div className="stat">
              <div className="stat-number">5000+</div>
              <div className="stat-label">Zadovoljnih Klijenata</div>
            </div>
            <div className="stat">
              <div className="stat-number">100%</div>
              <div className="stat-label">Zadovoljstvo</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default About;
