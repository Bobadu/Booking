import React from 'react';
import { Link } from 'react-router-dom';
import './FeaturedMenu.css';

const FeaturedMenu: React.FC = () => {
  const featuredDishes = [
    {
      id: '1',
      name: 'Grillowana Branzino',
      description: 'Świeża ryba z grilla z ziołami śródziemnomorskimi, oliwą z oliwek i cytryną',
      price: 89,
      image: '/images/branzino.jpg',
      category: 'Ryby',
      isSpecial: true,
    },
    {
      id: '2',
      name: 'Moussaka Klasyczna',
      description: 'Tradycyjna grecka moussaka z bakłażanem, mięsem jagnięcym i beszamelem',
      price: 65,
      image: '/images/moussaka.jpg',
      category: 'Dania główne',
    },
    {
      id: '3',
      name: 'Mezze Platter',
      description: 'Zestaw tradycyjnych greckich przekąsek: hummus, tzatziki, dolmades, feta',
      price: 45,
      image: '/images/mezze.jpg',
      category: 'Przystawki',
    },
    {
      id: '4',
      name: 'Baklava Domowa',
      description: 'Tradycyjna baklava z pistacjami, miodem i cynamonem - przepis babci',
      price: 25,
      image: '/images/baklava.jpg',
      category: 'Desery',
      isVegetarian: true,
    },
  ];

  return (
    <section className="featured-menu section" id="menu">
      <div className="container">
        <div className="section-header">
          <div className="section-badge">
            <span>🍽️</span>
            Nasze specjalności
          </div>
          <h2 className="heading-secondary text-center">
            Polecane dania
          </h2>
          <p className="section-description">
            Odkryj nasze najbardziej popularne dania, przygotowane z pasją i najlepszymi składnikami
          </p>
        </div>

        <div className="menu-grid">
          {featuredDishes.map((dish) => (
            <div key={dish.id} className="menu-card">
              {dish.isSpecial && (
                <div className="menu-card__badge">
                  <span>⭐</span>
                  Specjalność szefa
                </div>
              )}
              
              <div className="menu-card__image">
                <img 
                  src={dish.image} 
                  alt={dish.name}
                  loading="lazy"
                />
                <div className="menu-card__overlay">
                  <button className="menu-card__action">
                    <span>👁️</span>
                    Zobacz szczegóły
                  </button>
                </div>
              </div>

              <div className="menu-card__content">
                <div className="menu-card__header">
                  <div className="menu-card__category">{dish.category}</div>
                  {dish.isVegetarian && (
                    <div className="menu-card__tag menu-card__tag--vegetarian">
                      <span>🌱</span>
                      Wegetariańskie
                    </div>
                  )}
                </div>

                <h3 className="menu-card__title">{dish.name}</h3>
                <p className="menu-card__description">{dish.description}</p>

                <div className="menu-card__footer">
                  <div className="menu-card__price">
                    <span className="price-amount">{dish.price}</span>
                    <span className="price-currency">zł</span>
                  </div>
                  <button className="btn btn-outline btn-sm menu-card__order">
                    <span>🛒</span>
                    Zamów
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="menu-cta">
          <p className="menu-cta__text">
            To tylko początek! Nasze pełne menu zawiera ponad 50 autentycznych dań śródziemnomorskich
          </p>
          <Link to="/menu" className="btn btn-primary btn-large">
            <span>📖</span>
            Zobacz pełne menu
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedMenu;
