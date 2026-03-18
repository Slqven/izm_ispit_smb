import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import './Layout.css';

function Layout() {
  return (
    <div className="layout">
      <header className="header">
        <div className="container">
          <nav className="nav">
            <Link to="/" className="logo">Beauty Salon</Link>
            <ul className="nav-menu">
              <li><Link to="/">Početna</Link></li>
              <li><Link to="/gallery">Galerija</Link></li>
              <li><Link to="/services">Usluge</Link></li>
              <li><Link to="/about">O Nama</Link></li>
              <li><Link to="/contact">Kontakt</Link></li>
            </ul>
          </nav>
        </div>
      </header>
      
      <main className="main-content">
        <Outlet />
      </main>
      
      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 Beauty Salon. Sva prava pridržana.</p>
        </div>
      </footer>
    </div>
  );
}

export default Layout;
