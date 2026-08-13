export type Category = 'PG' | 'Hostel' | 'Bachelor Room' | 'Dormitory';

export type SubCategory = 
  | 'Boys PG' 
  | 'Girls PG' 
  | 'Boys Hostel' 
  | 'Girls Hostel' 
  | 'Single Room' 
  | 'Double Sharing' 
  | 'Furnished Rooms' 
  | '4 Sharing' 
  | '6 Sharing' 
  | '8 Sharing';

export type GenderType = 'Boys' | 'Girls' | 'Unisex';

export type LocationCity = 'Rajahmundry' | 'Visakhapatnam' | 'Vijayawada' | 'Hyderabad';

export interface Property {
  id: string;
  name: string;
  category: Category;
  gender: GenderType;
  location: LocationCity;
  area: string;
  rent: number; // Monthly rent in INR
  rating: number;
  reviewCount: number;
  roomType: string;
  images: string[];
  amenities: string[];
  description: string;
  phone: string;
  latitude: number;
  longitude: number;
  available: boolean;
  featured: boolean;
}

export interface FilterState {
  category: Category | 'All';
  gender: GenderType | 'All';
  location: LocationCity | 'All';
  minRent: number;
  maxRent: number;
  roomType: string | 'All';
  amenities: string[];
  minRating: number;
}

export interface CategoryInfo {
  id: Category;
  title: string;
  subtitle: string;
  description: string;
  options: string[];
  iconName: string;
  bgGradient: string[];
  image: string;
}
