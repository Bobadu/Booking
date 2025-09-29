import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NavigationProps } from '../../types/components.types';
import './Navigation.css';

const Navigation: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const location = useLocation();

  const toggleMenu = (): void => {
    setIsMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    const handleScroll = (): void => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const navigationItems = [
    { path: '/', label: 'Home', icon: '🏠' },
    { path: '/menu', label: 'Menu', icon: '🍽️' },
    { path: '/booking', label: 'Rezerwacje', icon: '📅' },
    { path: '/about', label: 'O nas', icon: 'ℹ️' },
    { path: '/contact', label: 'Kontakt', icon: '📞' },
  ];

  return (
    <nav className={`navigation ${isScrolled ? 'navigation--scrolled' : ''}`}>
      <div className="navigation__container">
        <Link to="/" className="navigation__logo">
          <div className="navigation__logo-icon">🍋</div>
          <div className="navigation__logo-text">
            <span className="navigation__logo-name">Little Lemon</span>
            <span className="navigation__logo-tagline">Restaurant</span>
          </div>
        </Link>

        <ul className="navigation__menu navigation__menu--desktop">
          {navigationItems.map((item) => (
            <li key={item.path} className="navigation__item">
              <Link
                to={item.path}
                className={`navigation__link ${
                  location.pathname === item.path ? 'navigation__link--active' : ''
                }`}
              >
                <span className="navigation__link-icon">{item.icon}</span>
                <span className="navigation__link-text">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>

        <Link to="/booking" className="btn btn-secondary navigation__cta md-hidden">
          Zarezerwuj stolik
        </Link>

        <button
          className="navigation__toggle"
          onClick={toggleMenu}
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
        >
          <span className={`navigation__hamburger ${isMenuOpen ? 'navigation__hamburger--open' : ''}`}>
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>
      </div>

      <div className={`navigation__mobile ${isMenuOpen ? 'navigation__mobile--open' : ''}`}>
        <ul className="navigation__menu navigation__menu--mobile">
          {navigationItems.map((item) => (
            <li key={item.path} className="navigation__item">
              <Link
                to={item.path}
                className={`navigation__link ${
                  location.pathname === item.path ? 'navigation__link--active' : ''
                }`}
              >
                <span className="navigation__link-icon">{item.icon}</span>
                <span className="navigation__link-text">{item.label}</span>
              </Link>
            </li>
          ))}
          <li className="navigation__item navigation__item--cta">
            <Link to="/booking" className="btn btn-primary navigation__mobile-cta">
              Zarezerwuj stolik
            </Link>
          </li>
        </ul>
      </div>

      {isMenuOpen && (
        <div
          className="navigation__overlay"
          onClick={toggleMenu}
          aria-hidden="true"
        />
      )}
    </nav>
  );
};

export default Navigation;
