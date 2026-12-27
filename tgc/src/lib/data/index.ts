export * from "./destinations";
export * from "./businesses";
export * from "./events";
export * from "./services";

export const districtStats = [
  { label: "Destinations to explore", value: "25+", icon: "map-pin" },
  { label: "Local businesses", value: "100+", icon: "store" },
  { label: "Communities", value: "5", icon: "users" },
  { label: "Years of heritage", value: "200+", icon: "landmark" },
];

export const exploreCategories = [
  {
    name: "Nature & Parks",
    description: "Green escapes and scenic spots",
    href: "/explore?category=Park",
    icon: "trees",
    color: "from-emerald-500/20 to-emerald-500/5",
  },
  {
    name: "Heritage",
    description: "Historic sites and landmarks",
    href: "/explore?category=Heritage",
    icon: "landmark",
    color: "from-amber-500/20 to-amber-500/5",
  },
  {
    name: "Culture",
    description: "Museums and local traditions",
    href: "/explore?category=Culture",
    icon: "palette",
    color: "from-sky-500/20 to-sky-500/5",
  },
  {
    name: "Food & Dining",
    description: "Local flavors and restaurants",
    href: "/food",
    icon: "utensils",
    color: "from-orange-500/20 to-orange-500/5",
  },
  {
    name: "Stay & Hotels",
    description: "Comfortable places to stay",
    href: "/businesses?category=Hotel",
    icon: "bed-double",
    color: "from-violet-500/20 to-violet-500/5",
  },
  {
    name: "Local Services",
    description: "Essentials and emergency help",
    href: "/services",
    icon: "heart-handshake",
    color: "from-rose-500/20 to-rose-500/5",
  },
];
