"use client";

import * as React from "react";
import {
  Siren,
  Hospital,
  Flame,
  Shield,
  Train,
  Bus,
  GraduationCap,
  Landmark,
  Phone,
  MapPin,
  Clock,
  Search,
  X,
} from "lucide-react";
import { Container } from "@/components/shared/container";
import { Input } from "@/components/ui/input";
import { services, serviceCategories } from "@/lib/data";
import { cn, telLink } from "@/lib/utils";

const iconMap: Record<string, React.ElementType> = {
  siren: Siren,
  hospital: Hospital,
  flame: Flame,
  shield: Shield,
  train: Train,
  bus: Bus,
  "graduation-cap": GraduationCap,
  landmark: Landmark,
};

const categoryStyles: Record<string, string> = {
  Emergency: "bg-rose-50 text-rose-700 ring-rose-100",
  Health: "bg-emerald-50 text-emerald-700 ring-emerald-100",
  Transport: "bg-sky-50 text-sky-700 ring-sky-100",
  Education: "bg-violet-50 text-violet-700 ring-violet-100",
  Public: "bg-amber-50 text-amber-700 ring-amber-100",
};

export function ServicesClient() {
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState("all");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return services.filter((s) => {
      const matchCategory = category === "all" || s.category === category;
      const matchQuery =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        (s.address || "").toLowerCase().includes(q);
      return matchCategory && matchQuery;
    });
  }, [query, category]);

  return (
    <section className="py-10 sm:py-14">
      <Container>
        {/* Emergency banner */}
        <div className="mb-8 flex flex-col gap-4 rounded-3xl border border-rose-100 bg-gradient-to-r from-rose-50 to-white p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-rose-100 text-rose-600">
              <Siren className="h-6 w-6" />
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-primary">
                Emergency? Call 999
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                National emergency hotline for police, fire service, and ambulance in Bangladesh.
              </p>
            </div>
          </div>
          <a
            href="tel:999"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-rose-600 px-6 text-sm font-semibold text-white shadow-soft transition-all hover:bg-rose-700 hover:-translate-y-0.5"
          >
            <Phone className="h-4 w-4" /> Call 999
          </a>
        </div>

        <div className="rounded-3xl border border-border/80 bg-white p-4 shadow-soft sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-md">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <label htmlFor="service-search" className="sr-only">Search services</label>
              <Input
                id="service-search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search services..."
                className="pl-10 pr-10"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-100"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-primary">{filtered.length}</span> services
            </p>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {serviceCategories.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCategory(c.id)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-all",
                  category === c.id
                    ? "bg-primary text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-primary",
                )}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {filtered.map((s) => {
            const Icon = iconMap[s.icon] || Landmark;
            const style = categoryStyles[s.category] || "bg-slate-50 text-slate-700 ring-slate-100";
            return (
              <div
                key={s.name}
                className="flex gap-4 rounded-3xl border border-border/80 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div className={cn("flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ring-1", style)}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                        {s.category}
                      </p>
                      <h3 className="mt-1 font-display text-lg font-semibold text-primary">
                        {s.name}
                      </h3>
                    </div>
                    {s.phone && (
                      <a
                        href={telLink(s.phone)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-secondary hover:bg-blue-100"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        {s.phone}
                      </a>
                    )}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {s.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500">
                    {s.address && (
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5" />
                        {s.address}
                      </span>
                    )}
                    {s.hours && (
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" />
                        {s.hours}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="mt-8 rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <p className="font-display text-lg font-semibold text-primary">No services found</p>
            <p className="mt-2 text-sm text-muted-foreground">Try a different search or category.</p>
          </div>
        )}

        <p className="mt-8 text-xs text-slate-500">
          Important: Phone numbers and details are starter entries. Verify with official sources before relying on them in an emergency.
        </p>
      </Container>
    </section>
  );
}
