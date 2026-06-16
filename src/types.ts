export interface Barber {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  experience: string;
  reviewsCount: number;
  avatar: string; // fallback emoji/avatar symbol
  photoUrl?: string; // professional photo reference
}

export interface BarberService {
  id: string;
  name: string;
  category: 'haircut' | 'beard' | 'combo' | 'care';
  price: number;
  duration: number; // in minutes
  description: string;
}

export interface Booking {
  id: string;
  userId: string;
  userName: string;
  userPhone: string;
  userEmail?: string;
  barberId: string;
  barberName: string;
  services: BarberService[];
  totalPrice: number;
  date: string; // YYYY-MM-DD
  timeSlot: string; // HH:MM
  status: 'active' | 'completed' | 'cancelled';
}

export interface User {
  id: string;
  name: string;
  phone: string;
  email?: string;
  stampsEarned: number; // 0-6 stamps, 6th is free
  totalVisits: number;
}
