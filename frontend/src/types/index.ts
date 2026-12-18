// User Types
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber?: string;
  profileImage?: string;
  createdAt: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phoneNumber?: string;
}

// Trip Types
export interface Trip {
  id: string;
  userId: string;
  title: string;
  destination: string;
  startDate: string;
  endDate: string;
  budget?: number;
  currency: string;
  status: 'planned' | 'ongoing' | 'completed' | 'cancelled';
  createdAt: string;
  updatedAt: string;
}

export interface Itinerary {
  id: string;
  tripId: string;
  day: number;
  date: string;
  activities: Activity[];
  createdAt: string;
  updatedAt: string;
}

export interface Activity {
  id: string;
  itineraryId: string;
  title: string;
  description?: string;
  startTime: string;
  endTime: string;
  location: Location;
  category: string;
  estimatedCost?: number;
  actualCost?: number;
  notes?: string;
}

export interface Location {
  id?: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  type?: string;
}

// Expense Types
export interface Expense {
  id: string;
  tripId: string;
  category: string;
  amount: number;
  currency: string;
  description: string;
  date: string;
  paymentMethod?: string;
  receipt?: string;
  createdAt: string;
}

// Safety Types
export interface EmergencyContact {
  id: string;
  userId: string;
  name: string;
  relationship: string;
  phoneNumber: string;
  email?: string;
}

export interface SOSAlert {
  id: string;
  userId: string;
  location: Location;
  timestamp: string;
  status: 'active' | 'resolved' | 'false_alarm';
  message?: string;
}

// Destination Types
export interface Destination {
  id: string;
  name: string;
  country: string;
  description: string;
  imageUrl: string;
  rating: number;
  popularActivities: string[];
  bestTimeToVisit: string;
}

// Review Types
export interface Review {
  id: string;
  userId: string;
  destinationId?: string;
  activityId?: string;
  rating: number;
  title: string;
  content: string;
  images?: string[];
  helpful: number;
  createdAt: string;
}

// Weather Types
export interface Weather {
  location: string;
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  forecast: WeatherForecast[];
}

export interface WeatherForecast {
  date: string;
  tempMin: number;
  tempMax: number;
  condition: string;
}

// Currency Types
export interface CurrencyConversion {
  from: string;
  to: string;
  rate: number;
  amount: number;
  converted: number;
  timestamp: string;
}
