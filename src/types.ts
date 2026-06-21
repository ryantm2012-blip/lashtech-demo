export interface ServiceItem {
  id: string;
  name: string;
  price: number;
  duration?: string;
  description?: string;
  category: 'extensions' | 'infills' | 'removal' | 'lift' | 'brows';
}

export interface LashStyle {
  id: string;
  name: string;
  description: string;
  image: string;
  features: string[];
}

export interface Testimonial {
  id: string;
  rating: number;
  text: string;
  author: string;
  date?: string;
  service?: string;
}

export interface BookingData {
  fullName: string;
  phone: string;
  email: string;
  serviceId: string;
  date: string;
  time: string;
  notes: string;
}
