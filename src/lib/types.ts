export interface TourPackage {
  id: string;
  title: string;
  description: string;
  price: number;
  duration: number; // in days
  locations: string[];
  image: string;
  category: 'Adventure' | 'Beach' | 'Cultural' | 'Wildlife' | 'Cruises';
  rating: number;
  reviewCount: number;
  featured: boolean;
  itinerary: string[]; // daily description array (e.g. Day 1, Day 2...)
  inclusions: string[];
  exclusions: string[];
}

export interface Booking {
  id: string;
  userId?: string; // linked user
  packageId: string;
  packageName: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  startDate: string;
  travelersCount: number;
  totalAmount: number;
  status: 'pending' | 'approved' | 'cancelled';
  createdAt: string;
}

export interface Inquiry {
  id: string;
  userId?: string; // linked user
  packageId?: string; // optional if it's a general inquiry
  packageName?: string;
  customerName: string;
  customerEmail: string;
  message: string;
  status: 'unread' | 'replied';
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  password?: string;
  createdAt: string;
}
