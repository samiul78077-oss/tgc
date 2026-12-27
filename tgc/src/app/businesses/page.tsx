import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/shared/page-hero";
import { BusinessesClient } from "./businesses-client";
import { Container } from "@/components/shared/container";

export const metadata: Metadata = {
  title: "Business Directory",
  description:
    "Find local businesses in Thakurgaon — hotels, shops, clinics, services and more. Search by category, area, and rating.",
};

export default function BusinessesPage() {
  return (
    <>
      <PageHero
        eyebrow="Business directory"
        title="Local businesses, all in one place"
        description="Discover trusted hotels, shops, clinics, and services across Thakurgaon. Search, filter, and connect."
        image="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2000&auto=format&fit=crop"
        imageAlt="A welcoming local storefront"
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
        <BusinessesClient />
      </Suspense>
    </>
  );
}
