import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  Navigation,
  BadgeCheck,
  Star,
  Wallet,
} from "lucide-react";
import { Container } from "@/components/shared/container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapView } from "@/components/shared/map-view";
import { Rating } from "@/components/shared/rating";
import { businesses, getBusinessBySlug } from "@/lib/data";
import { mapsLink, telLink, getWhatsAppLink } from "@/lib/utils";

export function generateStaticParams() {
  return businesses.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const { slug } = params;
  const biz = getBusinessBySlug(slug);
  if (!biz) return { title: "Listing not found" };
  return {
    title: biz.name,
    description: biz.description,
    openGraph: {
      title: `${biz.name} | THAKUR360`,
      description: biz.description,
      images: [{ url: biz.image }],
    },
  };
}

export default function BusinessDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = params;
  const biz = getBusinessBySlug(slug);
  if (!biz) notFound();

  const similar = businesses
    .filter((b) => b.slug !== biz.slug && b.category === biz.category)
    .slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden bg-primary pt-28 text-white">
        <div className="absolute inset-0">
          <Image src={biz.image} alt={biz.name} fill priority className="object-cover" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/60 via-[#0F172A]/50 to-[#0F172A]/90" />
        </div>
        <Container className="relative py-14 sm:py-20">
          <Link
            href="/businesses"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/20"
          >
            <ArrowLeft className="h-4 w-4" /> Back to directory
          </Link>

          <div className="mt-8 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="glass">{biz.category}</Badge>
              {biz.featured && <Badge className="bg-accent text-primary">Featured</Badge>}
              {biz.verified ? (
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
              {biz.name}
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-slate-200">{biz.description}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-200">
              <Rating rating={biz.rating} reviews={biz.reviews} light />
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-amber-300" />
                {biz.area}
              </span>
              {biz.priceRange && (
                <span className="inline-flex items-center gap-2">
                  <Wallet className="h-4 w-4 text-amber-300" />
                  {biz.priceRange}
                </span>
              )}
            </div>
          </div>
        </Container>
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-background to-transparent" />
      </section>

      <section className="py-10 sm:py-14">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="rounded-3xl border border-border/80 bg-white p-6 shadow-soft sm:p-8">
                <h2 className="font-display text-2xl font-semibold text-primary">Overview</h2>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  {biz.description}
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl bg-slate-50 p-5">
                    <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                      <MapPin className="h-4 w-4 text-secondary" /> Address
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{biz.address}</p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-5">
                    <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                      <Clock className="h-4 w-4 text-secondary" /> Hours
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{biz.hours}</p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-5">
                    <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                      <Phone className="h-4 w-4 text-secondary" /> Phone
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      <a href={telLink(biz.phone)} className="hover:text-secondary">{biz.phone}</a>
                    </p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-5">
                    <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                      <Star className="h-4 w-4 text-secondary" /> Rating
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {biz.rating.toFixed(1)} out of 5 ({biz.reviews} reviews)
                    </p>
                  </div>
                </div>

                {biz.amenities && biz.amenities.length > 0 && (
                  <div className="mt-8">
                    <h3 className="font-display text-lg font-semibold text-primary">
                      {biz.category === "Restaurant" ? "Features" : "Amenities & Services"}
                    </h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {biz.amenities.map((a) => (
                        <span
                          key={a}
                          className="rounded-full border border-border bg-white px-4 py-2 text-sm text-slate-700"
                        >
                          {a}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {biz.cuisine && (
                  <div className="mt-8">
                    <h3 className="font-display text-lg font-semibold text-primary">Cuisine</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{biz.cuisine}</p>
                  </div>
                )}
              </div>

              <div className="mt-8 overflow-hidden rounded-3xl border border-border/80 bg-slate-100">
                <div className="relative aspect-[16/9]">
                  <Image src={biz.image} alt={biz.name} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 66vw" />
                </div>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="sticky top-24 space-y-6">
                <div className="rounded-3xl border border-border/80 bg-white p-6 shadow-soft">
                  <h3 className="font-display text-lg font-semibold text-primary">Contact & location</h3>
                  <div className="mt-4 space-y-3 text-sm text-muted-foreground">
                    <p className="flex items-start gap-2">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                      {biz.address}
                    </p>
                    <p className="flex items-start gap-2">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                      {biz.hours}
                    </p>
                    <p className="flex items-start gap-2">
                      <Phone className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                      <a href={telLink(biz.phone)} className="hover:text-secondary">{biz.phone}</a>
                    </p>
                  </div>

                  <div className="mt-5 overflow-hidden rounded-2xl border border-border">
                    <MapView
                      markers={[{ lat: biz.coordinates.lat, lng: biz.coordinates.lng, name: biz.name, subtitle: biz.address }]}
                      className="h-56 w-full"
                      zoom={15}
                      center={[biz.coordinates.lat, biz.coordinates.lng]}
                    />
                  </div>

                  <div className="mt-4 flex flex-col gap-2">
                    <Button asChild variant="secondary" className="w-full">
                      <a href={telLink(biz.phone)}>
                        <Phone className="h-4 w-4" /> Call now
                      </a>
                    </Button>
                    {biz.whatsapp && (
                      <Button asChild variant="outline-dark" className="w-full">
                        <a href={getWhatsAppLink(biz.whatsapp, `Hi, I found ${biz.name} on THAKUR360.`)} target="_blank" rel="noreferrer">
                          <MessageCircle className="h-4 w-4" /> WhatsApp
                        </a>
                      </Button>
                    )}
                    <Button asChild variant="outline-dark" className="w-full">
                      <a href={mapsLink(biz.coordinates.lat, biz.coordinates.lng, biz.name)} target="_blank" rel="noreferrer">
                        <Navigation className="h-4 w-4" /> Directions
                      </a>
                    </Button>
                  </div>

                  <p className="mt-4 text-xs leading-relaxed text-slate-500">
                    This is a sample listing. Please verify contact details and hours before visiting.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {similar.length > 0 && (
            <div className="mt-16">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">Similar listings</p>
                  <h2 className="mt-2 font-display text-2xl font-semibold text-primary sm:text-3xl">
                    More {biz.category.toLowerCase()}s in Thakurgaon
                  </h2>
                </div>
                <Link href={`/businesses?category=${encodeURIComponent(biz.category)}`} className="hidden text-sm font-semibold text-secondary hover:underline underline-offset-4 sm:inline-flex">
                  View all
                </Link>
              </div>
              <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {similar.map((b) => (
                  <Link key={b.slug} href={`/businesses/${b.slug}`} className="group flex items-center gap-4 rounded-3xl border border-border/80 bg-white p-4 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lg">
                    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl">
                      <Image src={b.image} alt={b.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="96px" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary">{b.category}</p>
                      <h3 className="mt-1 font-display text-lg font-semibold text-primary group-hover:text-secondary transition-colors truncate">{b.name}</h3>
                      <p className="mt-1 text-sm text-muted-foreground truncate">{b.area}</p>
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
