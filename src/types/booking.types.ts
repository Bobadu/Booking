export interface BookingFormData {
  date: string;
  time: string;
  guests: number;
  occasion: OccasionType;
  name: string;
  email: string;
  phone: string;
  specialRequests?: string;
}

export type OccasionType = 'birthday' | 'anniversary' | 'business' | 'romantic' | 'family' | 'celebration' | 'other';

export interface AvailableTimesState {
  availableTimes: string[];
}

export interface TimeSlot {
  time: string;
  available: boolean;
}

export interface RestaurantInfo {
  name: string;
  location: string;
  description: string;
  cuisine: string;
  phone: string;
  email: string;
}
