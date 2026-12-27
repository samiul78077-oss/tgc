import type { Business } from "@/types";

/**
 * Starter business listings (sample/demo data).
 * IMPORTANT: Verify names, addresses, phone numbers, hours, and coordinates
 * before publishing. Replace with real, confirmed listings via Supabase/admin.
 */
export const businesses: Business[] = [
  {
    slug: "hotel-shahjahan",
    name: "Hotel Shahjahan",
    category: "Hotel",
    description:
      "A convenient stay option in Thakurgaon town with comfortable rooms and easy access to local attractions.",
    address: "Town center area, Thakurgaon Sadar",
    area: "Thakurgaon Sadar",
    phone: "+880-1700-000001",
    whatsapp: "+8801700000001",
    hours: "Open 24 hours",
    rating: 4.3,
    reviews: 48,
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1600&auto=format&fit=crop",
    coordinates: { lat: 26.032, lng: 88.461 },
    featured: true,
    verified: false,
    priceRange: "৳৳",
    amenities: ["Wi-Fi", "Parking", "Room Service", "Front Desk"],
  },
  {
    slug: "thakurgaon-tourist-motel",
    name: "Thakurgaon Tourist Motel",
    category: "Hotel",
    description:
      "A practical base for visitors exploring the district, offering straightforward rooms and a central location.",
    address: "Thakurgaon Sadar, Thakurgaon",
    area: "Thakurgaon Sadar",
    phone: "+880-1700-000002",
    hours: "Open 24 hours",
    rating: 4.0,
    reviews: 31,
    image:
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=1600&auto=format&fit=crop",
    coordinates: { lat: 26.0345, lng: 88.4585 },
    featured: false,
    verified: false,
    priceRange: "৳৳",
    amenities: ["Parking", "Restaurant", "Family Rooms"],
  },
  {
    slug: "poushi-restaurant",
    name: "Poushi Restaurant",
    category: "Restaurant",
    description:
      "A local favorite for Bengali meals, known for homestyle flavors and generous portions.",
    address: "Main road, Thakurgaon Sadar",
    area: "Thakurgaon Sadar",
    phone: "+880-1700-000003",
    whatsapp: "+8801700000003",
    hours: "10:00 AM – 10:30 PM",
    rating: 4.5,
    reviews: 124,
    image:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1600&auto=format&fit=crop",
    coordinates: { lat: 26.0312, lng: 88.4635 },
    featured: true,
    verified: false,
    priceRange: "৳৳",
    cuisine: "Bengali",
    amenities: ["Dine-in", "Takeaway", "Family Seating"],
  },
  {
    slug: "cafe-north",
    name: "Cafe North",
    category: "Restaurant",
    description:
      "A cozy cafe for coffee, snacks, and casual hangouts with a modern, relaxed vibe.",
    address: "College road area, Thakurgaon",
    area: "Thakurgaon Sadar",
    phone: "+880-1700-000004",
    hours: "9:00 AM – 11:00 PM",
    rating: 4.4,
    reviews: 67,
    image:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1600&auto=format&fit=crop",
    coordinates: { lat: 26.036, lng: 88.465 },
    featured: true,
    verified: false,
    priceRange: "৳৳",
    cuisine: "Cafe & Snacks",
    amenities: ["Wi-Fi", "Dine-in", "Takeaway"],
  },
  {
    slug: "biryani-house-thakurgaon",
    name: "Biryani House",
    category: "Restaurant",
    description:
      "A go-to spot for biryani and classic Bangladeshi comfort food, popular with families and students.",
    address: "Station road area, Thakurgaon",
    area: "Thakurgaon Sadar",
    phone: "+880-1700-000005",
    hours: "11:00 AM – 11:00 PM",
    rating: 4.2,
    reviews: 89,
    image:
      "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=1600&auto=format&fit=crop",
    coordinates: { lat: 26.029, lng: 88.468 },
    featured: false,
    verified: false,
    priceRange: "৳",
    cuisine: "Biryani & Bangladeshi",
    amenities: ["Dine-in", "Takeaway", "Delivery"],
  },
  {
    slug: "thakurgaon-general-store",
    name: "Thakurgaon General Store",
    category: "Shop",
    description:
      "Everyday essentials, groceries, and household items in a convenient town location.",
    address: "Market area, Thakurgaon Sadar",
    area: "Thakurgaon Sadar",
    phone: "+880-1700-000006",
    hours: "8:00 AM – 10:00 PM",
    rating: 4.1,
    reviews: 22,
    image:
      "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?q=80&w=1600&auto=format&fit=crop",
    coordinates: { lat: 26.0308, lng: 88.4602 },
    featured: false,
    verified: false,
    priceRange: "৳",
    amenities: ["Cash", "Mobile Payment"],
  },
  {
    slug: "city-care-clinic",
    name: "City Care Clinic",
    category: "Clinic",
    description:
      "A local clinic providing general consultations and basic diagnostic services for the community.",
    address: "Hospital road, Thakurgaon Sadar",
    area: "Thakurgaon Sadar",
    phone: "+880-1700-000007",
    hours: "9:00 AM – 9:00 PM",
    rating: 4.0,
    reviews: 18,
    image:
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1600&auto=format&fit=crop",
    coordinates: { lat: 26.0285, lng: 88.4645 },
    featured: false,
    verified: false,
    amenities: ["General Consultation", "Diagnostics"],
  },
  {
    slug: "proyojon-it-service",
    name: "Proyojon IT Service",
    category: "Service",
    description:
      "Local IT support for printing, online services, and basic device help — handy for students and visitors.",
    address: "Near bus stand, Thakurgaon",
    area: "Thakurgaon Sadar",
    phone: "+880-1700-000008",
    whatsapp: "+8801700000008",
    hours: "10:00 AM – 8:00 PM",
    rating: 4.6,
    reviews: 15,
    image:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1600&auto=format&fit=crop",
    coordinates: { lat: 26.033, lng: 88.459 },
    featured: true,
    verified: false,
    priceRange: "৳",
    amenities: ["Printing", "Online Services", "Device Support"],
  },
];

export function getBusinessBySlug(slug: string) {
  return businesses.find((b) => b.slug === slug);
}

export function getFeaturedBusinesses() {
  return businesses.filter((b) => b.featured);
}

export function getBusinessesByCategory(category: Business["category"]) {
  return businesses.filter((b) => b.category === category);
}
