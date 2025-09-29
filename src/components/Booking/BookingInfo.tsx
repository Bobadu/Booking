import React from 'react';
import './BookingInfo.css';

const BookingInfo: React.FC = () => {
  const restaurantHours = [
    { day: 'Poniedziałek - Czwartek', hours: '17:00 - 23:00' },
    { day: 'Piątek - Sobota', hours: '17:00 - 24:00' },
    { day: 'Niedziela', hours: '17:00 - 22:00' },
  ];

  const policies = [
    {
      icon: '⏰',
      title: 'Punktualność',
      description: 'Prosimy o punktualność. Stolik będzie czekał na Państwa przez 15 minut.'
    },
    {
      icon: '👔',
      title: 'Dress Code',
      description: 'Smart casual. Nie wymagamy garnituru, ale prosimy o elegancki strój.'
    },
    {
      icon: '🚫',
      title: 'Anulowanie',
      description: 'Rezerwację można anulować bezpłatnie do 2 godzin przed wizytą.'
    },
    {
      icon: '🍷',
      title: 'Alkohol',
      description: 'Serwujemy alkohol osobom powyżej 18. roku życia (wymagany dokument tożsamości).'
    }
  ];

  const features = [
    {
      icon: '🏆',
      title: 'Nagradzana kuchnia',
      description: 'Wielokrotnie nagradzana przez przewodniki kulinarnie'
    },
    {
      icon: '🌿',
      title: 'Świeże składniki',
      description: 'Codziennie świeże dostawy bezpośrednio od lokalnych dostawców'
    },
    {
      icon: '👨‍🍳',
      title: 'Doświadczony zespół',
      description: 'Nasi szefowie kuchni mają ponad 15 lat doświadczenia'
    },
    {
      icon: '🌍',
      title: 'Eco-friendly',
      description: 'Dbamy o środowisko - używamy ekologicznych opakowań'
    }
  ];

  return (
    <div className="booking-info">
      <div className="info-card">
        <div className="info-card__header">
          <h3 className="info-card__title">
            <span className="info-card__icon">🕐</span>
            Godziny otwarcia
          </h3>
        </div>
        <div className="info-card__content">
          {restaurantHours.map((schedule, index) => (
            <div key={index} className="schedule-item">
              <span className="schedule-day">{schedule.day}</span>
              <span className="schedule-hours">{schedule.hours}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="info-card">
        <div className="info-card__header">
          <h3 className="info-card__title">
            <span className="info-card__icon">📞</span>
            Kontakt
          </h3>
        </div>
        <div className="info-card__content">
          <div className="contact-item">
            <span className="contact-label">Telefon:</span>
            <a href="tel:+48123456789" className="contact-value">+48 123 456 789</a>
          </div>
          <div className="contact-item">
            <span className="contact-label">Email:</span>
            <a href="mailto:info@littlelemon.pl" className="contact-value">info@littlelemon.pl</a>
          </div>
          <div className="contact-item">
            <span className="contact-label">Adres:</span>
            <span className="contact-value">ul. Śródziemnomorska 15<br />00-001 Warszawa</span>
          </div>
        </div>
      </div>

      <div className="info-card">
        <div className="info-card__header">
          <h3 className="info-card__title">
            <span className="info-card__icon">📋</span>
            Regulamin
          </h3>
        </div>
        <div className="info-card__content">
          {policies.map((policy, index) => (
            <div key={index} className="policy-item">
              <div className="policy-header">
                <span className="policy-icon">{policy.icon}</span>
                <span className="policy-title">{policy.title}</span>
              </div>
              <p className="policy-description">{policy.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="info-card">
        <div className="info-card__header">
          <h3 className="info-card__title">
            <span className="info-card__icon">✨</span>
            Dlaczego my?
          </h3>
        </div>
        <div className="info-card__content">
          {features.map((feature, index) => (
            <div key={index} className="feature-item">
              <div className="feature-icon">{feature.icon}</div>
              <div className="feature-content">
                <h4 className="feature-title">{feature.title}</h4>
                <p className="feature-description">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="info-card info-card--special">
        <div className="info-card__header">
          <h3 className="info-card__title">
            <span className="info-card__icon">🎁</span>
            Specjalna oferta
          </h3>
        </div>
        <div className="info-card__content">
          <div className="special-offer">
            <div className="offer-badge">-15%</div>
            <div className="offer-content">
              <h4>Zniżka dla nowych gości!</h4>
              <p>Pierwsza rezerwacja online = 15% zniżki na całe zamówienie</p>
            </div>
          </div>
          <div className="offer-benefits">
            <div className="benefit">🍷 Darmowe wino powitalane</div>
            <div className="benefit">🍰 Deser gratis</div>
            <div className="benefit">🎵 Muzyka na żywo w weekendy</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingInfo;
