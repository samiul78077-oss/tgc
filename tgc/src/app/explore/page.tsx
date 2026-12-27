import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/shared/page-hero";
import { ExploreClient } from "./explore-client";
import { Container } from "@/components/shared/container";

export const metadata: Metadata = {
  title: "Explore Thakurgaon",
  description:
    "Discover the best destinations in Thakurgaon, Bangladesh — parks, heritage sites, landmarks, and cultural spots.",
};

export default function ExplorePage() {
  return (
    <>
      <PageHero
        eyebrow="Explore Thakurgaon"
        title="Discover places worth the journey"
        description="Browse Thakurgaon's landmarks, parks, and heritage sites. Search, filter, and find your next stop."
        image="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?q=80&w=2000&auto=format&fit=crop"
        imageAlt="Green landscape with trees and natural light"
      />
      <Suspense
        fallback={
          <section className="py-14">
            <Container>
              <div className="h-40 animate-pulse rounded-3xl bg-slate-100" />
            </Container>
          </section>
        }
      >
        <ExploreClient />
      </Suspense>
    </>
  );
}
