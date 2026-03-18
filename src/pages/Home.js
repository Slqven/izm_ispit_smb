import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to Beauty Salon</h1>
          <p>Transform your look with our professional beauty services</p>
          <div className="hero-buttons">
            <Link to="/services" className="btn btn-primary">Our Services</Link>
            <Link to="/gallery" className="btn btn-secondary">View Gallery</Link>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2>Why Choose Us</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">✨</div>
              <h3>Professional Staff</h3>
              <p>Our experienced stylists are dedicated to making you look and feel your best.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💎</div>
              <h3>Premium Products</h3>
              <p>We use only the highest quality products for all our treatments.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎨</div>
              <h3>Creative Designs</h3>
              <p>From classic to contemporary, we create styles that suit your personality.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⭐</div>
              <h3>Customer Satisfaction</h3>
              <p>Your satisfaction is our priority. We guarantee excellent results.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container">
          <h2>Ready to Transform Your Look?</h2>
          <p>Book an appointment today and experience the difference</p>
          <Link to="/contact" className="btn btn-large">Contact Us</Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
