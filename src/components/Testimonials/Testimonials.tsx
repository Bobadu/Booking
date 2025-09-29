import React, { useState, useEffect } from 'react';
import './Testimonials.css';

interface Testimonial {
  id: string;
  name: string;
  rating: number;
  comment: string;
  avatar: string;
  occasion: string;
  date: string;
}

const Testimonials: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState<number>(0);

  const testimonials: Testimonial[] = [
    {
      id: '1',
      name: 'Anna Kowalska',
      rating: 5,
      comment: 'Niesamowite doświadczenie! Każde danie było perfekcyjnie przygotowane. Moussaka smakowała jak prosto z Grecji. Obsługa na najwyższym poziomie. Zdecydowanie wrócimy!',
      avatar: '👩‍🦰',
      occasion: 'Rocznica ślubu',
      date: '2 dni temu'
    },
    {
      id: '2',
      name: 'Michał Nowak',
      rating: 5,
      comment: 'Restauracja przekroczyła wszystkie nasze oczekiwania. Atmosfera, jedzenie, obsługa - wszystko na medal. Szczególnie polecam grillowaną branzino. Prawdziwa perła!',
      avatar: '👨‍💼',
      occasion: 'Spotkanie biznesowe',
      date: '1 tydzień temu'
    },
    {
      id: '3',
      name: 'Katarzyna Wiśniewska',
      rating: 5,
      comment: 'Fantastyczne miejsce na rodzinny obiad! Dzieci były zachwycone, a dorośli odkryli nowe smaki. Mezze platter to prawdziwa uczta dla podniebienia. Gorąco polecam!',
      avatar: '👩‍👧‍👦',
      occasion: 'Rodzinny obiad',
      date: '3 dni temu'
    },
    {
      id: '4',
      name: 'Tomasz Zieliński',
      rating: 5,
      comment: 'Świętowaliśmy tu 30. urodziny i było magicznie! Baklava domowa to poezja w ustach. Personel zadbał o każdy szczegół. Najlepsza restauracja w mieście!',
      avatar: '🎂',
      occasion: 'Urodziny',
      date: '5 dni temu'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  const handleSlideChange = (index: number): void => {
    setCurrentSlide(index);
  };

  const renderStars = (rating: number): JSX.Element[] => {
    return Array.from({ length: 5 }, (_, index) => (
      <span 
        key={index}
        className={`star ${index < rating ? 'star--filled' : 'star--empty'}`}
      >
        ⭐
      </span>
    ));
  };

  return (
    <section className="testimonials section">
      <div className="container">
        <div className="section-header">
          <div className="section-badge">
            <span>💬</span>
            Opinie gości
          </div>
          <h2 className="heading-secondary text-center">
            Co mówią o nas nasi goście
          </h2>
          <p className="section-description">
            Przeczytaj autentyczne opinie naszych zadowolonych gości i przekonaj się, 
            dlaczego Little Lemon to wyjątkowe miejsce
          </p>
        </div>

        <div className="testimonials-slider">
          <div className="testimonials-track" style={{
            transform: `translateX(-${currentSlide * 100}%)`
          }}>
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="testimonial-card">
                <div className="testimonial-content">
                  <div className="testimonial-header">
                    <div className="testimonial-avatar">
                      <span className="avatar-emoji">{testimonial.avatar}</span>
                    </div>
                    <div className="testimonial-info">
                      <h4 className="testimonial-name">{testimonial.name}</h4>
                      <div className="testimonial-rating">
                        {renderStars(testimonial.rating)}
                      </div>
                      <div className="testimonial-meta">
                        <span className="testimonial-occasion">{testimonial.occasion}</span>
                        <span className="testimonial-date">{testimonial.date}</span>
                      </div>
                    </div>
                  </div>
                  
                  <blockquote className="testimonial-quote">
                    "{testimonial.comment}"
                  </blockquote>
                  
                  <div className="testimonial-footer">
                    <div className="verified-badge">
                      <span>✅</span>
                      Zweryfikowana opinia
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="testimonials-navigation">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`nav-dot ${index === currentSlide ? 'nav-dot--active' : ''}`}
              onClick={() => handleSlideChange(index)}
              aria-label={`Przejdź do opinii ${index + 1}`}
            />
          ))}
        </div>

        <div className="overall-rating">
          <div className="rating-summary">
            <div className="rating-score">
              <span className="score-number">4.9</span>
              <div className="score-stars">
                {renderStars(5)}
              </div>
            </div>
            <div className="rating-details">
              <p className="rating-text">
                <strong>Doskonała ocena</strong> na podstawie 247 opinii
              </p>
              <div className="rating-platforms">
                <span className="platform-badge">Google ⭐ 4.9</span>
                <span className="platform-badge">TripAdvisor ⭐ 4.8</span>
                <span className="platform-badge">Facebook ⭐ 5.0</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
