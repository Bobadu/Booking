import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './HeroSection.css';

const HeroSection: React.FC = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  const heroImages = [
    {
      src: '/images/hero-1.jpg',
      alt: 'Smakowite danie śródziemnomorskie',
      caption: 'Autentyczne smaki Śródziemnomorza'
    },
    {
      src: '/images/hero-2.jpg', 
      alt: 'Nowoczesne wnętrze restauracji',
      caption: 'Nowoczesna atmosfera'
    },
    {
      src: '/images/hero-3.jpg',
      alt: 'Świeże składniki',
      caption: 'Najświeższe składniki'
    }
  ];

  useEffect(() => {
    setIsLoaded(true);
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [heroImages.length]);

  const scrollToBooking = (): void => {
    const element = document.getElementById('booking-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className={`hero ${isLoaded ? 'hero--loaded' : ''}`}>
      <div className="hero__background">
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`hero__image ${
              index === currentImageIndex ? 'hero__image--active' : ''
            }`}
            style={{
              backgroundImage: `url(${image.src})`,
            }}
            role="img"
            aria-label={image.alt}
          />
        ))}
        <div className="hero__overlay" />
      </div>

      <div className="hero__content">
        <div className="container">
          <div className="hero__inner">
            <div className="hero__text">
              <div className="hero__badge">
                <span className="hero__badge-icon">⭐</span>
                <span>Najlepsza restauracja w mieście</span>
              </div>
              
              <h1 className="hero__title">
                <span className="hero__title-main">Little Lemon</span>
                <span className="hero__title-sub">Restaurant</span>
              </h1>
              
              <p className="hero__subtitle">
                Odkryj magię autentycznej kuchni śródziemnomorskiej w nowoczesnym wydaniu. 
                Każde danie to podróż przez słoneczne wybrzeża Grecji i Włoch.
              </p>
              
              <div className="hero__stats">
                <div className="hero__stat">
                  <div className="hero__stat-number">4.9</div>
                  <div className="hero__stat-label">★ Ocena</div>
                </div>
                <div className="hero__stat">
                  <div className="hero__stat-number">500+</div>
                  <div className="hero__stat-label">Zadowolonych gości</div>
                </div>
                <div className="hero__stat">
                  <div className="hero__stat-number">15</div>
                  <div className="hero__stat-label">Lat doświadczenia</div>
                </div>
              </div>
              
              <div className="hero__actions">
                <Link to="/booking" className="btn btn-secondary btn-large hero__cta">
                  <span>📅</span>
                  Zarezerwuj stolik
                </Link>
                <button 
                  onClick={scrollToBooking}
                  className="btn btn-outline btn-large hero__discover"
                >
                  <span>🍽️</span>
                  Odkryj menu
                </button>
              </div>
            </div>
            
            <div className="hero__visual">
              <div className="hero__card">
                <div className="hero__card-content">
                  <h3>Specjalna oferta!</h3>
                  <p>Rezerwuj online i otrzymaj 15% zniżki na pierwsze zamówienie</p>
                  <div className="hero__card-features">
                    <div className="hero__feature">
                      <span className="hero__feature-icon">🍷</span>
                      <span>Darmowe wino</span>
                    </div>
                    <div className="hero__feature">
                      <span className="hero__feature-icon">🎂</span>
                      <span>Deser gratis</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero__navigation">
        {heroImages.map((_, index) => (
          <button
            key={index}
            className={`hero__dot ${
              index === currentImageIndex ? 'hero__dot--active' : ''
            }`}
            onClick={() => setCurrentImageIndex(index)}
            aria-label={`Przejdź do obrazu ${index + 1}`}
          />
        ))}
      </div>

      <div className="hero__scroll">
        <div className="hero__scroll-indicator">
          <span>Przewiń w dół</span>
          <div className="hero__scroll-arrow">↓</div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
