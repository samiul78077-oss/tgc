export type Category =
  | "Nature"
  | "Heritage"
  | "Culture"
  | "Landmark"
  | "Park";

export type BusinessCategory =
  | "Hotel"
  | "Restaurant"
  | "Shop"
  | "Clinic"
  | "Service"
  | "Education";

export interface Destination {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  category: Category;
  location: string;
  area: string;
  image: string;
  gallery: string[];
  coordinates: { lat: number; lng: number };
  highlights: string[];
  bestTime?: string;
  tips?: string[];
  featured?: boolean;
  verified: boolean; // must be verified before publishing
}

export interface Business {
  slug: string;
  name: string;
  category: BusinessCategory;
  description: string;
  address: string;
  area: string;
  phone: string;
  whatsapp?: string;
  hours: string;
  rating: number;
  reviews: number;
  image: string;
  coordinates: { lat: number; lng: number };
  featured?: boolean;
  verified: boolean;
  priceRange?: string;
  amenities?: string[];
  cuisine?: string;
}

export interface EventItem {
  id: string;
  title: string;
  description: string;
  date: string;
  endDate?: string;
  location: string;
  category: string;
  image: string;
  featured?: boolean;
}

export interface ServiceItem {
  name: string;
  description: string;
  category: "Emergency" | "Health" | "Transport" | "Education" | "Public";
  phone?: string;
  address?: string;
  hours?: string;
  icon: string;
}
