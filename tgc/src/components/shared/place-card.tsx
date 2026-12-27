import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Clock, Phone, BadgeCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Rating } from "./rating";
import type { Business, Destination } from "@/types";
import { cn } from "@/lib/utils";

export function DestinationCard({
  destination,
  className,
}: {
  destination: Destination;
  className?: string;
}) {
  return (
    <Link
      href={`/explore/${destination.slug}`}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-3xl border border-border/80 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-xl",
        className,
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={destination.image}
          alt={destination.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
        <div className="absolute left-4 top-4 flex gap-2">
          <Badge variant="glass">{destination.category}</Badge>
          {destination.featured && <Badge className="bg-accent text-primary">Featured</Badge>}
        </div>
        <div className="absolute bottom-4 left-4 right-4">
          <p className="flex items-center gap-1.5 text-xs font-medium text-white/90">
            <MapPin className="h-3.5 w-3.5" />
            {destination.area}
          </p>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl font-semibold tracking-tight text-primary group-hover:text-secondary transition-colors">
            {destination.name}
          </h3>
          <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-50 text-slate-400 transition-all group-hover:bg-blue-50 group-hover:text-secondary">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground line-clamp-2">
          {destination.description}
        </p>
        <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-secondary" />
            {destination.location}
          </span>
          {!destination.verified && (
            <span className="text-amber-600">Verify details</span>
          )}
        </div>
      </div>
    </Link>
  );
}

export function BusinessCard({
  business,
  className,
}: {
  business: Business;
  className?: string;
}) {
  return (
    <Link
      href={`/businesses/${business.slug}`}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-3xl border border-border/80 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-xl",
        className,
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={business.image}
          alt={business.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          <Badge variant="glass">{business.category}</Badge>
          {business.featured && <Badge className="bg-accent text-primary">Featured</Badge>}
        </div>
        <div className="absolute bottom-4 left-4">
          <Rating rating={business.rating} reviews={business.reviews} light />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-xl font-semibold tracking-tight text-primary group-hover:text-secondary transition-colors">
              {business.name}
            </h3>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 text-secondary" />
              {business.area}
            </p>
          </div>
          {business.verified && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
              <BadgeCheck className="h-3.5 w-3.5" /> Verified
            </span>
          )}
        </div>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground line-clamp-2">
          {business.description}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" />
            {business.hours}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Phone className="h-3.5 w-3.5" />
            {business.phone}
          </span>
        </div>
      </div>
    </Link>
  );
}
