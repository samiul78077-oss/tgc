import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { FoodClient } from "./food-client";

export const metadata: Metadata = {
  title: "Food & Dining",
  description:
    "Discover the best restaurants and food spots in Thakurgaon. Browse by cuisine, price, and local favorites.",
};

export default function FoodPage() {
  return (
    <>
      <PageHero
        eyebrow="Food & dining"
        title="Taste the flavors of Thakurgaon"
        description="From homestyle Bengali meals to cozy cafes — find local spots worth sitting down for."
        image="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2000&auto=format&fit=crop"
        imageAlt="Delicious food spread on a table"
      />
      <FoodClient />
    </>
  );
}
