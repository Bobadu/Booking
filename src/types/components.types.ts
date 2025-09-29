import { Dispatch } from 'react';
import { BookingFormData, AvailableTimesState } from './booking.types';

export interface NavigationProps {
  isMenuOpen: boolean;
  toggleMenu: () => void;
}

export interface BookingProps {
  availableTimes: AvailableTimesState;
  dispatch: Dispatch<string>;
  submitForm: (formData: BookingFormData) => void;
}

export interface BookingFormProps extends BookingProps {}

export interface HeroSectionProps {
  onReserveClick: () => void;
}

export interface TestimonialCardProps {
  name: string;
  rating: number;
  comment: string;
  avatar: string;
  occasion?: string;
}

export interface MenuItemProps {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  isVegetarian?: boolean;
  isGlutenFree?: boolean;
}
