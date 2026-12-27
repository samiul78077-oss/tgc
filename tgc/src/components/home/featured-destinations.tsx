import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { DestinationCard } from "@/components/shared/place-card";
import { Button } from "@/components/ui/button";
import { destinations } from "@/lib/data";

export function FeaturedDestinations() {
  const featured = destinations.slice(0, 3);

  return (
    <section className="section-padding bg-background">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Featured destinations"
            title="Places that tell Thakurgaon's story"
            description="From peaceful parks to heritage landmarks, discover the spots that make the district special."
          />
          <Button asChild variant="outline-dark" className="shrink-0">
            <Link href="/explore">
              View all places <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((d) => (
            <DestinationCard key={d.slug} destination={d} />
          ))}
        </div>
      </Container>
    </section>
  );
}
