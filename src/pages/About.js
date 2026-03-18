import React from 'react';
import './About.css';

function About() {
  return (
    <div className="about-page">
      <div className="container">
        <h1>About Us</h1>
        
        <section className="about-intro">
          <p>
            Welcome to Beauty Salon, where beauty meets expertise. For over 15 years, 
            we've been dedicated to making our clients look and feel their absolute best.
          </p>
        </section>

        <section className="about-story">
          <h2>Our Story</h2>
          <div className="story-content">
            <p>
              Founded in 2009, Beauty Salon started with a simple vision: to create a 
              welcoming space where everyone could experience professional beauty services 
              in a relaxing and luxurious environment.
            </p>
            <p>
              What began as a small salon with just three stylists has grown into a 
              full-service beauty destination, offering everything from haircuts and 
              coloring to makeup and nail services. Our success is built on our 
              commitment to excellence, continuous education, and genuine care for 
              each client who walks through our doors.
            </p>
          </div>
        </section>

        <section className="about-values">
          <h2>Our Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">🌟</div>
              <h3>Excellence</h3>
              <p>We strive for perfection in every service we provide, using only the best products and techniques.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">❤️</div>
              <h3>Care</h3>
              <p>Your satisfaction and comfort are our top priorities. We treat every client like family.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">📚</div>
              <h3>Education</h3>
              <p>Our team continuously trains in the latest trends and techniques to bring you the best.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🌱</div>
              <h3>Sustainability</h3>
              <p>We're committed to using eco-friendly products and sustainable practices.</p>
            </div>
          </div>
        </section>

        <section className="about-team">
          <h2>Our Team</h2>
          <p className="team-intro">
            Our talented team of stylists and beauty professionals are passionate about 
            their craft and dedicated to helping you achieve your beauty goals.
          </p>
          <div className="team-stats">
            <div className="stat">
              <div className="stat-number">15+</div>
              <div className="stat-label">Years Experience</div>
            </div>
            <div className="stat">
              <div className="stat-number">10</div>
              <div className="stat-label">Expert Stylists</div>
            </div>
            <div className="stat">
              <div className="stat-number">5000+</div>
              <div className="stat-label">Happy Clients</div>
            </div>
            <div className="stat">
              <div className="stat-number">100%</div>
              <div className="stat-label">Satisfaction</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default About;
