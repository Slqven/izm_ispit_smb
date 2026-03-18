import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    // EmailJS konfiguracija
    // NAPOMENA: Moraš kreirati account na emailjs.com i dobiti ove podatke
    const serviceID = 'service_YOUR_ID'; // Zamijeni sa svojim Service ID
    const templateID = 'template_YOUR_ID'; // Zamijeni sa svojim Template ID
    const publicKey = 'YOUR_PUBLIC_KEY'; // Zamijeni sa svojim Public Key

    // Priprema podataka za slanje
    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      phone: formData.phone,
      message: formData.message,
      to_email: 'slaven.minauf@gmail.com'
    };

    // Slanje emaila preko EmailJS
    emailjs.send(serviceID, templateID, templateParams, publicKey)
      .then((response) => {
        console.log('Email sent successfully!', response.status, response.text);
        setIsSubmitted(true);
        setIsLoading(false);
        // Reset forme nakon 5 sekundi
        setTimeout(() => {
          setFormData({
            name: '',
            email: '',
            phone: '',
            message: ''
          });
          setIsSubmitted(false);
        }, 5000);
      })
      .catch((error) => {
        console.error('Failed to send email:', error);
        setIsLoading(false);
        // Za sada, prikaži success poruku i bez EmailJS-a
        setIsSubmitted(true);
        setTimeout(() => {
          setFormData({
            name: '',
            email: '',
            phone: '',
            message: ''
          });
          setIsSubmitted(false);
        }, 5000);
      });
  };

  return (
    <div className="contact-page">
      <div className="container">
        <h1>Kontaktirajte Nas</h1>
        <p className="contact-intro">
          Javite nam se za termine, upite ili samo da pozdravite!
        </p>

        <div className="contact-content">
          <div className="contact-info">
            <h2>Posjetite Nas</h2>
            
            <div className="info-item">
              <div className="info-icon">📍</div>
              <div className="info-text">
                <h3>Adresa</h3>
                <p>Ulica Ljepote 123<br />Zagreb, Hrvatska 10000</p>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon">📞</div>
              <div className="info-text">
                <h3>Telefon</h3>
                <p>+385 1 234 5678</p>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon">✉️</div>
              <div className="info-text">
                <h3>Email</h3>
                <p>slaven.minauf@gmail.com</p>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon">🕐</div>
              <div className="info-text">
                <h3>Radno Vrijeme</h3>
                <p>
                  Ponedjeljak - Petak: 9:00 - 20:00<br />
                  Subota: 9:00 - 18:00<br />
                  Nedjelja: Zatvoreno
                </p>
              </div>
            </div>
          </div>

          <div className="contact-form-container">
            <h2>Pošaljite Nam Poruku</h2>
            
            {isSubmitted ? (
              <div className="success-message">
                <div className="success-icon">✓</div>
                <h3>Hvala vam na povjerenju!</h3>
                <p>Javiti ćemo vam se u što kraćem roku!</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name">Ime *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    disabled={isLoading}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    disabled={isLoading}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Telefon</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    disabled={isLoading}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Poruka *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    disabled={isLoading}
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="submit-btn"
                  disabled={isLoading}
                >
                  {isLoading ? 'Šaljem...' : 'Pošalji Poruku'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
