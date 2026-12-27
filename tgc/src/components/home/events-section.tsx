import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getFeaturedEvents } from "@/lib/data";
import { formatDateShort } from "@/lib/utils";

export function EventsSection() {
  const items = getFeaturedEvents().slice(0, 2);

  return (
    <section className="section-padding bg-white">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Upcoming events"
            title="What's happening around Thakurgaon"
            description="Community gatherings, food festivals, and local moments you won't want to miss."
          />
          <Button asChild variant="outline-dark" className="shrink-0">
            <Link href="/events">
              All events <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {items.map((event) => (
            <article
              key={event.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-border/80 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:flex-row"
            >
              <div className="relative aspect-[16/10] overflow-hidden sm:aspect-auto sm:w-2/5">
                <Image
                  src={event.image}
                  alt={event.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, 40vw"
                />
                <div className="absolute left-4 top-4">
                  <Badge variant="glass">{event.category}</Badge>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5 text-secondary">
                    <CalendarDays className="h-3.5 w-3.5" />
                    {formatDateShort(event.date)}
                    {event.endDate ? ` – ${formatDateShort(event.endDate)}` : ""}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" />
                    {event.location}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-primary">
                  {event.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {event.description}
                </p>
                <div className="mt-auto pt-5">
                  <Link
                    href="/events"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-secondary hover:underline underline-offset-4"
                  >
                    Event details <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
