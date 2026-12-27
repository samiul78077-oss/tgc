"use client";

import * as React from "react";
import { Search, X, SlidersHorizontal } from "lucide-react";
import { Container } from "@/components/shared/container";
import { BusinessCard } from "@/components/shared/place-card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { getBusinessesByCategory } from "@/lib/data";
import { cn } from "@/lib/utils";

const allFood = getBusinessesByCategory("Restaurant");

const cuisines = ["All", ...Array.from(new Set(allFood.map((b) => b.cuisine).filter(Boolean)))] as string[];
const prices = ["All", "৳", "৳৳", "৳৳৳"];

export function FoodClient() {
  const [query, setQuery] = React.useState("");
  const [cuisine, setCuisine] = React.useState("All");
  const [price, setPrice] = React.useState("All");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return allFood.filter((b) => {
      const matchQuery =
        !q ||
        b.name.toLowerCase().includes(q) ||
        b.description.toLowerCase().includes(q) ||
        (b.cuisine || "").toLowerCase().includes(q) ||
        b.area.toLowerCase().includes(q);
      const matchCuisine = cuisine === "All" || b.cuisine === cuisine;
      const matchPrice = price === "All" || b.priceRange === price;
      return matchQuery && matchCuisine && matchPrice;
    });
  }, [query, cuisine, price]);

  const hasFilters = query.trim() || cuisine !== "All" || price !== "All";
  const clear = () => {
    setQuery("");
    setCuisine("All");
    setPrice("All");
  };

  return (
    <section className="py-10 sm:py-14">
      <Container>
        <div className="rounded-3xl border border-border/80 bg-white p-4 shadow-soft sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="relative w-full lg:max-w-md">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <label htmlFor="food-search" className="sr-only">Search restaurants</label>
              <Input
                id="food-search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search restaurants, cuisine..."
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
              <span className="font-semibold text-primary">{filtered.length}</span>{" "}
              {filtered.length === 1 ? "spot" : "spots"}
            </p>
          </div>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
              <SlidersHorizontal className="h-3.5 w-3.5" /> Filters
            </span>
            <div className="flex flex-wrap gap-2">
              {cuisines.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCuisine(c)}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm font-medium transition-all",
                    cuisine === c ? "bg-primary text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-primary",
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 sm:ml-auto">
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Price</span>
              {prices.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPrice(p)}
                  className={cn(
                    "rounded-full px-3 py-2 text-sm font-medium transition-all",
                    price === p ? "bg-amber-100 text-amber-800 ring-1 ring-amber-200" : "bg-slate-100 text-slate-600 hover:bg-slate-200",
                  )}
                >
                  {p === "All" ? "Any" : p}
                </button>
              ))}
            </div>
            {hasFilters && (
              <button type="button" onClick={clear} className="inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium text-secondary hover:bg-blue-50">
                <X className="h-3.5 w-3.5" /> Clear
              </button>
            )}
          </div>
        </div>

        <div className="mt-8">
          {filtered.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((b) => <BusinessCard key={b.slug} business={b} />)}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
              <h3 className="font-display text-xl font-semibold text-primary">No spots found</h3>
              <p className="mt-2 text-sm text-muted-foreground">Try a different search or clear filters.</p>
              <Button variant="secondary" className="mt-6" onClick={clear}>Clear filters</Button>
            </div>
          )}
        </div>

        <p className="mt-8 text-xs text-slate-500">
          Listings are sample data. Verify details before publishing.
        </p>
      </Container>
    </section>
  );
}
