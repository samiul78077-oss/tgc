import type { EventItem } from "@/types";

/**
 * Sample upcoming/community events. Replace with verified local events via admin.
 */
export const events: EventItem[] = [
  {
    id: "thakurgaon-winter-fair",
    title: "Thakurgaon Winter Fair",
    description:
      "A seasonal community fair with local food, crafts, and family activities celebrating winter in northern Bangladesh.",
    date: "2026-12-20",
    endDate: "2026-12-27",
    location: "Thakurgaon Sadar",
    category: "Community",
    image:
      "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=1600&auto=format&fit=crop",
    featured: true,
  },
  {
    id: "local-food-festival",
    title: "North Bengal Food Festival",
    description:
      "Taste local flavors — from pitha to biryani — with stalls from popular Thakurgaon eateries.",
    date: "2027-01-10",
    location: "Town grounds, Thakurgaon",
    category: "Food",
    image:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1600&auto=format&fit=crop",
    featured: true,
  },
  {
    id: "heritage-walk",
    title: "Thakurgaon Heritage Walk",
    description:
      "A guided walk exploring local landmarks and stories, perfect for students and visitors curious about the district's past.",
    date: "2027-01-24",
    location: "Starting point: Thakurgaon town",
    category: "Culture",
    image:
      "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?q=80&w=1600&auto=format&fit=crop",
    featured: false,
  },
];

export function getFeaturedEvents() {
  return events.filter((e) => e.featured);
}
