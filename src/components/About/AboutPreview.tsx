import React from 'react';
import { Link } from 'react-router-dom';
import './AboutPreview.css';

const AboutPreview: React.FC = () => {
  const features = [
    {
      icon: '👨‍🍳',
      title: 'Doświadczeni szefowie kuchni',
      description: 'Nasz zespół ma ponad 15 lat doświadczenia w kuchni śródziemnomorskiej'
    },
    {
      icon: '🌿',
      title: 'Najświeższe składniki',
      description: 'Codziennie świeże dostawy bezpośrednio od lokalnych dostawców'
    },
    {
      icon: '🏛️',
      title: 'Tradycyjne receptury',
      description: 'Autentyczne przepisy przekazywane z pokolenia na pokolenie'
    }
  ];

  return (
    <section className="about-preview section">
      <div className="container">
        <div className="about-layout">
          <div className="about-content">
            <div className="about-badge">
              <span>🍋</span>
              O Little Lemon
            </div>
            
            <h2 className="heading-secondary">
              Pasja do autentycznych smaków śródziemnomorskich
            </h2>
            
            <p className="about-intro">
              Od 2008 roku tworzymy wyjątkowe doświadczenia kulinarne, łącząc tradycyjne greckie 
              i włoskie receptury z nowoczesną prezentacją. Każde danie opowiada historię słonecznych 
              wybrzeży Morza Śródziemnego.
            </p>

            <div className="about-features">
              {features.map((feature, index) => (
                <div key={index} className="feature-item">
                  <div className="feature-icon">{feature.icon}</div>
                  <div className="feature-content">
                    <h3 className="feature-title">{feature.title}</h3>
                    <p className="feature-description">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="about-stats">
              <div className="stat-item">
                <div className="stat-number">15+</div>
                <div className="stat-label">lat doświadczenia</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">10k+</div>
                <div className="stat-label">zadowolonych gości</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">50+</div>
                <div className="stat-label">autorskich dań</div>
              </div>
            </div>

            <div className="about-actions">
              <Link to="/about" className="btn btn-primary">
                <span>📖</span>
                Poznaj naszą historię
              </Link>
              <Link to="/booking" className="btn btn-outline">
                <span>📅</span>
                Zarezerwuj stolik
              </Link>
            </div>
          </div>

          <div className="about-visual">
            <div className="image-gallery">
              <div className="gallery-main">
                <img 
                  src="/images/restaurant-interior.jpg" 
                  alt="Wnętrze restauracji Little Lemon"
                  className="gallery-image gallery-image--main"
                />
                <div className="image-overlay">
                  <div className="overlay-content">
                    <h4>Nowoczesne wnętrze</h4>
                    <p>Stylowa atmosfera</p>
                  </div>
                </div>
              </div>
              
              <div className="gallery-grid">
                <div className="gallery-item">
                  <img 
                    src="/images/chef-cooking.jpg" 
                    alt="Szef kuchni podczas pracy"
                    className="gallery-image"
                  />
                  <div className="image-overlay">
                    <div className="overlay-content">
                      <h5>Mistrzowska kuchnia</h5>
                    </div>
                  </div>
                </div>
                
                <div className="gallery-item">
                  <img 
                    src="/images/fresh-ingredients.jpg" 
                    alt="Świeże składniki śródziemnomorskie"
                    className="gallery-image"
                  />
                  <div className="image-overlay">
                    <div className="overlay-content">
                      <h5>Świeże składniki</h5>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="awards-section">
              <h4 className="awards-title">Nagrody & Wyróżnienia</h4>
              <div className="awards-list">
                <div className="award-item">
                  <span className="award-icon">🏆</span>
                  <span className="award-text">Najlepsza Restauracja 2023</span>
                </div>
                <div className="award-item">
                  <span className="award-icon">⭐</span>
                  <span className="award-text">Gwiazda Michelin Guide</span>
                </div>
                <div className="award-item">
                  <span className="award-icon">🥇</span>
                  <span className="award-text">Złoty Medal Taste of Europe</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
