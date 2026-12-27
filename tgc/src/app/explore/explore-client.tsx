"use client";

import * as React from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search, SlidersHorizontal, Map as MapIcon, Grid3X3, X } from "lucide-react";
import { Container } from "@/components/shared/container";
import { DestinationCard } from "@/components/shared/place-card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MapView } from "@/components/shared/map-view";
import { destinations } from "@/lib/data";
import { cn } from "@/lib/utils";

const categories = ["All", "Park", "Heritage", "Culture", "Landmark", "Nature"] as const;

export function ExploreClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialQ = searchParams.get("q") || "";
  const initialCat = searchParams.get("category") || "All";

  const [query, setQuery] = React.useState(initialQ);
  const [category, setCategory] = React.useState<string>(initialCat);
  const [view, setView] = React.useState<"grid" | "map">("grid");

  // Keep local state in sync when user lands via a link with params
  React.useEffect(() => {
    setQuery(searchParams.get("q") || "");
    const c = searchParams.get("category") || "All";
    setCategory(categories.includes(c as (typeof categories)[number]) ? c : "All");
  }, [searchParams]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return destinations.filter((d) => {
      const matchCategory = category === "All" || d.category === category;
      const matchQuery =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q) ||
        d.location.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q) ||
        d.area.toLowerCase().includes(q);
      return matchCategory && matchQuery;
    });
  }, [query, category]);

  const updateParams = (nextQ: string, nextCat: string) => {
    const params = new URLSearchParams();
    if (nextQ.trim()) params.set("q", nextQ.trim());
    if (nextCat && nextCat !== "All") params.set("category", nextCat);
    const qs = params.toString();
    router.replace(`/explore${qs ? `?${qs}` : ""}`, { scroll: false });
  };

  const handleCategory = (c: string) => {
    setCategory(c);
    updateParams(query, c);
  };

  const handleQueryChange = (value: string) => {
    setQuery(value);
    // update URL lightly (on change) for shareability
    updateParams(value, category);
  };

  const clearFilters = () => {
    setQuery("");
    setCategory("All");
    router.replace("/explore", { scroll: false });
  };

  const hasFilters = query.trim() !== "" || category !== "All";

  return (
    <section className="py-10 sm:py-14">
      <Container>
        {/* Controls */}
        <div className="rounded-3xl border border-border/80 bg-white p-4 shadow-soft sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-md">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <label htmlFor="explore-search" className="sr-only">
                Search destinations
              </label>
              <Input
                id="explore-search"
                value={query}
                onChange={(e) => handleQueryChange(e.target.value)}
                placeholder="Search destinations, locations..."
                className="pl-10 pr-10"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => handleQueryChange("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <div className="hidden items-center gap-1 rounded-full border border-border bg-slate-50 p-1 sm:flex">
                <button
                  type="button"
                  onClick={() => setView("grid")}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium transition-colors",
                    view === "grid"
                      ? "bg-white text-primary shadow-sm"
                      : "text-slate-500 hover:text-primary",
                  )}
                >
                  <Grid3X3 className="h-4 w-4" /> Grid
                </button>
                <button
                  type="button"
                  onClick={() => setView("map")}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium transition-colors",
                    view === "map"
                      ? "bg-white text-primary shadow-sm"
                      : "text-slate-500 hover:text-primary",
                  )}
                >
                  <MapIcon className="h-4 w-4" /> Map
                </button>
              </div>
              <p className="ml-auto text-sm text-muted-foreground lg:ml-2">
                <span className="font-semibold text-primary">{filtered.length}</span>{" "}
                {filtered.length === 1 ? "place" : "places"}
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
              <SlidersHorizontal className="h-3.5 w-3.5" /> Filter
            </span>
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => handleCategory(c)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-all",
                  category === c
                    ? "bg-primary text-white shadow-sm"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-primary",
                )}
              >
                {c}
              </button>
            ))}
            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="ml-1 inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium text-secondary hover:bg-blue-50"
              >
                <X className="h-3.5 w-3.5" /> Clear
              </button>
            )}
          </div>
        </div>

        {/* Mobile view toggle */}
        <div className="mt-4 flex items-center gap-1 rounded-full border border-border bg-white p-1 shadow-sm sm:hidden">
          <button
            type="button"
            onClick={() => setView("grid")}
            className={cn(
              "inline-flex flex-1 items-center justify-center gap-2 rounded-full px-3 py-2.5 text-sm font-medium transition-colors",
              view === "grid" ? "bg-primary text-white" : "text-slate-500",
            )}
          >
            <Grid3X3 className="h-4 w-4" /> Grid
          </button>
          <button
            type="button"
            onClick={() => setView("map")}
            className={cn(
              "inline-flex flex-1 items-center justify-center gap-2 rounded-full px-3 py-2.5 text-sm font-medium transition-colors",
              view === "map" ? "bg-primary text-white" : "text-slate-500",
            )}
          >
            <MapIcon className="h-4 w-4" /> Map
          </button>
        </div>

        {/* Content */}
        <div className="mt-8">
          {view === "map" ? (
            <div className="overflow-hidden rounded-3xl border border-border/80 bg-white shadow-soft">
              <MapView
                markers={filtered.map((d) => ({
                  lat: d.coordinates.lat,
                  lng: d.coordinates.lng,
                  name: d.name,
                  subtitle: d.area,
                  href: `/explore/${d.slug}`,
                }))}
                className="h-[420px] w-full sm:h-[560px]"
              />
            </div>
          ) : filtered.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((d) => (
                <DestinationCard key={d.slug} destination={d} />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
                <Search className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-primary">
                No places found
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Try a different search or clear your filters to see all destinations.
              </p>
              <Button variant="secondary" className="mt-6" onClick={clearFilters}>
                Clear filters
              </Button>
            </div>
          )}
        </div>

        <p className="mt-8 text-xs text-slate-500">
          Note: Destination details are starter listings and should be verified
          before publishing.
        </p>
      </Container>
    </section>
  );
}
