import React from 'react';
import { Link } from 'react-router-dom';
import './Services.css';

function Services() {
  const services = [
    {
      id: 1,
      title: 'Šišanje i Stiliziranje',
      description: 'Profesionalno šišanje i stiliziranje za sve tipove kose. Naši stručni stilisti stvorit će savršen izgled za vas.',
      price: 'Od 300 kn',
      icon: '✂️'
    },
    {
      id: 2,
      title: 'Bojanje Kose',
      description: 'Potpuno bojanje, pramenovi, balayage i ombre. Transformirajte svoj izgled s našim premium uslugama bojanja.',
      price: 'Od 600 kn',
      icon: '🎨'
    },
    {
      id: 3,
      title: 'Tretmani Kose',
      description: 'Dubinsko kondicioniranje, keratin tretman i obnova kose. Vratite zdravlje i sjaj svojoj kosi.',
      price: 'Od 450 kn',
      icon: '💆'
    },
    {
      id: 4,
      title: 'Vjenčane Usluge',
      description: 'Kompletni vjenčani paketi uključujući kosu, šminku i stiliziranje za vaš poseban dan.',
      price: 'Od 1500 kn',
      icon: '👰'
    },
    {
      id: 5,
      title: 'Usluge Šminkanja',
      description: 'Profesionalna šminka za svaku priliku. Od prirodnog do glamuroznog izgleda.',
      price: 'Od 350 kn',
      icon: '💄'
    },
    {
      id: 6,
      title: 'Usluge Noktiju',
      description: 'Manikura, pedikura, gel nokti i nail art. Razmazite se s našim uslugama za nokte.',
      price: 'Od 250 kn',
      icon: '💅'
    }
  ];

  return (
    <div className="services-page">
      <div className="container">
        <h1>Naše Usluge</h1>
        <p className="services-intro">
          Otkrijte naš širok spektar profesionalnih usluga ljepote
        </p>

        <div className="services-grid">
          {services.map((service) => (
            <div key={service.id} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="service-price">{service.price}</div>
              <Link to="/contact" className="service-btn">Rezerviraj</Link>
            </div>
          ))}
        </div>

        <div className="services-cta">
          <h2>Niste sigurni koja usluga je prava za vas?</h2>
          <p>Kontaktirajte nas za besplatnu konsultaciju i dopustite našim stručnjacima da vas vode.</p>
          <Link to="/contact" className="cta-btn">Zakažite Konsultaciju</Link>
        </div>
      </div>
    </div>
  );
}

export default Services;
