import { Hero } from "@/components/home/hero";
import { FeaturedDestinations } from "@/components/home/featured-destinations";
import { Categories } from "@/components/home/categories";
import { FeaturedBusinesses } from "@/components/home/featured-businesses";
import { EventsSection } from "@/components/home/events-section";
import { DistrictHighlights } from "@/components/home/district-highlights";
import { CtaBand } from "@/components/home/cta-band";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedDestinations />
      <Categories />
      <FeaturedBusinesses />
      <DistrictHighlights />
      <EventsSection />
      <CtaBand />
    </>
  );
}
