import Image from "next/image";
import Link from "next/link";
import { MapPin, Store, Users, Landmark, ArrowRight } from "lucide-react";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { districtStats } from "@/lib/data";

const iconMap = {
  "map-pin": MapPin,
  store: Store,
  users: Users,
  landmark: Landmark,
} as const;

export function DistrictHighlights() {
  return (
    <section className="section-padding relative overflow-hidden bg-primary text-white">
      <div className="absolute inset-0 bg-hero-glow opacity-70" />
      <div className="absolute -right-24 top-0 h-80 w-80 rounded-full bg-secondary/20 blur-3xl" />
      <div className="absolute -left-16 bottom-0 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="About the district"
              title="A northern gem with stories in every corner"
              description="Thakurgaon, in Bangladesh's Rangpur Division, is a district of warm communities, agricultural landscapes, and heritage that quietly leaves an impression. From historic landmarks to everyday local life, there's more here than meets the eye."
              light
            />

            <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6">
              {districtStats.map((stat) => {
                const Icon = iconMap[stat.icon as keyof typeof iconMap] ?? MapPin;
                return (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-amber-300">
                        <Icon className="h-5 w-5" />
                      </div>
                      <p className="font-display text-2xl font-bold text-white">
                        {stat.value}
                      </p>
                    </div>
                    <p className="mt-3 text-sm text-slate-300">{stat.label}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-8">
              <Button asChild variant="accent" size="lg">
                <Link href="/about">
                  Learn about Thakurgaon <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?q=80&w=1200&auto=format&fit=crop"
                alt="Scenic landscape representing the beauty of northern Bangladesh"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">
                  Thakurgaon, Bangladesh
                </p>
                <p className="mt-2 font-display text-xl font-semibold text-white">
                  Where heritage meets everyday warmth.
                </p>
              </div>
            </div>
            <div className="absolute -bottom-4 -left-4 -z-10 h-full w-full rounded-3xl border border-white/10 bg-white/5" />
          </div>
        </div>
      </Container>
    </section>
  );
}
