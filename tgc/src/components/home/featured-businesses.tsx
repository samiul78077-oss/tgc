import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { BusinessCard } from "@/components/shared/place-card";
import { Button } from "@/components/ui/button";
import { getFeaturedBusinesses } from "@/lib/data";

export function FeaturedBusinesses() {
  const featured = getFeaturedBusinesses().slice(0, 3);

  return (
    <section className="section-padding bg-slate-50/70">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Local businesses"
            title="Trusted places, loved by the community"
            description="Discover hotels, restaurants, shops, and services that keep Thakurgaon moving."
          />
          <Button asChild variant="outline-dark" className="shrink-0">
            <Link href="/businesses">
              Browse directory <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((b) => (
            <BusinessCard key={b.slug} business={b} />
          ))}
        </div>
      </Container>
    </section>
  );
}
