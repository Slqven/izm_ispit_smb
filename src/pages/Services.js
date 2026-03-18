import React from 'react';
import { Link } from 'react-router-dom';
import './Services.css';

function Services() {
  const services = [
    {
      id: 1,
      title: 'Haircut & Styling',
      description: 'Professional haircuts and styling for all hair types. Our expert stylists will create the perfect look for you.',
      price: 'From $45',
      icon: '✂️'
    },
    {
      id: 2,
      title: 'Hair Coloring',
      description: 'Full color, highlights, balayage, and ombre. Transform your look with our premium coloring services.',
      price: 'From $80',
      icon: '🎨'
    },
    {
      id: 3,
      title: 'Hair Treatment',
      description: 'Deep conditioning, keratin treatment, and hair repair. Restore your hair\'s health and shine.',
      price: 'From $60',
      icon: '💆'
    },
    {
      id: 4,
      title: 'Bridal Services',
      description: 'Complete bridal packages including hair, makeup, and styling for your special day.',
      price: 'From $200',
      icon: '👰'
    },
    {
      id: 5,
      title: 'Makeup Services',
      description: 'Professional makeup for any occasion. From natural to glamorous looks.',
      price: 'From $50',
      icon: '💄'
    },
    {
      id: 6,
      title: 'Nail Services',
      description: 'Manicure, pedicure, gel nails, and nail art. Pamper yourself with our nail services.',
      price: 'From $35',
      icon: '💅'
    }
  ];

  return (
    <div className="services-page">
      <div className="container">
        <h1>Our Services</h1>
        <p className="services-intro">
          Discover our wide range of professional beauty services
        </p>

        <div className="services-grid">
          {services.map((service) => (
            <div key={service.id} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="service-price">{service.price}</div>
              <Link to="/contact" className="service-btn">Book Now</Link>
            </div>
          ))}
        </div>

        <div className="services-cta">
          <h2>Not sure which service is right for you?</h2>
          <p>Contact us for a free consultation and let our experts guide you.</p>
          <Link to="/contact" className="cta-btn">Schedule Consultation</Link>
        </div>
      </div>
    </div>
  );
}

export default Services;
