import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  MapPin,
  Clock,
  Lightbulb,
  BadgeCheck,
  Navigation,
  CalendarDays,
} from "lucide-react";
import { Container } from "@/components/shared/container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapView } from "@/components/shared/map-view";
import { destinations, getDestinationBySlug } from "@/lib/data";
import { mapsLink } from "@/lib/utils";

export function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const { slug } = params;
  const dest = getDestinationBySlug(slug);
  if (!dest) return { title: "Destination not found" };
  return {
    title: dest.name,
    description: dest.description,
    openGraph: {
      title: `${dest.name} | THAKUR360`,
      description: dest.description,
      images: [{ url: dest.image }],
    },
  };
}

export default function DestinationDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = params;
  const dest = getDestinationBySlug(slug);
  if (!dest) notFound();

  const others = destinations.filter((d) => d.slug !== dest.slug).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-primary pt-28 text-white">
        <div className="absolute inset-0">
          <Image
            src={dest.image}
            alt={dest.name}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/60 via-[#0F172A]/45 to-[#0F172A]/85" />
        </div>
        <Container className="relative py-14 sm:py-20">
          <Link
            href="/explore"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/20"
          >
            <ArrowLeft className="h-4 w-4" /> Back to explore
          </Link>

          <div className="mt-8 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="glass">{dest.category}</Badge>
              {dest.featured && <Badge className="bg-accent text-primary">Featured</Badge>}
              {dest.verified ? (
                <Badge variant="success" className="bg-emerald-500/20 text-emerald-100 border-emerald-300/20">
                  <BadgeCheck className="h-3.5 w-3.5" /> Verified
                </Badge>
              ) : (
                <Badge variant="glass" className="text-amber-200 border-amber-300/20">
                  Details to verify
                </Badge>
              )}
            </div>
            <h1 className="mt-5 font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              {dest.name}
            </h1>
            <p className="mt-4 text-lg text-slate-200 sm:text-xl">{dest.tagline}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-200">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-amber-300" />
                {dest.location}
              </span>
              {dest.bestTime && (
                <span className="inline-flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 text-amber-300" />
                  Best time: {dest.bestTime}
                </span>
              )}
            </div>
          </div>
        </Container>
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Content */}
      <section className="py-10 sm:py-14">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="rounded-3xl border border-border/80 bg-white p-6 shadow-soft sm:p-8">
                <h2 className="font-display text-2xl font-semibold text-primary">
                  About this place
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  {dest.longDescription}
                </p>

                <div className="mt-8">
                  <h3 className="font-display text-lg font-semibold text-primary">
                    Highlights
                  </h3>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {dest.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-3 rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-700"
                      >
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                {dest.tips && dest.tips.length > 0 && (
                  <div className="mt-8">
                    <h3 className="font-display text-lg font-semibold text-primary">
                      Good to know
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {dest.tips.map((tip) => (
                        <li key={tip} className="flex items-start gap-3 text-sm text-muted-foreground">
                          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Gallery */}
              <div className="mt-8">
                <h2 className="font-display text-2xl font-semibold text-primary">Gallery</h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {dest.gallery.map((img, i) => (
                    <div
                      key={img + i}
                      className={`relative overflow-hidden rounded-3xl border border-border/80 bg-slate-100 ${
                        i === 0 ? "aspect-[16/10] sm:col-span-2" : "aspect-[4/3]"
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`${dest.name} photo ${i + 1}`}
                        fill
                        className="object-cover"
                        sizes={i === 0 ? "(max-width: 1024px) 100vw, 66vw" : "(max-width: 1024px) 50vw, 33vw"}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4">
              <div className="sticky top-24 space-y-6">
                <div className="rounded-3xl border border-border/80 bg-white p-6 shadow-soft">
                  <h3 className="font-display text-lg font-semibold text-primary">
                    Location
                  </h3>
                  <p className="mt-2 flex items-start gap-2 text-sm text-muted-foreground">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                    {dest.location}
                  </p>
                  {dest.bestTime && (
                    <p className="mt-3 flex items-start gap-2 text-sm text-muted-foreground">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                      {dest.bestTime}
                    </p>
                  )}
                  <div className="mt-5 overflow-hidden rounded-2xl border border-border">
                    <MapView
                      markers={[
                        {
                          lat: dest.coordinates.lat,
                          lng: dest.coordinates.lng,
                          name: dest.name,
                          subtitle: dest.area,
                        },
                      ]}
                      className="h-56 w-full"
                      zoom={14}
                      center={[dest.coordinates.lat, dest.coordinates.lng]}
                    />
                  </div>
                  <Button asChild variant="secondary" className="mt-4 w-full">
                    <a
                      href={mapsLink(dest.coordinates.lat, dest.coordinates.lng, dest.name)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Navigation className="h-4 w-4" /> Get directions
                    </a>
                  </Button>
                  <p className="mt-4 text-xs leading-relaxed text-slate-500">
                    Coordinates are approximate. Please confirm the exact location
                    locally before visiting.
                  </p>
                </div>

                <div className="rounded-3xl border border-blue-100 bg-blue-50/50 p-6">
                  <h3 className="font-display text-lg font-semibold text-primary">
                    Plan your visit
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Exploring Thakurgaon? Check nearby food, stays, and essential
                    services to make the most of your trip.
                  </p>
                  <div className="mt-4 flex flex-col gap-2">
                    <Link href="/food" className="text-sm font-semibold text-secondary hover:underline underline-offset-4">
                      Find food nearby →
                    </Link>
                    <Link href="/businesses?category=Hotel" className="text-sm font-semibold text-secondary hover:underline underline-offset-4">
                      Find a place to stay →
                    </Link>
                    <Link href="/services" className="text-sm font-semibold text-secondary hover:underline underline-offset-4">
                      Local services & emergency →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* More places */}
          {others.length > 0 && (
            <div className="mt-16">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">More to explore</p>
                  <h2 className="mt-2 font-display text-2xl font-semibold text-primary sm:text-3xl">
                    Other destinations in Thakurgaon
                  </h2>
                </div>
                <Link href="/explore" className="hidden text-sm font-semibold text-secondary hover:underline underline-offset-4 sm:inline-flex">
                  View all
                </Link>
              </div>
              <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {others.map((d) => (
                  <Link
                    key={d.slug}
                    href={`/explore/${d.slug}`}
                    className="group flex items-center gap-4 rounded-3xl border border-border/80 bg-white p-4 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lg"
                  >
                    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl">
                      <Image src={d.image} alt={d.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="96px" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary">{d.category}</p>
                      <h3 className="mt-1 font-display text-lg font-semibold text-primary group-hover:text-secondary transition-colors truncate">
                        {d.name}
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground truncate">{d.area}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
