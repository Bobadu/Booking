import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './ConfirmationPage.css';

const ConfirmationPage: React.FC = () => {
  const [isVisible, setIsVisible] = useState<boolean>(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className={`confirmation-page ${isVisible ? 'confirmation-page--visible' : ''}`}>
      <div className="container">
        <div className="confirmation-content">
          <div className="confirmation-icon">
            <div className="success-checkmark">
              <div className="check-icon">
                <span className="icon-line line-tip"></span>
                <span className="icon-line line-long"></span>
                <div className="icon-circle"></div>
                <div className="icon-fix"></div>
              </div>
            </div>
          </div>

          <div className="confirmation-message">
            <h1 className="heading-primary">Rezerwacja potwierdzona! 🎉</h1>
            <p className="confirmation-subtitle">
              Dziękujemy za wybór Little Lemon Restaurant! Twoja rezerwacja została przyjęta 
              i wkrótce otrzymasz email z potwierdzeniem.
            </p>
          </div>

          <div className="booking-summary card">
            <h2 className="summary-title">
              <span>📋</span>
              Podsumowanie rezerwacji
            </h2>
            <div className="summary-content">
              <div className="summary-item">
                <span className="summary-label">Numer rezerwacji:</span>
                <span className="summary-value">#LL{Math.random().toString(36).substr(2, 6).toUpperCase()}</span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Status:</span>
                <span className="summary-value status-confirmed">✅ Potwierdzona</span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Czas potwierdzenia:</span>
                <span className="summary-value">{new Date().toLocaleString('pl-PL')}</span>
              </div>
            </div>
          </div>

          <div className="next-steps card">
            <h2 className="steps-title">
              <span>📝</span>
              Co dalej?
            </h2>
            <div className="steps-list">
              <div className="step-item">
                <div className="step-number">1</div>
                <div className="step-content">
                  <h3>Potwierdzenie email</h3>
                  <p>W ciągu 15 minut otrzymasz email z szczegółami rezerwacji</p>
                </div>
              </div>
              <div className="step-item">
                <div className="step-number">2</div>
                <div className="step-content">
                  <h3>Przypomnienie</h3>
                  <p>Dzień przed wizytą wyślemy Ci przypomnienie SMS</p>
                </div>
              </div>
              <div className="step-item">
                <div className="step-number">3</div>
                <div className="step-content">
                  <h3>Ciesz się posiłkiem!</h3>
                  <p>Przyjdź punktualnie i ciesz się wyjątkowym doświadczeniem kulinarnym</p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-card card">
            <h2 className="contact-title">
              <span>📞</span>
              Masz pytania?
            </h2>
            <div className="contact-options">
              <a href="tel:+48123456789" className="contact-option">
                <span className="contact-icon">📱</span>
                <span>+48 123 456 789</span>
              </a>
              <a href="mailto:info@littlelemon.pl" className="contact-option">
                <span className="contact-icon">✉️</span>
                <span>info@littlelemon.pl</span>
              </a>
            </div>
            <p className="contact-note">
              Zespół obsługi klienta jest dostępny 7 dni w tygodniu od 10:00 do 22:00
            </p>
          </div>

          <div className="confirmation-actions">
            <Link to="/" className="btn btn-primary btn-large">
              <span>🏠</span>
              Wróć do strony głównej
            </Link>
            <Link to="/menu" className="btn btn-outline btn-large">
              <span>🍽️</span>
              Zobacz menu
            </Link>
          </div>

          <div className="social-share">
            <p>Podziel się radością z przyjaciółmi!</p>
            <div className="share-buttons">
              <button className="share-btn share-facebook">
                <span>📘</span>
                Facebook
              </button>
              <button className="share-btn share-instagram">
                <span>📷</span>
                Instagram
              </button>
              <button className="share-btn share-twitter">
                <span>🐦</span>
                Twitter
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationPage;
