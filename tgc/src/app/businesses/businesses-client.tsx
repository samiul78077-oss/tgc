"use client";

import * as React from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search, SlidersHorizontal, Map as MapIcon, Grid3X3, X } from "lucide-react";
import { Container } from "@/components/shared/container";
import { BusinessCard } from "@/components/shared/place-card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MapView } from "@/components/shared/map-view";
import { businesses } from "@/lib/data";
import { cn } from "@/lib/utils";

const categories = ["All", "Hotel", "Restaurant", "Shop", "Clinic", "Service", "Education"] as const;

export function BusinessesClient() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [query, setQuery] = React.useState(searchParams.get("q") || "");
  const [category, setCategory] = React.useState(searchParams.get("category") || "All");
  const [area, setArea] = React.useState(searchParams.get("area") || "All");
  const [sort, setSort] = React.useState(searchParams.get("sort") || "featured");
  const [view, setView] = React.useState<"grid" | "map">("grid");

  React.useEffect(() => {
    setQuery(searchParams.get("q") || "");
    setCategory(searchParams.get("category") || "All");
    setArea(searchParams.get("area") || "All");
    setSort(searchParams.get("sort") || "featured");
  }, [searchParams]);

  const areas = React.useMemo(() => {
    const unique = Array.from(new Set(businesses.map((b) => b.area)));
    return ["All", ...unique];
  }, []);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    let result = businesses.filter((b) => {
      const matchCategory = category === "All" || b.category === category;
      const matchArea = area === "All" || b.area === area;
      const matchQuery =
        !q ||
        b.name.toLowerCase().includes(q) ||
        b.description.toLowerCase().includes(q) ||
        b.address.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q) ||
        b.area.toLowerCase().includes(q) ||
        (b.cuisine || "").toLowerCase().includes(q);
      return matchCategory && matchArea && matchQuery;
    });

    result = [...result].sort((a, b) => {
      if (sort === "rating") return b.rating - a.rating || b.reviews - a.reviews;
      if (sort === "name") return a.name.localeCompare(b.name);
      // featured first
      return Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || b.rating - a.rating;
    });

    return result;
  }, [query, category, area, sort]);

  const updateParams = (next: { q?: string; category?: string; area?: string; sort?: string }) => {
    const params = new URLSearchParams();
    const q = next.q ?? query;
    const c = next.category ?? category;
    const a = next.area ?? area;
    const s = next.sort ?? sort;
    if (q.trim()) params.set("q", q.trim());
    if (c && c !== "All") params.set("category", c);
    if (a && a !== "All") params.set("area", a);
    if (s && s !== "featured") params.set("sort", s);
    const qs = params.toString();
    router.replace(`/businesses${qs ? `?${qs}` : ""}`, { scroll: false });
  };

  const clearFilters = () => {
    setQuery("");
    setCategory("All");
    setArea("All");
    setSort("featured");
    router.replace("/businesses", { scroll: false });
  };

  const hasFilters = query.trim() || category !== "All" || area !== "All" || sort !== "featured";

  return (
    <section className="py-10 sm:py-14">
      <Container>
        <div className="rounded-3xl border border-border/80 bg-white p-4 shadow-soft sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-md">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <label htmlFor="biz-search" className="sr-only">Search businesses</label>
              <Input
                id="biz-search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  updateParams({ q: e.target.value });
                }}
                placeholder="Search businesses, services, areas..."
                className="pl-10 pr-10"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => { setQuery(""); updateParams({ q: "" }); }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="hidden items-center gap-1 rounded-full border border-border bg-slate-50 p-1 sm:flex">
                <button
                  type="button"
                  onClick={() => setView("grid")}
                  className={cn("inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium transition-colors", view === "grid" ? "bg-white text-primary shadow-sm" : "text-slate-500 hover:text-primary")}
                >
                  <Grid3X3 className="h-4 w-4" /> Grid
                </button>
                <button
                  type="button"
                  onClick={() => setView("map")}
                  className={cn("inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium transition-colors", view === "map" ? "bg-white text-primary shadow-sm" : "text-slate-500 hover:text-primary")}
                >
                  <MapIcon className="h-4 w-4" /> Map
                </button>
              </div>
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-primary">{filtered.length}</span>{" "}
                {filtered.length === 1 ? "listing" : "listings"}
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                <SlidersHorizontal className="h-3.5 w-3.5" /> Category
              </span>
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => { setCategory(c); updateParams({ category: c }); }}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm font-medium transition-all",
                    category === c ? "bg-primary text-white shadow-sm" : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-primary",
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <label className="flex items-center gap-2 text-sm text-slate-600">
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Area</span>
                <select
                  value={area}
                  onChange={(e) => { setArea(e.target.value); updateParams({ area: e.target.value }); }}
                  className="h-10 rounded-full border border-border bg-white px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-secondary/30"
                >
                  {areas.map((a) => (
                    <option key={a} value={a}>{a === "All" ? "All areas" : a}</option>
                  ))}
                </select>
              </label>
              <label className="flex items-center gap-2 text-sm text-slate-600">
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Sort</span>
                <select
                  value={sort}
                  onChange={(e) => { setSort(e.target.value); updateParams({ sort: e.target.value }); }}
                  className="h-10 rounded-full border border-border bg-white px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-secondary/30"
                >
                  <option value="featured">Featured</option>
                  <option value="rating">Top rated</option>
                  <option value="name">Name</option>
                </select>
              </label>
              {hasFilters && (
                <button type="button" onClick={clearFilters} className="inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium text-secondary hover:bg-blue-50">
                  <X className="h-3.5 w-3.5" /> Clear
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-1 rounded-full border border-border bg-white p-1 shadow-sm sm:hidden">
          <button type="button" onClick={() => setView("grid")} className={cn("inline-flex flex-1 items-center justify-center gap-2 rounded-full px-3 py-2.5 text-sm font-medium transition-colors", view === "grid" ? "bg-primary text-white" : "text-slate-500")}>
            <Grid3X3 className="h-4 w-4" /> Grid
          </button>
          <button type="button" onClick={() => setView("map")} className={cn("inline-flex flex-1 items-center justify-center gap-2 rounded-full px-3 py-2.5 text-sm font-medium transition-colors", view === "map" ? "bg-primary text-white" : "text-slate-500")}>
            <MapIcon className="h-4 w-4" /> Map
          </button>
        </div>

        <div className="mt-8">
          {view === "map" ? (
            <div className="overflow-hidden rounded-3xl border border-border/80 bg-white shadow-soft">
              <MapView
                markers={filtered.map((b) => ({ lat: b.coordinates.lat, lng: b.coordinates.lng, name: b.name, subtitle: `${b.category} · ${b.area}`, href: `/businesses/${b.slug}` }))}
                className="h-[420px] w-full sm:h-[560px]"
              />
            </div>
          ) : filtered.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((b) => <BusinessCard key={b.slug} business={b} />)}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
                <Search className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-primary">No listings found</h3>
              <p className="mt-2 text-sm text-muted-foreground">Try adjusting your search or filters.</p>
              <Button variant="secondary" className="mt-6" onClick={clearFilters}>Clear filters</Button>
            </div>
          )}
        </div>

        <p className="mt-8 text-xs text-slate-500">
          Note: Business listings are sample data for demonstration. Verify details before publishing.
        </p>
      </Container>
    </section>
  );
}
