import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { path: '/', label: 'Strona główna' },
    { path: '/menu', label: 'Menu' },
    { path: '/booking', label: 'Rezerwacje' },
    { path: '/about', label: 'O nas' },
    { path: '/contact', label: 'Kontakt' },
  ];

  const socialLinks = [
    { href: 'https://facebook.com', icon: '📘', label: 'Facebook' },
    { href: 'https://instagram.com', icon: '📷', label: 'Instagram' },
    { href: 'https://twitter.com', icon: '🐦', label: 'Twitter' },
    { href: 'https://youtube.com', icon: '📺', label: 'YouTube' },
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section footer-brand">
            <Link to="/" className="footer-logo">
              <div className="footer-logo-icon">🍋</div>
              <div className="footer-logo-text">
                <span className="footer-logo-name">Little Lemon</span>
                <span className="footer-logo-tagline">Restaurant</span>
              </div>
            </Link>
            <p className="footer-description">
              Autentyczna kuchnia śródziemnomorska w nowoczesnym wydaniu. 
              Odkryj magię smaków z najlepszymi składnikami i tradycyjnymi recepturami.
            </p>
            <div className="footer-social">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                >
                  <span>{social.icon}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="footer-section">
            <h3 className="footer-title">Szybkie linki</h3>
            <ul className="footer-links">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link to={link.path} className="footer-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-section">
            <h3 className="footer-title">Kontakt</h3>
            <div className="contact-info">
              <div className="contact-item">
                <span className="contact-icon">📍</span>
                <span>ul. Śródziemnomorska 15<br />00-001 Warszawa</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📞</span>
                <a href="tel:+48123456789">+48 123 456 789</a>
              </div>
              <div className="contact-item">
                <span className="contact-icon">✉️</span>
                <a href="mailto:info@littlelemon.pl">info@littlelemon.pl</a>
              </div>
            </div>
          </div>

          <div className="footer-section">
            <h3 className="footer-title">Godziny otwarcia</h3>
            <div className="opening-hours">
              <div className="hours-item">
                <span className="hours-day">Pon - Czw</span>
                <span className="hours-time">17:00 - 23:00</span>
              </div>
              <div className="hours-item">
                <span className="hours-day">Pią - Sob</span>
                <span className="hours-time">17:00 - 24:00</span>
              </div>
              <div className="hours-item">
                <span className="hours-day">Niedziela</span>
                <span className="hours-time">17:00 - 22:00</span>
              </div>
            </div>
            <div className="reservation-cta">
              <Link to="/booking" className="btn btn-outline btn-sm">
                <span>📅</span>
                Zarezerwuj teraz
              </Link>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p className="copyright">
              © {currentYear} Little Lemon Restaurant. Wszystkie prawa zastrzeżone.
            </p>
            <div className="footer-bottom-links">
              <a href="/privacy" className="footer-bottom-link">Polityka prywatności</a>
              <a href="/terms" className="footer-bottom-link">Regulamin</a>
              <a href="/cookies" className="footer-bottom-link">Cookies</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
