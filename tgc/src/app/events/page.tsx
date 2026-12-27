import type { Metadata } from "next";
import Image from "next/image";
import { CalendarDays, MapPin, Clock } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { Container } from "@/components/shared/container";
import { Badge } from "@/components/ui/badge";
import { events } from "@/lib/data";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Discover upcoming events in Thakurgaon — community fairs, food festivals, cultural walks, and local gatherings.",
};

export default function EventsPage() {
  const sorted = [...events].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
  );

  return (
    <>
      <PageHero
        eyebrow="Events"
        title="Happening around Thakurgaon"
        description="Community gatherings, festivals, and local moments — find what's coming up and be part of it."
        image="https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=2000&auto=format&fit=crop"
        imageAlt="People enjoying a local festival"
      />

      <section className="py-10 sm:py-14">
        <Container>
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">
                Upcoming
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-primary sm:text-3xl">
                Events & gatherings
              </h2>
            </div>
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-primary">{sorted.length}</span> events
            </p>
          </div>

          <div className="mt-8 grid gap-6">
            {sorted.map((event) => (
              <article
                key={event.id}
                className="group grid overflow-hidden rounded-3xl border border-border/80 bg-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl lg:grid-cols-12"
              >
                <div className="relative min-h-[240px] lg:col-span-5">
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                  <div className="absolute left-4 top-4 flex gap-2">
                    <Badge variant="glass">{event.category}</Badge>
                    {event.featured && <Badge className="bg-accent text-primary">Featured</Badge>}
                  </div>
                </div>
                <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
                    <span className="inline-flex items-center gap-2 font-medium text-secondary">
                      <CalendarDays className="h-4 w-4" />
                      {formatDate(event.date)}
                      {event.endDate ? ` – ${formatDate(event.endDate)}` : ""}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      {event.location}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
                    {event.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
                    {event.description}
                  </p>
                  <div className="mt-6 flex items-center gap-4 text-sm text-slate-500">
                    <span className="inline-flex items-center gap-2 rounded-full bg-slate-50 px-4 py-2">
                      <Clock className="h-4 w-4 text-secondary" />
                      Local time (confirm schedule locally)
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 rounded-3xl border border-blue-100 bg-blue-50/50 p-6 sm:p-8">
            <h3 className="font-display text-xl font-semibold text-primary">
              Hosting an event in Thakurgaon?
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              THAKUR360 can help spread the word. Send us your event details and we’ll
              review it for listing. (Event submissions are reviewed before publishing.)
            </p>
            <a
              href="/contact#submit"
              className="mt-4 inline-flex text-sm font-semibold text-secondary hover:underline underline-offset-4"
            >
              Submit an event →
            </a>
          </div>
        </Container>
      </section>
    </>
  );
}
