import type { Destination } from "@/types";

/**
 * Starter destination data.
 * IMPORTANT: Names, locations, descriptions, hours, and coordinates must be
 * verified against reliable local sources before publishing to production.
 */
export const destinations: Destination[] = [
  {
    slug: "dc-tourism-park",
    name: "DC Tourism Park",
    tagline: "A green escape in the heart of Thakurgaon",
    description:
      "A popular local park known for its open green spaces, walking paths, and relaxed family-friendly atmosphere.",
    longDescription:
      "DC Tourism Park is one of Thakurgaon's most visited recreational spots, offering a calm break from the town's bustle. Visitors come for evening walks, family outings, and the simple pleasure of open greenery. The park is a convenient stop for anyone exploring the district and looking to experience how locals unwind. Its accessible location makes it an easy addition to a day of sightseeing around Thakurgaon town.",
    category: "Park",
    location: "Thakurgaon Sadar, Thakurgaon",
    area: "Thakurgaon Sadar",
    image:
      "https://images.unsplash.com/photo-1501854140801-50d01698950b?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1501854140801-50d01698950b?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=1600&auto=format&fit=crop",
    ],
    coordinates: { lat: 26.0337, lng: 88.4616 },
    highlights: [
      "Family-friendly green space",
      "Walking paths and seating",
      "Popular evening spot",
      "Easy access from town center",
    ],
    bestTime: "Late afternoon to evening (October–March)",
    tips: [
      "Visit around sunset for the most pleasant atmosphere.",
      "Carry water and keep the park clean.",
      "Confirm opening hours locally before visiting.",
    ],
    featured: true,
    verified: false,
  },
  {
    slug: "lokayan-museum",
    name: "Lokayan Museum",
    tagline: "Stories of local life, craft, and heritage",
    description:
      "A folk heritage museum showcasing the culture, artifacts, and rural traditions of the greater Thakurgaon region.",
    longDescription:
      "Lokayan Museum celebrates the folk heritage of northern Bangladesh, with a collection that reflects the everyday life, craftsmanship, and traditions of the region. It is a meaningful stop for visitors who want to understand Thakurgaon beyond its landmarks — through the objects, tools, and stories that shaped local culture. The museum offers a quiet, reflective experience and is especially rewarding for students, culture lovers, and curious travelers.",
    category: "Culture",
    location: "Thakurgaon, Bangladesh",
    area: "Thakurgaon Sadar",
    image:
      "https://images.unsplash.com/photo-1518998053901-5348d3961a04?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1518998053901-5348d3961a04?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1572953109213-3be62398eb95?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1554907984-15263bfd63bd?q=80&w=1600&auto=format&fit=crop",
    ],
    coordinates: { lat: 26.0305, lng: 88.466 },
    highlights: [
      "Folk artifacts and local crafts",
      "Insight into rural heritage",
      "Great for students and families",
      "Cultural photography opportunities",
    ],
    bestTime: "Morning to midday",
    tips: [
      "Ask staff about the stories behind key exhibits.",
      "Check visiting hours in advance; schedules may vary.",
      "Pair with a walk around Thakurgaon town.",
    ],
    featured: true,
    verified: false,
  },
  {
    slug: "jamalpur-zamindar-bari-mosque",
    name: "Jamalpur Zamindar Bari Mosque",
    tagline: "A graceful echo of zamindar-era architecture",
    description:
      "A historic mosque associated with the Jamalpur Zamindar Bari, reflecting the area's architectural and cultural past.",
    longDescription:
      "The Jamalpur Zamindar Bari Mosque stands as a reminder of Thakurgaon's zamindar-era heritage. Visitors are drawn to its historic character, traditional design elements, and the sense of place it carries within the local landscape. For travelers interested in history and architecture, the mosque offers a glimpse into the craftsmanship and community life of an earlier period. As with many heritage sites, a respectful visit and local guidance enrich the experience.",
    category: "Heritage",
    location: "Jamalpur area, Thakurgaon District",
    area: "Thakurgaon District",
    image:
      "https://images.unsplash.com/photo-1564769625905-50e93615e769?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1564769625905-50e93615e769?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1600&auto=format&fit=crop",
    ],
    coordinates: { lat: 25.983, lng: 88.42 },
    highlights: [
      "Historic zamindar-era site",
      "Traditional architectural details",
      "Peaceful rural setting",
      "Meaningful for heritage explorers",
    ],
    bestTime: "Daytime, outside prayer times",
    tips: [
      "Dress modestly and be respectful of worshippers.",
      "Visit outside prayer times for a quieter look.",
      "Confirm exact location/access with locals before traveling.",
    ],
    featured: true,
    verified: false,
  },
  {
    slug: "raja-tonkonath-temple",
    name: "Raja Tonkonath Temple",
    tagline: "A revered landmark of faith and history",
    description:
      "A historic temple in Thakurgaon associated with local heritage, attracting visitors for its cultural and spiritual significance.",
    longDescription:
      "Raja Tonkonath's Temple is one of the notable heritage landmarks in the Thakurgaon area, known for its historical and spiritual value. The site draws visitors who appreciate sacred architecture, local history, and the region's diverse cultural fabric. A visit here offers a moment of calm and a connection to stories that have been part of the community for generations. Travelers should plan respectfully and confirm local visiting customs before arrival.",
    category: "Heritage",
    location: "Thakurgaon District, Bangladesh",
    area: "Thakurgaon District",
    image:
      "https://images.unsplash.com/photo-1609766857326-18c204c2cf31?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1609766857326-18c204c2cf31?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1590766940554-634a7ed41450?q=80&w=1600&auto=format&fit=crop",
    ],
    coordinates: { lat: 26.0205, lng: 88.4695 },
    highlights: [
      "Historic spiritual landmark",
      "Cultural and architectural interest",
      "Reflects local heritage",
      "Peaceful atmosphere",
    ],
    bestTime: "Morning or late afternoon",
    tips: [
      "Be mindful of religious customs and dress appropriately.",
      "Photography rules may vary; ask before taking photos.",
      "Verify access and visiting hours locally.",
    ],
    featured: false,
    verified: false,
  },
  {
    slug: "saguni-rail-bridge",
    name: "Saguni Rail Bridge",
    tagline: "An iconic crossing over the Tangon",
    description:
      "A well-known rail bridge near Thakurgaon, appreciated for its scenic river views and local landmark status.",
    longDescription:
      "Saguni Rail Bridge is a recognizable landmark in the Thakurgaon region, spanning the Tangon River and serving as both a piece of transport infrastructure and a scenic viewpoint. The surrounding area offers a glimpse of rural northern Bangladesh — riverbanks, open skies, and the rhythms of local life. It's a rewarding stop for photographers and travelers who enjoy offbeat places. Visitors should take care near the tracks and riverbank and confirm safe viewing spots locally.",
    category: "Landmark",
    location: "Near Thakurgaon, over the Tangon River",
    area: "Thakurgaon District",
    image:
      "https://images.unsplash.com/photo-1474487548417-781cb71495f3?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1474487548417-781cb71495f3?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1505832018823-50331d70d237?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1449034446853-66c86144b0ad?q=80&w=1600&auto=format&fit=crop",
    ],
    coordinates: { lat: 26.083, lng: 88.44 },
    highlights: [
      "Scenic river and countryside views",
      "Photogenic local landmark",
      "Glance at rural life",
      "Memorable stop on a day trip",
    ],
    bestTime: "Golden hour (sunrise or sunset)",
    tips: [
      "Stay clear of active rail lines and follow local safety guidance.",
      "Best visited in dry season for easier access.",
      "Bring a camera for river and landscape shots.",
    ],
    featured: false,
    verified: false,
  },
];

export function getDestinationBySlug(slug: string) {
  return destinations.find((d) => d.slug === slug);
}

export function getFeaturedDestinations() {
  return destinations.filter((d) => d.featured);
}
