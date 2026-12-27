import type { ServiceItem } from "@/types";

/**
 * Useful local services and emergency contacts.
 * IMPORTANT: Verify phone numbers and addresses with official sources before publishing.
 */
export const services: ServiceItem[] = [
  {
    name: "National Emergency Service",
    description: "Police, fire, and ambulance emergency hotline (Bangladesh).",
    category: "Emergency",
    phone: "999",
    hours: "24/7",
    icon: "siren",
  },
  {
    name: "Thakurgaon Sadar Hospital",
    description: "District-level public hospital providing emergency and general care.",
    category: "Health",
    phone: "+880-561-61555",
    address: "Thakurgaon Sadar, Thakurgaon",
    hours: "24/7 (Emergency)",
    icon: "hospital",
  },
  {
    name: "Thakurgaon Fire Service",
    description: "Fire and rescue services for Thakurgaon area.",
    category: "Emergency",
    phone: "+880-561-61666",
    address: "Thakurgaon Sadar",
    hours: "24/7",
    icon: "flame",
  },
  {
    name: "Thakurgaon Police Station",
    description: "Local police station for safety, reporting, and assistance.",
    category: "Emergency",
    phone: "+880-561-61700",
    address: "Thakurgaon Sadar",
    hours: "24/7",
    icon: "shield",
  },
  {
    name: "Thakurgaon Railway Station",
    description: "Rail connections to regional destinations. Check schedules locally.",
    category: "Transport",
    address: "Station Road, Thakurgaon",
    hours: "See schedule",
    icon: "train",
  },
  {
    name: "Thakurgaon Bus Terminal",
    description: "Inter-district bus services and local transport connections.",
    category: "Transport",
    address: "Thakurgaon Sadar",
    hours: "Daily (varies by route)",
    icon: "bus",
  },
  {
    name: "Thakurgaon Govt. College",
    description: "One of the district's key higher-education institutions.",
    category: "Education",
    address: "Thakurgaon Sadar",
    icon: "graduation-cap",
  },
  {
    name: "Deputy Commissioner Office",
    description: "District administration office for public services and information.",
    category: "Public",
    address: "Thakurgaon Sadar, Thakurgaon",
    hours: "Office hours (Sun–Thu)",
    icon: "landmark",
  },
];

export const serviceCategories = [
  { id: "all", label: "All Services" },
  { id: "Emergency", label: "Emergency" },
  { id: "Health", label: "Health" },
  { id: "Transport", label: "Transport" },
  { id: "Education", label: "Education" },
  { id: "Public", label: "Public" },
] as const;
