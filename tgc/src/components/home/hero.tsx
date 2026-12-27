"use client";

import * as React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Search, MapPin, ArrowRight, Sparkles, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/container";

const quickTags = ["DC Tourism Park", "Restaurants", "Hotels", "Heritage"];

export function Hero() {
  const router = useRouter();
  const [query, setQuery] = React.useState("");

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/explore?q=${encodeURIComponent(q)}` : "/explore");
  };

  return (
    <section className="relative isolate min-h-[92vh] overflow-hidden bg-primary pt-28 text-white sm:min-h-[100svh]">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2000&auto=format&fit=crop"
          alt="Lush green landscape of rural Bangladesh"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/70 via-[#0F172A]/30 to-transparent" />
      </div>

      {/* Decorative glows */}
      <div className="absolute -left-20 top-1/4 h-72 w-72 rounded-full bg-secondary/30 blur-3xl" />
      <div className="absolute right-0 top-20 h-80 w-80 rounded-full bg-accent/20 blur-3xl" />

      <Container className="relative flex min-h-[calc(92vh-7rem)] items-center py-16 sm:min-h-[calc(100svh-7rem)] lg:py-24">
        <div className="grid w-full items-end gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-100 backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5 text-accent" />
                The digital guide to Thakurgaon
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
              className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-6xl xl:text-7xl"
            >
              Discover the{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-300 to-amber-400">
                  Hidden Beauty
                </span>
              </span>{" "}
              of Thakurgaon
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg lg:text-xl"
            >
              Explore heritage landmarks, peaceful parks, local flavors, and the
              everyday warmth of northern Bangladesh. Your journey starts here.
            </motion.p>

            {/* Search */}
            <motion.form
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
              onSubmit={onSearch}
              className="mt-8 max-w-2xl"
              role="search"
            >
              <div className="flex flex-col gap-3 rounded-2xl border border-white/15 bg-white/10 p-2 backdrop-blur-xl sm:flex-row sm:items-center sm:rounded-full">
                <div className="flex flex-1 items-center gap-3 px-4">
                  <Search className="h-5 w-5 shrink-0 text-slate-300" />
                  <label htmlFor="hero-search" className="sr-only">
                    Search places, businesses, or services
                  </label>
                  <input
                    id="hero-search"
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search places, food, hotels, services..."
                    className="h-11 w-full bg-transparent text-sm text-white placeholder:text-slate-300 focus:outline-none sm:text-base"
                  />
                </div>
                <Button
                  type="submit"
                  variant="accent"
                  size="lg"
                  className="w-full sm:w-auto shrink-0"
                >
                  Search
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-slate-300">Popular:</span>
                {quickTags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => router.push(`/explore?q=${encodeURIComponent(tag)}`)}
                    className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/15 hover:text-white"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </motion.form>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4"
            >
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {[
                    "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=96&auto=format&fit=crop",
                    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=96&auto=format&fit=crop",
                    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=96&auto=format&fit=crop",
                  ].map((src, i) => (
                    <div
                      key={i}
                      className="relative h-9 w-9 overflow-hidden rounded-full ring-2 ring-white/30"
                    >
                      <Image src={src} alt="" fill className="object-cover" sizes="36px" />
                    </div>
                  ))}
                </div>
                <div className="text-sm">
                  <div className="flex items-center gap-1 text-amber-300">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="text-slate-300">Loved by locals & visitors</p>
                </div>
              </div>
              <div className="hidden h-10 w-px bg-white/15 sm:block" />
              <div className="flex items-center gap-2 text-sm text-slate-200">
                <MapPin className="h-4 w-4 text-accent" />
                <span>Thakurgaon, Rangpur Division</span>
              </div>
            </motion.div>
          </div>

          {/* Right feature card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: "easeOut" }}
            className="hidden lg:col-span-5 lg:block"
          >
            <div className="ml-auto max-w-md rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-xl shadow-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">
                Featured destination
              </p>
              <div className="relative mt-4 aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1501854140801-50d01698950b?q=80&w=1200&auto=format&fit=crop"
                  alt="Green scenic park landscape"
                  fill
                  className="object-cover"
                  sizes="400px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <p className="font-display text-xl font-semibold text-white">
                    DC Tourism Park
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-200">
                    <MapPin className="h-3.5 w-3.5" /> Thakurgaon Sadar
                  </p>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between gap-4">
                <p className="text-sm text-slate-300">
                  A peaceful green escape loved by families and visitors.
                </p>
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="shrink-0"
                >
                  <a href="/explore/dc-tourism-park">View</a>
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>

      {/* Bottom fade */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
