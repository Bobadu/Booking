import React, { useState, useEffect } from 'react';
import { BookingFormProps } from '../../types/components.types';
import { BookingFormData, OccasionType } from '../../types/booking.types';
import './BookingForm.css';

const BookingForm: React.FC<BookingFormProps> = ({ availableTimes, dispatch, submitForm }) => {
  const [formData, setFormData] = useState<BookingFormData>({
    date: '',
    time: '',
    guests: 2,
    occasion: 'family' as OccasionType,
    name: '',
    email: '',
    phone: '',
    specialRequests: '',
  });

  const [errors, setErrors] = useState<Partial<BookingFormData>>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const occasionOptions: { value: OccasionType; label: string; icon: string }[] = [
    { value: 'family', label: 'Rodzinny obiad', icon: '👨‍👩‍👧‍👦' },
    { value: 'romantic', label: 'Romantyczna kolacja', icon: '💕' },
    { value: 'business', label: 'Spotkanie biznesowe', icon: '💼' },
    { value: 'birthday', label: 'Urodziny', icon: '🎂' },
    { value: 'anniversary', label: 'Rocznica', icon: '💒' },
    { value: 'celebration', label: 'Świętowanie', icon: '🎉' },
    { value: 'other', label: 'Inne', icon: '🍽️' },
  ];

  const guestOptions = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  useEffect(() => {
    if (formData.date) {
      dispatch(formData.date);
    }
  }, [formData.date, dispatch]);

  const validateForm = (): boolean => {
    const newErrors: Partial<BookingFormData> = {};

    if (!formData.date) newErrors.date = 'Data jest wymagana';
    if (!formData.time) newErrors.time = 'Godzina jest wymagana';
    if (!formData.name.trim()) newErrors.name = 'Imię jest wymagane';
    if (!formData.email.trim()) {
      newErrors.email = 'Email jest wymagany';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email jest niepoprawny';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Telefon jest wymagany';
    } else if (!/^\d{9}$/.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'Numer telefonu musi mieć 9 cyfr';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      submitForm(formData);
    } catch (error) {
      console.error('Błąd podczas rezerwacji:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: keyof BookingFormData, value: string | number): void => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
    
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: undefined,
      }));
    }
  };

  const today = new Date().toISOString().split('T')[0];
  const maxDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  return (
    <form className="booking-form" onSubmit={handleSubmit} noValidate>
      <div className="booking-form__row">
        <div className="form-group">
          <label htmlFor="booking-date" className="form-label">
            <span className="form-label-icon">📅</span>
            Data rezerwacji
          </label>
          <input
            id="booking-date"
            type="date"
            className={`form-input ${errors.date ? 'form-input--error' : ''}`}
            value={formData.date}
            min={today}
            max={maxDate}
            onChange={(e) => handleInputChange('date', e.target.value)}
            required
          />
          {errors.date && <div className="form-error">{errors.date}</div>}
        </div>

        <div className="form-group">
          <label htmlFor="booking-time" className="form-label">
            <span className="form-label-icon">🕐</span>
            Godzina
          </label>
          <select
            id="booking-time"
            className={`form-select ${errors.time ? 'form-input--error' : ''}`}
            value={formData.time}
            onChange={(e) => handleInputChange('time', e.target.value)}
            required
          >
            <option value="">Wybierz godzinę</option>
            {availableTimes.availableTimes.map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </select>
          {errors.time && <div className="form-error">{errors.time}</div>}
        </div>
      </div>

      <div className="booking-form__row">
        <div className="form-group">
          <label htmlFor="booking-guests" className="form-label">
            <span className="form-label-icon">👥</span>
            Liczba gości
          </label>
          <select
            id="booking-guests"
            className="form-select"
            value={formData.guests}
            onChange={(e) => handleInputChange('guests', parseInt(e.target.value))}
            required
          >
            {guestOptions.map((num) => (
              <option key={num} value={num}>
                {num} {num === 1 ? 'osoba' : num <= 4 ? 'osoby' : 'osób'}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="booking-occasion" className="form-label">
            <span className="form-label-icon">🎉</span>
            Okazja
          </label>
          <select
            id="booking-occasion"
            className="form-select"
            value={formData.occasion}
            onChange={(e) => handleInputChange('occasion', e.target.value as OccasionType)}
            required
          >
            {occasionOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.icon} {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="booking-form__section">
        <h3 className="booking-form__section-title">Dane kontaktowe</h3>
        
        <div className="form-group">
          <label htmlFor="booking-name" className="form-label">
            <span className="form-label-icon">👤</span>
            Imię i nazwisko
          </label>
          <input
            id="booking-name"
            type="text"
            className={`form-input ${errors.name ? 'form-input--error' : ''}`}
            value={formData.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            placeholder="Wprowadź swoje imię i nazwisko"
            required
          />
          {errors.name && <div className="form-error">{errors.name}</div>}
        </div>

        <div className="booking-form__row">
          <div className="form-group">
            <label htmlFor="booking-email" className="form-label">
              <span className="form-label-icon">✉️</span>
              Email
            </label>
            <input
              id="booking-email"
              type="email"
              className={`form-input ${errors.email ? 'form-input--error' : ''}`}
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              placeholder="twoj@email.com"
              required
            />
            {errors.email && <div className="form-error">{errors.email}</div>}
          </div>

          <div className="form-group">
            <label htmlFor="booking-phone" className="form-label">
              <span className="form-label-icon">📞</span>
              Telefon
            </label>
            <input
              id="booking-phone"
              type="tel"
              className={`form-input ${errors.phone ? 'form-input--error' : ''}`}
              value={formData.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              placeholder="123 456 789"
              required
            />
            {errors.phone && <div className="form-error">{errors.phone}</div>}
          </div>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="booking-requests" className="form-label">
          <span className="form-label-icon">💬</span>
          Szczególne życzenia (opcjonalnie)
        </label>
        <textarea
          id="booking-requests"
          className="form-textarea"
          value={formData.specialRequests}
          onChange={(e) => handleInputChange('specialRequests', e.target.value)}
          placeholder="Czy masz jakieś szczególne życzenia? Alergie, preferencje dietetyczne, etc."
          rows={3}
        />
      </div>

      <div className="booking-form__submit">
        <button
          type="submit"
          className={`btn btn-primary btn-large booking-form__submit-btn ${
            isSubmitting ? 'loading' : ''
          }`}
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <span className="loading-spinner" />
              Rezerwuję...
            </>
          ) : (
            <>
              <span>🎯</span>
              Potwierdź rezerwację
            </>
          )}
        </button>
        
        <p className="booking-form__note">
          Otrzymasz potwierdzenie rezerwacji na podany email w ciągu 15 minut.
        </p>
      </div>
    </form>
  );
};

export default BookingForm;
