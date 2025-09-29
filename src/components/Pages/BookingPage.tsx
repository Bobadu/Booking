import React from 'react';
import { BookingProps } from '../../types/components.types';
import BookingForm from '../Booking/BookingForm';
import BookingInfo from '../Booking/BookingInfo';
import './BookingPage.css';

const BookingPage: React.FC<BookingProps> = ({ availableTimes, dispatch, submitForm }) => {
  return (
    <div className="booking-page">
      <section className="booking-hero">
        <div className="container">
          <div className="booking-hero__content">
            <h1 className="heading-primary">Zarezerwuj stolik</h1>
            <p className="booking-hero__subtitle">
              Wybierz idealny termin dla niezapomnianego doświadczenia kulinarnego 
              w sercu śródziemnomorskich smaków.
            </p>
          </div>
        </div>
      </section>

      <section className="booking-content section">
        <div className="container">
          <div className="booking-layout">
            <div className="booking-form-section">
              <div className="card card-elevated">
                <div className="booking-form-header">
                  <h2 className="heading-tertiary">Szczegóły rezerwacji</h2>
                  <p>Wypełnij formularz, aby zarezerwować stolik</p>
                </div>
                <BookingForm 
                  availableTimes={availableTimes}
                  dispatch={dispatch}
                  submitForm={submitForm}
                />
              </div>
            </div>

            <div className="booking-info-section">
              <BookingInfo />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BookingPage;
