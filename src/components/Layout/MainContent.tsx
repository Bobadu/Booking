import React, { useReducer } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { BookingFormData, AvailableTimesState } from '../../types/booking.types';
import HomePage from '../Pages/HomePage';
import BookingPage from '../Pages/BookingPage';
import ConfirmationPage from '../Pages/ConfirmationPage';
import MenuPage from '../Pages/MenuPage';
import AboutPage from '../Pages/AboutPage';
import ContactPage from '../Pages/ContactPage';
import './MainContent.css';

const seededRandom = (seed: number): (() => number) => {
  const m = 2 ** 35 - 31;
  const a = 185852;
  let s = seed % m;
  return (): number => {
    return (s = (s * a) % m) / m;
  };
};

const fetchAPI = (date: Date): string[] => {
  const result: string[] = [];
  const random = seededRandom(date.getDate());

  for (let i = 17; i <= 23; i++) {
    if (random() < 0.5) {
      result.push(`${i}:00`);
    }
    if (random() < 0.5) {
      result.push(`${i}:30`);
    }
  }
  return result;
};

const submitAPI = (formData: BookingFormData): boolean => {
  console.log('Booking submitted:', formData);
  return true;
};

const initialState: AvailableTimesState = {
  availableTimes: fetchAPI(new Date()),
};

const updateTimes = (state: AvailableTimesState, date: string): AvailableTimesState => {
  return {
    availableTimes: fetchAPI(new Date(date)),
  };
};

const MainContent: React.FC = () => {
  const [state, dispatch] = useReducer(updateTimes, initialState);
  const navigate = useNavigate();

  const submitForm = (formData: BookingFormData): void => {
    if (submitAPI(formData)) {
      navigate('/confirmed');
    }
  };

  return (
    <main className="main-content">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route 
          path="/booking" 
          element={
            <BookingPage 
              availableTimes={state} 
              dispatch={dispatch} 
              submitForm={submitForm}
            />
          } 
        />
        <Route path="/confirmed" element={<ConfirmationPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </main>
  );
};

export default MainContent;
