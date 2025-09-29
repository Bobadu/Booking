import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import HeroSection from '../Hero/HeroSection';
import FeaturedMenu from '../Menu/FeaturedMenu';
import Testimonials from '../Testimonials/Testimonials';
import AboutPreview from '../About/AboutPreview';
import './HomePage.css';

const HomePage: React.FC = () => {
  const [isVisible, setIsVisible] = useState<boolean>(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className={`home-page ${isVisible ? 'home-page--visible' : ''}`}>
      <HeroSection />
      
      <AboutPreview />
      
      <FeaturedMenu />
      
      <Testimonials />
      
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <div className="cta-text">
              <h2 className="heading-secondary">Gotowy na niezapomniane doświadczenie kulinarne?</h2>
              <p className="cta-description">
                Zarezerwuj stolik już dziś i ciesz się autentycznymi smakami śródziemnomorskimi 
                w nowoczesnej atmosferze. Każde danie to podróż do słonecznych wybrzeży Grecji i Włoch.
              </p>
              <div className="cta-actions">
                <Link to="/booking" className="btn btn-primary btn-large">
                  <span>📅</span>
                  Zarezerwuj stolik
                </Link>
                <Link to="/menu" className="btn btn-outline btn-large">
                  <span>🍽️</span>
                  Zobacz menu
                </Link>
              </div>
            </div>
            <div className="cta-visual">
              <div className="cta-card">
                <div className="cta-card-content">
                  <h3>Specjalna oferta</h3>
                  <p>Rezerwuj na weekend i otrzymaj darmowy deser!</p>
                  <div className="cta-badge">-20%</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
